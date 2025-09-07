import React from "react";

const Footer = () => {
  return (
    <div className="bg-white items-center justify-center  flex flex-col h-[240px]">
      <h1 className="text-[30px] font-bold">
        <span className="text-blue-600">Auction</span>
        <span className="text-orange-600">Gallery</span>
      </h1>

      <div className="flex justify-between gap-5 text-[18px] my-2">
        <h3>Bid.</h3>
        <h3>Win.</h3>
        <h3>Own.</h3>
      </div>

      <div className="flex justify-between gap-6 text-[15px] my-2">
        <h5>Home</h5>
        <h5>Auctions</h5>
        <h5>Categories</h5>
        <h5>How to works</h5>
      </div>
      <p> Copyright & 2025 @AuctionHub. All rights reserved.</p>
    </div>
  );
};

export default Footer;
