const inputString = "mohhaaan";
const charCount = new Map();

// Count frequency of each character
for (const c of inputString) {
  charCount.set(c, (charCount.get(c) || 0) + 1);
}
console.log(charCount);
console.log("Duplicate characters:");
for (const [char, count] of charCount.entries()) {
  if (count > 1) {
    console.log(char +"="+ count);
  }
}



// const str = "jwala kumar".replace(/\s/g,"");
// const charCount = new Map();

// for(const c of str){
//     charCount.set(c,(charCount.get(c) || 0)+1);
// }
// console.log(charCount);

// for(const [char,count] of charCount.entries()){
//     if(count>1){
//         console.log(char+"="+count);
//     }
// }
