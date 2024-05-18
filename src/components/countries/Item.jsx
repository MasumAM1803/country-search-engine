import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

export const CountryItem = ({
    name
}) => {
    return (
        <>
            {name === "" ?
                <h1 className="text-red-600">Data Not Found</h1>
                :
                <Link to={`country/${name.common}`} className="text-md text-left">
                    {name.common}
                </Link>
            }
            
        </>
    )
}

CountryItem.propTypes = {
    name: PropTypes.any
}