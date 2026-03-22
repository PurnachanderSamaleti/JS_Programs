let arr = [1, 2, 3, 4, 5];
let reversed = [];
for (let i = arr.length - 1; i >= 0; i--) {             // Start from the last element and move backwards
  reversed.push(arr[i]);
}
console.log("Reversed Array:", reversed);
