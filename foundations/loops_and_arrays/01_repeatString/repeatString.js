const repeatString = function(string, count) {
    if (count < 0) {
        return 'ERROR';
    }
    if (count == 0) {
        return '';
    }
    return string + repeatString(string, count - 1);
};

// Do not edit below this line
module.exports = repeatString;
