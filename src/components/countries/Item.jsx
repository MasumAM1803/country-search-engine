import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

export const CountryItem = ({
    name
}) => {
    return (
        <div>
            <Link to={`country/${name.common}`}>{name.common}</Link>
        </div>
    )
}

CountryItem.propTypes = {
    name: PropTypes.any
}