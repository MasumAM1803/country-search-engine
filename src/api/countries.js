const BASE_URL = 'https://restcountries.com';

export const countriesAPI = {

    getNameCountries: async(name) => {
        if (name === null || name ==='' ) {
            throw new Error("The Name is Empty")
        }
        const response = await fetch(`${BASE_URL}/v3.1/name/${name}`)

        const { status, statusText } = response;
        
        if (status !== 200) {
            throw new Error(statusText)
        }

        const datas = await response.json();
        const length = datas.length
        
        const data = length > 5 ? datas.slice(0, 5) : datas
        
        return data;
    },

    getFullNameCountry: async(name) => {
        if (name === null || name ==='' ) {
            throw new Error("The Name is Empty")
        }
        const response = await fetch(`${BASE_URL}/v3.1/name/${name}?fullText=true`)

        const { status, statusText } = response;
        if (status !== 200) {
            throw new Error(statusText)
        }

        const data = await response.json();
        
        return data;
    },

    getCurrency: async(code) => {
        const response = await fetch(`${BASE_URL}/v2/currency/${code}`)

        const { status, statusText } = response;
        if (status !== 200) {
            throw new Error(statusText)
        }

        const data = await response.json();
        
        return data;
    },

    getCallingCode: async(code) => {
        const response = await fetch(`${BASE_URL}/v2/callingcode/${code}`)

        const { status, statusText } = response;
        if (status !== 200) {
            throw new Error(statusText)
        }

        const data = await response.json();
        
        return data;
    }
}