type QueueItem = {
  userId: string;
  serviceId: string;
  priorityScore: number;
  joinedAt: number;
};

export class PriorityQueue {
  private heap: QueueItem[] = [];

  private parent(index: number) {
    return Math.floor((index - 1) / 2);
  }

  private left(index: number) {
    return index * 2 + 1;
  }

  private right(index: number) {
    return index * 2 + 2;
  }

  private swap(i: number, j: number) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  insert(item: QueueItem) {
    this.heap.push(item);
    this.heapifyUp();
  }

  extractMax(): QueueItem | null {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop()!;

    const max = this.heap[0];
    this.heap[0] = this.heap.pop()!;
    this.heapifyDown();
    return max;
  }

  private heapifyUp() {
    let index = this.heap.length - 1;
    while (
      index > 0 &&
      this.heap[this.parent(index)].priorityScore <
        this.heap[index].priorityScore
    ) {
      this.swap(index, this.parent(index));
      index = this.parent(index);
    }
  }

  private heapifyDown() {
    let index = 0;
    const length = this.heap.length;

    while (true) {
      let largest = index;
      const left = this.left(index);
      const right = this.right(index);

      if (
        left < length &&
        this.heap[left].priorityScore > this.heap[largest].priorityScore
      ) {
        largest = left;
      }

      if (
        right < length &&
        this.heap[right].priorityScore > this.heap[largest].priorityScore
      ) {
        largest = right;
      }

      if (largest === index) break;

      this.swap(index, largest);
      index = largest;
    }
  }

  size() {
    return this.heap.length;
  }
}