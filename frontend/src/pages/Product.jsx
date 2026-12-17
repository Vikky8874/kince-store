import { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "../components/ProductItem";
import Title from "../components/Title";
import useReveal from "../hooks/useReveal";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [image, setImage] = useState(0);
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);
  const infoRef = useReveal();

  const product = products.find((item) => item._id === productId);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="apple-title !text-3xl">Product not found</p>
        <Link to="/collection" className="apple-link mt-4">
          Back to Collection
        </Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item._id !== product._id)
    .slice(0, 5);

  const handleAddToCart = () => {
    addToCart(product._id, size);
    if (size) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Product Data */}
      <div className="flex flex-col gap-12 sm:flex-row sm:gap-16">
        {/* Product Images */}
        <div className="flex flex-1 flex-col-reverse gap-3 sm:flex-row">
          <div className="flex justify-between gap-2 overflow-x-auto sm:flex-col sm:justify-normal sm:overflow-y-scroll sm:w-[18.7%] sm:gap-0">
            {product.image.map((item, index) => (
              <img
                key={index}
                onClick={() => setImage(index)}
                src={item}
                alt=""
                className={`w-[24%] flex-shrink-0 cursor-pointer rounded-xl transition-all duration-300 sm:mb-3 sm:w-full ${
                  index === image
                    ? "ring-2 ring-[#0071e3] ring-offset-2"
                    : "opacity-60 hover:opacity-100"
                }`}
              />
            ))}
          </div>
          <div className="w-full overflow-hidden rounded-3xl bg-[#f5f5f7] sm:w-[80%]">
            <img className="h-auto w-full" src={product.image[image]} alt={product.name} />
          </div>
        </div>

        {/* Product Info */}
        <div ref={infoRef} className="reveal flex-1">
          <h1 className="text-3xl font-semibold tracking-tight text-[#1d1d1f] sm:text-4xl">
            {product.name}
          </h1>
          <div className="mt-3 flex items-center gap-1">
            <p className="text-3xl font-semibold text-[#1d1d1f]">{currency}{product.price}</p>
          </div>
          <p className="mt-5 text-base leading-relaxed text-[#86868b] md:w-4/5">
            {product.description}
          </p>

          <div className="my-8 flex flex-col gap-4">
            <p className="text-sm font-semibold text-[#1d1d1f]">
              Select Size
            </p>
            <div className="flex gap-2">
              {product.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                    item === size
                      ? "border-[#0071e3] bg-[#0071e3] text-white shadow-lg shadow-[#0071e3]/20"
                      : "border-[#d2d2d7] bg-white text-[#1d1d1f] hover:border-[#0071e3]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className={`apple-btn min-w-[200px] !py-3 transition-all duration-300 ${
              added ? "!bg-[#34c759] hover:!bg-[#30d158]" : ""
            }`}
          >
            {added ? (
              <>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
                Added to Cart!
              </>
            ) : (
              <>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add to Cart
              </>
            )}
          </button>
          <hr className="mt-8 border-[#d2d2d7]/60 sm:w-4/5" />
          <div className="mt-5 flex flex-col gap-2 text-sm text-[#86868b]">
            <p className="flex items-center gap-2">
              <svg className="h-4 w-4 text-[#34c759]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              100% Original product.
            </p>
            <p className="flex items-center gap-2">
              <svg className="h-4 w-4 text-[#0071e3]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Cash on delivery is available on this product.
            </p>
            <p className="flex items-center gap-2">
              <svg className="h-4 w-4 text-[#ff9f0a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Easy return and exchange policy within 7 days.
            </p>
          </div>
        </div>
      </div>

      {/* Description & Reviews */}
      <div className="mt-24">
        <div className="flex gap-2">
          <b className="rounded-t-2xl border border-b-0 border-[#d2d2d7]/60 px-6 py-3 text-sm font-semibold text-[#1d1d1f]">
            Description
          </b>
          <p className="rounded-t-2xl border border-b-0 border-[#d2d2d7]/60 px-6 py-3 text-sm text-[#86868b]">
            Reviews (122)
          </p>
        </div>
        <div className="flex flex-col gap-4 rounded-b-2xl rounded-tr-2xl border border-[#d2d2d7]/60 px-6 py-6 text-sm leading-relaxed text-[#86868b]">
          <p>
            An e-commerce website is a platform that allows you to buy and sell products
            online. It provides a seamless shopping experience with secure payment options,
            fast delivery, and easy returns.
          </p>
          <p>
            Our products are carefully curated to ensure the highest quality and best value
            for our customers. Each item is sourced from trusted manufacturers and undergoes
            strict quality checks before being listed.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <div className="my-24">
        <div className="py-2">
          <Title text1={"Related"} text2={"Products"} />
        </div>
        <div className="mt-10 grid grid-cols-2 gap-6 gap-y-12 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {relatedProducts.map((item, index) => (
            <div key={item._id} className="apple-fade-up">
              <ProductItem
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Product;