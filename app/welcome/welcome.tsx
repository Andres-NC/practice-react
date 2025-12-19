export function Welcome() {
  const myBrackets = [`[{()}]`, `{}((()))`, `[)`, `()]`, "}}}"];
  const bracketsObject = [
    { open: "(", close: ")" },
    { open: "{", close: "}" },
    { open: "[", close: "]" },
  ];

  const balancedBrackets = () => {
    myBrackets.forEach((myBracket) => {
      const myBracketArray = myBracket.split("");
      const newArray: any[] = [];
      myBracketArray.forEach((item, index) => {
        const bracketObject = bracketsObject.find(
          (bracketObj) => bracketObj.open === item
        );

        if (bracketObject) {
          newArray.push(item);
        } else {
          const myNewItem = newArray.pop();

          if (!myNewItem) {
            console.log("not balanced", myBracket);
          }
          const myNewBracketObject = bracketsObject.find(
            (bracketObj) => bracketObj.open === myNewItem
          );

          if (myNewBracketObject?.close !== item) {
            console.log("not balanced", myBracket);
          }
        }
      });

      if (newArray.length !== 0) {
        console.log("not balanced", myBracket);
      }
    });
  };

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      Hello world
      <button onClick={balancedBrackets}>Balance brackets</button>
    </main>
  );
}
