import PropTypes from 'prop-types';
import { getCallingCode, getCurrency } from '../../redux/countries/action';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Badge, Card, Popover } from 'flowbite-react';
import globeImage from '../../assets/globe.svg';


export const DetailItem = ({
    name,
    flags,
    altSpellings,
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
        <div className='mt-3'>
            <div id='top-content' className='mb-4'>
                <div id='title' className='flex items-center gap-3'>
                    <h1 className='top-content__title'>{name.common}</h1>
                    <img src={flags.png} className='border max-w-[46px] h-fit' alt={name.common} />
                </div>
                <ol className='flex items-center gap-3 text-left'>
                    {
                        altSpellings.map((item, index) => (
                            <li key={index}>
                                <Badge className='rounded-lg bg-[#8DD4CC] text-white'>{item}</Badge>
                            </li>
                        ))
                    }
                </ol>
            </div>
            <div id='center-content' className='my-2'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-5'>
                    <Card className='text-left max-h-fit border-opacity-30'>
                        <div className='flex items-center justify-between'>
                            <div id='card-content' className='max-w-[50%] md:max-w-[60%]'>
                                <h2 className='text-[18px] font-semibold'>LatLong</h2>
                                <div className='flex'>
                                    <h1 className='top-content__title text-[#8362F2] overflow-auto'>{ JSON.stringify(latlng).replace(/[[\]]/g, "") }</h1>
                                </div>
                            </div>
                            <div className={`bg-[url('${globeImage}')] bg-center bg-no-repeat h-[60px] w-[100px] flex items-center`} >
                                <img src={globeImage} className='w-[204px] object-cover' alt="globe" />
                            </div>
                        </div>
                    </Card>
                    <Card className='text-left max-h-fit border-opacity-30'>
                        <ol>
                            <li>Capital: <span className='font-semibold'>{capital}</span></li>
                            <li>Region: <span className='font-semibold'>{region}</span></li>
                            <li>Subregion: <span className='font-semibold'>{subregion}</span></li>
                        </ol>
                    </Card>
                </div>
            </div>
            <div id='bottom-content'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-x-7 gap-y-5 mt-8'>
                    <div className='text-left'>
                        <h2 className='text-[18px] font-semibold'>Calling Code</h2>
                        <div className='flex text-[48px] font-[700] text-[#8362F2]'>
                            <h2>{idd.root.replace("+", "")}</h2>
                            <h2>
                                {
                                    idd.suffixes.length > 1 ?
                                    <ol className='grid grid-cols-2 md:grid-cols-3 gap-4'>
                                        {
                                            idd.suffixes.map((item, index) => (
                                                <li key={index} className='border px-1'>{item}</li>
                                            ))
                                        }
                                    </ol>
                                    : 
                                    <ol>
                                        {
                                            idd.suffixes.map((item, index) => (
                                                <li key={index}>{item}</li>
                                            ))
                                        }
                                    </ol>
                                }
                            </h2>
                        </div>
                        <div className='font-[500]'>
                            <Popover
                                trigger="hover"
                                aria-labelledby="default-popover"
                                content={
                                    <ol className="text-left space-y-2 p-3 min-w-[160px] bg-[#525252] text-white text-sm font-normal">
                                        {
                                            callingcode.map((item, index) => (
                                                <li key={index}>{item.name}</li>
                                            ))
                                        }
                                    </ol>
                                }
                                arrow={false}
                                >
                                <span className='text-[#8362F2] underline hover:cursor-pointer'>{callingcode.length} country </span>
                            </Popover>
                            with this calling code
                        </div>
                    </div>
                    <div className='text-left'>
                        <h2 className='text-[18px] font-semibold'>Currency</h2>
                        <h2 className='text-[48px] font-[700] text-[#8362F2]'>{Object.keys(currencies)}</h2>
                        <div className='font-[500]'>
                            <Popover
                                trigger="hover"
                                aria-labelledby="default-popover"
                                content={
                                    <ol className="text-left space-y-2 p-3 min-w-[160px] bg-[#525252] text-white text-sm font-normal">
                                        {
                                            currency.map((item, index) => (
                                                <li key={index}>{item.name}</li>
                                            ))
                                        }
                                    </ol>
                                }
                                arrow={false}
                                >
                                <span className='text-[#8362F2] underline hover:cursor-pointer'>{currency.length} country </span>
                            </Popover>
                            with this currency
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

DetailItem.propTypes = {
    name: PropTypes.any,
    flags: PropTypes.any,
    altSpellings: PropTypes.arrayOf(PropTypes.string),
    capital: PropTypes.arrayOf(PropTypes.string),
    region: PropTypes.string,
    subregion: PropTypes.string,
    latlng: PropTypes.any,
    idd: PropTypes.any,
    currencies: PropTypes.any
}