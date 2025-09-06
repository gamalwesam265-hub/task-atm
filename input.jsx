import { useState } from "react";

function Input({ onCalculate }) {
  const [amount, setAmount] = useState("");

  const handleClick = () => {
    if (amount) {
      onCalculate(parseInt(amount));
      setAmount(""); // يمسح القيمة بعد الحساب
    }
  };

  return (
    <div>
      <input
        type="number"
        placeholder="ادخل المبلغ"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleClick}>احسب</button>
    </div>
  );
}

export default Input;