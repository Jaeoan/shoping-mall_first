// src/store.js
import { configureStore, createSlice } from '@reduxjs/toolkit';

// 1) user slice
const user = createSlice({
  name: 'user',
  initialState: { name: 'kim', age: 20 },
  reducers: {
    // 이름 변경 (payload: 새 이름 문자열)
    changeName(state, action) {
      state.name = action.payload;
    },
    // 나이 +1
    increase(state) {
      state.age += 1;
    },
  },
});
export const { changeName, increase } = user.actions;

// 2) stock slice
const stock = createSlice({
  name: 'stock',
  initialState: [10, 11, 12],
  reducers: {},
});

// 3) cart slice
const cart = createSlice({
  name: 'cart',
  initialState: [
    { id: 0, name: 'White and Black', count: 2 },
    { id: 2, name: 'Grey Yordan', count: 1 },
  ],
  reducers: {
    // 수량 +1 (payload: 상품 id)
    incrementCount(state, action) {
      const id = action.payload;
      const item = state.find((it) => it.id === id);
      if (item) item.count += 1;
    },
    additem(state,action){
      state.push(action.payload)
    }
    // 필요시 감소/삭제도 추가 가능
    // decrementCount(state, action) { ... }
    // removeItem(state, action) { ... }
  },
});

export const { incrementCount,additem } = cart.actions;

// 4) store
const store = configureStore({
  reducer: {
    user: user.reducer,
    stock: stock.reducer,
    cart: cart.reducer,
  },
});

export default store;
