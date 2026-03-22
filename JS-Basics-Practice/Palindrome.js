let name = "Racecar";
let reversedName = name.split("").reverse().join("");
if (name == reversedName) {
  console.log("It is a Palindrome");
} else {
  console.log("It is not a Palindrome");
}
