import { useReducer } from "react";

export const CounterComponent = () => {
  const [counter, dispatch] = useReducer(counterReducer, 0);

  const handleIncrement = () => {
    console.log(counter);
    dispatch({
      type: "increment",
      counter: counter + 1,
    });
  };

  const handleDecrement = () => {
    dispatch({
      type: "decrement",
      counter: counter - 1,
    });
  };

  const handleReset = () => {
    dispatch({
      type: "reset",
      counter: 0,
    });
  };

  return (
    <div>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleReset}>Reset</button>
      {counter}
    </div>
  );
};

const counterReducer = (
  counter: number,
  action: { type: string; counter: number }
): number => {
  switch (action.type) {
    case "increment": {
      window.localStorage.setItem("counter", `${action.counter}`);
      return ++counter;
    }
    case "decrement": {
      window.localStorage.setItem("counter", `${action.counter}`);
      return action.counter;
    }
    case "reset": {
      window.localStorage.setItem("counter", `${action.counter}`);
      return action.counter;
    }
    default: {
      console.error("no option available;");
      return counter;
    }
  }
};
