import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchRecipes, deleteRecipe } from "../redux/actions";

function RecipeList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const recipes = useSelector(state => state.recipes);
  const isAuthenticated = useSelector(state => state.isAuthenticated);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [dietaryFilter, setDietaryFilter] = useState("");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    dispatch(fetchRecipes());
  }, [dispatch]);

  const handleProtectedAction = callback => {
    if (!isAuthenticated) {
      navigate("/login");
    } else {
      callback();
    }
  };

  const filteredAndSorted = [...recipes]
    .filter(r =>
      r.title.toLowerCase().includes(search.toLowerCase().trim())
    )
    .filter(r =>
      categoryFilter ? r.category === categoryFilter : true
    )
    .filter(r =>
      dietaryFilter ? r.dietary === dietaryFilter : true
    )
    .sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      }
      return a.title.localeCompare(b.title);
    });

  const categories = Array.from(
    new Set(recipes.map(r => r.category).filter(Boolean))
  );
  const dietaryOptions = Array.from(
    new Set(recipes.map(r => r.dietary).filter(Boolean))
  );

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Recipes</h2>
        {isAuthenticated && (
          <Link className="btn btn-primary" to="/add">
            + Add Recipe
          </Link>
        )}
      </div>

      <div className="row g-2 mb-4">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search by name..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={dietaryFilter}
            onChange={e => setDietaryFilter(e.target.value)}
          >
            <option value="">All Dietary Types</option>
            {dietaryOptions.map(d => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <select
            className="form-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="date">Sort by Date</option>
          </select>
        </div>
      </div>

      {filteredAndSorted.map(recipe => (
        <div key={recipe.id} className="card p-3 mb-3 shadow-sm">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h5>
                <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
              </h5>
              <p className="mb-1">{recipe.ingredients}</p>
              <div>
                {recipe.category && (
                  <span className="badge bg-info me-2">{recipe.category}</span>
                )}
                {recipe.dietary && (
                  <span className="badge bg-success">{recipe.dietary}</span>
                )}
              </div>
            </div>
            <button
              className="btn btn-sm btn-danger"
              onClick={() =>
                handleProtectedAction(() =>
                  dispatch(deleteRecipe(recipe.id))
                )
              }
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {!filteredAndSorted.length && (
        <div className="alert alert-secondary">No recipes found.</div>
      )}
    </div>
  );
}

export default RecipeList;