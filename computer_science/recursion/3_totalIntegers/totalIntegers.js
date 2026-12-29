const totalIntegers = function (value) {
  if (typeof value !== "object" || value === null) return undefined;

  return Object.values(value).reduce((sum, element) => {
    if (Number.isInteger(element)) {
      return sum + 1;
    }
    if (typeof element === "object" && element !== null) {
      return (
        sum + totalIntegers(element) /* how many integers are inside element? */
      );
    }
    return sum; // anything else: count stays the same
  }, 0);
};

// Do not edit below this line
module.exports = totalIntegers;
