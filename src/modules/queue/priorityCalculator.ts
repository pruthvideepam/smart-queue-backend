type PriorityInput = {
  userPriority: number; // 1-normal, 2-senior, 3-emergency
  waitingMinutes: number;
  delayCount: number;
};

export function calculatePriorityScore(
  userPriority: number,
  waitingMinutes: number,
  delayCount: number
): number {
  return (
    userPriority * 2 +
    waitingMinutes * 0.5 -
    delayCount * 1
  );
}