import React from 'react';
import WeatherWidget from './WeatherWidget';

class ProfilePage extends React.Component {
    render() {
        return (
            <main className="container">
                <section className="user-profile clearfix">
                    <div className="float-right-box">
                        <WeatherWidget />
                    </div>
                    
                    <h2>Ваш прогрес</h2>
                </section>

                <section className="achievements" style={{marginTop: '30px'}}>
                    <h3>Останні успіхи:</h3>
                    <ol className="number-list">
                        <li>Пройдено тест "Природа" на 100%</li>
                        <li>Додано власну картинку до ієрогліфа 随分</li>
                        <li>Вивчено 5 кандзі за один день</li>
                    </ol>
                </section>

                <table className="stats-table" style={{marginTop: '30px'}}>
                    <caption>Статистика вивчення</caption>
                    <thead>
                        <tr>
                            <th>Дата</th>
                            <th>Активність</th>
                            <th>Результат</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>11.05.2026</td>
                            <td>Тест N5</td>
                            <td>85%</td>
                        </tr>
                        <tr>
                            <td>10.05.2026</td>
                            <td>Створення асоціацій</td>
                            <td>+3 бали</td>
                        </tr>
                    </tbody>
                </table>
            </main>
        );
    }
}

export default ProfilePage;