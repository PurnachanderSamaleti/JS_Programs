let arr = [5, 2, 8, 1, 9];
let max = arr[0];
let min = arr[0];
for (let num of arr) {
  if (num > max) max = num;
  if (num < min) min = num;
}
console.log("Max:", max, ", Min:", min);
