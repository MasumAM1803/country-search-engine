import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchBar } from "../components/SearchBar";
import { useDispatch, useSelector } from "react-redux";
import { getSuggestionContry } from "../redux/countries/action";
import { CountryItem } from "../components/countries/Item";
import { Card } from "flowbite-react";

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { countries } = useSelector(({ countries }) => countries)

  const name = searchParams.get('name');
  function changeSearchParams(name) {
    setSearchParams({name})
  }

  useEffect(() => {
    dispatch(getSuggestionContry(name))
}, [dispatch, name])
  
  return (
    <div className="flex flex-col gap-y-8">
      <h1 className="home-title">Country</h1>
      <div>
        <SearchBar keyword={name || ''} keywordChange={changeSearchParams} />
        {name !== '' && name !== null && 
          <Card id="sugession-card" className="max-w-full mt-2 border-opacity-30">
            {
              countries.length !== 0 ? 
              <>
                {
                  countries.map((country, index) => (
                    <CountryItem key={index} {...country}/>
                  ))
                }
              </>
              :
              <CountryItem name=""/>
            }
          </Card>
        }
      </div>
    </div>
  )
}

export default Home;