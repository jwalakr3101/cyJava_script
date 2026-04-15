let str = "ajF123^8*^$%klLL,o";
let sum = 0;

for (let c of str) {
  if (!isNaN(c) && c >= '0' && c <= '9') {  // check if it's a digit
    sum += Number(c);
  }
}

console.log(sum);
