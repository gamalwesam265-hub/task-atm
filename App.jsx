import { useState } from "react"
import Header from "./components/Header";
import Input from "./components/Input";
import Result from "./components/Result";

function App() {
  const [notes, setNotes] = useState({});

  const calculateNotes = (amount) => {
    let remaining = Number(amount) || 0;
    const denominations = [200, 100, 50, 1];
    const result = {};

    denominations.forEach((note) => {
      result[note] = Math.floor(remaining / note);
      remaining %= note;
    });

    setNotes(result);
  };

  return (
    <div>
      <Header />
      <Input onCalculate={calculateNotes} />
      <Result notes={notes} />
    </div>
  );
}

export default App;