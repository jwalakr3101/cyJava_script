let str = "ajF123^8*^$%klLL,o";

let xcptAlpha1 = str.replace(/[a-zA-Z]/g, "");

console.log(xcptAlpha1);
// Remove everything except alphabets (a-z, A-Z)
let onlyAlpha = str.replace(/[^a-zA-Z]/g, "");
console.log(onlyAlpha);
