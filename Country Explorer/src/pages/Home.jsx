import React, {useState, useEffect} from "react";
import SearchBar from "../components/SearchBar"; //Imports search bar component
import FilterSelect from "../components/FilterSelect"; //Imports filter select component
import axios from "axios";
import CountryCard from "../components/CountryCard";

const Home = () => {
    const [countries, setCountries] = useState([]); // Stores the list of countries, starting as an empty array
   const [searchTerm, setSearchTerm] = useState(
    localStorage.getItem("searchTerm") || ""); // Loads the previous search from localStorage

    const [region, setRegion] = useState(localStorage.getItem("region") || "");  // Loads the previous selected region from localStorage

    console.log(countries)

    useEffect(() => {
  axios.get( // Sends a GET request to the REST Countries API
    "https://api.restcountries.com/countries/v5?limit=100", // Gets up to 100 countries
    {
      headers: {
        Authorization: "Bearer rc_live_2b44a5bb444b4c3ba9532ba9d399bb2d" // Sends your API key so the request is authorized
      }
    }
  )
  .then((response) => {
  console.log(response.data);
  setCountries(response.data.data.objects);
})
  .catch((error) => {
    console.log(error);
  });
}, []); // Empty array means this effect runs when the component first loads

useEffect(() => {
  localStorage.setItem("region", region);   // Saves the selected region into the browser's localStorage
  localStorage.setItem("searchTerm", searchTerm);   // Saves what the user typed in the search bar into localStorage
}, [searchTerm, region]); // Runs this effect whenever searchTerm or region changes


const filteredCountries = countries.filter((country) => {
  return (
    country.names.common // Gets the country's common name
      .toLowerCase() // Converts the country name to lowercase
      .includes(searchTerm.toLowerCase()) && // Checks if the country name contains what the user searched for
    (region ? country.region === region : true) // If a region is selected, only includes countries from that region
  );
});

return (
  <div className="container mx-auto p-6">
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <FilterSelect
        region={region}
        setRegion={setRegion}
      />
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {/* Country cards will be displayed here */}
      {filteredCountries.map((country) => (
        <CountryCard
          key={country.uuid}
          country={country}
        />
      ))}
    </div>
  </div>
    );
};

export default Home;
