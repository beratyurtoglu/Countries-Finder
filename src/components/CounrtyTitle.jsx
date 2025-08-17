import React from "react";

const CountryTitle = ({ countryData }) => {
  return (
    <div className="bg-[#C7DB9C] w-full h-full rounded-2xl flex flex-col items-center justify-center p-4 gap-5 md:flex-row xl:">
      <img
        src={
          countryData?.flags?.svg
            ? countryData.flags.svg
            : "https://placehold.co/150x150"
        }
        className="rounded-2xl w-40 h-40"
        alt="Country Flag"
      />

      <div className="md:flex flex-wrap md:gap-3 flex gap-3">
        <div className="flex gap-3 bg-[#E50046] rounded-xl p-3 w-full justify-center md:py-5.5">
          <h1 className="text-xl text-white">Country Name:</h1>
          <h1 className="text-xl font-bold text-white">
            {countryData.name?.common || "*Country"}
          </h1>
        </div>
        <div className="flex gap-3 bg-[#E50046] rounded-xl p-3 w-full justify-center md:py-5.5">
          <h1 className="text-xl text-white">Capital:</h1>
          <h1 className="text-xl font-bold text-white">
            {countryData.capital?.[0] || "*Capital"}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default CountryTitle;
