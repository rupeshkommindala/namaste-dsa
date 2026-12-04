// Print from N to 1 using Recursion

// (TC:O(n), SC:O(n) Recursion stack)
function printFromNto1(n) {
  if (n === 0) {
    return;
  }
  console.log(n);
  n--;
  printFromNto1(n);
}

printFromNto1(10);
