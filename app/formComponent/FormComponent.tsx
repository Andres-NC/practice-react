import { useRef, useState } from "react";

export const FormComponent = () => {
  const [colorsForm, setColorsForms] = useState<string[]>([]);
  const inputRef = useRef(null);

  const handleColorChange = (event: any) => {
    if (event.target.checked) {
      setColorsForms([...colorsForm, event?.target?.value ?? ""]);
    } else {
      setColorsForms([
        ...colorsForm.filter((color) => color !== event.target.value),
      ]);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log((inputRef.current as unknown as HTMLInputElement).value);
    console.log(colorsForm);
  };

  return (
    <form>
      <input ref={inputRef} type="text" placeholder="input for testing" />
      <label>Blue</label>
      <input
        type="checkbox"
        name="blue"
        value="blue"
        onChange={handleColorChange}
      />
      <label>Red</label>
      <input
        type="checkbox"
        name="red"
        value="red"
        onChange={handleColorChange}
      />
      <button onClick={handleSubmit}>Submit form</button>
    </form>
  );
};
