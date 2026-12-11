import WebSocket from 'ws';
import crypto from 'crypto';

const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const WIN_EPOCH = 11644473600n;
const CHROMIUM_FULL_VERSION = "143.0.3650.75";
const CHROMIUM_MAJOR_VERSION = "143";
// Tháng 10/2026 Microsoft bắt buộc Sec-MS-GEC v2 (CS64 + SHA-256 có muối),
// token v1 bị từ chối 403 ngay bước bắt tay WebSocket (kiểm chứng log Vercel
// 11/12/2026 + thử trực tiếp: v1 trả 403, v2 trả âm thanh thật). Thuật toán
// theo edge-tts 7.3.1 (PR rany2/edge-tts#492). Version parameter đổi tiền tố
// 1- -> 2-, giữ nguyên số Chromium như bản vá thượng nguồn.
const SEC_MS_GEC_VERSION = `2-${CHROMIUM_FULL_VERSION}`;

// Chuỗi muối đứng trước dữ liệu khi băm SHA-256 cho token v2.
const SEC_MS_GEC_V2_PREFIX = Buffer.from(
  "Copyright (C) Microsoft Corporation. All rights reserved.",
  "ascii"
);
const CS64_COEFFICIENTS: ReadonlyArray<readonly [number, number]> = [
  [0xe82e91b1, 0xb32700d0], [0x44de24c6, 0x88dff51d], [0x3beb65bc, 0x29514038],
  [0xc89c5933, 0xb328cbdf], [0x8d1ec211, 0xd405b4d5], [0x314ef5d5, 0x26e55f3c],
  [0xe92491b1, 0x607801c6], [0xf0a5b9d5, 0x82b2c1fb], [0x06064cf3, 0xfa51a3da],
  [0xda79fa60, 0x207cc464], [0xbed20560, 0x3c3c74f3], [0x89f9c9f8, 0xd2d14b61],
  [0x35fa38c6, 0xbb04a2c1], [0xcb49e3c6, 0xc5626167],
];
const mul32 = Math.imul;
const rol16 = (x: number): number => ((x << 16) | (x >>> 16)) >>> 0;

// Nửa đầu token v2 (16 hex): hàm băm CS64 64-bit trên dữ liệu ticks+token,
// khóa suy từ 8 byte đầu của SHA-256 có muối.
function cs64Digest(data: Buffer, shaDigest: Buffer): Buffer {
  const keyA = (shaDigest.readUInt32LE(0) | 1) >>> 0;
  const keyB = (shaDigest.readUInt32LE(4) | 1) >>> 0;
  const factors: [number, number] = [
    mul32(keyA, 0x82893933) >>> 0,
    mul32(keyB, 0x82893933) >>> 0,
  ];
  const terms: number[] = CS64_COEFFICIENTS.map(
    ([coefficient], i) => mul32(coefficient, factors[i % 2]) >>> 0
  );
  const offsets: number[] = CS64_COEFFICIENTS.map(([, offset]) => offset);
  const padded = Buffer.alloc(Math.ceil((data.length + 1) / 8) * 8);
  padded.set(data, 1);
  for (let i = 0; i < padded.length / 4; i++) {
    const word = padded.readUInt32LE(i * 4);
    let term = mul32(word, i % 2 === 0 ? keyA : keyB);
    let offset = mul32(rol16(word), i % 2 === 0 ? 0xef0569fb : 0xc31713db);
    if (i === 0) {
      term = (term + mul32(0xf2f90b1a, factors[0])) >>> 0;
      offset = (offset + 0x0b1a0000) >>> 0;
    }
    terms.push(term >>> 0);
    offsets.push(offset >>> 0);
  }
  let swapAcc = 0;
  let swapLast = 0;
  let state = 0;
  let acc = 0;
  for (let i = 0; i < terms.length; i += 2) {
    const x = terms[i];
    const y = terms[i + 1];
    let t = rol16((offsets[i] + x) >>> 0);
    let q = mul32(t, 0x76f50f34);
    swapAcc += (mul32(rol16(q), 0xc3efea97) + q) >>> 0;
    t = rol16((offsets[i + 1] + y) >>> 0);
    q = mul32(t, 0x1881ce3c);
    swapLast = (mul32(rol16(q), 0x35bd1ec9) + q) >>> 0;
    swapAcc = (swapAcc + swapLast) >>> 0;
    state = (mul32(state, keyA) + x) >>> 0;
    for (const k of [0xcf98b111, 0x87085b9f, 0x12ceb96d, 0x257e1d83]) {
      state = mul32(rol16(state), k) >>> 0;
    }
    acc += state;
    t = (mul32(state, keyB) + y) >>> 0;
    t = mul32(rol16(t), 0xa27416f5) >>> 0;
    t = mul32(rol16(t), 0xd38396ff) >>> 0;
    state = mul32(rol16(mul32(rol16(t), 0x7c932b89)), 0xbfa49f69) >>> 0;
    acc = (acc + state) >>> 0;
  }
  const result = Buffer.allocUnsafe(8);
  result.writeUInt32LE((swapLast ^ state) >>> 0, 0);
  result.writeUInt32LE((swapAcc ^ acc) >>> 0, 4);
  return result;
}

// Token Sec-MS-GEC v2: "<16 hex CS64>-<64 hex SHA-256 có muối>", cửa sổ
// thời gian 5 phút như v1 (ticks Windows file time làm tròn xuống 300 giây).
function generateSecMsGec(): string {
  const epochSeconds = BigInt(Math.floor(Date.now() / 1000)) + WIN_EPOCH;
  const roundedSeconds = epochSeconds - (epochSeconds % 300n);
  const ticks = roundedSeconds * 10000000n;
  const data = Buffer.from(`${ticks}${TRUSTED_CLIENT_TOKEN}`, "ascii");
  const sha = crypto
    .createHash("sha256")
    .update(SEC_MS_GEC_V2_PREFIX)
    .update(data)
    .digest();
  const cs64 = cs64Digest(data, sha);
  return `${cs64.toString("hex").toUpperCase()}-${sha.toString("hex").toUpperCase()}`;
}

function generateMuid(): string {
  return crypto.randomBytes(16).toString('hex').toUpperCase();
}

function generateConnectionId(): string {
  return crypto.randomUUID().replace(/-/g, '');
}

/**
 * Convert playback rate (e.g., 0.8 to 1.5) to Edge TTS prosody rate string (+20%, -10%, etc.)
 */
function formatProsodyRate(rate: number): string {
  if (!rate || rate === 1) return "+0%";
  const percent = Math.round((rate - 1) * 100);
  return percent >= 0 ? `+${percent}%` : `${percent}%`;
}

/**
 * Escapes special XML characters for SSML safely
 */
function escapeSsml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export interface EdgeTtsOptions {
  voice?: string;
  rate?: number; // 0.5 to 2.0
  pitch?: string;
  timeoutMs?: number;
}

/**
 * Synthesizes Vietnamese/multilingual speech using Microsoft Edge Neural TTS
 * Completely free, high-fidelity neural audio without requiring an API key.
 */
export async function synthesizeEdgeTTS(
  text: string,
  options: EdgeTtsOptions = {}
): Promise<Buffer> {
  const voice = options.voice || "vi-VN-HoaiMyNeural";
  const rateStr = formatProsodyRate(options.rate || 1.0);
  const pitchStr = options.pitch || "+0Hz";
  const timeoutMs = options.timeoutMs || 15000;

  return new Promise((resolve, reject) => {
    const secMsGec = generateSecMsGec();
    const connectionId = generateConnectionId();
    const url = `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${secMsGec}&Sec-MS-GEC-Version=${SEC_MS_GEC_VERSION}&ConnectionId=${connectionId}`;

    const headers = {
      "User-Agent": `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROMIUM_MAJOR_VERSION}.0.0.0 Safari/537.36 Edg/${CHROMIUM_MAJOR_VERSION}.0.0.0`,
      "Accept-Encoding": "gzip, deflate, br, zstd",
      "Accept-Language": "en-US,en;q=0.9",
      "Pragma": "no-cache",
      "Cache-Control": "no-cache",
      "Origin": "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
      "Sec-WebSocket-Version": "13",
      "Cookie": `muid=${generateMuid()};`
    };

    let ws: WebSocket;
    try {
      ws = new WebSocket(url, { headers });
    } catch (err) {
      return reject(err);
    }

    const audioChunks: Buffer[] = [];
    const requestId = crypto.randomUUID().replace(/-/g, '');

    const timeout = setTimeout(() => {
      try { ws.close(); } catch (_) {}
      reject(new Error(`Edge TTS synthesis timed out after ${timeoutMs}ms`));
    }, timeoutMs);

    ws.on('open', () => {
      const timestamp = new Date().toISOString();
      const configMessage = 
        `X-Timestamp:${timestamp}\r\n` +
        `Content-Type:application/json; charset=utf-8\r\n` +
        `Path:speech.config\r\n\r\n` +
        JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: {
                  sentenceBoundaryEnabled: "false",
                  wordBoundaryEnabled: "false"
                },
                outputFormat: "audio-24khz-48kbitrate-mono-mp3"
              }
            }
          }
        });
      ws.send(configMessage);

      const escapedText = escapeSsml(text);
      const ssml = 
        `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='vi-VN'>` +
        `<voice name='${voice}'>` +
        `<prosody pitch='${pitchStr}' rate='${rateStr}' volume='+0%'>` +
        escapedText +
        `</prosody></voice></speak>`;

      const ssmlMessage = 
        `X-RequestId:${requestId}\r\n` +
        `Content-Type:application/ssml+xml\r\n` +
        `X-Timestamp:${timestamp}Z\r\n` +
        `Path:ssml\r\n\r\n` +
        ssml;
      ws.send(ssmlMessage);
    });

    ws.on('message', (data: WebSocket.RawData) => {
      const buf = Buffer.isBuffer(data) ? data : Buffer.from(data as any);
      if (buf.length >= 2) {
        const headerLength = buf.readUInt16BE(0);
        if (headerLength > 0 && headerLength < buf.length) {
          const headerStr = buf.subarray(2, 2 + headerLength).toString('utf-8');
          if (headerStr.includes("Path:audio")) {
            if (headerStr.includes("Content-Type:audio/mpeg")) {
              const audioData = buf.subarray(2 + headerLength);
              if (audioData.length > 0) {
                audioChunks.push(audioData);
              }
            }
            return;
          }
        }
      }

      // Check text / control messages
      const textStr = buf.toString('utf-8');
      if (textStr.includes("Path:turn.end")) {
        clearTimeout(timeout);
        try { ws.close(); } catch (_) {}
        const finalBuffer = Buffer.concat(audioChunks);
        if (finalBuffer.length === 0) {
          reject(new Error("Edge TTS finished but no audio data was received"));
        } else {
          resolve(finalBuffer);
        }
      }
    });

    ws.on('error', (err: Error) => {
      clearTimeout(timeout);
      reject(err);
    });

    ws.on('close', (code: number, reason: Buffer) => {
      clearTimeout(timeout);
      if (audioChunks.length > 0) {
        resolve(Buffer.concat(audioChunks));
      } else if (code !== 1000) {
        reject(new Error(`Edge TTS WebSocket closed with code ${code}: ${reason.toString()}`));
      }
    });
  });
}
