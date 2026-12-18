
import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000/api/expenses";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  async function fetchExpenses() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Could not load expenses");
      const data = await response.json();
      setExpenses(data);
      setError("");
    } catch {
      setError("Could not connect to the server. Check that the backend is running.");
    }
  }

  useEffect(() => {
    fetchExpenses();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!title.trim() || !amount || Number(amount) <= 0) {
      setError("Enter a title and a valid positive amount.");
      return;
    }

    const expense = { title, amount: Number(amount), category, date, description };
    const url = editingId ? `${API}/${editingId}` : API;

    try {
      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expense)
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not save expense");

      resetForm();
      fetchExpenses();
    } catch (err) {
      setError(err.message);
    }
  }

  function resetForm() {
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().slice(0, 10));
    setDescription("");
    setEditingId(null);
  }

  function editExpense(expense) {
    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);
    setDate(expense.date.slice(0, 10));
    setDescription(expense.description || "");
    setEditingId(expense._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteExpense(id) {
    if (!window.confirm("Delete this expense?")) return;

    try {
      const response = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete expense");
      fetchExpenses();
    } catch (err) {
      setError(err.message);
    }
  }

  const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <main className="container">
      <header className="header">
        <div>
          <p className="eyebrow">STUDENT FINANCE MANAGER</p>
          <h1>Campus Expense Tracker</h1>
          <p className="subtitle">Keep track of where your money goes.</p>
        </div>
        <div className="total-card">
          <span>Total spending</span>
          <strong>₹{total.toFixed(2)}</strong>
          <small>{expenses.length} expenses recorded</small>
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      <section className="form-card">
        <h2>{editingId ? "Edit expense" : "Add a new expense"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Expense title
              <input value={title} onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Lunch" required />
            </label>

            <label>
              Amount (₹)
              <input type="number" min="0.01" step="0.01" value={amount}
                onChange={e => setAmount(e.target.value)} placeholder="0.00" required />
            </label>

            <label>
              Category
              <select value={category} onChange={e => setCategory(e.target.value)}>
                {["Food", "Travel", "Books", "Shopping", "Education", "Other"].map(item =>
                  <option key={item}>{item}</option>
                )}
              </select>
            </label>

            <label>
              Date
              <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
            </label>
          </div>

          <label>
            Description
            <textarea value={description} onChange={e => setDescription(e.target.value)}
              placeholder="Optional notes..." rows="2" />
          </label>

          <div className="form-actions">
            <button type="submit">{editingId ? "Update expense" : "Add expense"}</button>
            {editingId && <button type="button" className="cancel" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </section>

      <section className="list-section">
        <h2>Your expenses</h2>
        {expenses.length === 0 ? (
          <div className="empty">No expenses yet. Add your first expense above!</div>
        ) : (
          <div className="expense-list">
            {expenses.map(item => (
              <article className="expense-item" key={item._id}>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.category} · {new Date(item.date).toLocaleDateString("en-IN")}</p>
                  {item.description && <small>{item.description}</small>}
                </div>
                <div className="expense-right">
                  <strong>₹{Number(item.amount).toFixed(2)}</strong>
                  <div>
                    <button className="edit" onClick={() => editExpense(item)}>Edit</button>
                    <button className="delete" onClick={() => deleteExpense(item._id)}>Delete</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
