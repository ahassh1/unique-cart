import React, { useState } from "react";

const NavBar = ({ selectedProduct = [] }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = ["Home", "Auctions", "Categories", "How it works"];

  return (
    <div>
      <div className="navbar bg-white shadow-sm px-4 sm:px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold">
            <span className="text-blue-500">Auction</span>
            <span className="text-orange-500">Gallery</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-6 text-base font-medium text-gray-600">
          {navLinks.map((link) => (
            <a key={link} className="hover:text-blue-500 cursor-pointer">
              {link}
            </a>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          {/* Notification Bell (Desktop) */}
          <div className="dropdown dropdown-end hidden lg:block">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-circle btn-ghost"
            >
              <div className="indicator">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 
                    0118 14.158V11a6.002 6.002 0 
                    00-4-5.659V5a2 2 0 10-4 0v.341C7.67 
                    6.165 6 8.388 6 11v3.159c0 
                    .538-.214 1.055-.595 
                    1.436L4 17h5m6 0v1a3 3 0 
                    11-6 0v-1m6 0H9"
                  />
                </svg>
                <span className="badge badge-sm indicator-item">
                  {selectedProduct?.length ?? 0}
                </span>
              </div>
            </div>
          </div>

          {/* User Avatar (Desktop) */}
          <div className="dropdown dropdown-end hidden lg:block">
            <div tabIndex={0} role="button" className="btn btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  alt="User"
                />
              </div>
            </div>
          </div>

          {/* Hamburger (Mobile) */}
          <div className="lg:hidden">
            <button
              className="btn btn-ghost"
              aria-label="Toggle mobile menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-[64px] left-0 w-full bg-white shadow-md z-50">
          <div className="flex flex-col px-6 py-4 gap-4 text-base font-medium text-gray-700">
            {navLinks.map((link) => (
              <a key={link} className="hover:text-blue-500 cursor-pointer">
                {link}
              </a>
            ))}

            <div className="flex items-center gap-4 mt-4">
              {/* Notification Bell */}
              <div className="btn btn-circle btn-ghost">
                <div className="indicator">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 17h5l-1.405-1.405A2.032 2.032 0 
                        0118 14.158V11a6.002 6.002 0 
                        00-4-5.659V5a2 2 0 10-4 0v.341C7.67 
                        6.165 6 8.388 6 11v3.159c0 
                        .538-.214 1.055-.595 
                        1.436L4 17h5m6 0v1a3 3 0 
                        11-6 0v-1m6 0H9"
                    />
                  </svg>
                  <span className="badge badge-sm indicator-item">
                    {selectedProduct?.length ?? 0}
                  </span>
                </div>
              </div>

              {/* User Avatar */}
              <div className="btn btn-circle avatar">
                <div className="w-10 rounded-full">
                  <img
                    src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                    alt="User"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBar;
