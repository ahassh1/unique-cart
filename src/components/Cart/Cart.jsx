import React from "react";

const Cart = ({ selectedProduct, price, handleDelete }) => {
  const isEmpty = selectedProduct.length === 0;

  return (
    <div className="text-end border rounded-lg p-4 bg-white shadow-md w-[260px] md:mt-6 mt-2">
      <h1 className="text-xl font-semibold text-gray-700 flex items-center gap-2 mb-4">
        <span className="text-2xl">♡</span> Favorite Items
      </h1>

      {isEmpty ? (
        <div className="text-center text-gray-500 space-y-2">
          <p className="font-semibold text-lg">No favorites yet</p>
          <p className="text-sm">
            Click the heart icon on any item
            <br />
            to add it to your favorites
          </p>
        </div>
      ) : (
        selectedProduct.map((p) => (
          <div
            key={p.id}
            className="flex justify-between items-center border p-2 mb-2 rounded"
          >
            <img
              className="w-12 h-12 object-cover rounded"
              src={p.image}
              alt={p.title}
            />
            <p className="flex-1 mx-2 text-sm">{p.title.slice(0, 20)}</p>
            <button
              onClick={() => handleDelete(p.id, Number(p.currentBidPrice))}
              className="bg-red-400 hover:bg-red-500 text-white px-2 py-1 rounded text-xs"
            >
              Delete
            </button>
          </div>
        ))
      )}

      <div className="border-t mt-4 pt-2 flex justify-between text-gray-700 font-semibold text-sm">
        <span>Total bids Amount</span>
        <span>${price.toString().padStart(4, "0")}</span>
      </div>
    </div>
  );
};

export default Cart;
