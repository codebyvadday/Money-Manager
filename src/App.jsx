import { useState } from "react";

const init = { title: "", amount: "", type: "Income" };

export default function MoneyManager() {
  const [txns, setTxns] = useState([]);
  const [form, setForm] = useState(init);

  const income   = txns.filter(t => t.type === "Income").reduce((s, t) => s + t.amount, 0);
  const expenses = txns.filter(t => t.type === "Expense").reduce((s, t) => s + t.amount, 0);
  const balance  = income - expenses;

  const fmt = n =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);

  const handleAdd = () => {
    const amt = parseFloat(form.amount);
    if (!form.title.trim() || isNaN(amt) || amt <= 0) return;
    setTxns([...txns, { id: Date.now(), title: form.title.trim(), amount: amt, type: form.type }]);
    setForm(init);
  };

  return (
    <div className="mm-root">
      <div className="mm-card">

        {/* Banner */}
        <div className="mm-banner">
          <div className="mm-dots" />
          <div className="mm-banner-name">Hi, Richard 👋</div>
          <div className="mm-banner-sub">
            Welcome back to your <span className="mm-banner-hl">Money Manager</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mm-summary">
          <div className="mm-stat">
            <div className="mm-icon mm-icon-bal">💼</div>
            <div>
              <div className="mm-stat-label">Balance</div>
              <div className="mm-stat-value">{fmt(balance)}</div>
            </div>
          </div>
          <div className="mm-stat">
            <div className="mm-icon mm-icon-inc">💰</div>
            <div>
              <div className="mm-stat-label">Income</div>
              <div className="mm-stat-value inc">{fmt(income)}</div>
            </div>
          </div>
          <div className="mm-stat">
            <div className="mm-icon mm-icon-exp">💸</div>
            <div>
              <div className="mm-stat-label">Expenses</div>
              <div className="mm-stat-value exp">{fmt(expenses)}</div>
            </div>
          </div>
        </div>

        {/* Bottom Panels */}
        <div className="mm-bottom">

          {/* Add Transaction */}
          <div className="mm-panel">
            <div className="mm-panel-title">Add Transaction</div>

            <label className="mm-field-label">Title</label>
            <input
              className="mm-input"
              placeholder="e.g. Salary"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
            />

            <label className="mm-field-label">Amount</label>
            <input
              className="mm-input"
              type="number"
              min="0"
              placeholder="0.00"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
            />

            <label className="mm-field-label">Type</label>
            <select
              className="mm-select"
              value={form.type}
              onChange={e => setForm({ ...form, type: e.target.value })}
            >
              <option>Income</option>
              <option>Expense</option>
            </select>

            <button className="mm-btn" onClick={handleAdd}>+ Add</button>
          </div>

          {/* History */}
          <div className="mm-panel">
            <div className="mm-panel-title">History</div>
            <table className="mm-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Amount</th>
                  <th>Type</th>
                </tr>
              </thead>
              <tbody>
                {txns.length === 0 ? (
                  <tr>
                    <td className="mm-empty" colSpan={3}>No transactions yet</td>
                  </tr>
                ) : (
                  txns.map(t => (
                    <tr key={t.id}>
                      <td>{t.title}</td>
                      <td>
                        <span
                          className="mm-mono"
                          style={{ color: t.type === "Income" ? "#00d296" : "#ff5064" }}
                        >
                          {fmt(t.amount)}
                        </span>
                      </td>
                      <td>
                        <span className={`mm-badge ${t.type === "Income" ? "inc" : "exp"}`}>
                          {t.type}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
