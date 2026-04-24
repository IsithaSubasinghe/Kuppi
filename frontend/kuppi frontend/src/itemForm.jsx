import { useState } from 'react';
import { createItem } from './api';

export default function ItemForm({ onItemAdded }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(''); // ← ADD THIS - price state

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createItem({ 
      name, 
      description, 
      price: Number(price)  // ← ADD price to the object, convert to number
    }); 
    setName('');
    setDescription('');
    setPrice('');  // ← ADD THIS - clear price field
    onItemAdded();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <h2>Add New Item</h2>
      <div>
        <input
          placeholder="Item name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <input
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
        />
      </div>
      {/* ADD THIS PRICE INPUT */}
      <div>
        <input
          placeholder="Price (e.g. 29.99)"
          type="number"
          step="0.01"
          value={price}
          onChange={e => setPrice(e.target.value)}
          required
        />
      </div>
      <button type="submit">Add Item</button>
    </form>
  );
}