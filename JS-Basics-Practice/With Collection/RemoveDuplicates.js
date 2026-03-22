let arr = [1, 2, 3, 2, 4, 3];
let unique = [];
for (let i = 0; i < arr.length; i++) {
  if (!unique.includes(arr[i])) unique.push(arr[i]);           // Check if the element is not already in the unique array
}
console.log("Array without duplicates:", unique);
