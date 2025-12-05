const modulo = require("./modulo");

/**
 * @param {number} input 
 * @param {string} direction
 * @param {number} distance 
 * @returns 
 */
function rotate(input, direction, distance) {
    return direction === 'L'
        ? modulo(input - distance, 100)
        : modulo(input + distance, 100);
}

module.exports = rotate;