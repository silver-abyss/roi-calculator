function InputForm({ values, onChange }) {
  const handleNumber = (field) => (e) => {
    const v = e.target.value;
    onChange({ ...values, [field]: v === '' ? 0 : Number(v) });
  };

  const handlePeriod = (e) => {
    onChange({ ...values, period: Number(e.target.value) });
  };

  return (
    <div className="card">
      <h2 className="card-title">Project Inputs</h2>

      <div className="field">
        <label htmlFor="initialInvestment">Initial Investment ($)</label>
        <input
          id="initialInvestment"
          type="number"
          min="0"
          value={values.initialInvestment}
          onChange={handleNumber('initialInvestment')}
        />
      </div>

      <div className="field">
        <label htmlFor="monthlyRevenue">Expected Monthly Revenue ($)</label>
        <input
          id="monthlyRevenue"
          type="number"
          min="0"
          value={values.monthlyRevenue}
          onChange={handleNumber('monthlyRevenue')}
        />
      </div>

      <div className="field">
        <label htmlFor="monthlyCosts">Monthly Operating Costs ($)</label>
        <input
          id="monthlyCosts"
          type="number"
          min="0"
          value={values.monthlyCosts}
          onChange={handleNumber('monthlyCosts')}
        />
      </div>

      <div className="field">
        <label htmlFor="period">Calculation Period (months)</label>
        <select id="period" value={values.period} onChange={handlePeriod}>
          <option value={12}>12</option>
          <option value={24}>24</option>
          <option value={36}>36</option>
        </select>
      </div>
    </div>
  );
}

export default InputForm;
