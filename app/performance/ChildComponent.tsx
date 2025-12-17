import React, { useEffect } from "react";
import { NestedChildComponent } from "./NestedChildComponent";

interface ChildComponentProp {
  prop1: string;
  doCalculation: () => number;
}

export const ChildComponent = React.memo(({ prop1 }: ChildComponentProp) => {
  useEffect(() => {
    console.log("ChildComponent render");
  });
  return (
    <>
      <div>{prop1}</div>
      <NestedChildComponent>
        <button>This is a nested children</button>
      </NestedChildComponent>
    </>
  );
});
