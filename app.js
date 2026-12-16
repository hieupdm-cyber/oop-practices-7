// Exercise 1
const myColor = ["Red", "Green", "White", "Black"];
console.log(myColor.join("-"));

// Exercise 2
const numbers = "025468";
const digits = numbers.split("");
const result = [];

for (let i = 0; i < digits.length; i++) {
  result.push(digits[i]);

  const current = Number(digits[i]);
  const next = Number(digits[i + 1]);

  if (i < digits.length - 1 && current % 2 === 0 && next % 2 === 0) {
    result.push("-");
  }
}
console.log(result.join(""));

// Exercise 3
const inputSentence = "The Quick Brown Fox";
const words = inputSentence.split(" ");
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
let ouputSentence = [];
console.log(words);
for (let word = 0; word < words.length; word++) {
    const output = [];
    const characters = words[word].split("");
    console.log(characters);
    for (char = 0; char < characters.length; char++) {
        if (UPPER.indexOf(characters[char]) !== -1) {
            output.push(characters[char].toLowerCase());
        } else if (LOWER.indexOf(characters[char]) !== -1) {
            output.push(characters[char].toUpperCase());
        } else {
            output.push(characters[char]);
        }
    }
    ouputSentence.push(output.join(""));
}
console.log(ouputSentence.join(" "));
