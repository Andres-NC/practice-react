import { memo, useEffect, useState } from "react";
import type { Library } from "../welcome/welcome";

export const Books = memo(({ library }: { library: Library[] }) => {
  const [libraryState, setLibraryState] = useState<Library[]>();

  useEffect(() => {
    console.log("re render");
    setLibraryState([...library]);
  }, []);

  useEffect(() => {
    console.log("re render");
  });

  const handleSubmit = (event: any) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    console.log(formData.getAll("readingStatus"));
    const newBook: Library = {
      title: formData.get("title")?.toString() || "",
      author: formData.get("author")?.toString() || "",
      readingStatus: formData.get("readingStatus") === "read" ? true : false,
      time: Number(formData.get("time")) | 0,
    };
    setLibraryState([...library, newBook]);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        Author: <input type="text" name="author" />
        Time: <input type="text" name="time" />
        Title: <input type="text" name="title" />
        read: <input type="radio" name="readingStatus" value="read" />
        no read: <input type="radio" name="readingStatus" value="no-read" />
        <button type="submit">add book</button>
      </form>

      {libraryState
        ?.filter((item) => item.readingStatus)
        .map((item) => (
          <div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                border: "1px solid black",
              }}
            >
              <span>{item.author}</span>
              <span>{item.readingStatus}</span>
              <span>{item.time}</span>
              <span>{item.title}</span>
            </div>
          </div>
        ))}
    </div>
  );
});
