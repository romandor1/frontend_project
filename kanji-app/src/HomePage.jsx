import React from 'react';
import { Link } from 'react-router-dom';

class HomePage extends React.Component {
    render() {
        return (
            <div className="container" style={{ marginTop: '40px', marginBottom: '40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <h1 style={{ fontSize: '2.5rem', color: '#c94c4c', marginBottom: '15px' }}>
                        Ласкаво просимо до Kanji Visualizer
                    </h1>
                    <p style={{ fontSize: '1.2rem', opacity: 0.8, maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
                        Ваш особистий помічник для вивчення японської писемності. 
                        Досліджуйте кандзі, читайте відгуки та відстежуйте свій прогрес у зручному форматі!
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap', justifyContent: 'center' }}>
                    
                    <div className="weather-widget-box" style={{ flex: '1 1 250px', textAlign: 'center', padding: '30px' }}>
                        <div style={{ fontSize: '50px', marginBottom: '15px' }}>📖</div>
                        <h3 style={{ marginBottom: '10px' }}>Словник Кандзі</h3>
                        <p style={{ opacity: 0.8, marginBottom: '25px', minHeight: '45px' }}>
                            Інтерактивні картки з читанням та значенням японських ієрогліфів.
                        </p>
                        <Link to="/dictionary" className="btn-filled" style={{ textDecoration: 'none', display: 'inline-block' }}>
                            Відкрити словник
                        </Link>
                    </div>

                    <div className="weather-widget-box" style={{ flex: '1 1 250px', textAlign: 'center', padding: '30px' }}>
                        <div style={{ fontSize: '50px', marginBottom: '15px' }}>📈</div>
                        <h3 style={{ marginBottom: '10px' }}>Мій прогрес</h3>
                        <p style={{ opacity: 0.8, marginBottom: '25px', minHeight: '45px' }}>
                            Слідкуйте за своїми успіхами та персональною статистикою вивчення.
                        </p>
                        <Link to="/profile" className="btn-filled" style={{ textDecoration: 'none', display: 'inline-block' }}>
                            Перейти до профілю
                        </Link>
                    </div>

                    <div className="weather-widget-box" style={{ flex: '1 1 250px', textAlign: 'center', padding: '30px' }}>
                        <div style={{ fontSize: '50px', marginBottom: '15px' }}>🌙</div>
                        <h3 style={{ marginBottom: '10px' }}>Розумна тема</h3>
                        <p style={{ opacity: 0.8, marginBottom: '25px', minHeight: '45px' }}>
                            Дизайн автоматично адаптується під час доби завдяки нашому REST API.
                        </p>
                        <span style={{ fontSize: '13px', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '1px' }}>
                            Працює автоматично
                        </span>
                    </div>

                </div>
            </div>
        );
    }
}

export default HomePage;