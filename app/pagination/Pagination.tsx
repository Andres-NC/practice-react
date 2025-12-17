import { useEffect, useState } from "react";

interface Pagination {
  current: number;
  nextPage: number;
  previousPage: number;
  amount: number;
  items: any[];
}

export const Pagination = () => {
  const [countries, setCountries] = useState<any[]>();
  const [pagination, setPagination] = useState<Pagination>({
    current: 0,
    nextPage: 0,
    previousPage: 0,
    amount: 0,
    items: [],
  });
  useEffect(() => {
    loadCountries();
  }, []);

  useEffect(() => {
    if (countries) {
      console.log(countries);
      setPagination({
        ...pagination,
        amount: countries.length / 10,
        items: countries.slice(0, 10),
      });
    }
  }, [countries]);

  const loadCountries = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) throw new Error("Error");

    const results = await response.json();
    setCountries(results);
  };

  const handlePagination = (event) => {
    const id = event.target.id - 1;
    setPagination({
      ...pagination,
      current: id,
      items: countries?.slice(10 * id, 10 * id + 10) ?? [],
    });
  };

  const handlePrev = () => {
    const id = pagination.current - 1;
    console.log(id);
    if (id >= 0) {
      setPagination({
        ...pagination,
        current: id,
        items: countries?.slice(10 * id, 10 * id + 10) ?? [],
      });
    }
  };

  const handleNext = () => {
    const id = pagination.current + 1;
    if (id < pagination.amount) {
      setPagination({
        ...pagination,
        current: id,
        items: countries?.slice(10 * id, 10 * id + 10) ?? [],
      });
    }
  };

  return (
    <>
      {pagination.items?.map((country) => (
        <div key={country.id}>
          <span>{country.id}</span>
        </div>
      ))}
      <div style={{ display: "flex" }}>
        <button onClick={handlePrev}>Prev</button>
        {Array.from({ length: pagination.amount }, (_, index) => (
          <button
            key={index + 1}
            id={index + 1 + ""}
            onClick={handlePagination}
            style={{
              backgroundColor: pagination.current === index ? "green" : "blue",
              color: "white",
            }}
          >
            {index + 1}
          </button>
        ))}
        <button onClick={handleNext}>next</button>
      </div>
    </>
  );
};
