import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [op, setOp] = useState('add');
  const [result, setResult] = useState('-');
  const [history, setHistory] = useState([]);

  // Fetch past logs from backend
  const fetchHistory = async () => {
    const res = await axios.get('http://localhost:5000/api/history');
    setHistory(res.data);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Post entry to backend calculation engine
  const handleCalculate = async () => {
    if (a === '' || b === '') return alert('Please enter both numbers');
    
    const res = await axios.post('http://localhost:5000/api/calculate', {
      a: parseFloat(a),
      b: parseFloat(b),
      op: op
    });
    
    setResult(res.data.result);
    fetchHistory(); // Refresh history log UI panel
  };

  return (
    <div style={{ display: 'flex', gap: '40px', padding: '50px', justifyContent: 'center' }}>
      <div className="calculator" style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '300px', textAlign: 'center' }}>
        <h2>MERN Calculator</h2>
        <input type="number" value={a} onChange={(e) => setA(e.target.value)} placeholder="First Number" style={{ width: '80%', padding: '10px', margin: '10px 0' }} />
        <select value={op} onChange={(e) => setOp(e.target.value)} style={{ width: '87%', padding: '10px', margin: '10px 0' }}>
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
        <input type="number" value={b} onChange={(e) => setB(e.target.value)} placeholder="Second Number" style={{ width: '80%', padding: '10px', margin: '10px 0' }} />
        <button onClick={handleCalculate} style={{ width: '87%', padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Calculate</button>
        <div style={{ marginTop: '20px', fontSize: '20px', fontWeight: 'bold' }}>Result: {result}</div>
      </div>

      <div className="history" style={{ width: '300px', background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        <h3>Calculation History</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {history.map((item) => (
            <li key={item._id} style={{ borderBottom: '1px solid #eee', padding: '8px 0' }}>
              {item.num1} {item.operator === 'add' ? '+' : item.operator === 'subtract' ? '-' : item.operator === 'multiply' ? '×' : '÷'} {item.num2} = {item.result}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
