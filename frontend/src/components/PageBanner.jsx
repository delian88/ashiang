import { Link } from 'react-router-dom';

export default function PageBanner({ title, crumb }) {
  return (
    <section className="page-banner">
      <div className="container">
        <h1>{title}</h1>
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{crumb || title}</span>
        </div>
      </div>
    </section>
  );
}
