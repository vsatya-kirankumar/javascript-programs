class ListNode {
  constructor(val, next) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }

  addNode(val, next) {
    const node = new ListNode(val, next);
    console.log(node);
  }
}

function rotateRight(head, k) {
  /* const val = head[0];
  const next = head.slice(1,head.length);
  addNode(val,next); */
  let value;
  let nextVal;
  let newHead = [...head];

  for (let i = 0; i < k; i++) {
    value = newHead[newHead.length - 1];
    nextVal = newHead.slice(0, newHead.length - 1);
    addNode(value, nextVal);
    newHead = [value, ...nextVal];
  }
}

rotateRight([1, 2, 3, 4, 5], 4);
