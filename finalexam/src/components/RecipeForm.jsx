import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRecipe } from "../redux/actions";
import { useNavigate } from "react-router-dom";

function RecipeForm() {
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [category, setCategory] = useState("");
  const [dietary, setDietary] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(state => state.isAuthenticated);

  const handleSubmit = e => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    if (!title || !ingredients) {
      alert("All fields required");
      return;
    }
    dispatch(
      addRecipe({
        title,
        ingredients,
        category,
        dietary,
        createdAt: new Date().toISOString()
      })
    );
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2>Add Recipe</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Title"
          onChange={e => setTitle(e.target.value)}
        />
        <textarea
          className="form-control mb-2"
          placeholder="Ingredients"
          rows="4"
          onChange={e => setIngredients(e.target.value)}
        />
        <input
          className="form-control mb-2"
          placeholder="Category (e.g., Dessert)"
          onChange={e => setCategory(e.target.value)}
        />
        <input
          className="form-control mb-3"
          placeholder="Dietary (e.g., Vegan)"
          onChange={e => setDietary(e.target.value)}
        />
        <button className="btn btn-primary">Add</button>
      </form>
    </div>
  );
}

export default RecipeForm;

