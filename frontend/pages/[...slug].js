import Head from 'next/head';
import DataCard from '../src/components/layout/DataCard';

export default function SlugPage({ data }) {
  return (
    <div>
      <Head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      </Head>
      <DataCard title={data.title} text={data.text} />
    </div>
  );
}

export async function getServerSideProps(context) {
  const { slug } = context.params;
  const path = '/' + slug.join('/');
  const { apiClient } = require('../src/services/apiClient');

  if (context.req.method !== 'GET') {
    context.res.statusCode = 405;
    return { props: { data: { title: 'Error 405', text: 'Method not allowed' } } };
  }

  const { data, status } = await apiClient.fetchData(path);
  context.res.statusCode = status;

  return { props: { data } };
}
