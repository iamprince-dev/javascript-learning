
// String Declaration
let gameName = "JavaScript Learning";
let userName = "  prince kumar  ";

console.log("Original String:", gameName);

// 1. length
console.log("Length:", gameName.length);

// 2. toUpperCase()
console.log("Uppercase:", gameName.toUpperCase());

// 3. toLowerCase()
console.log("Lowercase:", gameName.toLowerCase());

// 4. charAt()
console.log("Character at index 0:", gameName.charAt(0));

// 5. at()
console.log("Character at index -1:", gameName.at(-1));

// 6. indexOf()
console.log("Index of Learning:", gameName.indexOf("Learning"));

// 7. lastIndexOf()
let text = "Hello World Hello";
console.log("Last index of Hello:", text.lastIndexOf("Hello"));

// 8. includes()
console.log("Includes Java:", gameName.includes("Java"));

// 9. startsWith()
console.log("Starts with Java:", gameName.startsWith("Java"));

// 10. endsWith()
console.log("Ends with Learning:", gameName.endsWith("Learning"));

// 11. slice()
console.log("Slice:", gameName.slice(0, 10));

// 12. substring()
console.log("Substring:", gameName.substring(0, 10));

// 13. replace()
console.log("Replace:", gameName.replace("JavaScript", "Java"));

// 14. replaceAll()
let sentence = "Java is good. Java is easy.";
console.log("Replace All:", sentence.replaceAll("Java", "JavaScript"));

// 15. trim()
console.log("Trim:", userName.trim());

// 16. trimStart()
console.log("Trim Start:", userName.trimStart());

// 17. trimEnd()
console.log("Trim End:", userName.trimEnd());

// 18. concat()
let firstName = "Prince";
let lastName = "Kumar";
console.log("Concat:", firstName.concat(" ", lastName));

// 19. repeat()
console.log("Repeat:", "Hello ".repeat(3));

// 20. split()
let language = "Java,Python,JavaScript";
console.log("Split:", language.split(","));

// 21. padStart()
let number = "5";
console.log("Pad Start:", number.padStart(3, "0"));

// 22. padEnd()
console.log("Pad End:", number.padEnd(3, "0"));

// 23. charCodeAt()
console.log("ASCII/Character Code:", gameName.charCodeAt(0));

// 24. String()
let age = 22;
console.log("Convert to String:", String(age));
console.log("Type:", typeof String(age));

// 25. toString()
let marks = 95;
console.log("To String:", marks.toString());
