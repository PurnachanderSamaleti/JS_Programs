let array = [1, 2, 3, 2, 4, 2];
let UniqueArray = [...new Set(array)];    // Using Set to remove duplicates and spread operator to convert back to array
console.log(UniqueArray);
