import React, { useEffect, useState } from "react";

const ReceipeList = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch("https://dummyjson.com/recipes");

        if (!response.ok) {
          throw new Error("Failed to fetch recipes");
        }

        const data = await response.json();
        setRecipes(data.recipes);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  if (loading) return <h2 className="center">Loading recipes...</h2>;
  if (error) return <h2 className="center error">{error}</h2>;

  return (
    <div className="container">
      <h1 className="title">🍽️ Recipe List</h1>

      <div className="grid">
        {recipes.map((recipe) => (
          <div className="card" key={recipe.id}>
            
            {/* Image */}
            <img
              src={recipe.image}
              alt={recipe.name}
              className="recipe-img"
            />

            <h2>{recipe.name}</h2>
            <p><b>Cuisine:</b> {recipe.cuisine}</p>
            <p><b>Rating:</b> ⭐ {recipe.rating}</p>
            <p><b>Cooking Time:</b> ⏱ {recipe.cookTimeMinutes} mins</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReceipeList;