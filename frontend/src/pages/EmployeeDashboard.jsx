import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api';
const EMPLOYEE_ID = '69321f28b06e02741eb7f553';

export default function EmployeeDashboard() {
  const [meals, setMeals] = useState([]);
  const [orders, setOrders] = useState([]);

  const loadMeals = () => {
    fetch(`${API_URL}/meals`)
      .then(res => res.json())
      .then(data => setMeals(data));
  };

  const loadOrders = () => {
    fetch(`${API_URL}/orders/by-employee/${EMPLOYEE_ID}`)
      .then(res => res.json())
      .then(data => setOrders(data));
  };

  useEffect(() => {
    loadMeals();
    loadOrders();
  }, []);

  const handleOrder = async (mealId) => {
    await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employee: EMPLOYEE_ID, meal: mealId })
    });
    alert('Order created (demo).');
    loadOrders();
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Employee – Today meals</h2>
      <div
        style={{
          display: 'grid',
          gap: 16,
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          marginTop: 16,
        }}
      >
        {meals.map((meal) => (
          <div
            key={meal._id}
            style={{
              background: 'white',
              borderRadius: 12,
              padding: 16,
              boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
            }}
          >
            <h3>{meal.title}</h3>
            <p style={{ color: '#6b7280' }}>
              {meal.description || 'Delicious meal for today.'}
            </p>
            <p style={{ fontWeight: 'bold', marginBottom: 12 }}>
              {meal.price} FCFA
            </p>
            <button onClick={() => handleOrder(meal._id)}>Order</button>
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: 32 }}>My orders</h3>
      <ul>
        {orders.map(o => (
          <li key={o._id}>
            {o.meal?.title || 'Meal'} – {o.createdAt?.slice(0, 10)}
          </li>
        ))}
      </ul>
    </div>
  );
}
