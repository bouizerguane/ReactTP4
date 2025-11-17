import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Accueil from "./pages/Accueil";
import Article from "./pages/Article";
import EditArticle from "./pages/EditArticle";

function App() {
  const [articles, setArticles] = useState([
    {
      id: 1,
      titre: "Premier article",
      contenu: "Contenu du premier article.",
    },
    {
      id: 2,
      titre: "Deuxième article",
      contenu: "Contenu du deuxième article.",
    },
  ]);

  // Fonction pour ajouter un article
  const addArticle = (nouvelArticle) => {
    const id = Math.max(...articles.map((a) => a.id)) + 1;
    setArticles([...articles, { ...nouvelArticle, id }]);
  };

  // Fonction pour modifier un article
  const editArticle = (id, articleModifie) => {
    setArticles(
      articles.map((article) =>
        article.id === id ? { ...articleModifie, id } : article
      )
    );
  };

  // Fonction pour supprimer un article
  const deleteArticle = (id) => {
    setArticles(articles.filter((article) => article.id !== id));
  };

  return (
    <BrowserRouter>
      {/* Navigation élégante avec Bootstrap */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            <i className="fas fa-blog me-2"></i>
            Mon Blog Élégant
          </Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">
              <i className="fas fa-home me-1"></i>
              Accueil
            </Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <Accueil
              articles={articles}
              onAddArticle={addArticle}
              onDeleteArticle={deleteArticle}
            />
          }
        />
        <Route path="/article/:id" element={<Article articles={articles} />} />
        <Route
          path="/edit-article/:id"
          element={
            <EditArticle articles={articles} onEditArticle={editArticle} />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
