import React from "react";
import { Link } from "react-router-dom";

const CountryCard = ({ country }) => {
  const code = country.codes?.alpha_2;

  return (
    <div className="card w-86 bg-base-100 shadow-xl hover:shadow-2xl">
      <figure>

        {code ? (
          <img
            src={`https://flagcdn.com/${code.toLowerCase()}.svg`}
            alt={country.names.common}
            className="h-44 w-full object-cover"
          />
        ) : (
          <div className="h-44 w-full flex items-center justify-center">
            No flag available
          </div>
        )}
      </figure>
      <div className="card-body">
        <h2 className="card-title text-lg font-bold">
  {country.names?.common}
</h2>

<p>Population: {country.population?.toLocaleString()}</p>

<p>Capital: {country.capitals?.[0]?.name || "No capital"}</p>

   <div className="card-actions justify-end">
        <Link to={`/country/${country.names.common}`}>
        <button className="btn btn-primary btn-sm">Details</button>
        </Link>
      </div>
      </div>
    </div>
  );
};

export default CountryCard;