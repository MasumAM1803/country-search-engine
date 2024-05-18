import React from "react";
import { useSearchParams } from "react-router-dom";
import { SearchBar } from "../components/SearchBar";
import { useDispatch, useSelector } from "react-redux";
import { getSuggestionContry } from "../redux/countries/action";
import { CountryItem } from "../components/countries/Item";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { countries } = useSelector(({ countries }) => countries)

  const name = searchParams.get('name');
  function changeSearchParams(name) {
    setSearchParams({name})
    dispatch(getSuggestionContry(name))
  }
  
  return (
    <div>
      <h1 className="">Country</h1>
      <SearchBar keyword={name || ''} keywordChange={changeSearchParams} />
      {
        countries.length !== 0 ?
          countries.map((country, id) => (
            <CountryItem key={id} {...country}/>
          ))
        :
          <h1 className="text-red-600">Data Not Found</h1>
      }
    </div>
  )
}

export default Home;