import { useState, useEffect } from "react";

function WeatherMoodWidget({ weather }) {

    const [icon, setIcon] = useState("");
    const [count, setCount] = useState(0);

    useEffect(() => {
        const weatherIcons = {
            Sunny: "☀️",
            Rainy: "🌧️",
            Cloudy: "☁️"
        };

        setIcon(weatherIcons[weather] || "🌤️");

    }, [weather]);

    const handleClick = () => {
        setCount((prevCount) => prevCount + 1);
    };

    return (
        <div className="weather-card">

            <h2>{weather} Weather</h2>

            <div className="weather-icon">
                {icon}
            </div>

            <p>
                How does this weather make you feel?
            </p>

            <button type="button" onClick={handleClick}>
                I feel this way ({count})
            </button>

        </div>
    );
}

export default WeatherMoodWidget;