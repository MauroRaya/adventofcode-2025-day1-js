const fs = require('fs');
const readline = require('readline');

const rotate = require('./rotate');

async function main() {
    const readStream = fs.createReadStream('rotations.txt', { highWaterMark: 6 });
    const rl = readline.createInterface({ input: readStream });

    var input = 50;
    var password = 0;

    for await (const rotation of rl) {
        const direction = rotation[0];
        const distance = parseInt(rotation.slice(1));

        input = rotate(input, direction, distance);

        if (input === 0) password++;

        console.log(
            `Rotation: ${rotation}, ` +
            `Direction: ${direction}, ` +
            `Distance: ${distance}, ` + 
            `New Input: ${input}, ` +
            `Password Count: ${password}`
        );
    }
}

main();