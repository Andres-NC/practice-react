import { useEffect, useState } from "react";

export const Books = ({ library }: { library: any }) => {
  const [booksReaded, setBooksReaded] = useState();
  const [title, setTitle] = useState();
  const [author, setAuthor] = useState();
  const [time, setTime] = useState();
  const [readingStatus, setReadingStatus] = useState<boolean>();
  const [libraryState, setLibraryState] = useState<any[]>();
  useEffect(() => {
    setLibraryState(library);
  }, [library]);

  useEffect(() => {
    const booksReaded = libraryState?.filter((item: any) => item.readingStatus);
    console.log(booksReaded);
    setBooksReaded(booksReaded as any);
  }, [libraryState]);

  const handleAddNewBook = (event: any) => {
    event.preventDefault();
    console.log(title, author, time, readingStatus);
    setLibraryState([
      ...(libraryState as any[]),
      {
        title: title,
        author: author,
        readingStatus: readingStatus,
        time: time,
      },
    ]);
  };

  return (
    <div>
      <form onSubmit={handleAddNewBook}>
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => {
            console.log(e);
            setTitle((e as any).target.value);
          }}
        />
        Author
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor((e as any).target.value)}
        />
        ReadingStatus yes
        <input
          onChange={(e) =>
            setReadingStatus((e as any).target.checked ? true : false)
          }
          type="radio"
          value="yes"
          name="readingStatus"
        />{" "}
        no
        <input
          onChange={(e) =>
            setReadingStatus((e as any).target.checked ? false : true)
          }
          type="radio"
          value="no"
          name="readingStatus"
        />
        Time
        <input
          type="text"
          value={time}
          onChange={(e) => setTime((e as any).target.value)}
        />
        <button type="submit">Add new books</button>
      </form>
      {booksReaded &&
        (booksReaded as any)?.map((item: any) => <p>{item.title}</p>)}
    </div>
  );
};
