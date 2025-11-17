import { useState } from "react";

export default function AddArticleForm({ onAddArticle }) {
  const [formData, setFormData] = useState({
    titre: "",
    contenu: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Effacer l'erreur quand l'utilisateur commence à taper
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

    // Simulation d'un délai pour l'UX
    setTimeout(() => {
      onAddArticle({
        titre: formData.titre.trim(),
        contenu: formData.contenu.trim(),
      });

      // Réinitialiser le formulaire
      setFormData({ titre: "", contenu: "" });
      setErrors({});
      setIsSubmitting(false);

      // Afficher un message de succès (vous pouvez utiliser un toast)
      alert("Article ajouté avec succès !");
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
          placeholder="Entrez un titre captivant..."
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
          rows="4"
          value={formData.contenu}
          onChange={handleChange}
          placeholder="Rédigez le contenu de votre article..."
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

      <div className="d-grid">
        <button
          type="submit"
          className="btn btn-success btn-lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
              ></span>
              Publication...
            </>
          ) : (
            <>
              <i className="fas fa-plus-circle me-2"></i>
              Publier l'article
            </>
          )}
        </button>
      </div>
    </form>
  );
}
