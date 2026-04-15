const str = "I I am jwala jwala";
const countWord = new Map();
for(const s of str.split(" ")){
    countWord.set(s,(countWord.get(s) || 0)+1);
}
console.log(countWord);
let result = "";
for(const[word] of countWord){
    result += word+" ";
}
console.log(result);