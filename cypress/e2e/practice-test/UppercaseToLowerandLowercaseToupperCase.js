const name = "JwAla Kumar";
let result = "";

for (let ch of name) {
    if (ch >= 'A' && ch <= 'Z') {
        result += ch.toLowerCase();
    } else if (ch >= 'a' && ch <= 'z') {
        result += ch.toUpperCase();
    } else {
        result += ch; // Keep spaces or symbols unchanged
    }
}

console.log(result); // Output: jWaLA kUMAR