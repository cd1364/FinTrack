import { useEffect, useState } from 'react';

import './App.css';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Expenses from './pages/Expenses';
import { expenseService } from './services/expenseService';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const data = await expenseService.getExpenses();
      setExpenses(data);
      setError('');
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleCreateExpense = async (expenseData) => {
    try {
      const createdExpense = await expenseService.createExpense(expenseData);
      setExpenses((previous) => [...previous, createdExpense]);
      setError('');
    } catch (createError) {
      setError(createError.message);
    }
  };

  const handleUpdateExpense = async (id, expenseData) => {
    try {
      const updatedExpense = await expenseService.updateExpense(id, expenseData);
      setExpenses((previous) =>
        previous.map((expense) =>
          expense.id === id ? updatedExpense : expense,
        ),
      );
      setError('');
    } catch (updateError) {
      setError(updateError.message);
    }
  };

  const handleDeleteExpense = async (id) => {
    try {
      await expenseService.deleteExpense(id);
      setExpenses((previous) => previous.filter((expense) => expense.id !== id));
      if (editingExpense && editingExpense.id === id) {
        setEditingExpense(null);
      }
      setError('');
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  return (
    <div className="app-shell">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      {error ? <div className="status-message error">{error}</div> : null}

      {loading ? (
        <div className="status-message">Loading expenses...</div>
      ) : currentPage === 'dashboard' ? (
        <Dashboard expenses={expenses} />
      ) : (
        <Expenses
          expenses={expenses}
          onCreate={handleCreateExpense}
          onUpdate={handleUpdateExpense}
          onDelete={handleDeleteExpense}
          editingExpense={editingExpense}
          setEditingExpense={setEditingExpense}
        />
      )}
    </div>
  );
}

export default App;
