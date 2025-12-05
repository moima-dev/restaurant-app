import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api';

export default function RestaurantDashboard() {
  const [meals, setMeals] = useState([]);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  const loadMeals = () => {
    fetch(`${API_URL}/meals`)
      .then(res => res.json())
      .then(data => setMeals(data));
  };

  useEffect(() => {
    loadMeals();
  }, []);

  const handleCreateMeal = async () => {
    await fetch(`${API_URL}/meals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, price: Number(price) })
    });
    setTitle('');
    setPrice('');
    loadMeals();
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Restaurant – Manage meals</h2>
      <div
        style={{
          background: 'white',
          padding: 16,
          borderRadius: 12,
          boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
          maxWidth: 450,
          marginBottom: 24,
        }}
      >
        <h3>Add a meal</h3>
        <input
          placeholder="Meal title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <button onClick={handleCreateMeal}>Add meal</button>
      </div>

      <h3>Current meals</h3>
      <ul>
        {meals.map(meal => (
          <li key={meal._id}>{meal.title} – {meal.price} FCFA</li>
        ))}
      </ul>
    </div>
  );
}
