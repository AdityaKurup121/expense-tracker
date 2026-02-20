import React, { useState, useEffect } from 'react';
import './App.css';
import {
  PieChart,
  Pie,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income');
  const [darkMode, setDarkMode] = useState(false);

  // Update document body class for dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Handle adding a new transaction
  const handleAddTransaction = (e) => {
    e.preventDefault();

    // Validation
    if (!description.trim()) {
      alert('Please enter a description');
      return;
    }

    if (!amount || isNaN(amount) || amount <= 0) {
      alert('Please enter a valid positive amount');
      return;
    }

    // Create new transaction
    const newTransaction = {
      id: Date.now(),
      description: description.trim(),
      amount: parseFloat(amount),
      type: type,
    };

    // Add to transactions list
    setTransactions([...transactions, newTransaction]);

    // Reset form
    setDescription('');
    setAmount('');
    setType('income');
  };

  // Handle deleting a transaction
  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
      <div className="app-header">
        <div className="header-top">
          <div className="header-logo">
            <img src="/bull.png" alt="Expense Tracker Logo" className="app-logo" />
            <div>
              <h1>Expense Tracker</h1>
              <p>Track your income and expenses efficiently</p>
            </div>
          </div>
          <button
            className="theme-toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>

      <div className="main-content">
        {/* Summary Section */}
        <div className="summary-section">
          <div className="summary-card balance">
            <h3>Total Balance</h3>
            <p className={balance >= 0 ? 'positive' : 'negative'}>
              ₹{balance.toFixed(2)}
            </p>
          </div>
          <div className="summary-card income">
            <h3>Total Income</h3>
            <p className="positive">₹{totalIncome.toFixed(2)}</p>
          </div>
          <div className="summary-card expense">
            <h3>Total Expenses</h3>
            <p className="negative">₹{totalExpenses.toFixed(2)}</p>
          </div>
        </div>

        {/* Charts Section */}
        {transactions.length > 0 && (
          <div className="charts-section">
            <h2>Analytics</h2>
            <div className="charts-container">
              {/* Pie Chart */}
              <div className="chart-wrapper">
                <h3>Income vs Expense</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Income', value: totalIncome },
                        { name: 'Expense', value: totalExpenses },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ₹${value.toFixed(0)}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      <Cell fill={darkMode ? '#27ae60' : '#27ae60'} />
                      <Cell fill={darkMode ? '#e67e22' : '#e67e22'} />
                    </Pie>
                    <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Bar Chart */}
              <div className="chart-wrapper">
                <h3>Summary</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={[
                      { name: 'Income', amount: totalIncome },
                      { name: 'Expense', amount: totalExpenses },
                      { name: 'Balance', amount: balance },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${value.toFixed(2)}`} />
                    <Bar dataKey="amount" fill="#2c3e50" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Form Section */}
        <div className="form-section">
          <h2>Add Transaction</h2>
          <form onSubmit={handleAddTransaction}>
            <div className="form-group">
              <label htmlFor="description">Description:</label>
              <input
                type="text"
                id="description"
                placeholder="e.g., Salary, Groceries"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="amount">Amount:</label>
              <input
                type="number"
                id="amount"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label htmlFor="type">Type:</label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <button type="submit" className="btn-add">
              Add Transaction
            </button>
          </form>
        </div>

        {/* Transaction List Section */}
        <div className="transactions-section">
          <h2>Transactions</h2>
          {transactions.length === 0 ? (
            <p className="no-transactions">No transactions yet. Add one to get started!</p>
          ) : (
            <div className="transactions-list">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className={`transaction-item ${transaction.type}`}
                >
                  <div className="transaction-info">
                    <h4>{transaction.description}</h4>
                    <p className="transaction-type">
                      {transaction.type === 'income' ? '➕ Income' : '➖ Expense'}
                    </p>
                  </div>
                  <div className="transaction-amount">
                    <span className={transaction.type === 'income' ? 'positive' : 'negative'}>
                      {transaction.type === 'income' ? '+' : '-'}₹{transaction.amount.toFixed(2)}
                    </span>
                    <button
                      className="btn-delete"
                      onClick={() => handleDeleteTransaction(transaction.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
