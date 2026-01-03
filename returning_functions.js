const array = [0, 1, 2, 3, 4];
const decrement = (x) => () => --x;
const addsTwo = (x) => () => x + 2;
const sub = (x) => (y) => y - x;

const result1 = array.map(decrement).map((x, index) => x(index));

const result2 = array.map(decrement).filter((x, index) => x(index) > 0);

const result3 = array.map(decrement)
  .filter((x, index) => x(index) > 0)
  .map((x) => x());

const result4 = array.map(addsTwo).map((x, index) => x(index));

const result5 = array.map(addsTwo)
  .map((x, index) => x(index))
  .map(decrement)
  .map((x, index) => x(index));

const result6 = array.map(sub).map((x, index) => x(index));

const result7 = array.map(sub).filter((x, i) => x(i) > i);

const result8 = array.map((x) => addsTwo(x));

console.log(`
  Result1 : ${result1}
  Result2 : ${result2}
  Result3 : ${result3}
  Result4 : ${result4}
  Result5 : ${result5}
  Result6 : ${result6}
  Result7 : ${result7}
  Result8 : ${result8}
  `);
