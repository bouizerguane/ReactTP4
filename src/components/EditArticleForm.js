import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditArticleForm({ articles, onEditArticle }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    titre: "",
    contenu: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const article = articles.find((a) => a.id.toString() === id);

  useEffect(() => {
    if (article) {
      setFormData({
        titre: article.titre,
        contenu: article.contenu,
      });
    }
  }, [article]);

  if (!article) {
    return (
      <div className="alert alert-danger text-center">
        <i className="fas fa-exclamation-triangle fa-2x mb-3"></i>
        <h4>Article non trouvé</h4>
        <p>Impossible de modifier cet article.</p>
        <button onClick={() => navigate("/")} className="btn btn-primary">
          Retour à l'accueil
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.titre.trim()) {
      newErrors.titre = "Le titre est obligatoire";
    }

    if (!formData.contenu.trim()) {
      newErrors.contenu = "Le contenu est obligatoire";
    } else if (formData.contenu.trim().length < 10) {
      newErrors.contenu = "Le contenu doit faire au moins 10 caractères";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      onEditArticle(article.id, {
        titre: formData.titre.trim(),
        contenu: formData.contenu.trim(),
      });

      setIsSubmitting(false);
      alert("Article modifié avec succès !");
      navigate(`/article/${article.id}`);
    }, 500);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="titre" className="form-label fw-semibold">
          Titre de l'article
        </label>
        <input
          type="text"
          className={`form-control ${errors.titre ? "is-invalid" : ""}`}
          id="titre"
          name="titre"
          value={formData.titre}
          onChange={handleChange}
        />
        {errors.titre && (
          <div className="invalid-feedback d-flex align-items-center">
            <i className="fas fa-exclamation-circle me-2"></i>
            {errors.titre}
          </div>
        )}
      </div>

      <div className="mb-3">
        <label htmlFor="contenu" className="form-label fw-semibold">
          Contenu
        </label>
        <textarea
          className={`form-control ${errors.contenu ? "is-invalid" : ""}`}
          id="contenu"
          name="contenu"
          rows="6"
          value={formData.contenu}
          onChange={handleChange}
        />
        {errors.contenu && (
          <div className="invalid-feedback d-flex align-items-center">
            <i className="fas fa-exclamation-circle me-2"></i>
            {errors.contenu}
          </div>
        )}
        <div className="form-text">
          Minimum 10 caractères. Actuellement: {formData.contenu.length}
        </div>
      </div>

      <div className="d-flex gap-2">
        <button
          type="submit"
          className="btn btn-warning flex-fill"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
              ></span>
              Modification...
            </>
          ) : (
            <>
              <i className="fas fa-save me-2"></i>
              Enregistrer les modifications
            </>
          )}
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => navigate(-1)}
        >
          <i className="fas fa-times me-2"></i>
          Annuler
        </button>
      </div>
    </form>
  );
}
