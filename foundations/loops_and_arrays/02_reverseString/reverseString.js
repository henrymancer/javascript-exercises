const reverseString = function(input) {
    if (input.length == 0) {
        return '';
    }
    let lastIndex = input.length - 1;
    return input.charAt(lastIndex) + reverseString(input.slice(0, lastIndex));
};

// Do not edit below this line
module.exports = reverseString;
