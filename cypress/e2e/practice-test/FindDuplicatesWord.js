const str = "I I am jwala jwala";
const countWord = new Map();
for(const s of str.split(" ")){
    countWord.set(s,(countWord.get(s) || 0)+1);
}
console.log(countWord);

for(const[word,count] of countWord){
    if(count>1){
        console.log(word+ "=" +count);
    }
}