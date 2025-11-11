
import { useState } from 'react'
import './App.css'

function App() {
 const [city, setcity] = useState('chicago');
 const [weatherData, setWeatherData] = useState(null);
 const [loading, setLoading] = useState(false);
 const [error, setError] = useState('');

 return (
    <div className={`app`}>
        <div className="container">
            <SearchBar onSearch={setCity} />
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
        </div>
    </div>
 )
}

export default App
