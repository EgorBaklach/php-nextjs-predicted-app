import Head from 'next/head';
import { useState, useEffect } from 'react';

export default function Home({ initialData }) {
  const [data, setData] = useState(initialData);
  const [count, setCount] = useState(0);

  return (
    <div>
      <Head>
        <link 
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" 
          rel="stylesheet" 
        />
      </Head>
      <div className="container mt-5">
        <div className="card text-center shadow">
          <div className="card-header bg-primary text-white">
            <h1>{data.title}</h1>
          </div>
          <div className="card-body">
            <p className="card-text fs-4">{data.text}</p>
            <button 
              className="btn btn-success btn-lg" 
              onClick={() => setCount(count + 1)}
            >
              Счетчик: {count}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch('http://backend:8080/');
    const data = await res.json();
    return { props: { initialData: data } };
  } catch (e) {
    return { props: { initialData: { title: 'Error', text: 'Backend unreachable' } } };
  }
}
