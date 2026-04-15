const arr = [1, 0, 2, 0, 3, 0, 4, 5];
const result = new Array(arr.length).fill(0); // Default all values to 0
let index = arr.length - 1;

// Fill from the end with non-zero values
for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
        result[index] = arr[i];
        index--;
    }
}

console.log("After moving zeros to start:", result);
