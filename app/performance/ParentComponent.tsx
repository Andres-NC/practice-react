import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  createContext,
} from "react";
import { ChildComponent } from "./ChildComponent";

const MyCustomContext = createContext("default");

export const ParentComponent = () => {
  const [name, setName] = useState<string>();

  useEffect(() => {
    console.log("parentComponent render");
  });

  const doCalculation = useCallback(() => {
    console.log("docalculation");
    return 0;
  }, []);

  const calculation = useMemo(() => {
    console.log("renderDoCalculation");
    return 0;
  }, []);

  const handleButton = () => {
    setName("Andres" + Math.random());
  };

  return (
    <MyCustomContext.Provider value="testing">
      <div>
        Hello{" "}
        <ChildComponent prop1="My name is" doCalculation={doCalculation} />{" "}
        {name}
        <button onClick={handleButton}> add name</button>
        {calculation}
      </div>
    </MyCustomContext.Provider>
  );
};
