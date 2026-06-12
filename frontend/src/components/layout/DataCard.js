export default function DataCard({ title, text, children }) {
  return (
    <div className="container mt-5">
      <div className="card text-center shadow">
        <div className={`card-header ${title.includes('Error') ? 'bg-danger' : 'bg-primary'} text-white`}>
          <h1>{title}</h1>
        </div>
        <div className="card-body">
          <p className="card-text fs-4">{text}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
