import React from "react";
import bannerImage from "../../../public/assets/Banner-min.jpg";
const Banner = () => {
  return (
    <div>
      <div className="relative pt-8 md:pt-0">
        <img
          className="w-full h-140 object-cover shadow-md rounded-sm"
          src={bannerImage}
          alt="Banner"
        />

        <div className="absolute inset-0 flex flex-col justify-center items-start px-4 md:px-10 text-white bg-black/1">
          <h1 className="text-4xl font-bold text-gray-100">
            {" "}
            Bid on Unique Items from <br /> Around the World
          </h1>
          <p className="text-md text-gray-300 my-3 sm:my-5 md:my-7">
            {" "}
            Discover rare collectibles, luxury goods, and vintage <br />{" "}
            treasures in our curated auctions
          </p>
          <button
            className="px-11 py-2 bg-white text-black
            hover:bg-blue-700  rounded-3xl 
            transition duration-300"
          >
            Explore Auctions
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
