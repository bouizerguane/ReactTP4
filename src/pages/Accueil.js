import ArticleList from "../components/ArticleList";
import AddArticleForm from "../components/AddArticleForm";

export default function Accueil({ articles, onAddArticle, onDeleteArticle }) {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          {/* En-tête élégant */}
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold text-primary mb-3">
              Articles Récents
            </h2>
            <p className="lead text-muted">
              Découvrez nos derniers articles et ajoutez les vôtres
            </p>
          </div>

          {/* Formulaire d'ajout */}
          <div className="card shadow-sm mb-5">
            <div className="card-header bg-light">
              <h5 className="card-title mb-0">
                <i className="fas fa-plus-circle text-success me-2"></i>
                Nouvel Article
              </h5>
            </div>
            <div className="card-body">
              <AddArticleForm onAddArticle={onAddArticle} />
            </div>
          </div>

          {/* Liste des articles */}
          <div className="card shadow">
            <div className="card-header bg-white">
              <h5 className="card-title mb-0">
                <i className="fas fa-list me-2 text-primary"></i>
                Liste des Articles ({articles.length})
              </h5>
            </div>
            <div className="card-body">
              <ArticleList
                articles={articles}
                onDeleteArticle={onDeleteArticle}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
