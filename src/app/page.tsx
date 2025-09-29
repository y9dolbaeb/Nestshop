"use client";

import { useEffect, useState } from "react";
import { useCart } from "./context/CartContext";

type Product = {
  id: number;
  title: string;
  category: string;
  price: string;
  image: string;
  description: string;
  rating: number;
  reviewsCount: number;
};

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const { addToCart, cart } = useCart(); // используем глобальную корзину

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;
    const stars = Array.from({ length: 5 }, (_, i) => {
      if (i < fullStars) return "★";
      if (i === fullStars && halfStar) return "☆";
      return "☆";
    });
    return stars.join("");
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md shadow-md p-4 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/bag.svg"
            alt="logo"
            width={50}
            height={50}
            className="rounded-full"
          />
          <div>
            <h1 className="text-2xl font-bold text-indigo-500">
              Nest<br></br> Shopping
            </h1>
          </div>
        </div>

        <a href="/cart" className="relative ml-8">
          <img
            height={50}
            width={50}
            src="data:image/png;base64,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"
          ></img>
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cart.length}
          </span>
        </a>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold mb-6">Shop Apple Products</h1>

        {loading && <p className="text-gray-500">Loading products...</p>}
        {error && <p className="text-red-500">Error: {error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="border rounded-xl shadow p-4 flex flex-col"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-60 object-contain mb-4 cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                />
                <h2 className="font-semibold text-lg mb-1">{product.title}</h2>
                <p className="text-gray-600 mb-1">{product.category}</p>
                <p className="text-xl font-bold mb-2">{product.price}</p>
                <p className="text-yellow-500 mb-2">
                  {renderStars(product.rating)}
                </p>
                <button
                  className="bg-[rgb(0,128,255)] text-white py-2 rounded-lg hover:bg-blue-600 transition"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-lg w-full relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
              onClick={() => setSelectedProduct(null)}
            >
              &times;
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.title}
              className="w-full h-80 object-contain mb-4"
            />
            <h2 className="text-2xl font-bold mb-2">{selectedProduct.title}</h2>
            <p className="text-gray-600 mb-1">{selectedProduct.category}</p>
            <p className="text-xl font-bold mb-2">{selectedProduct.price}</p>
            <p className="text-yellow-500 mb-2">
              {renderStars(selectedProduct.rating)}
            </p>
            <p className="text-gray-700 mb-2">{selectedProduct.description}</p>
            <p className="text-gray-500 mb-4">
              Reviews: {selectedProduct.reviewsCount}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
