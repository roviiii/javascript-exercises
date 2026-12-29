const factorial = function (number) {
  if (!Number.isInteger(number) || number < 0) return undefined;

  if (number === 0) {
    return 1;
  }

  const num = number - 1;
  const product = factorial(num) * number;

  return product;
};

// Do not edit below this line
module.exports = factorial;
