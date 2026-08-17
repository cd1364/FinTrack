import SummaryCard from '../components/SummaryCard';

function Dashboard({ expenses, onEdit, onDelete }) {
  const totalExpenses = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);

  const currentDate = new Date();
  const currentMonthExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return (
      expenseDate.getMonth() === currentDate.getMonth() &&
      expenseDate.getFullYear() === currentDate.getFullYear()
    );
  });

  const monthTotal = currentMonthExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );

  const recentExpenses = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  return (
    <div className="page">
      <section className="summary-grid">
        <SummaryCard
          label="Total Expenses"
          value={`₹${totalExpenses.toLocaleString('en-IN')}`}
          detail="All records"
        />
        <SummaryCard
          label="This Month"
          value={`₹${monthTotal.toLocaleString('en-IN')}`}
          detail="Current month only"
        />
        <SummaryCard
          label="Number of Expenses"
          value={String(expenses.length)}
          detail="Total items"
        />
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Recent Expenses</h2>
        </div>

        <div className="recent-list">
          {recentExpenses.length === 0 ? (
            <p className="empty-state-text">No expenses added yet.</p>
          ) : (
            recentExpenses.map((expense) => (
              <div key={expense.id} className="recent-item">
                <div>
                  <strong>{expense.title}</strong>
                  <small>{expense.category}</small>
                </div>
                <div className="recent-meta">
                  <span>₹{Number(expense.amount).toLocaleString('en-IN')}</span>
                  <small> {expense.date}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
