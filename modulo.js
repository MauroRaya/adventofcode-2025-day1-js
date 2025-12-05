/**
 * @param {number} x 
 * @param {number} y 
 */
function modulo(x, y) {
    return ((x % y) + y) % y;
}

module.exports = modulo;