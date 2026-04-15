let arr =[3,56,2,8,65,4,10];
let largest = arr[0];
for(let i of arr){
    if(i>largest){
    largest = i;
    }
}
console.log(largest)