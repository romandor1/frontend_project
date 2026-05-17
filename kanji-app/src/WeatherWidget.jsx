import React from 'react';

class WeatherWidget extends React.Component {
    constructor(props) {
        super(props);
        this.state = { 
            weather: null, 
            city: 'Kyiv', 
            isLoading: false, 
            error: null 
        };
        
        this.searchWeather = this.searchWeather.bind(this);
        this.cityChange = this.cityChange.bind(this);
    }

    cityChange(event) {
        this.setState({ city: event.target.value });
    }

    searchWeather(event) {
        if (event) event.preventDefault(); 
        this.setState({ isLoading: true, error: null });
        
        const API_KEY = '4482a0fdfd64ecb1b80e867e0e1d6d54'; 

        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${this.state.city}&appid=${API_KEY}&units=metric&lang=uk`)
            .then(res => {
                if (res.ok) {
                    return res.json();
                }
                throw new Error(`Місто не знайдено (Статус: ${res.status})`);
            })
            .then(data => {
                this.setState({ weather: data });
            })
            .catch(err => {
                this.setState({ error: err.message, weather: null });
            })
            .finally(() => {
                this.setState({ isLoading: false });
            });
    }

    renderWeather() {
        return (
            <div className="weather-display" style={{marginTop: '10px'}}>
                <p><strong>{this.state.weather.name}</strong>: {Math.round(this.state.weather.main.temp)}°C</p>
                <p>{this.state.weather.weather[0].description}</p>
            </div>
        );
    }

    render() {
        return (
            <div className="weather-widget-box">
                <h4>Погода 🌤️</h4>
                
                <form onSubmit={this.searchWeather} style={{display: 'flex', gap: '5px', marginTop: '10px'}}>
                    <input 
                        type="text" 
                        value={this.state.city} 
                        onChange={this.cityChange}
                        disabled={this.state.isLoading}
                        style={{padding: '5px', width: '120px'}}
                    />
                    <button type="submit" disabled={this.state.isLoading} style={{padding: '5px'}}>
                        Знайти
                    </button>
                </form>

                {this.state.isLoading ? <div className="weather-loader">Завантаження...</div> : null}
                {this.state.error ? <div style={{color: 'red', fontSize: '12px', marginTop: '5px'}}>{this.state.error}</div> : null}
                {this.state.weather && !this.state.isLoading ? this.renderWeather() : null}
            </div>
        );
    }
}

export default WeatherWidget;