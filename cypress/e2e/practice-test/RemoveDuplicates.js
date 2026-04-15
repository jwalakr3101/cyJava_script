const str = "jwala kumar".replace(/\s/g,"");
const charCount = new Map();
for(const c of str){
    charCount.set(c,(charCount.get(c) || 0)+1);
}
console.log(charCount);

let result ='';
for(const [char] of charCount){
    result += char;
}
console.log(result);