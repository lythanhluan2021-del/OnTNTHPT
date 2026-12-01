import zlib from "zlib";

/**
 * Trích xuất toàn bộ văn bản từ file Word .docx (dạng nhị phân ZIP)
 * Bảo toàn định dạng gạch chân (Underline) và in đậm (Bold) để phát hiện đáp án đúng của đề thi
 * Sử dụng zlib tiêu chuẩn của Node.js, không phụ thuộc thư viện ngoài
 */
export function extractDocxTextFromBuffer(buffer: Buffer): string {
  let offset = 0;

  while (offset < buffer.length - 30) {
    // Tìm Header của tệp tin trong ZIP: 0x04034b50 ("PK\x03\x04")
    if (
      buffer[offset] === 0x50 &&
      buffer[offset + 1] === 0x4b &&
      buffer[offset + 2] === 0x03 &&
      buffer[offset + 3] === 0x04
    ) {
      const compMethod = buffer.readUInt16LE(offset + 8);
      const compSize = buffer.readUInt32LE(offset + 18);
      const uncompSize = buffer.readUInt32LE(offset + 22);
      const nameLen = buffer.readUInt16LE(offset + 26);
      const extraLen = buffer.readUInt16LE(offset + 28);
      const fileName = buffer.toString("utf8", offset + 30, offset + 30 + nameLen);
      const dataStart = offset + 30 + nameLen + extraLen;

      // Tìm thấy tệp văn bản chính word/document.xml của file Word
      if (fileName === "word/document.xml" || fileName.endsWith("/document.xml")) {
        try {
          let xml = "";
          if (compMethod === 8) {
            // Nén Deflate chuẩn
            const slice = buffer.subarray(dataStart, dataStart + compSize);
            xml = zlib.inflateRawSync(slice).toString("utf8");
          } else if (compMethod === 0) {
            // Không nén
            xml = buffer.toString("utf8", dataStart, dataStart + uncompSize);
          }

          if (xml) {
            const processedXml = xml.replace(/<w:r\b[\s\S]*?<\/w:r>/g, (run) => {
              const isUnderline =
                (/<w:u\b/i.test(run) && !/<w:u\b[^>]*\bval="none"/i.test(run)) ||
                (/<w:highlight\b/i.test(run) && !/<w:highlight\b[^>]*\bval="none"/i.test(run));
              const isSuperscript = /vertAlign\b[^>]*\bval="superscript"/i.test(run);
              const isSubscript = /vertAlign\b[^>]*\bval="subscript"/i.test(run);
              const textMatch = run.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g);
              if (!textMatch) return "";
              let t = textMatch.map((m) => m.replace(/<[^>]+>/g, "")).join("");
              if (isSuperscript) {
                t = `__SUP__${t}__ESUP__`;
              } else if (isSubscript) {
                t = `__SUB__${t}__ESUB__`;
              }
              if (isUnderline) {
                return `__U__${t}__EU__`;
              }
              return t;
            });

            // Bóc tách text và giữ lại dấu xuống dòng của đoạn văn
            return processedXml
              .replace(/<\/w:p>/g, "\n")
              .replace(/<\/w:tr>/g, "\n")
              .replace(/<w:tab\/>/g, "\t")
              .replace(/<[^>]+>/g, "")
              .replace(/__SUP__/g, "<sup>")
              .replace(/__ESUP__/g, "</sup>")
              .replace(/__SUB__/g, "<sub>")
              .replace(/__ESUB__/g, "</sub>")
              .replace(/&lt;/g, "<")
              .replace(/&gt;/g, ">")
              .replace(/&amp;/g, "&")
              .replace(/&quot;/g, '"')
              .replace(/&apos;/g, "'")
              .replace(/\n\s*\n/g, "\n");
          }
        } catch (e) {
          console.error("Lỗi giải nén word/document.xml:", e);
        }
      }

      // Nhảy tới tệp tiếp theo trong ZIP
      offset = dataStart + (compSize > 0 ? compSize : 1);
    } else {
      offset++;
    }
  }

  return "";
}

// ===========================================================================
// TRÍCH ẢNH NHÚNG TRONG FILE .docx
// ---------------------------------------------------------------------------
// Ảnh trong .docx nằm trong `word/media/*`, được tham chiếu từ
// `word/document.xml` qua `<a:blip r:embed="rId...">` (DrawingML, trong
// `<w:drawing>`) hoặc `<v:imagedata r:id="rId...">` (VML, trong `<w:pict>`).
// rId được giải qua `word/_rels/document.xml.rels` sang đường dẫn media.
// Các hàm dưới đây KHÔNG đụng tới logic trích text/đáp án ở trên.
// ===========================================================================

import fs from "fs";
import path from "path";

/** Một ảnh nhúng tìm được trong word/document.xml. */
export interface DocxImageInfo {
  /** Id quan hệ trong document.xml.rels, ví dụ "rId7". */
  relId: string;
  /** Đường dẫn đầy đủ trong zip, ví dụ "word/media/image1.png". */
  mediaPath: string;
  /** Tên file media gốc, ví dụ "image1.png". */
  fileName: string;
  /** Đuôi file viết thường, không có dấu chấm, ví dụ "png". */
  ext: string;
  /**
   * Chỉ số đoạn văn (0-based) chứa ảnh, đếm theo thứ tự xuất hiện của
   * thẻ `<w:p>` trong word/document.xml. -1 nếu ảnh nằm ngoài mọi `<w:p>`
   * (hiếm gặp). Cách đếm: đếm mọi thẻ mở `<w:p ...>` theo đúng thứ tự
   * trong file, kể cả `<w:p>` lồng trong bảng (`<w:tbl>`) hay textbox.
   */
  paragraphIndex: number;
  /** Thứ tự xuất hiện của ảnh trong document.xml (0-based). */
  order: number;
}

/** Kết quả lưu 1 ảnh ra đĩa. */
export interface SavedDocxImage {
  image: DocxImageInfo;
  /** Đường dẫn tuyệt đối của file đã lưu. */
  savedPath: string;
  /** Số byte đã ghi. */
  bytes: number;
}

interface ZipEntryMeta {
  name: string;
  method: number;
  compSize: number;
  uncompSize: number;
  localOffset: number;
}

/**
 * Đọc toàn bộ entry của file .docx (zip) thành Map<đường dẫn trong zip, bytes>.
 * Dùng Central Directory ở cuối zip nên lấy đúng kích thước ngay cả khi
 * local header dùng data descriptor (compSize = 0). Nếu không tìm được
 * Central Directory thì fallback sang quét tuần tự các local header
 * (cùng cách làm của extractDocxTextFromBuffer).
 */
export function readDocxZipEntries(buffer: Buffer): Map<string, Buffer> {
  const entries = new Map<string, Buffer>();
  const metas = readZipCentralDirectory(buffer);
  if (metas.length > 0) {
    for (const meta of metas) {
      const data = readZipEntryData(buffer, meta);
      if (data) entries.set(meta.name, data);
    }
    return entries;
  }
  // Fallback: quét tuần tự local file header
  let offset = 0;
  while (offset < buffer.length - 30) {
    if (
      buffer[offset] === 0x50 &&
      buffer[offset + 1] === 0x4b &&
      buffer[offset + 2] === 0x03 &&
      buffer[offset + 3] === 0x04
    ) {
      const compMethod = buffer.readUInt16LE(offset + 8);
      const compSize = buffer.readUInt32LE(offset + 18);
      const uncompSize = buffer.readUInt32LE(offset + 22);
      const nameLen = buffer.readUInt16LE(offset + 26);
      const extraLen = buffer.readUInt16LE(offset + 28);
      const fileName = buffer.toString("utf8", offset + 30, offset + 30 + nameLen);
      const dataStart = offset + 30 + nameLen + extraLen;
      const data = decompressZipData(buffer, dataStart, compMethod, compSize, uncompSize);
      if (data) entries.set(fileName, data);
      offset = dataStart + (compSize > 0 ? compSize : 1);
    } else {
      offset++;
    }
  }
  return entries;
}

/** Đọc Central Directory, trả về metadata từng entry (rỗng nếu không tìm được EOCD). */
function readZipCentralDirectory(buffer: Buffer): ZipEntryMeta[] {
  const metas: ZipEntryMeta[] = [];
  // EOCD: "PK\x05\x06", tối thiểu 22 byte, comment tối đa 65535 byte.
  const minEocd = 22;
  const start = Math.max(0, buffer.length - minEocd - 65535);
  let eocd = -1;
  for (let i = buffer.length - minEocd; i >= start; i--) {
    if (
      buffer[i] === 0x50 &&
      buffer[i + 1] === 0x4b &&
      buffer[i + 2] === 0x05 &&
      buffer[i + 3] === 0x06
    ) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) return metas;
  const totalEntries = buffer.readUInt16LE(eocd + 10);
  const cdOffset = buffer.readUInt32LE(eocd + 16);
  let p = cdOffset;
  for (let n = 0; n < totalEntries && p + 46 <= buffer.length; n++) {
    if (
      buffer[p] !== 0x50 ||
      buffer[p + 1] !== 0x4b ||
      buffer[p + 2] !== 0x01 ||
      buffer[p + 3] !== 0x02
    ) {
      break;
    }
    const method = buffer.readUInt16LE(p + 10);
    const compSize = buffer.readUInt32LE(p + 20);
    const uncompSize = buffer.readUInt32LE(p + 24);
    const nameLen = buffer.readUInt16LE(p + 28);
    const extraLen = buffer.readUInt16LE(p + 30);
    const commentLen = buffer.readUInt16LE(p + 32);
    const localOffset = buffer.readUInt32LE(p + 42);
    const name = buffer.toString("utf8", p + 46, p + 46 + nameLen);
    metas.push({ name, method, compSize, uncompSize, localOffset });
    p += 46 + nameLen + extraLen + commentLen;
  }
  return metas;
}

/** Đọc + giải nén dữ liệu của 1 entry theo local header offset của nó. */
function readZipEntryData(buffer: Buffer, meta: ZipEntryMeta): Buffer | null {
  const lh = meta.localOffset;
  if (lh + 30 > buffer.length) return null;
  if (
    buffer[lh] !== 0x50 ||
    buffer[lh + 1] !== 0x4b ||
    buffer[lh + 2] !== 0x03 ||
    buffer[lh + 3] !== 0x04
  ) {
    return null;
  }
  const nameLen = buffer.readUInt16LE(lh + 26);
  const extraLen = buffer.readUInt16LE(lh + 28);
  const dataStart = lh + 30 + nameLen + extraLen;
  return decompressZipData(buffer, dataStart, meta.method, meta.compSize, meta.uncompSize);
}

/** Giải nén 1 khối dữ liệu zip (method 0 = không nén, 8 = deflate). */
function decompressZipData(
  buffer: Buffer,
  dataStart: number,
  method: number,
  compSize: number,
  uncompSize: number,
): Buffer | null {
  try {
    if (method === 8) {
      return zlib.inflateRawSync(buffer.subarray(dataStart, dataStart + compSize));
    }
    if (method === 0) {
      return Buffer.from(buffer.subarray(dataStart, dataStart + uncompSize));
    }
  } catch (e) {
    console.error("Lỗi giải nén entry zip:", e);
  }
  return null;
}

/**
 * Giải rId -> đường dẫn media qua word/_rels/document.xml.rels.
 * Chỉ lấy các Relationship có Type kết thúc bằng "/image".
 * Target thường là "media/image1.png" (tương đối so với word/).
 */
function parseImageRelationships(relsXml: string): Map<string, string> {
  const map = new Map<string, string>();
  const relRe = /<Relationship\b[^>]*>/g;
  let m: RegExpExecArray | null;
  while ((m = relRe.exec(relsXml)) !== null) {
    const tag = m[0];
    const id = tag.match(/\bId="([^"]+)"/)?.[1];
    const type = tag.match(/\bType="([^"]+)"/)?.[1];
    const target = tag.match(/\bTarget="([^"]+)"/)?.[1];
    if (!id || !type || !target) continue;
    if (!type.endsWith("/image")) continue;
    let mediaPath = target.replace(/^\//, ""); // bỏ "/" đầu nếu Target tuyệt đối
    if (!mediaPath.startsWith("word/")) mediaPath = `word/${mediaPath}`;
    map.set(id, mediaPath);
  }
  return map;
}

/**
 * Trích danh sách ảnh nhúng trong file .docx (nhận Buffer).
 *
 * Ví dụ gọi:
 * ```ts
 * import fs from "fs";
 * import { extractDocxImages } from "@/lib/docxExtractor";
 * const images = extractDocxImages(fs.readFileSync("CD3.docx"));
 * // [{ relId: "rId7", mediaPath: "word/media/image1.png",
 * //    fileName: "image1.png", ext: "png", paragraphIndex: 502, order: 0 }]
 * ```
 *
 * Lưu ý:
 * - Cùng 1 ảnh dùng lại ở 2 chỗ sẽ xuất hiện 2 mục (cùng relId/mediaPath,
 *   khác paragraphIndex) — vì vị trí mới là thông tin cần giữ.
 * - Chỉ quét word/document.xml. Ảnh trong header/footer
 *   (word/header*.xml, word/footer*.xml) KHÔNG được liệt kê.
 * - paragraphIndex đếm mọi thẻ `<w:p>` theo thứ tự trong document.xml,
 *   kể cả `<w:p>` trong bảng/textbox (xem ghi chú ở DocxImageInfo).
 */
export function extractDocxImages(buffer: Buffer): DocxImageInfo[] {
  const entries = readDocxZipEntries(buffer);
  const docXmlBuf = entries.get("word/document.xml");
  if (!docXmlBuf) return [];
  const docXml = docXmlBuf.toString("utf8");

  const relsBuf = entries.get("word/_rels/document.xml.rels");
  const relMap = relsBuf ? parseImageRelationships(relsBuf.toString("utf8")) : new Map<string, string>();

  // Vị trí bắt đầu của mọi thẻ <w:p ...> theo thứ tự trong document.xml.
  // Regex yêu cầu ký tự sau "p" là khoảng trắng hoặc ">" để không nhầm <w:pPr>.
  const paraStarts: number[] = [];
  const paraRe = /<w:p[\s>]/g;
  let pm: RegExpExecArray | null;
  while ((pm = paraRe.exec(docXml)) !== null) paraStarts.push(pm.index);

  // Mọi tham chiếu ảnh: DrawingML <a:blip r:embed="rId.."> và VML <v:imagedata r:id="rId..">
  const refs: { relId: string; pos: number }[] = [];
  const blipRe = /<a:blip\b[^>]*?\br:embed=["']([^"']+)["']/g;
  const vmlRe = /<v:imagedata\b[^>]*?\br:id=["']([^"']+)["']/g;
  let bm: RegExpExecArray | null;
  while ((bm = blipRe.exec(docXml)) !== null) refs.push({ relId: bm[1], pos: bm.index });
  while ((bm = vmlRe.exec(docXml)) !== null) refs.push({ relId: bm[1], pos: bm.index });
  refs.sort((a, b) => a.pos - b.pos);

  const images: DocxImageInfo[] = [];
  refs.forEach((ref, order) => {
    const mediaPath = relMap.get(ref.relId);
    if (!mediaPath) return; // rId không giải được sang media -> bỏ qua
    const fileName = mediaPath.split("/").pop() ?? mediaPath;
    const dot = fileName.lastIndexOf(".");
    const ext = dot >= 0 ? fileName.slice(dot + 1).toLowerCase() : "";
    // paragraphIndex = chỉ số của thẻ <w:p> gần nhất ĐỨNG TRƯỚC ảnh.
    let paragraphIndex = -1;
    for (let i = paraStarts.length - 1; i >= 0; i--) {
      if (paraStarts[i] < ref.pos) {
        paragraphIndex = i;
        break;
      }
    }
    images.push({ relId: ref.relId, mediaPath, fileName, ext, paragraphIndex, order });
  });
  return images;
}

/** Như extractDocxImages nhưng nhận đường dẫn file thay vì Buffer. */
export function extractDocxImagesFromFile(filePath: string): DocxImageInfo[] {
  return extractDocxImages(fs.readFileSync(filePath));
}

/**
 * Lấy bytes (Buffer) của 1 ảnh trong file .docx theo mediaPath
 * (giá trị `mediaPath` trả về từ extractDocxImages, ví dụ "word/media/image1.png").
 * Trả về null nếu không có file đó trong zip.
 */
export function getDocxImageBytes(buffer: Buffer, mediaPath: string): Buffer | null {
  const entries = readDocxZipEntries(buffer);
  return entries.get(mediaPath) ?? null;
}

/** Như getDocxImageBytes nhưng nhận đường dẫn file thay vì Buffer. */
export function getDocxImageBytesFromFile(filePath: string, mediaPath: string): Buffer | null {
  return getDocxImageBytes(fs.readFileSync(filePath), mediaPath);
}

/**
 * Lưu toàn bộ ảnh của file .docx ra một thư mục đích.
 *
 * @param buffer - Buffer của file .docx.
 * @param outDir - Thư mục đích (tự tạo nếu chưa có, kể cả thư mục cha).
 * @param nameFor - (tùy chọn) Hàm đặt tên file cho từng ảnh, nhận
 *   (image, occurrenceIndex) và trả về tên file (chỉ tên file, không chứa
 *   đường dẫn; ký tự `/` `\` sẽ bị loại bỏ). Mặc định giữ tên media gốc
 *   (ví dụ "image1.png"); nếu trùng tên thì tự thêm hậu tố "-2", "-3"...
 *   Ví dụ đặt tên theo câu hỏi: `nameFor: (img) => "cd3-mc-143-router.png"`.
 * @returns Danh sách file đã lưu (kèm thông tin ảnh gốc).
 *
 * Ví dụ gọi:
 * ```ts
 * import { saveDocxImages } from "@/lib/docxExtractor";
 * const saved = saveDocxImages(buf, "public/images/cd3",
 *   (img) => `cd3-p${img.paragraphIndex}.${img.ext}`);
 * ```
 */
export function saveDocxImages(
  buffer: Buffer,
  outDir: string,
  nameFor?: (image: DocxImageInfo, occurrenceIndex: number) => string,
): SavedDocxImage[] {
  const images = extractDocxImages(buffer);
  fs.mkdirSync(outDir, { recursive: true });
  const usedNames = new Set<string>();
  const saved: SavedDocxImage[] = [];
  images.forEach((image, occurrenceIndex) => {
    const bytes = getDocxImageBytes(buffer, image.mediaPath);
    if (!bytes) return; // media ghi trong rels nhưng không có file thật trong zip
    let fileName = nameFor
      ? nameFor(image, occurrenceIndex)
      : image.fileName;
    fileName = path.basename(fileName.replace(/[\\/]+/g, "_")) || image.fileName;
    // Tránh ghi đè khi 2 ảnh khác nhau trùng tên đích.
    let uniqueName = fileName;
    let n = 2;
    while (usedNames.has(uniqueName)) {
      const dot = fileName.lastIndexOf(".");
      uniqueName =
        dot > 0
          ? `${fileName.slice(0, dot)}-${n}${fileName.slice(dot)}`
          : `${fileName}-${n}`;
      n++;
    }
    usedNames.add(uniqueName);
    const savedPath = path.join(outDir, uniqueName);
    fs.writeFileSync(savedPath, bytes);
    saved.push({ image, savedPath: path.resolve(savedPath), bytes: bytes.length });
  });
  return saved;
}

/** Như saveDocxImages nhưng nhận đường dẫn file thay vì Buffer. */
export function saveDocxImagesFromFile(
  filePath: string,
  outDir: string,
  nameFor?: (image: DocxImageInfo, occurrenceIndex: number) => string,
): SavedDocxImage[] {
  return saveDocxImages(fs.readFileSync(filePath), outDir, nameFor);
}
