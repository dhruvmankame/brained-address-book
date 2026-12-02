const { createSlice, nanoid } = require('@reduxjs/toolkit');
const { normalizeAddress } = require('../utils/validation');
const slice = createSlice({
  name: 'addresses', initialState: { items: [] },
  reducers: {
    hydrateAddresses(state, action) { state.items = action.payload; },
    addAddress: {
      prepare(values) { return { payload: { ...normalizeAddress(values), id: nanoid() } }; },
      reducer(state, action) { state.items.unshift(action.payload); },
    },
    updateAddress(state, action) {
      const { id, values } = action.payload;
      const index = state.items.findIndex(item => item.id === id);
      if (index !== -1) state.items[index] = { ...normalizeAddress(values), id };
    },
    deleteAddress(state, action) { state.items = state.items.filter(item => item.id !== action.payload); },
  },
});
module.exports = { addressReducer: slice.reducer, ...slice.actions };
