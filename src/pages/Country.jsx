import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getCountryData } from "../redux/countries/action";
import { DetailItem } from "../components/countries/DetailItem";

export const CountryPage = () => {
    const { name } = useParams()
    const dispatch = useDispatch();

    const { country } = useSelector(({ countries }) => countries)

    useEffect(() => {
        dispatch(getCountryData(name))
    }, [dispatch, name])
    
    return (
        <>
            <h1>Country Page</h1>
            {
                country.map((item, index) => (
                    <DetailItem key={index} {...item} />
                ))
            }
        </>
    )
}