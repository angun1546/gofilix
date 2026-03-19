import { useParams } from "react-router";
export function MovieDetail() {
  console.log(useParams());
  const text = useParams();
  return (
    <>
      <div>{text.id}</div>
    </>
  );
}
