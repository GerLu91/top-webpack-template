const sum = (a, b) => a + b;

test('addiert 1 + 2 zu 3', () => {
  expect(sum(1, 2)).toBe(3);
});