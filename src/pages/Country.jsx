import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { getCountryData } from "../redux/countries/action";
import { DetailItem } from "../components/countries/DetailItem";
import { Button } from "flowbite-react";
import { HiOutlineArrowNarrowLeft } from "react-icons/hi";

export const CountryPage = () => {
    const { name } = useParams()
    const dispatch = useDispatch();

    const { country } = useSelector(({ countries }) => countries)

    useEffect(() => {
        dispatch(getCountryData(name))
    }, [dispatch, name])
    
    return (
        <>
            <Link to="/">
                <Button className="bg-[#8362F2] hover:bg-[#8362F2]">
                    <HiOutlineArrowNarrowLeft className="mr-2 h-5 w-5" />
                    Back to Homepage
                </Button>
            </Link>
            <div id="content">
                {
                    country.map((item, index) => (
                        <DetailItem key={index} {...item} />
                    ))
                }
            </div>
        </>
    )
}