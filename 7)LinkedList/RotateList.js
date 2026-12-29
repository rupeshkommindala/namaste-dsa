// Rotate List (LC:61)

// Optimized Solution (TC:O(n), SC:O(1))
var rotateRight = function (head, k) {
  if (!head || !head.next) {
    return head;
  }
  
  let length = 0;
  let curr = head;
  while (curr) {
    length++;
    curr = curr.next;
  }
  k = k % length;
  let first = head;
  for (let i = 0; i < k; i++) {
    first = first.next;
  }
  let second = head;
  while (first.next) {
    first = first.next;
    second = second.next;
  }
  first.next = head;
  let newHead = second.next;
  second.next = null;
  return newHead;
};
