import React, { useState } from "react";
import axios from "axios";
import "../components/styles.css";

const Food = () => {
    const [query, setQuery] = useState("");
    const [foodData, setFoodData] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchFood = async () => {
        if (!query.trim()) {
            setError("Enter a food query");
            setFoodData([]);
            return;
        }

        try {
            setError("");
            setLoading(true);
            // Using TheMealDB API
            const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php`, {
                params: {
                    s: query
                }
            });

            setFoodData(response.data.meals || []);

        } catch (err) {
            setFoodData([]);
            setError("Invalid query or API error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <br />

            <input
                type="text"
                placeholder="Enter food type (e.g., pizza)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />

            <button onClick={fetchFood} disabled={loading}>Get Recipes</button>

            {loading && <p>Loading...</p>}

            <br /><br />

            {foodData.length > 0 && (
                <div>
                    <h3>Results for: {query}</h3>
                    {foodData.slice(0, 10).map((meal, index) => (
                        <div key={index} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
                            <h4>{meal.strMeal}</h4>
                            {meal.strMealThumb && <img src={meal.strMealThumb} alt={meal.strMeal} width="200" />}
                            {meal.strInstructions && <p><strong>Instructions:</strong> {meal.strInstructions}</p>}
                            {meal.strCategory && <p><strong>Category:</strong> {meal.strCategory}</p>}
                            {meal.strArea && <p><strong>Area:</strong> {meal.strArea}</p>}
                            {meal.strSource && <p><a href={meal.strSource} target="_blank" rel="noopener noreferrer">View Full Recipe</a></p>}
                            {meal.strYoutube && <p><a href={meal.strYoutube} target="_blank" rel="noopener noreferrer">Watch on YouTube</a></p>}
                            <div>
                                <strong>Ingredients:</strong>
                                <ul>
                                    {Array.from({ length: 20 }, (_, i) => i + 1).map(i => {
                                        const ingredient = meal[`strIngredient${i}`];
                                        const measure = meal[`strMeasure${i}`];
                                        if (ingredient && ingredient.trim()) {
                                            return <li key={i}>{measure} {ingredient}</li>;
                                        }
                                        return null;
                                    }).filter(Boolean)}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {error && <h2 style={{ color: "red" }}>{error}</h2>}
        </div>
    );
};

export default Food;