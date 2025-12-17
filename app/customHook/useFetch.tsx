import { useState, useEffect } from "react";

export function useFetch(url) {
  const [data, setData] = useState<any>();
  const [loading, setLoading] = useState<boolean>();
  const [error, setError] = useState<boolean>();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await fetch(url);
      console.log(data);

      if (data.ok) {
        const dataJson = await data.json();
        console.log(dataJson);
        setData(dataJson);
      } else {
        setError(true);
      }

      setLoading(false);
    };

    fetchData();
  }, []);
  return [data, loading, error];
}
