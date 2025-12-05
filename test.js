const test = require('node:test');
const assert = require('assert');

const rotate = require('./rotate');

test("rotate1RightWhenInput99Expect0", () => {
    const input = rotate(99, 'R', 1);
    assert.strictEqual(input, 0);
});

test("rotate1LeftWhenInput99Expect98", () => {
    const input = rotate(99, 'L', 1);
    assert.strictEqual(input, 98);
});

test("rotate1LeftWhenInput0Expect99", () => {
    const input = rotate(0, 'L', 1);
    assert.strictEqual(input, 99);
});

test("rotate1RightWhenInput0Expect1", () => {
    const input = rotate(0, 'R', 1);
    assert.strictEqual(input, 1);
});

test("rotate101LeftWhenInput0Expect99", () => {
    const input = rotate(0, 'L', 101);
    assert.strictEqual(input, 99);
});

test("rotate101RightWhenInput0Expect1", () => {
    const input = rotate(0, 'R', 101);
    assert.strictEqual(input, 1);
});

test("rotate501LeftWhenInput0Expect99", () => {
    const input = rotate(0, 'L', 501);
    assert.strictEqual(input, 99);
});

test("rotate501RightWhenInput0Expect1", () => {
    const input = rotate(0, 'R', 501);
    assert.strictEqual(input, 1);
});