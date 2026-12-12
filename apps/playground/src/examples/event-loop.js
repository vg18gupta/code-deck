// Predict the order, then press Run.
console.log('1: sync')

setTimeout(() => console.log('5: timeout'), 0)

Promise.resolve().then(() => console.log('3: promise'))

queueMicrotask(() => console.log('4: microtask'))

console.log('2: sync')
