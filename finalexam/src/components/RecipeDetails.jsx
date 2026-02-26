import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useParams } from "react-router-dom";
import { fetchRecipes, deleteRecipe, updateRecipe } from "../redux/actions";

function RecipeDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const recipes = useSelector(state => state.recipes);
  const isAuthenticated = useSelector(state => state.isAuthenticated);
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [category, setCategory] = useState("");
  const [dietary, setDietary] = useState("");

  useEffect(() => {
    if (!recipes.length) {
      dispatch(fetchRecipes());
    }
  }, [dispatch, recipes.length]);

  useEffect(() => {
    const recipe = recipes.find(r => String(r.id) === id);
    if (recipe) {
      setTitle(recipe.title || "");
      setIngredients(recipe.ingredients || "");
      setCategory(recipe.category || "");
      setDietary(recipe.dietary || "");
    }
  }, [recipes, id]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const recipe = recipes.find(r => String(r.id) === id);

  if (!recipe) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning">Recipe not found.</div>
      </div>
    );
  }

  const handleUpdate = e => {
    e.preventDefault();
    dispatch(
      updateRecipe(recipe.id, {
        ...recipe,
        title,
        ingredients,
        category,
        dietary
      })
    );
  };

  const handleDelete = () => {
    dispatch(deleteRecipe(recipe.id));
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title">{recipe.title}</h3>
              <p className="card-text">{recipe.ingredients}</p>
              {recipe.category && (
                <p className="badge bg-info me-2">{recipe.category}</p>
              )}
              {recipe.dietary && (
                <p className="badge bg-success">{recipe.dietary}</p>
              )}
              <button className="btn btn-danger mt-3" onClick={handleDelete}>
                Delete Recipe
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <h4>Edit Recipe</h4>
          <form onSubmit={handleUpdate}>
            <input
              className="form-control mb-2"
              placeholder="Title"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <textarea
              className="form-control mb-2"
              placeholder="Ingredients"
              rows="4"
              value={ingredients}
              onChange={e => setIngredients(e.target.value)}
            />
            <input
              className="form-control mb-2"
              placeholder="Category (e.g., Dessert)"
              value={category}
              onChange={e => setCategory(e.target.value)}
            />
            <input
              className="form-control mb-3"
              placeholder="Dietary (e.g., Vegan)"
              value={dietary}
              onChange={e => setDietary(e.target.value)}
            />
            <button className="btn btn-primary">Update Recipe</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;

