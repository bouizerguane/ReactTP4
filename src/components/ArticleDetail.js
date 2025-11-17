import { useParams, Link } from "react-router-dom";

export default function ArticleDetail({ articles }) {
  const { id } = useParams();
  const article = articles.find((a) => a.id.toString() === id);

  if (!article) {
    return (
      <div className="alert alert-danger text-center">
        <i className="fas fa-exclamation-triangle fa-2x mb-3"></i>
        <h4>Article non trouvé</h4>
        <p>L'article que vous recherchez n'existe pas.</p>
        <Link to="/" className="btn btn-primary">
          <i className="fas fa-home me-1"></i>
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h1 className="h3 mb-0">{article.titre}</h1>
      </div>
      <div className="card-body">
        <p className="card-text fs-5">{article.contenu}</p>
      </div>
      <div className="card-footer bg-light">
        <Link to="/" className="btn btn-outline-primary">
          <i className="fas fa-arrow-left me-1"></i>
          Retour à l'accueil
        </Link>
        <Link
          to={`/edit-article/${article.id}`}
          className="btn btn-warning ms-2"
        >
          <i className="fas fa-edit me-1"></i>
          Modifier
        </Link>
      </div>
    </div>
  );
}
