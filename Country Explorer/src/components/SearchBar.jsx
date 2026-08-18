import React from "react";

// SearchBar receives two props:
// searchTerm = the current text in the search box
// setSearchTerm = function used to update that text
const SearchBar = ({searchTerm, setSearchTerm}) => {
    return <input type="text" placeholder="Search for a country..." // Creates a text input with placeholder text
    value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} // Shows the current search text and updates it whenever the user types
    className="input input-success w-full md:w-96 shadow-small" />; 
};

export default SearchBar;