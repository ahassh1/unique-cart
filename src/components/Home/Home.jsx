import React, { useState } from "react";
import NavBar from "../Navbar/Navbar";
import Banner from "../Banner/Banner";
import Footer from "../Footer/Footer";
import Products from "../Products/Products";
import Cart from "../Cart/Cart";
import { toast } from "react-hot-toast";

const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState([]);
  const [price, setPrice] = useState(0);
  const handleAddToCart = (product) => {
    const priceToAdd = Number(product.currentBidPrice) || 0;
    setPrice(price + priceToAdd);
    setSelectedProduct([...selectedProduct, product]);
  };
  const handleDelete = (id, productPrice) => {
    setPrice(price - productPrice);
    // console.log(id);
    const remainingProduct = selectedProduct.filter((p) => p.id !== id);
    setSelectedProduct(remainingProduct);

    // Show toast on delete
    toast.error("Removed from favorites!", {
      position: "top-right",
    });
  };

  return (
    <div>
      <div>
        <NavBar selectedProduct={selectedProduct} />
      </div>
      <div>
        <Banner />
      </div>
      <div className="flex justify-around ">
        <div>
          <Products handleAddToCart={handleAddToCart} />
        </div>
        <div>
          <Cart
            handleDelete={handleDelete}
            price={price}
            selectedProduct={selectedProduct}
          />
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default Home;
