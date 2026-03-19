import { useParams } from 'react-router';
export function Moviedetail() {
  console.log('무비디테일', useParams());
  const text = useParams();
  return (
    <>
      <div>{text.id}</div>
    </>
  );
}
