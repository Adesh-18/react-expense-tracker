import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [filter, setFilter] = useState("All");

  // GET: Load expenses from MongoDB
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/expenses")
      .then((response) => {
        setExpenses(response.data);
      })
      .catch((error) => {
        console.log("Error fetching expenses:", error);
      });
  }, []);

  // POST: Add expense to MongoDB
  async function addExpense(event) {
    event.preventDefault();

    if (title.trim() === "" || amount === "" || Number(amount) <= 0) {
      alert("Please enter a valid title and amount.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/expenses", {
        title: title.trim(),
        amount: Number(amount),
        category: category,
      });

      setExpenses((previousExpenses) => [...previousExpenses, response.data]);

      setTitle("");
      setAmount("");
      setCategory("Food");
    } catch (error) {
      console.log("Error adding expense:", error);
      alert("Failed to add expense");
    }
  }

  // PUT: Update expense
  async function editExpense(expense) {
    const newTitle = prompt("Enter new title:", expense.title);

    if (newTitle === null || newTitle.trim() === "") {
      return;
    }

    const newAmount = prompt("Enter new amount:", expense.amount);

    if (newAmount === null || newAmount === "" || Number(newAmount) <= 0) {
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:5000/api/expenses/${expense._id}`,
        {
          title: newTitle.trim(),
          amount: Number(newAmount),
          category: expense.category,
        },
      );

      setExpenses((previousExpenses) =>
        previousExpenses.map((item) =>
          item._id === expense._id ? response.data : item,
        ),
      );
    } catch (error) {
      console.log("Error updating expense:", error);
      alert("Failed to update expense");
    }
  }

  // DELETE: Delete expense from MongoDB
  async function deleteExpense(id) {
    try {
      await axios.delete(`http://localhost:5000/api/expenses/${id}`);

      setExpenses((previousExpenses) =>
        previousExpenses.filter((expense) => expense._id !== id),
      );
    } catch (error) {
      console.log("Error deleting expense:", error);
      alert("Failed to delete expense");
    }
  }

  // Filter expenses
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  // Calculate total
  const totalAmount = filteredExpenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="small-heading">PERSONAL FINANCE</p>

          <h1>Expense Tracker</h1>

          <p className="subtitle">Keep track of your daily spending</p>
        </div>

        <div className="wallet-icon">₹</div>
      </header>

      <main className="container">
        <section className="summary-card">
          <div>
            <p className="summary-label">
              Total {filter !== "All" ? `${filter} ` : ""}
              Expenses
            </p>

            <h2>₹{totalAmount.toLocaleString("en-IN")}</h2>

            <p className="summary-text">
              {filteredExpenses.length} expense
              {filteredExpenses.length !== 1 ? "s" : ""} displayed
            </p>
          </div>

          <div className="chart-icon">▥</div>
        </section>

        <section className="content-grid">
          {/* ADD EXPENSE */}

          <div className="form-card">
            <h2>Add Expense</h2>

            <p className="card-description">Enter your expense details below</p>

            <form onSubmit={addExpense}>
              <label htmlFor="title">Expense Name</label>

              <input
                id="title"
                type="text"
                placeholder="Example: Lunch, Bus ticket"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />

              <label htmlFor="amount">Amount</label>

              <div className="amount-input">
                <span>₹</span>

                <input
                  id="amount"
                  type="number"
                  min="1"
                  placeholder="0"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                />
              </div>

              <label htmlFor="category">Category</label>

              <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Health">Health</option>
                <option value="Other">Other</option>
              </select>

              <button className="add-button" type="submit">
                + Add Expense
              </button>
            </form>
          </div>

          {/* EXPENSE LIST */}

          <div className="expenses-card">
            <div className="expenses-heading">
              <div>
                <h2>Your Expenses</h2>

                <p className="card-description">
                  View and manage your expenses
                </p>
              </div>

              <select
                className="filter-select"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              >
                <option value="All">All Categories</option>

                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Bills">Bills</option>
                <option value="Health">Health</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {filteredExpenses.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🧾</div>

                <h3>No expenses found</h3>

                <p>Add your first expense to see it here.</p>
              </div>
            ) : (
              <div className="expense-list">
                {filteredExpenses.map((expense) => (
                  <div className="expense-item" key={expense._id}>
                    <div className="expense-left">
                      <div
                        className={`category-icon ${expense.category.toLowerCase()}`}
                      >
                        {getCategoryIcon(expense.category)}
                      </div>

                      <div>
                        <h3>{expense.title}</h3>

                        <span className="category-name">
                          {expense.category}
                        </span>
                      </div>
                    </div>

                    <div className="expense-right">
                      <strong>₹{expense.amount.toLocaleString("en-IN")}</strong>

                      {/* EDIT BUTTON */}
                      <button onClick={() => editExpense(expense)}>Edit</button>

                      {/* DELETE BUTTON */}
                      <button
                        className="delete-button"
                        onClick={() => deleteExpense(expense._id)}
                        title="Delete expense"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer>Built with React • Your data is stored in MongoDB</footer>
    </div>
  );
}

function getCategoryIcon(category) {
  const icons = {
    Food: "🍴",
    Travel: "🚌",
    Shopping: "🛍️",
    Bills: "📄",
    Health: "💊",
    Other: "📌",
  };

  return icons[category] || "📌";
}

export default App;
