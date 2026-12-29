const permutations = function (array) {
  if (array.length === 0) return [[]];
  if (array.length === 1) return [array];

  const returnList = [];
  for (const num of array) {
    const remaining = array.filter((n) => n !== num);
    const smallerPerms = permutations(remaining);

    for (const perm of smallerPerms) {
      returnList.push([num, ...perm]);
    }
  }
  return returnList;
};

// Do not edit below this line
module.exports = permutations;
