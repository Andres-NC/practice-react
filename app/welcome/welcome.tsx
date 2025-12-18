import { Pagination } from "../pagination/Pagination";
import { Books } from "../books/Books";
import { useState } from "react";

export interface Library {
  title: string;
  author: string;
  readingStatus: boolean;
  time: number;
}

export function Welcome() {
  const [myState, setMyState] = useState<number>(0);
  const [library, setLibrary] = useState([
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
  ]);

  const handleChangeState = () => {
    setMyState(myState + 1);
  };
  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      {/* <Pagination /> */}
      <Books library={library} />

      <button onClick={handleChangeState}>Change state</button>
      {myState}
    </main>
  );
}
