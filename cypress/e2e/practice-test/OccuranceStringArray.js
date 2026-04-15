
const input = "jwwala";
const filterChars = ['a', 'j'];

// Count characters using a Map (or plain object)
const characterCount = new Map();

for (const c of input) {
  characterCount.set(c, (characterCount.get(c) || 0) + 1);
}

// Output only filtered characters
for (const c of filterChars) {
  const count = characterCount.get(c) || 0;
  console.log(`${c} = ${count}`);
}
