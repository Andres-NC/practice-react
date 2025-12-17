import { CounterComponent } from "../counterComponent/CounterComponent";
import { FormComponent } from "../formComponent/FormComponent";
import { CustomHook } from "../customHook/CustomHook";
import { ParentComponent } from "../performance/ParentComponent";
import { Pagination } from "../pagination/Pagination";
import { Books } from "~/Books/Books";

export function Welcome() {
  let library = [
    {
      title: "Bill Gates",
      author: "The Road Ahead",
      readingStatus: true,
      time: 3.5,
    },
    {
      title: "Steve Jobs",
      author: "Walter Isaacson",
      readingStatus: true,
      time: 8.1,
    },
    {
      title: "Mockingjay: The Final Book of The Hunger Games",
      author: "Suzanne Collins",
      readingStatus: false,
      time: 0,
    },
  ];

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      {/* <CounterComponent />
      <FormComponent />
      <CustomHook />
      <ParentComponent /> */}
      {/* <Pagination /> */}
      <Books library={library} />
    </main>
  );
}
