import { useContext } from "react";

export const NestedChildComponent = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  // const myContext = useContext('value');
  return <>{children}</>;
};
