import { calculatePriorityScore } from "./priorityCalculator";

import {
  addQueueEntry,
  getNextQueueEntry,
  removeQueueEntry,
  listQueueEntries,
  addToHistory,
  getQueueHistory,
} from "./queue.repository";

/**
 * Add a user to the queue with calculated priority
 */
export async function addToQueue(
  userId: string,
  serviceId: string,
  userPriority: number,
  waitingMinutes: number,
  delayCount: number
) {
  const priorityScore = calculatePriorityScore(
    userPriority,
    waitingMinutes,
    delayCount
  );

  await addQueueEntry(userId, serviceId, priorityScore);

  return priorityScore;
}

/**
 * Serve the next user and move them to history
 */
export async function serveNext(serviceId: string) {
  const next = await getNextQueueEntry(serviceId);

  if (!next) {
    return { message: "No users in queue" };
  }

  await addToHistory(
    next.user_id,
    next.service_id,
    Number(next.priority_score)
  );

  await removeQueueEntry(next.id);

  return next;
}

/**
 * Get current live queue
 */
export async function getQueue(serviceId: string) {
  return listQueueEntries(serviceId);
}

/**
 * Get served users history
 */
export async function getHistory(serviceId: string) {
  return getQueueHistory(serviceId);
}
