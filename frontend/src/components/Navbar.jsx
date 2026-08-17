function Navbar({ currentPage, onNavigate }) {
  const navItems = ['dashboard', 'expenses'];

  return (
    <header className="navbar">
      <div className="brand">Expense Tracker</div>
      <nav className="nav-links" aria-label="Main navigation">
        {navItems.map((item) => (
          <button
            key={item}
            type="button"
            className={currentPage === item ? 'nav-button active' : 'nav-button'}
            onClick={() => onNavigate(item)}
          >
            {item === 'dashboard' ? 'Dashboard' : 'Expenses'}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
