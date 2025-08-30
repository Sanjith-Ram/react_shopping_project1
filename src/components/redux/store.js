import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./slices/CartSlice";

const store = configureStore((store)=>{
    reducer:{
        return store.cartSlice.reducer
    }
})

export default store