let arr =[3,56,2,8,65,4,100];
let first = -Infinity;
let second = -Infinity;

for(let num of arr){
    if(num>first){
        second = first;
        first =num;
    } else if( num > second && num !== first){
        second = num;
    }
}
console.log(second);