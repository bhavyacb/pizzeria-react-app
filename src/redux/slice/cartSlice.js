import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems: []
};

const cartSlice = createSlice({
    name: 'cart',
    initialState: initialState,
    reducers: {
        addToCart: (state, action) => {
            let cartItem = {
                ...action.payload,
                quantity: 1
            };
            console.log(state.cartItems);
            console.log(action.payload);
            console.log(cartItem);
        
            let existingCartItem = state.cartItems.find(item => item.id === cartItem.id);
            console.log(existingCartItem);
            if(existingCartItem) {
                existingCartItem.quantity++;
            }
            else {
                state.cartItems.push(cartItem);
            }
        },
        removeFromCart: (state, action) => {
            let existingCartItem = state.cartItems.find(item => item.id === action.payload);
            if(existingCartItem.quantity > 1) {
                existingCartItem.quantity--;
            }
            else {
                state.cartItems = state.cartItems.filter(item => item.id !== action.payload);
            }
        }
    }
})

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;