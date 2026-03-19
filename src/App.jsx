import { useState, useEffect } from 'react';
import api from './api/axios';
import { Outlet, Link } from 'react-router';
import { Header } from './components/Header';

export default function App() {
  // useEffect: 컴포넌트 내의 함수실행 시점 제어
  // useState: 컴포넌트 내의 데이터 (상태관리) 변경시 컴포넌트 리로드
  const [now, setNow] = useState([]);

  async function loadMovie() {
    const res1 = await api.get(`now_playing`);
    const data = res1.data.results;

    setNow(data);
  }
  // 컴포넌트 그려질때 딱한번 실행됨
  useEffect(() => {
    loadMovie();
  }, []);

  return (
    <>
      <Header />
      <div className="grid auto-rows-auto grid-cols-2 md:grid-cols-4 gap-10">
        {now.map((el) => (
          <div key={el.id} className="py-10">
            <Link to={`/movie/${el.id}`}>
              <img
                src={`https://image.tmdb.org/t/p/w500/${el.poster_path}`}
                alt=""
              />
              {el.original_title}
            </Link>
          </div>
        ))}
      </div>
      <Outlet />
    </>
  );
}
