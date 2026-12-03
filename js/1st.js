function voshrike(number) {
  let sum = 0;
  for (const num of number) {
    sum = sum + num;
  }
  return sum;
}
const array = [2, 3, 4, 5, 6, 7, 8, 9];
const result = voshrike(array);
console.log(result);
