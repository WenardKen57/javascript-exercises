const sumAll = function(x, y) {

  if (x < 0 || y < 0) return "ERROR";
  if (!Number.isInteger(x) || !Number.isInteger(y)) return "ERROR";

  let sum = 0;

  if (x > y) {

    sum = y;

    for (let i = y + 1; i <= x; i++) {
      sum+=i; 
    }

  } else {

    sum = x;

    for (let i = x + 1; i <= y; i++) {
      sum+=i; 
    }
  }

  return sum;
};




// Do not edit below this line
module.exports = sumAll;
