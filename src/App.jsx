import React, { useState } from "react";

function App() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [finalPrice, setFinalPrice] = useState(null);
  const [savedAmount, setSavedAmount] = useState(null);

  const calculateDiscount = () => {
    if (!price || !discount) {
      alert("Please enter both values");
      return;
    }
    const discountAmount = (price * discount) / 100;
    const total = price - discountAmount;
    setSavedAmount(discountAmount.toFixed(2));
    setFinalPrice(total.toFixed(2));
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow p-4" style={{ width: "400px" }}>
        <h2 className="text-center mb-4">Discount Calculator</h2>

        <div className="mb-3">
          <label className="form-label">Original Price</label>
          <input
            type="number"
            placeholder="Enter Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Discount (%)</label>
          <input
            type="number"
            placeholder="Enter Discount %"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
            className="form-control"
          />
        </div>

        <button
          onClick={calculateDiscount}
          className="btn btn-primary w-100"
        >
          Calculate
        </button>

        {finalPrice !== null && (
          <div className="alert alert-success mt-4">
            <p><strong>Final Price:</strong> ₹{finalPrice}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
