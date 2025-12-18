import { configureStore } from '@reduxjs/toolkit';
import ProductReducer from './productSlice'
import CartReducer from './cartSlice'
import authReducer from "./authSlice"



export const store =configureStore({
    reducer:{
        products:ProductReducer,
        cart:CartReducer,
        auth:authReducer,
    },
});