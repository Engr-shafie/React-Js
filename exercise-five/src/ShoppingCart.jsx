import React, { useState } from 'react';

function ShoppingCart() {
  const [cart, setCart] = useState([]);

  const [nameInput, setNameInput] = useState('');
  const [priceInput, setPriceInput] = useState('');

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!nameInput || !priceInput) return;

    const newProduct = {
      id: Date.now(),
      name: nameInput,
      price: parseFloat(priceInput),
      quantity: 1
    };

    setCart([...cart, newProduct]);
    setNameInput('');
    setPriceInput('');
  };

  const handleUpdateQuantity = (id, delta) => {
    setCart(
      cart.map(item => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      })
    );
  };

  const handleRemove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Simple Shopping Cart</h2>

      <div style={{ marginBottom: '20px' }}>
        <h3>Add a Product</h3>
        <form onSubmit={handleAddProduct}>
          <input
            type="text"
            placeholder="Product Name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            style={{ marginRight: '10px', padding: '5px' }}
          />
          <input
            type="number"
            placeholder="Price"
            value={priceInput}
            onChange={(e) => setPriceInput(e.target.value)}
            style={{ marginRight: '10px', padding: '5px' }}
          />
          <button type="submit" style={{ padding: '5px 10px' }}>Add to Cart</button>
        </form>
      </div>

      <h3>Products in Cart</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map(item => (
            <li key={item.id} style={{ marginBottom: '15px' }}>
              <strong>{item.name}</strong> - ${item.price.toFixed(2)}
              <div style={{ marginTop: '5px' }}>
                Quantity: 
                <button onClick={() => handleUpdateQuantity(item.id, -1)} style={{ margin: '0 5px' }}>-</button>
                {item.quantity}
                <button onClick={() => handleUpdateQuantity(item.id, 1)} style={{ margin: '0 5px' }}>+</button>
              </div>
              <button 
                onClick={() => handleRemove(item.id)} 
               
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <h3>Total Price: ${totalPrice.toFixed(2)}</h3>
    </div>
  );
}

export default ShoppingCart;