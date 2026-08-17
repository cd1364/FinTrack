import { useState } from 'react';

import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

const emptyForm = {
  title: '',
  amount: '',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
  description: '',
};

function Expenses({
  expenses,
  onCreate,
  onUpdate,
  onDelete,
  editingExpense,
  setEditingExpense,
}) {
  const [formData, setFormData] = useState(emptyForm);

  const resetForm = () => {
    setFormData(emptyForm);
  };

  const handleFormChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const submitExpense = async (event) => {
    event.preventDefault();

    const payload = {
      title: formData.title,
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
      description: formData.description,
    };

    if (editingExpense) {
      await onUpdate(editingExpense.id, payload);
      setEditingExpense(null);
    } else {
      await onCreate(payload);
    }

    resetForm();
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setFormData({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date,
      description: expense.description || '',
    });
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this expense?');
    if (confirmed) {
      onDelete(id);
    }
  };

  return (
    <div className="page expenses-page">
      <div className="panel">
        <div className="panel-header">
          <h2>{editingExpense ? 'Edit Expense' : 'Add Expense'}</h2>
        </div>

        <ExpenseForm
          formData={formData}
          onChange={handleFormChange}
          onSubmit={submitExpense}
          submitLabel={editingExpense ? 'Update Expense' : 'Add Expense'}
        />
      </div>

      <ExpenseList expenses={expenses} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default Expenses;
