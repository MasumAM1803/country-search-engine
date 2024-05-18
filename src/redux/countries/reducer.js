import { types } from "../types";

const initialState = {
    countries: [],
    country: [],
    currency: [],
    callingcode: []
}

export const countriesReducer = (state = initialState, action = {}) => {
    switch(action.type) {
        case types.GET_NAME_COUNTRIES: 
            return {
                ...state,
                countries: action.payload.countries,
            }
        case types.GET_FULLNAME_COUNTRY: 
            return {
                ...state,
                country: action.payload.country,
            }
        case types.GET_CURRENCY: 
            return {
                ...state,
                currency: action.payload.currency,
            }
        case types.GET_CALLING_CODE: 
            return {
                ...state,
                callingcode: action.payload.callingcode,
            }
        default:
            return state 
    }
}