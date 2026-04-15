const str = ["pen", "pen", "pencil", "pencil"];
const target ="pen";
let count =0;
for(let s of str){
    if(str.includes(target)){
        count++;
    }
}
console.log(count)