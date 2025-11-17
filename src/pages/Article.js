import ArticleDetail from "../components/ArticleDetail";

export default function Article({ articles }) {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <ArticleDetail articles={articles} />
        </div>
      </div>
    </div>
  );
}
