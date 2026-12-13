// ბეჭდავს მომხმარებლის პროფილის ბარათს, განახლებულ სტატუსს და ცვლადების ტიპებს

const fullName = "ლუკა კუჭაძე";
const homeCity = "თბილისი";
let currentAge = 21;
let completedLectures = 2;
let isStudent = true;
let favoriteTool = "VS Code";

completedLectures += 1;

console.log("=== პროფილის ბარათი ===");
console.log(`სახელი: ${fullName} | ქალაქი: ${homeCity}`);
console.log(`ასაკი: ${currentAge} | გავლილი ლექციები: ${completedLectures} | სტუდენტი: ${isStudent}`);
console.log(`სამუშაო გარემო: ${favoriteTool}`);

console.log("\n=== ცვლადების ტიპები (typeof) ===");
console.log("fullName:", typeof fullName);
console.log("completedLectures:", typeof completedLectures);
console.log("isStudent:", typeof isStudent);