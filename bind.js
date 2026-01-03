const includes = [].includes.bind("aeiouAEIOU");
includes("e"); //true

const appendIndex = (x) => [].reduce.bind(x)((acc, v, i) => acc + i + v, "");
appendIndex("abcd"); //"0a1b2c3d"

const powerOfTen = Math.pow.bind(null, 10);
powerOfTen(2); //100
