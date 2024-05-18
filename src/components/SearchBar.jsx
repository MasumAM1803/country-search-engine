import React from "react";
import PropTypes from 'prop-types';

export const SearchBar = ({ keyword = '', keywordChange }) => {
    return (
        <input
            className="text-white"
            type="text"
            placeholder="Type any country name" 
            value={keyword}
            onChange={(event) => keywordChange(event.target.value)}
        />
    )
}

SearchBar.propTypes = {
    keyword: PropTypes.string.isRequired,
    keywordChange: PropTypes.func.isRequired
}