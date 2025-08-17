import React from "react";
import CountryTitle from "./CounrtyTitle.jsx";
import CountryDetails from "./CountryDetails.jsx";
import CountryLocation from "./CountryLocation.jsx";

const CountriesInfo = ({ countryData }) => {
  if (!countryData) {
    return <p className="text-gray-500">No country data available.</p>;
  }

  return (
    <div className="w-full flex flex-col gap-3 items-center justify-center">
      <CountryTitle countryData={countryData} />
      <CountryDetails countryData={countryData} />
      <CountryLocation countryData={countryData} />
    </div>
  );
};

export default CountriesInfo;
