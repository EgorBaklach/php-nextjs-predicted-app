import Head from 'next/head';

export default function ErrorPage({ data, statusCode }) {
  return (
    <div>
      <Head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
      </Head>
      <div className="container mt-5">
        <div className="card text-center shadow">
          <div className={`card-header ${statusCode === 200 ? 'bg-primary' : 'bg-danger'} text-white`}>
            <h1>{data.title}</h1>
          </div>
          <div className="card-body">
            <p className="card-text fs-4">{data.text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { slug } = context.params;
  const path = '/' + slug.join('/');
  
  // Проверяем метод входящего запроса
  if (context.req.method !== 'GET') {
    context.res.statusCode = 405;
    return {
      props: { 
        data: { title: 'Error 405', text: 'Method not allowed' }, 
        statusCode: 405 
      },
    };
  }
  
  try {
    const res = await fetch(`http://backend:8080${path}`);
    const data = await res.json();
    
    context.res.statusCode = res.status;
    
    return {
      props: { data, statusCode: res.status },
    };
  } catch (e) {
    context.res.statusCode = 500;
    return {
      props: { data: { title: 'Error 500', text: 'Backend unreachable' }, statusCode: 500 },
    };
  }
}
