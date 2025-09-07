import React, { useState } from "react";
import { toast } from "react-hot-toast";

const SingleProduct = ({ product, handleAddToCart }) => {
  const { description, image, price, timeLeft } = product;

  const [status, setStatus] = useState(false);

  const handleSelect = () => {
    handleAddToCart(product, price);
    setStatus(true);
    toast.success("Added to favorites!", {
      position: "top-right",
    });
  };

  return (
    <div>
      <div className="bg-sky-100 rounded-md border-1 border-gray-300 px-1 md:px-6">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>
                  <label>
                    <input type="checkbox" className="checkbox" />
                  </label>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th></th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-17 w-18">
                        <img src={image} alt="Avatar" />
                      </div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-600">
                        {description}
                      </div>
                    </div>
                  </div>
                </td>
                <td>{price}</td>
                <td>{timeLeft}</td>
                <th>
                  <div className="relative group inline-block">
                    <button
                      disabled={status}
                      onClick={handleSelect}
                      className={`btn btn-ghost btn-lg text-[12px] md:text-2xl ${
                        status ? "opacity-2 cursor-pointer" : ""
                      }`}
                    >
                      ❤
                    </button>

                    {status && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-3xl">
                        🚫
                      </div>
                    )}
                  </div>
                </th>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
