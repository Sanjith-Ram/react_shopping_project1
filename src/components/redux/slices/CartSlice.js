import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name:'cartSlice',
    initialState:{
        cartQuantity:0,
        cartProducts:[]
    },
    reducers:{
        addToCart:(state,data)=>{
            state.cartQuantity++;
            const newProduct = data.payload;
        },
        deleteFromCart:(state,data)=>{

        }
    }
})

export default cartSlice