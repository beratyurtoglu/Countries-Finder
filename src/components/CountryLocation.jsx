import React from "react";

/* Icons */
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";

const CountryLocation = ({ countryData }) => {
  return (
    <div className="flex flex-col justify-center bg-[#FDAB9E] rounded-2xl p-5 gap-5 text-[#E50046] w-full">
      {/* Maps Link */}
      <div className="flex text-2xl items-center gap-3">
        <FaMapMarkerAlt />
        <a
          href={countryData.maps?.googleMaps || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold hover:underline"
        >
          {countryData.maps?.googleMaps ? "Google Maps" : "*Map"}
        </a>
      </div>

      {/* Timezones */}
      <div className="flex text-2xl items-center gap-3">
        <MdAccessTime />
        <h2 className="font-bold">
          {countryData.timezones?.join(", ") || "*Timezones"}
        </h2>
      </div>
    </div>
  );
};

export default CountryLocation;
