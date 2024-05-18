import React from "react";
import PropTypes from 'prop-types';
import { Label, TextInput } from "flowbite-react";
import { HiOutlineSearch } from "react-icons/hi";

export const SearchBar = ({ keyword = '', keywordChange }) => {
    return (
        <div className="max-w-full">
            <TextInput id="country" type="text" rightIcon={HiOutlineSearch} placeholder="Type any country name" />
        </div>
    )
}

SearchBar.propTypes = {
    keyword: PropTypes.string.isRequired,
    keywordChange: PropTypes.func.isRequired
}