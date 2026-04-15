const inputString = "mohhaaan";
const charCount = new Map();

// Count frequency of each character
for (const c of inputString) {
  charCount.set(c, (charCount.get(c) || 0) + 1);
}
console.log(charCount);
let result="";
for(let[char,count] of charCount.entries()){
    result += char + count
}
console.log(result)