import React from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import ProfilePage from './ProfilePage';
import LoginPage from './LoginPage';
import RegisterPage from './RegisterPage';
import DictionaryPage from './DictionaryPage'; 
import HomePage from './HomePage';
import './style.css';

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            theme: 'light',
            greeting: 'Коннічіва',
            isLoggedIn: false
        };
    }

    componentDidMount() {
        fetch('http://localhost:5000/api/config')
            .then(res => res.json())
            .then(data => {
                this.setState({ theme: data.theme, greeting: data.greeting });
            })
            .catch(err => console.error("Помилка з'єднання з сервером", err));
    }

    render() {
        return (
            <div className={this.state.theme}>
                <header id="main-header">
                    <div className="logo-container">
                        <img src="images/logo.png" alt="KV Logo" className="logo-img" />
                        <div className="logo-text"><strong>KV</strong><br/><span>Kanji Visualizer</span></div>
                    </div>
                    <nav className="main-nav">
                        <ul>
                            <li><Link to="/home">ГОЛОВНА</Link></li>
                            <li><Link to="/dictionary">СЛОВНИК ТА ВІДГУКИ</Link></li>
                            <li><Link to="/profile">МІЙ ПРОГРЕС</Link></li>
                            <li><Link to="/login">ВХІД</Link></li>
                            <li><Link to="/register">РЕЄСТРАЦІЯ</Link></li>
                        </ul>
                    </nav>
                </header>

                <Routes>
                    <Route path="/" element={<Navigate to="/login" />} />
                    
                    <Route path="/login" element={
                        <LoginPage 
                            greeting={this.state.greeting} 
                            onLoginSuccess={() => this.setState({ isLoggedIn: true })} 
                        />
                    } />
                    
                    <Route path="/register" element={<RegisterPage />} />
                    
                    <Route path="/dictionary" element={<DictionaryPage />} />
                    
                    <Route path="/profile" element={<ProfilePage />} />
                    
                    <Route path="/home" element={<HomePage />} />
                </Routes>
            </div>
        );
    }
}

export default App;