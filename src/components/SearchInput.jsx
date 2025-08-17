import React, { useState } from "react";

/* Icons */
import { MdOutlineAdsClick } from "react-icons/md";

const SearchInput = ({ setCountryData }) => {
  const [country, setCountry] = useState("");

  const handleChangeInput = (event) => {
    const value = event.target.value;
    setCountry(value);
  };

  const getCountryData = () => {
    fetch(`https://restcountries.com/v3.1/name/${country.trim()}`)
      .then((res) => {
        if (!res.ok) throw new Error("Country not found");
        return res.json();
      })
      .then((data) => setCountryData(data[0]))
      .catch((err) => {
        console.error(err);
        setCountryData({});
      });
  };

  return (
    <div className="w-full flex rounded-2xl justify-center ">
      <input
        type="text"
        placeholder="Enter a country name..."
        className="bg-[#FDAB9E] rounded-l-2xl outline-none border-none p-5 placeholder:italic w-full"
        value={country}
        onChange={handleChangeInput}
        onKeyDown={(e) => e.key === "Enter" && getCountryData()}
      />

      <button
        className="bg-[#E50046] rounded-r-2xl p-5 text-2xl cursor-pointer"
        onClick={getCountryData}
      >
        <MdOutlineAdsClick className="text-white" />
      </button>
    </div>
  );
};

export default SearchInput;
