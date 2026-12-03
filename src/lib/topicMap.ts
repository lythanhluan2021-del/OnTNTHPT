/**
 * Bản đồ topicId -> tên hiển thị của chuyên đề.
 * Nguồn duy nhất là ngân hàng câu hỏi (sampleBank.ts + questionsEnglish12.ts)
 * nên tên chuyên đề hiển thị ở dashboard luôn khớp với tên học sinh đang học.
 * Dùng import tương đối để có thể kiểm thử bằng node thuần (không cần alias @/).
 */
import { INITIAL_QUESTIONS } from "../data/sampleBank";
import { ENGLISH_12_QUESTIONS } from "../data/questionsEnglish12";

export interface TopicInfo {
  topicId: string;
  topicName: string;
  chapterName: string;
}

const TOPIC_MAP = new Map<string, TopicInfo>();

for (const q of [...INITIAL_QUESTIONS, ...ENGLISH_12_QUESTIONS]) {
  if (q && q.topicId && !TOPIC_MAP.has(q.topicId)) {
    TOPIC_MAP.set(q.topicId, {
      topicId: q.topicId,
      topicName: q.topicName || q.topicId,
      chapterName: q.chapterName || q.topicName || q.topicId,
    });
  }
}

export function getTopicInfo(topicId: string): TopicInfo | undefined {
  return TOPIC_MAP.get(topicId);
}

export function topicExists(topicId: string): boolean {
  return TOPIC_MAP.has(topicId);
}

export function getAllTopicInfos(): TopicInfo[] {
  return Array.from(TOPIC_MAP.values());
}

/** Tên chuyên đề để hiển thị. topicId lạ (không có trong bank) thì làm đẹp id thay vì hiện nguyên id. */
export function getTopicDisplayName(topicId: string): string {
  const hit = TOPIC_MAP.get(topicId);
  if (hit) return hit.topicName;
  return topicId
    .replace(/^(tin|anh)-/, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getTopicChapter(topicId: string): string {
  return TOPIC_MAP.get(topicId)?.chapterName || getTopicDisplayName(topicId);
}
