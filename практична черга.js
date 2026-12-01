class ArrayQueue {
  constructor(capacity = 13) {
    this.items = new Array(capacity);
    this.capacity = capacity;
    this.head = 0;
    this.tail = 0;
  }

  isEmpty() {
    return this.head === this.tail;
  }

  enqueue(element) {
    if (this.tail === this.capacity) {
      console.log("Помилка: Черга переповнена!");
      return;
    }
    this.items[this.tail] = element;
    this.tail++;
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log("Черга порожня, нічого видаляти.");
      return null;
    }
    const removedElement = this.items[this.head];
    this.items[this.head] = undefined;
    this.head++;
    return removedElement;
  }

  size() {
    return this.tail - this.head;
  }

  print() {
    if (this.isEmpty()) {
      console.log("Черга порожня: []");
      return;
    }
    const currentElements = [];
    for (let i = this.head; i < this.tail; i++) {
      currentElements.push(this.items[i]);
    }
    console.log(
      `Елементи черги (Head=${this.head}, Tail=${this.tail}):`,
      currentElements.join(" -> ")
    );
  }
}

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedQueue {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  isEmpty() {
    return this.length === 0;
  }

  enqueue(data) {
    const newNode = new Node(data);

    if (this.isEmpty()) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
  }

  dequeue() {
    if (this.isEmpty()) {
      console.log("Черга порожня, нічого видаляти.");
      return null;
    }

    const removedData = this.head.data;
    this.head = this.head.next;
    this.length--;

    if (this.isEmpty()) {
      this.tail = null;
    }

    return removedData;
  }

  size() {
    return this.length;
  }

  print() {
    if (this.isEmpty()) {
      console.log("Черга порожня: null");
      return;
    }

    let current = this.head;
    const elements = [];
    while (current !== null) {
      elements.push(current.data);
      current = current.next;
    }
    console.log("Елементи черги:", elements.join(" -> ") + " -> null");
  }
}

console.log("=== 1. ЧЕРГА НА ОСНОВІ МАСИВУ ===");
const arrQueue = new ArrayQueue(13);

arrQueue.enqueue(6);
arrQueue.enqueue(4);
arrQueue.enqueue(6);
arrQueue.enqueue(2);
arrQueue.enqueue(7);

arrQueue.print();
console.log("Кількість елементів:", arrQueue.size());

console.log("Видалено елемент:", arrQueue.dequeue());
console.log("Видалено елемент:", arrQueue.dequeue());

arrQueue.print();
console.log("Кількість елементів після видалення:", arrQueue.size());

console.log("\n=== 2. ЧЕРГА НА ОСНОВІ ВУЗЛІВ (NODES) ===");
const nodeQueue = new LinkedQueue();

nodeQueue.enqueue(12);
nodeQueue.enqueue(25);
nodeQueue.enqueue(8);

nodeQueue.print();
console.log("Кількість елементів:", nodeQueue.size());

console.log("Видалено елемент:", nodeQueue.dequeue());
nodeQueue.print();
console.log("Кількість елементів після видалення:", nodeQueue.size());