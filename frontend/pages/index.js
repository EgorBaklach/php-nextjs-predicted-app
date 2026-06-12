import Head from 'next/head';
import { useState } from 'react';
import DataCard from '../src/components/layout/DataCard';

export default function Home({ initialData }) {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      </Head>
      <DataCard title={initialData.title} text={initialData.text}>
        <button className="btn btn-success btn-lg" onClick={() => setCount(count + 1)}>
          Счетчик: {count}
        </button>
      </DataCard>
    </div>
  );
}

export async function getServerSideProps() {
  const { apiClient } = require('../src/services/apiClient');
  const { data } = await apiClient.fetchData('/');
  return { props: { initialData: data } };
}
