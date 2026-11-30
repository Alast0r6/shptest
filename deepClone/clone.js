function deepClone(obj, seen = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (seen.has(obj)) {
    return seen.get(obj);
  }

  if (obj instanceof Date) {
    return new Date(obj);
  }

  if (obj instanceof Map) {
    const copy = new Map();
    seen.set(obj, copy);
    obj.forEach((value, key) => {
      copy.set(deepClone(key, seen), deepClone(value, seen));
    });
    return copy;
  }

  if (obj instanceof Set) {
    const copy = new Set();
    seen.set(obj, copy);
    obj.forEach(value => {
      copy.add(deepClone(value, seen));
    });
    return copy;
  }

  const copy = Array.isArray(obj)
    ? []
    : Object.create(Object.getPrototypeOf(obj));
  seen.set(obj, copy);

  for (const key of Reflect.ownKeys(obj)) {
    copy[key] = deepClone(obj[key], seen);
  }

  return copy;
}

class User {
  constructor(name) { this.name = name; }
  hello() { return 'Привет, ' + this.name; }
}

const sym = Symbol('id');
const original = new User('Анна');
original.tags = ['a', { deep: true }];
original.date = new Date();
original.map = new Map([['k', { x: 1 }]]);
original.set = new Set([1, 2]);
original.fn = () => 42;
original[sym] = 'secret';
original.self = original;

const copy = deepClone(original);

console.log('\n--- Оригинал ---');
console.dir(original, { depth: null });

console.log('\n--- Копия ---');
console.dir(copy, { depth: null });