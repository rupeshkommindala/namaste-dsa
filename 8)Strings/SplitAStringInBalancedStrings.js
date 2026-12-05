// Split a String in Balanced Strings (LC:1221)

// (Way-01) (TC:O(n), SC:O(1))
var balancedStringSplit = function (s) {
  let L = 0;
  let R = 0;
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "L") {
      L++;
    } else {
      R++;
    }
    if (L === R) {
      count++;
      L = 0;
      R = 0;
    }
  }
  return count;
};

let s1 = "RLRRRLLRLL";
let res1 = balancedStringSplit(s1);
console.log(res1);

// (Way-02) (Interview-friendly) (TC:O(n), SC:O(1))
var balancedStringSplit2 = function (s) {
  let count = 0;
  let temp = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "L") {
      temp++;
    } else {
      temp--;
    }
    if (temp === 0) {
      count++;
    }
  }
  return count;
};

let s2 = "RLRRRLLRLL";
let res2 = balancedStringSplit2(s2);
console.log(res2);
