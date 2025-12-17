import { useFetch } from "./useFetch";

export const CustomHook = () => {
  const [data, loading, error] = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {data?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
};

// const useFetch = (url) => {
//   const [data, setData] = useState();
//   const [loading, setLoading] = useState();
//   const [error, setError] = useState();

//   useEffect(() => {
//     console.log("useFetch");
//     const fetchData = async () => {
//       setLoading(true);
//       const data = await fetch(url);

//       if (data.success) {
//         setData(data);
//       } else {
//         setError(true);
//       }

//       setLoading(false);
//     };

//     fetchData();
//   });
//   return [data, loading, error];
// };
