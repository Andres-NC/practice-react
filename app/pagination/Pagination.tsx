import { useEffect, useState } from "react";
import "./styles.css";

interface country {
  body: string;
  id: number;
  title: string;
  userId: string;
}

interface pagination {
  current: number;
  next: number;
  previous: number;
  items: country[] | undefined;
  amount: number;
}

export const Pagination = () => {
  const [countries, setCountries] = useState<country[] | undefined>();
  const [pagination, setPagination] = useState<pagination>({
    current: 0,
    next: 0,
    previous: 0,
    items: [],
    amount: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setPagination({
      ...pagination,
      items: countries?.slice(0, 10),
      amount: countries?.length ? countries?.length / 10 : 0,
    });
  }, [countries]);

  const fetchData = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
      throw new Error("There was an error");
    }
    const data = await response.json();
    console.log(data);
    setCountries(data);
  };

  const handlePagination = (event: any) => {
    const button = event.target as HTMLButtonElement;
    const start = Number(button.id) * 10;
    setPagination({
      ...pagination,
      items: countries?.slice(start, start + 10),
      current: Number(button.id),
    });
  };

  const handlePrev = (event: any) => {
    if (pagination.current > 0) {
      const start = (pagination.current - 1) * 10;
      setPagination({
        ...pagination,
        items: countries?.slice(start, start + 10),
        current: pagination.current - 1,
      });
      console.log(start);
    }
  };

  const handleNext = (event: any) => {
    if (pagination.current < pagination.amount - 1) {
      const start = (pagination.current + 1) * 10;
      setPagination({
        ...pagination,
        items: countries?.slice(start, start + 10),
        current: pagination.current + 1,
      });
      console.log(start);
    }
  };

  return (
    <div>
      {pagination.items?.map((country) => (
        <div>
          <span>{country.id} - </span>
          <span>{country.title}</span>
        </div>
      ))}
      <button onClick={handlePrev}>prev</button>
      {Array.from({ length: pagination.amount }, (_, index) => (
        <button
          id={`${index}`}
          onClick={handlePagination}
          style={{
            backgroundColor:
              pagination.current === index ? "blue" : "transparent",
            color: pagination.current === index ? "white" : "black",
          }}
          // className={`${pagination.current === index ? "active" : ""}`}
        >
          {index + 1}
        </button>
      ))}
      <button onClick={handleNext}>next</button>
    </div>
  );
};
