import { countriesAPI } from '../../api/countries.js'
import { types } from '../types.js';

export const getSuggestionContry = (name) => async (dispatch) => {
    try {
        const countries = await countriesAPI.getNameCountries(name);
        dispatch({
            type: types.GET_NAME_COUNTRIES,
            payload: {
                countries: countries
            }
        })
    } catch(error) {
        dispatch({
            type: types.GET_NAME_COUNTRIES,
            payload: {
                countries: []
            }
        })
    }
}

export const getCountryData = (name) => async (dispatch) => {
    try {
        const country = await countriesAPI.getFullNameCountry(name);
        dispatch({
            type: types.GET_FULLNAME_COUNTRY,
            payload: {
                country
            }
        })
    } catch(error) {
        // alert(error.message)
        dispatch({
            type: types.GET_NAME_COUNTRIES,
            payload: {
                country: []
            }
        })
    }
}

export const getCurrency = (code) => async (dispatch) => {
    try {
        const currency = await countriesAPI.getCurrency(code);
        dispatch({
            type: types.GET_CURRENCY,
            payload: {
                currency
            }
        })
    } catch(error) {
        // alert(error.message)
        dispatch({
            type: types.GET_NAME_COUNTRIES,
            payload: {
                currency: []
            }
        })
    }
}

export const getCallingCode = (code) => async (dispatch) => {
    try {
        const callingcode = await countriesAPI.getCallingCode(code);
        dispatch({
            type: types.GET_CALLING_CODE,
            payload: {
                callingcode
            }
        })
    } catch(error) {
        // alert(error.message)
        dispatch({
            type: types.GET_NAME_COUNTRIES,
            payload: {
                callingcode: []
            }
        })
    }
}