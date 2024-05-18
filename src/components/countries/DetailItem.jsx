import PropTypes from 'prop-types'
import { getCallingCode, getCurrency } from '../../redux/countries/action'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react';

export const DetailItem = ({
    name,
    flags,
    capital,
    region,
    subregion,
    latlng,
    idd,
    currencies
}) => {
    const dispatch = useDispatch();
    const { currency } = useSelector(({ countries }) => countries)
    const { callingcode } = useSelector(({ countries }) => countries)

    const currencyCode = Object.keys(currencies)[0]
    const callingCode = `${idd.root.replace("+", "")}${idd.suffixes[0]}`

    useEffect(() => {
        dispatch(getCurrency(currencyCode))
        dispatch(getCallingCode(callingCode))
    }, [dispatch, name])

    return (
        <div>
            <h1>{name.common}</h1>
            <img src={flags.png} className='border' alt={name.common} />
            <h1>{capital}</h1>
            <h1>{region}</h1>
            <h1>{subregion}</h1>
            {
                latlng.map((item, index) => (
                    <h1 key={index}>{item}</h1>
                ))
            }
            <div className='flex'>
                <h1>{idd.root.replace("+", "")}</h1>
                <h1>{idd.suffixes}</h1>
            </div>
            <div>
                <p>
                    {callingcode.length} country with this calling code
                </p>
                <ol>
                    {
                        callingcode.map((item, index) => (
                            <li key={index}>{item.name}</li>
                        ))
                    }
                </ol>
            </div>

            <h1>{Object.keys(currencies)}</h1>
            <div>
                <p>
                    {currency.length} country with this currency
                </p>
                <ol>
                    {
                        currency.map((item, index) => (
                            <li key={index}>{item.name}</li>
                        ))
                    }
                </ol>
            </div>
        </div>
    )
}

DetailItem.propTypes = {
    name: PropTypes.any,
    flags: PropTypes.any,
    capital: PropTypes.arrayOf(PropTypes.string),
    region: PropTypes.string,
    subregion: PropTypes.string,
    latlng: PropTypes.any,
    idd: PropTypes.any,
    currencies: PropTypes.any
}