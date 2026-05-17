import React from 'react';

class LoginPage extends React.Component {
    constructor(props) {
        super(props);
        this.state = { 
            username: '', 
            password: '', 
            message: '' 
        };
    }

    handleInput = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    }

    handleSubmit = (e) => {
        e.preventDefault();
        this.setState({ message: '' });

        fetch('http://localhost:5000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: this.state.username,
                password: this.state.password
            })
        })
        .then(res => res.json())
        .then(data => {
            if (data.error) {
                this.setState({ message: `❌ ${data.error}` });
            } else {
                this.setState({ message: `✅ ${data.message}` });
               
                if (this.props.onLoginSuccess) {
                    setTimeout(() => {
                        this.props.onLoginSuccess();
                    }, 1000); 
                }
            }
        })
        .catch(err => {
            this.setState({ message: '❌ Помилка з\'єднання з сервером' });
        });
    }

    render() {
        return (
            <div className="container" style={{maxWidth: '400px', marginTop: '50px'}}>
                <h2>{this.props.greeting}! Увійдіть в систему</h2>
                
                <form onSubmit={this.handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px'}}>
                    <label style={{fontSize: '13px', fontWeight: '600'}}>Логін:</label>
                    <input type="text" name="username" placeholder="Введіть логін" onChange={this.handleInput} required style={{padding: '10px'}} />
                    
                    <label style={{fontSize: '13px', fontWeight: '600'}}>Пароль:</label>
                    <input type="password" name="password" placeholder="Введіть пароль" onChange={this.handleInput} required style={{padding: '10px'}} />
                    
                    <button type="submit" className="btn btn-filled" style={{marginTop: '10px'}}>УВІЙТИ</button>
                </form>
                
                {this.state.message && <p style={{marginTop: '15px', fontWeight: 'bold', textAlign: 'center'}}>{this.state.message}</p>}
            </div>
        );
    }
}

export default LoginPage;