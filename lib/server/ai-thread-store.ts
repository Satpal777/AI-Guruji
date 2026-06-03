import "server-only";

const THREAD_TTL_MS = 6 * 60 * 60 * 1000;

type ThreadState = {
  previousResponseId: string;
  updatedAt: number;
};

declare global {
  var aiGurujiThreadStore: Map<string, ThreadState> | undefined;
}

const threadStore =
  globalThis.aiGurujiThreadStore ?? new Map<string, ThreadState>();

globalThis.aiGurujiThreadStore = threadStore;

function getThreadKey(userId: string, threadId: string) {
  return `${userId}:${threadId}`;
}

function pruneExpiredThreads(now = Date.now()) {
  for (const [key, thread] of threadStore.entries()) {
    if (now - thread.updatedAt > THREAD_TTL_MS) {
      threadStore.delete(key);
    }
  }
}

export function getPreviousResponseId(userId: string, threadId: string) {
  pruneExpiredThreads();

  return threadStore.get(getThreadKey(userId, threadId))?.previousResponseId;
}

export function saveThreadResponse({
  previousResponseId,
  threadId,
  userId,
}: {
  previousResponseId: string;
  threadId: string;
  userId: string;
}) {
  threadStore.set(getThreadKey(userId, threadId), {
    previousResponseId,
    updatedAt: Date.now(),
  });
}
