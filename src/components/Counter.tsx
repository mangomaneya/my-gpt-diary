import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [userInput, setUserInput] = useState("");

  const handleClickPlus = () => {
    setCount(count + 1);
  };
  const handleClickMinus = () => {
    setCount(count - 1);
  };

  const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value);
  };
  const handleEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setUserInput("");
      const num = Number(userInput);
      if (Number.isInteger(num)) setCount(num);
    }
  };
  return (
    <>
      <div>current count : {count}</div>
      <div>
        <div>count value input : </div>
        <input
          value={userInput}
          onChange={handleUserInput}
          onKeyDown={handleEnter}
        />
      </div>
      <div>
        <div>buttons : </div>
        <button onClick={handleClickMinus}>-</button>
        <button onClick={handleClickPlus}>+</button>
      </div>
    </>
  );
};

export default Counter;
