import { configureStore } from "@reduxjs/toolkit";
import { countriesReducer } from "./countries/reducer"

const store = configureStore({
    reducer: {
        countries: countriesReducer,
    }
})

export default store;