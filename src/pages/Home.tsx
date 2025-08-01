 import React, { useEffect, useState } from 'react';

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Home Page</h2>
      <p className="mb-4">Welcome to the multi-theme app. Here's some product data:</p>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {products.slice(0, 6).map(product => (
          <div key={product.id} className="p-4 border rounded shadow bg-white dark:bg-gray-700">
            <h3 className="font-semibold mb-2">{product.title}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;