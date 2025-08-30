import React from 'react';

function Cart({ cartItems }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p className="text-lg text-gray-400">Your cart is empty.</p>
      ) : (
        <ul className="space-y-6">
          {cartItems.map((each, index) => (
            <li key={index} className="flex items-center gap-6 border-b border-gray-700 pb-4">
              <img src={each.image} alt={each.title} className="h-28 w-28 bg-white p-2 rounded-md" />
              <div>
                <h2 className="text-xl font-semibold text-white">{each.title}</h2>
                <p className="text-blue-400 font-bold">${each.price}</p>
                <p className="text-sm">Quantity: {each.prodCount}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
