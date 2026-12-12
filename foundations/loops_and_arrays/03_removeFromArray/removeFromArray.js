const removeFromArray = function(array, ...numbersToRemove) {
    return array.filter((item) => { return !numbersToRemove.includes(item); })
};

// Do not edit below this line
module.exports = removeFromArray;
