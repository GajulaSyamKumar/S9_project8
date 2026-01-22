import React, { useState } from "react";
import axios from "axios";
import "../components/styles.css";

const PopulationData = () => {
    const [city, setCity] = useState("");
    const [population, setPopulation] = useState(null);
    const [country, setCountry] = useState("");
    const [malePop, setMalePop] = useState(null);
    const [femalePop, setFemalePop] = useState(null);
    const [error, setError] = useState("");

    const fetchPopulation = async () => {
        if (!city.trim()) {
            setError("Enter a city name");
            setPopulation(null);
            setCountry("");
            setMalePop(null);
            setFemalePop(null);
            return;
        }

        try {
            setError("");

            // Geocoding
            const geoRes = await axios.get(
                "https://geocoding-api.open-meteo.com/v1/search",
                { params: { name: city, count: 1 } }
            );

            if (!geoRes.data.results?.length) {
                throw new Error("City not found");
            }

            const { population, country } = geoRes.data.results[0];

            // Population + Gender (estimate)
            if (population) {
                const male = Math.round(population * 0.51);
                const female = population - male;

                setPopulation(population);
                setCountry(country || "Unknown");
                setMalePop(male);
                setFemalePop(female);
            } else {
                setPopulation("Not available");
                setCountry("Unknown");
                setMalePop("N/A");
                setFemalePop("N/A");
            }

        } catch (err) {
            setPopulation(null);
            setCountry("");
            setMalePop(null);
            setFemalePop(null);
            setError("Invalid city or API error");
        }
    };

    return (
        <div>
            <br />

            <input
                type="text"
                placeholder="Enter city name"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />

            <button onClick={fetchPopulation}>
                Get Population
            </button>

            <br /><br />

            {population && (
                <>
                    <h3>Results for: {city}</h3>
                    <h2>Country: {country}</h2>
                    <h2>Total Population: {population}</h2>
                    <h3>Male Population: {malePop}</h3>
                    <h3>Female Population: {femalePop}</h3>
                </>
            )}

            {error && <h2 style={{ color: "red" }}>{error}</h2>}
        </div>
    );
};

export default PopulationData;