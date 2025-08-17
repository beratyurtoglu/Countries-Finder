import React from "react";

/* Icons */
import { IoLanguage } from "react-icons/io5";
import { FaPeopleGroup } from "react-icons/fa6";
import { GrMoney } from "react-icons/gr";

const CountryDetails = ({ countryData }) => {
  return (
    <div className="flex w-full bg-white rounded-2xl justify-evenly p-3">
      <div className="flex flex-col items-center justify-center min-w-[100px]">
        <IoLanguage className="text-2xl" />
        <h1 className="font-bold">
          {countryData.languages
            ? Object.values(countryData.languages).join(", ")
            : "*Language"}
        </h1>
      </div>

      <div className="flex flex-col items-center justify-center min-w-[100px]">
        <FaPeopleGroup className="text-2xl" />
        <h1 className="font-bold">
          {countryData.population
            ? countryData.population.toLocaleString()
            : "*Population"}
        </h1>
      </div>

      <div className="flex flex-col items-center justify-center min-w-[100px]">
        <GrMoney className="text-2xl" />
        <h1 className="font-bold text-center">
          {countryData.currencies
            ? Object.values(countryData.currencies)
                .map((c) => c.name)
                .join(", ")
            : "*Currency"}
        </h1>
      </div>
    </div>
  );
};

export default CountryDetails;
