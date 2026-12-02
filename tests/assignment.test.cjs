const { test } = require('node:test');
const assert = require('node:assert/strict');
const { digitSum, digitsOnly, validateLogin, validateAddress, normalizeAddress } = require('../src/utils/validation');
const valid = { address: '12 Example Street', landmark: '', pincode: '400001', city: 'Mumbai', state: 'Maharashtra', country: 'India' };
test('valid login, including leading zeros and zero sum', () => {
  for (const [number, sum] of [['1234','10'],['9999','36'],['0123','6'],['0000','0']]) assert.deepEqual(validateLogin(number, sum), {});
  assert.equal(digitSum('9999'), 36);
});
test('invalid login and non-numeric values', () => {
  for (const [number, sum] of [['123','6'],['12345','15'],['12a4','7'],['1234','11'],['1234',''],['1234','1e1'],['0000',''],['','0']]) assert.ok(Object.keys(validateLogin(number, sum)).length);
  assert.equal(digitsOnly('0a12-34', 4), '0123');
});
test('valid address and optional landmark', () => {
  assert.deepEqual(validateAddress(valid), {});
  assert.deepEqual(validateAddress({ ...valid, address: 'a'.repeat(70) }), {});
  assert.deepEqual(validateAddress({ ...valid, landmark: 'Near the park' }), {});
  assert.equal(normalizeAddress({ ...valid, city: ' Mumbai ' }).city, 'Mumbai');
});
test('address length, required fields, pincode and landmark boundaries', () => {
  for (const field of ['address','city','state','country']) assert.ok(validateAddress({ ...valid, [field]: '  ' })[field]);
  assert.ok(validateAddress({ ...valid, address: 'a'.repeat(71) }).address);
  for (const pincode of ['', '12345', '1234567', '12345a']) assert.ok(validateAddress({ ...valid, pincode }).pincode);
  assert.ok(validateAddress({ ...valid, landmark: 'x'.repeat(101) }).landmark);
});
// Set VALIDATION_ONLY=1 to run pure validation tests without npm dependencies.
if (process.env.VALIDATION_ONLY !== '1') {
  const { addressReducer, addAddress, updateAddress, deleteAddress, hydrateAddresses } = require('../src/redux/addressSlice');
  test('Redux CRUD, stable IDs, and unrelated items remain unchanged', () => {
    let state = addressReducer(undefined, { type: 'init' });
    assert.deepEqual(state.items, []);
    state = addressReducer(state, addAddress(valid));
    const id = state.items[0].id;
    assert.ok(id);
    state = addressReducer(state, addAddress({ ...valid, city: 'Thane' }));
    const second = state.items[0];
    assert.notEqual(second.id, id);
    state = addressReducer(state, updateAddress({ id, values: { ...valid, city: 'Pune' } }));
    assert.equal(state.items.find(item => item.id === id).city, 'Pune');
    assert.deepEqual(state.items.find(item => item.id === second.id), second);
    state = addressReducer(state, deleteAddress(id));
    assert.deepEqual(state.items, [second]);
    state = addressReducer(state, deleteAddress(second.id));
    assert.deepEqual(state.items, []);
    state = addressReducer(state, hydrateAddresses([second]));
    assert.deepEqual(state.items, [second]);
  });
}
