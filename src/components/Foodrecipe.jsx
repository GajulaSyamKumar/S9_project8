import React, { useState } from "react";
import axios from "axios";
import "../components/styles.css";

const Food = () => {
    const [foodData, setFoodData] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch Indian Food on Mount
    React.useEffect(() => {
        fetchFood("Indian", true);
    }, []);

    const fetchFood = async (query, isCategory = false) => {
        try {
            setLoading(true);
            setError("");
            setSelectedRecipe(null);

            let url;
            if (isCategory) {
                url = `https://www.themealdb.com/api/json/v1/1/filter.php?a=${query}`;
            } else {
                url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
            }

            const response = await axios.get(url);
            if (response.data.meals) {
                setFoodData(response.data.meals);
            } else {
                setFoodData([]);
                setError("No results found");
            }
        } catch (err) {
            setError("Failed to fetch recipes");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        if (searchQuery.trim()) {
            fetchFood(searchQuery);
        }
    };

    const fetchDetails = async (id) => {
        if (selectedRecipe && selectedRecipe.idMeal === id) {
            setSelectedRecipe(null); // Toggle off
            return;
        }

        try {
            const response = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
            setSelectedRecipe(response.data.meals[0]);
        } catch (err) {
            console.error("Failed to fetch details");
        }
    };

    return (
        <div>
            <h2>Food Recipes</h2>
            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Search for food..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ padding: "10px", width: "300px", borderRadius: "5px", border: "1px solid #ccc", marginRight: "10px" }}
                />
                <button onClick={handleSearch}>Search</button>
            </div>
            {loading && <p>Loading recipes...</p>}
            {error && <h3 style={{ color: "red" }}>{error}</h3>}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", padding: "20px" }}>
                {foodData.map((meal) => (
                    <div key={meal.idMeal} className="card" style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "15px", background: "rgba(255,255,255,0.1)" }}>
                        <img src={meal.strMealThumb} alt={meal.strMeal} style={{ width: "100%", borderRadius: "10px" }} />
                        <h3>{meal.strMeal}</h3>
                        <button onClick={() => fetchDetails(meal.idMeal)}>
                            {selectedRecipe && selectedRecipe.idMeal === meal.idMeal ? "Hide Details" : "View Recipe"}
                        </button>

                        {selectedRecipe && selectedRecipe.idMeal === meal.idMeal && (
                            <div style={{ marginTop: "10px", textAlign: "left", fontSize: "0.9em" }}>
                                <h4>Instructions:</h4>
                                <p style={{ whiteSpace: "pre-line" }}>{selectedRecipe.strInstructions}</p>
                                <div style={{ marginTop: "10px" }}>
                                    {selectedRecipe.strSource && (
                                        <a href={selectedRecipe.strSource} target="_blank" rel="noopener noreferrer" style={{ color: "#4facfe", marginRight: "15px" }}>Full Source</a>
                                    )}
                                    {selectedRecipe.strYoutube && (
                                        <a href={selectedRecipe.strYoutube} target="_blank" rel="noopener noreferrer" style={{ color: "#ff0000" }}>Watch on YouTube</a>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Food;