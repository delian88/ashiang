import { Link } from 'react-router-dom';

export default function PageBanner({ title, crumb }) {
  return (
    <section className="page-banner">
      <div className="container">
        <h1 className="banner-title-anim">{title}</h1>
        <div className="breadcrumb banner-crumb-anim">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{crumb || title}</span>
        </div>
      </div>
    </section>
  );
}
