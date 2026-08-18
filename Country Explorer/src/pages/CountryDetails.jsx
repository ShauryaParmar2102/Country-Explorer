import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const CountryDetails = () => {
    const {name} = useParams();     // Get the country name from the URL parameter

    const [country, setCountry] = useState(null);     // Store the selected country's data

    console.log(country);

        // Fetch country details whenever the country name changes
    useEffect(() => {
  axios.get(
    `https://api.restcountries.com/countries/v5?q=${name}`,
    {
    // Send API authentication token
      headers: {
        Authorization: "Bearer rc_live_2b44a5bb444b4c3ba9532ba9d399bb2d"
      }
    }
  )
  .then((res) => {
    console.log(res.data);

        // Store the first matching country returned by the API
      setCountry(res.data.data.objects[0]);

  })
  .catch((err) => console.error(err));
}, [name]);

    // Show a loading spinner while waiting for country data
    if(!country) {
        return <div className="flex justify-center my-10">
            <span className="loading loading-spinner loading-lg"></span>
        </div>
    }

    return <div className="container mx-auto p-4">
        <Link to="/" className="btn btn-outline mb-6"> Back</Link>
        <div className="flex flex-col md:flex-row gap-10 items-start">
            {country.codes?.alpha_2 && (
            <img
                src={`https://flagcdn.com/${country.codes.alpha_2.toLowerCase()}.svg`}
                alt={country.names?.common || "Country flag"}
                className="w-full md:w-1/2"
            />
            )}
        </div>
        <h1 className="text-4xl font-bold mb-4">{country.names?.common}</h1>
        <div>
            <div className="space-y-2">
                <p><strong>Official Name: </strong>{country.names?.official}</p>
                <p><strong>Population:</strong> {country.population?.toLocaleString()}</p>
                <p><strong>Region:</strong> {country.region}</p>
                <p><strong>Subregion:</strong> {country.subregion}</p>
                <p><strong>Capital:</strong> {country.capitals?.[0]?.name || "No capital"}</p>
                <p><strong>Languages:</strong> {" "}
                {country.languages
                    ? country.languages.map((language) => language.name).join(", ")
                    : "No Data Available"}
                </p>
                <p>
                <strong>Currencies:</strong>{" "}
                {country.currencies
                    ? Object.values(country.currencies).map((cur) => cur.name).join(", ")
                    : "No Data Availiable"}
                </p>
            </div>
        </div>
    </div>
};

export default CountryDetails;