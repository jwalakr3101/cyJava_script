let number = 153; // You can change this
let original = number;
let result = 0;

while (number > 0) {
    let digit = number % 10;
    result += digit * digit * digit; // cube
    number = Math.floor(number / 10);
}

if (result === original) {
    console.log(original + " is an Armstrong number");
} else {
    console.log(original + " is not an Armstrong number");
}
