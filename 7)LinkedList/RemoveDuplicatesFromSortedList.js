// Remove Duplicates from Sorted List (LC:83)

// Optimized Solution (TC:O(n), SC:O(1))
var deleteDuplicates = function (head) {
  let curr = head;
  
  while (curr && curr.next) {
    if (curr.val === curr.next.val) {
      curr.next = curr.next.next;
    } else {
      curr = curr.next;
    }
  }
  return head;
};
