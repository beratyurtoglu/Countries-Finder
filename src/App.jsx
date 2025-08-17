import { useState } from "react";
import "./App.css";
import CountriesInfo from "./components/CountriesInfo.jsx";
import SearchInput from "./components/SearchInput.jsx";

/* Designed by Berat Yurtoğlu | www.beratyurtoglu.com */

function App() {
  const [countryData, setCountryData] = useState({});

  return (
    <>
      <div className="flex flex-col justify-center items-center min-h-screen max-w-3xl overflow-auto mx-auto p-7 gap-3">
        <SearchInput setCountryData={setCountryData} />
        <CountriesInfo countryData={countryData} />

        <p>Designed by Berat Yurtoğlu</p>
      </div>
    </>
  );
}

export default App;
