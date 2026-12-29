const contains = function (object, targetValue) {
  for (let value of Object.values(object)) {
    if (Object.values(object).includes(targetValue)) {
      return true;
    } else if (typeof value === "object" && value !== null) {
      if (contains(value, targetValue) === true) {
        return true;
      }
    }
  }
  return false;
};

// Do not edit below this line
module.exports = contains;
