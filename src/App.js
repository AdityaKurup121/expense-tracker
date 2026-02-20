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
  ResponsiveContainer,
  Cell,
} from 'recharts';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('income');
  const [darkMode, setDarkMode] = useState(false);
  const [filterType, setFilterType] = useState('all'); // New filter state

  // Update document body class for dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Filter transactions based on selected type
  const filteredTransactions = transactions.filter((t) => {
    if (filterType === 'all') return true;
    return t.type === filterType;
  });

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

  // Calculate filtered totals for charts
  const filteredIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const filteredExpenses = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // Chart data
  const barChartData = [
    { name: 'Income', amount: filteredIncome, fill: '#27ae60' },
    { name: 'Expense', amount: filteredExpenses, fill: '#e74c3c' },
    { name: 'Balance', amount: filteredIncome - filteredExpenses, fill: '#3498db' },
  ];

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
        {filteredTransactions.length > 0 && (
          <div className="charts-section">
            <h2>📊 Analytics</h2>
            <div className="charts-container">
              {/* Pie Chart */}
              <div className="chart-wrapper">
                <h3>Income vs Expense Ratio</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Income', value: filteredIncome, fill: '#27ae60' },
                        { name: 'Expense', value: filteredExpenses, fill: '#e74c3c' },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={true}
                      label={({ name, value, percent }) => 
                        value > 0 ? `${name}: ₹${value.toFixed(0)} (${(percent * 100).toFixed(0)}%)` : null
                      }
                      outerRadius={100}
                      innerRadius={50}
                      dataKey="value"
                      animationBegin={0}
                      animationDuration={800}
                    >
                      <Cell fill="#27ae60" />
                      <Cell fill="#e74c3c" />
                    </Pie>
                    <Tooltip 
                      formatter={(value) => `₹${value.toFixed(2)}`}
                      contentStyle={{
                        backgroundColor: darkMode ? '#2d2d2d' : 'white',
                        border: 'none',
                        borderRadius: '8px',
                        color: darkMode ? '#f5f5f5' : '#333',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Bar Chart */}
              <div className="chart-wrapper">
                <h3>Summary Overview</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart
                    data={barChartData}
                    margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#444' : '#ddd'} />
                    <XAxis dataKey="name" stroke={darkMode ? '#999' : '#666'} />
                    <YAxis stroke={darkMode ? '#999' : '#666'} />
                    <Tooltip 
                      formatter={(value) => `₹${value.toFixed(2)}`}
                      contentStyle={{
                        backgroundColor: darkMode ? '#2d2d2d' : 'white',
                        border: 'none',
                        borderRadius: '8px',
                        color: darkMode ? '#f5f5f5' : '#333',
                      }}
                    />
                    <Bar 
                      dataKey="amount" 
                      radius={[8, 8, 0, 0]}
                      animationDuration={800}
                    >
                      {barChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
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
          <div className="transactions-header">
            <h2>Transactions</h2>
            <div className="filter-buttons">
              <button
                className={`filter-btn ${filterType === 'all' ? 'active' : ''}`}
                onClick={() => setFilterType('all')}
              >
                All
              </button>
              <button
                className={`filter-btn income-filter ${filterType === 'income' ? 'active' : ''}`}
                onClick={() => setFilterType('income')}
              >
                ➕ Income
              </button>
              <button
                className={`filter-btn expense-filter ${filterType === 'expense' ? 'active' : ''}`}
                onClick={() => setFilterType('expense')}
              >
                ➖ Expense
              </button>
            </div>
          </div>

          {transactions.length === 0 ? (
            <p className="no-transactions">No transactions yet. Add one to get started!</p>
          ) : filteredTransactions.length === 0 ? (
            <p className="no-transactions">No transactions found for the selected filter.</p>
          ) : (
            <div className="transactions-list">
              {filteredTransactions.map((transaction) => (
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
