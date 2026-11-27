'use strict';

const compose = (...fns) => {
    const errorHandlers = [];
    const f = (x) => {
        try {
            return fns.reduceRight((result, fn) => fn(result), x);
        } catch (error) {
            for (const handler of errorHandlers) {
                handler(error);
            }
            return undefined;
        }
    };
    f.on = (event, handler) => {
        if (event === 'error') {
            errorHandlers.push(handler);
        }
        return f;
    };
    return f;
};

const inc = x => x + 1;
const twice = x => x * 2;
const cube = x => x ** 3;
const f1 = compose(cube, twice, inc);
console.log(f1(5));

const fail = x => {
    throw new Error('Something went wrong');
};
const f2 = compose(inc, fail, cube);
f2.on('error', error => {
    console.log(error.message);
});
console.log(f2(5));
module.exports = { compose };
