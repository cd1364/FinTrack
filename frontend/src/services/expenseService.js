const API_BASE_URL = 'http://127.0.0.1:8001';

async function request(url, options = {}) {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || 'Something went wrong');
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const expenseService = {
  getExpenses: () => request('/expenses'),
  getExpense: (id) => request(`/expenses/${id}`),
  createExpense: (expense) =>
    request('/expenses', {
      method: 'POST',
      body: JSON.stringify(expense),
    }),
  updateExpense: (id, expense) =>
    request(`/expenses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(expense),
    }),
  deleteExpense: (id) =>
    request(`/expenses/${id}`, {
      method: 'DELETE',
    }),
};
