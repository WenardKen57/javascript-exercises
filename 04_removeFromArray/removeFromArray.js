const removeFromArray = function(numbers, ...itemToRemove) {
  const toRemove = new Set(itemToRemove)
  const removed = numbers.filter(item => !toRemove.has(item)) 

  return removed;
};

// Do not edit below this line
module.exports = removeFromArray;
