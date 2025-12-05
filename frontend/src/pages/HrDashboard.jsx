import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api';
const EMPLOYEE_ID = '69321f28b06e02741eb7f553'; // même id que côté employé

export default function HrDashboard() {
  const [employeeId, setEmployeeId] = useState('');
  const [amount, setAmount] = useState('');
  const [topups, setTopups] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showTopups, setShowTopups] = useState(false);
  const [showOrders, setShowOrders] = useState(false);

  const loadTopups = () => {
    fetch(`${API_URL}/topups`)
      .then(res => res.json())
      .then(data => setTopups(data));
  };

  const loadOrders = () => {
    fetch(`${API_URL}/orders/by-employee/${EMPLOYEE_ID}`)
      .then(res => res.json())
      .then(data => setOrders(data));
  };

  useEffect(() => {
    loadTopups();
    loadOrders();
  }, []);

  const handleTopup = async () => {
    if (!employeeId || !amount) {
      alert('Veuillez remplir Employee ID et Amount');
      return;
    }

    await fetch(`${API_URL}/topups`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ employee: employeeId, amount: Number(amount) })
    });

    setEmployeeId('');
    setAmount('');
    loadTopups();
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>HR – Topups & supervision</h2>

      <div
        style={{
          background: 'white',
          padding: 16,
          borderRadius: 12,
          boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
          maxWidth: 400,
          marginBottom: 24,
        }}
      >
        <h3>Create topup</h3>
        <input
          placeholder="Employee ID"
          value={employeeId}
          onChange={e => setEmployeeId(e.target.value)}
        />
        <input
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />
        <button onClick={handleTopup}>Top up</button>
      </div>

      <div style={{ marginBottom: 16 }}>
        <button onClick={() => setShowTopups(!showTopups)} style={{ marginRight: 8 }}>
          {showTopups ? 'Cacher Topup history' : 'Voir Topup history'}
        </button>
        <button onClick={() => setShowOrders(!showOrders)}>
          {showOrders ? 'Cacher My orders' : 'Voir My orders'}
        </button>
      </div>

      {showTopups && (
        <>
          <h3>Topup history</h3>
          <ul>
            {topups.map(t => (
              <li key={t._id}>
                Employee: {t.employee?.name || t.employee} – {t.amount}
              </li>
            ))}
          </ul>
        </>
      )}

      {showOrders && (
        <>
          <h3 style={{ marginTop: 32 }}>My orders (demo employee)</h3>
          <ul>
            {orders.map(o => (
              <li key={o._id}>
                {o.meal?.title || 'Meal'} – {o.createdAt?.slice(0, 10)}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
