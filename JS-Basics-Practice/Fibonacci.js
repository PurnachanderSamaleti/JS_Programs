let n = 7;
a = 0;
b = 1;
for (let i = 0; i < n; i++) {
  console.log(a);
  [a, b] = [b, a + b];
}

console.log("___________________________________________");
let num = 6;
a = 1;
b = 2;
for (let i = 0; i < num; i++) {
  console.log(a);
  [a, b] = [b, a + b];
}
