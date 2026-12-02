const EMPTY_ADDRESS = { address: '', landmark: '', pincode: '', city: '', state: '', country: '' };
const digitsOnly = (value, max) => String(value).replace(/[^0-9]/g, '').slice(0, max);
const digitSum = value => [...value].reduce((total, digit) => total + Number(digit), 0);
function validateLogin(number, sum) {
  const errors = {};
  if (!/^[0-9]{4}$/.test(number)) errors.number = 'Enter exactly four digits.';
  if (!/^[0-9]+$/.test(sum)) errors.sum = 'Enter the sum of the four digits.';
  else if (!errors.number && Number(sum) !== digitSum(number)) errors.sum = 'The sum is incorrect. Please try again.';
  return errors;
}
function normalizeAddress(values) {
  return Object.fromEntries(Object.keys(EMPTY_ADDRESS).map(key => [key, String(values[key] ?? '').trim()]));
}
function validateAddress(values) {
  const clean = normalizeAddress(values);
  const errors = {};
  if (!clean.address) errors.address = 'Enter your address.';
  else if (String(values.address).length > 70) errors.address = 'Use 70 characters or fewer.';
  if (String(values.landmark ?? '').length > 100) errors.landmark = 'Use 100 characters or fewer.';
  if (!/^[0-9]{6}$/.test(clean.pincode)) errors.pincode = 'Enter exactly six digits.';
  for (const key of ['city', 'state', 'country']) {
    if (!clean[key]) errors[key] = `Enter your ${key}.`;
  }
  return errors;
}
module.exports = { EMPTY_ADDRESS, digitsOnly, digitSum, validateLogin, validateAddress, normalizeAddress };
