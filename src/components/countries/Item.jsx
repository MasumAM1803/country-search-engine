import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

export const CountryItem = ({
    name
}) => {
    return (
        <>
            {name === "" ?
                <h1 className="text-[#FF0000] text-left font-[400]">Data Not Found</h1>
                :
                <Link to={`country/${name.common}`} className="text-md text-left hover:bg-[#F4F4F4] py-2 px-6">
                    {name.common}
                </Link>
            }
            
        </>
    )
}

CountryItem.propTypes = {
    name: PropTypes.any
}