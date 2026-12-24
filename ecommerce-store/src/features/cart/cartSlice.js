import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    items: [],
}

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {

        addToCart: (state, {payload: product}) => {
            const existingItem = state.items.find((item) => item.id === product.id)

            if (existingItem) {
                existingItem.quantity += product.quantity ?? 1
            } else {
                state.items.push({...product, quantity: product.quantity ?? 1})
            }
        },


        removeFromCart: (state, {payload: id}) => {
            state.items = state.items.filter((item) => item.id !== id)
        },


        increaseQuantity: (state, {payload: id}) => {
            const item = state.items.find((item) => item.id === id)
            if (item) item.quantity += 1
        },


        decreaseQuantity: (state, {payload: id}) => {
            const item = state.items.find((item) => item.id === id)

            if (item && item.quantity > 1) {
                item.quantity -= 1
            }
        },


    },
})

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
} = cartSlice.actions

export default cartSlice.reducer