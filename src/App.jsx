import { useState } from "react";

export default function App() {
    const [weather, setWeather] = useState(null);

    const API_KEY = "3a3106fab4fc24564874f4cb44d0cdeec";

    const getWeather = async (event) => {
        event.preventDefault();

        const city = event.target.userInput.value;

        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );

            const data = await res.json();

            setWeather(data);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <>
            <form onSubmit={getWeather}>
                <input type="text" name="userInput" placeholder="Enter city" />
                <button type="submit">Search</button>
            </form>

            {weather && (
                <>
                    <h2>{weather.name}</h2>
                    <h3>{weather.main.temp}°C</h3>
                </>
            )}
        </>
    );
}