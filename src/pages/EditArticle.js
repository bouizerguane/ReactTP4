import EditArticleForm from "../components/EditArticleForm";

export default function EditArticle({ articles, onEditArticle }) {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <div className="card shadow">
            <div className="card-header bg-warning text-white">
              <h5 className="card-title mb-0">
                <i className="fas fa-edit me-2"></i>
                Modifier l'Article
              </h5>
            </div>
            <div className="card-body">
              <EditArticleForm
                articles={articles}
                onEditArticle={onEditArticle}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
