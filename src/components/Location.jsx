import React, { useState } from "react";
import { locations } from "../assets/images";
import Footer from "./Footer";

const Location = () => {
  const [searchVal, setsearchVal] = useState("");

  const filteredData = locations.filter((e) =>
    e.name.toLowerCase().includes(searchVal.toLowerCase()),
  );

  return (
    <>
      <div className="flex flex-col items-center space-y-5 p-3">
        <h1 className="text-3xl md:text-5xl font-bold text-center">
          Nike Stores in Pune
        </h1>

        <input
          onChange={(e) => {
            setsearchVal(e.target.value);
          }}
          className="hover:scale-110 transition-all border-2 px-4 py-2"
          type="text"
          placeholder="Search by store name..."
        />
        {filteredData.map((e, i) => {
          return (
            <div
              className="mt-5 flex w-full flex-col items-center space-y-3"
              key={i}
            >
              <h2 className="text-2xl md:text-3xl font-medium">{e.name}</h2>
              <p>{e.address}</p>
              <iframe className="w-full h-96" src={e.map}></iframe>
            </div>
          );
        })}
      </div>
      <Footer />
    </>
  );
};

export default Location;
