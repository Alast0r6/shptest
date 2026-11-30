function isValid(s) {
  if (s.length % 2 !== 0) {
    return false;
  }

  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{',
  };

  const stack = [];

  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else {
      if (stack.pop() !== pairs[ch]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}


const tests = [
  ['', true],
  ['()', true],
  ['()[]{}', true],
  ['(]', false],
  ['([)]', false],
  ['{[]}', true],
  ['(', false],
  [')', false],
  ['((()))', true],
  ['(()', false],
  ['{[()()]}', true],
];

for (const [input, expected] of tests) {
  const result = isValid(input);
  const mark = result === expected ? '✓' : '✗';
  console.log(mark, JSON.stringify(input), '->', result);
}