// WAP to move all the even numbers to the left and odd to right?
// int arr []={9,6,3,8,7,4,1,10};
// Output- {6,8,4,10,9,3,7,1} 

let arr =[9,6,3,8,7,4,1,10];
let left = 0;
let right = arr.length - 1;
while(left<right){
    if(arr[left] % 2 ===0){
        left++;
    }else if (arr[right] % 2 !==0){
        right--
    } else {
        [arr[left],arr[right]] = [arr[right],arr[left]];
        left++;
        right--;
    }
}
console.log(arr)