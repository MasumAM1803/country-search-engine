import React from "react";
import PropTypes from 'prop-types';
import { TextInput } from "flowbite-react";
import { HiOutlineSearch } from "react-icons/hi";

export const SearchBar = ({ keyword = '', keywordChange }) => {
    return (
        <div className="max-w-full">
            <TextInput
                id="country_input"
                color="white"
                type="text"
                rightIcon={HiOutlineSearch}
                placeholder="Type any country name"
                value={keyword}
                onChange={(event) => keywordChange(event.target.value)}
            />
        </div>
    )
}

SearchBar.propTypes = {
    keyword: PropTypes.string.isRequired,
    keywordChange: PropTypes.func.isRequired
}