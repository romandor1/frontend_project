import React from 'react';

class DictionaryPage extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            kanjis: [],
            comments: [],
            page: 1,
            hasMore: true,
            isLoadingComments: false
        };
    }

    componentDidMount() {
        fetch('http://localhost:5000/api/kanji')
            .then(res => res.json())
            .then(data => this.setState({ kanjis: data }))
            .catch(err => console.error(err));

        this.loadCommentsPortion();
    }

    loadCommentsPortion = () => {
        if (this.state.isLoadingComments) return;
        
        this.setState({ isLoadingComments: true });
        
        fetch(`http://localhost:5000/api/comments?page=${this.state.page}`)
            .then(res => res.json())
            .then(data => {
                this.setState({
                    comments: [...this.state.comments, ...data.comments],
                    hasMore: data.hasMore,
                    page: this.state.page + 1, 
                    isLoadingComments: false
                });
            })
            .catch(err => {
                console.error(err);
                this.setState({ isLoadingComments: false });
            });
    }

    render() {
        return (
            <div className="container">
                <h2>Словник Кандзі</h2>
                
                <div style={{display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px'}}>
                    {this.state.kanjis.map(k => (
                        <div key={k.id} className="weather-widget-box" style={{flex: '1 1 200px'}}>
                            <h1 style={{fontSize: '36px', color: '#c94c4c'}}>{k.character}</h1>
                            <p><strong>Читання:</strong> {k.reading}</p>
                            <p><strong>Значення:</strong> {k.meaning}</p>
                            <span style={{background: '#ddd', padding: '2px 6px', borderRadius: '4px', fontSize: '11px'}}>{k.level}</span>
                        </div>
                    ))}
                </div>

                <hr style={{margin: '40px 0', border: '0', borderTop: '1px solid #ccc'}} />

                <h3>💬 Відгуки користувачів (Завантаження порціями):</h3>
                
                <div style={{marginTop: '20px'}}>
                    {this.state.comments.map(c => (
                        <div key={c.id} style={{background: '#fff', padding: '15px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ddd'}}>
                            <p><strong>{c.author}</strong> <span style={{fontSize: '11px', color: '#999'}}>{c.date}</span></p>
                            <p style={{marginTop: '5px'}}>{c.text}</p>
                        </div>
                    ))}
                </div>

                {this.state.isLoadingComments && <p>Завантаження порції відгуків...</p>}

                {this.state.hasMore ? (
                    <button 
                        className="btn btn-filled" 
                        onClick={this.loadCommentsPortion}
                        disabled={this.state.isLoadingComments}
                        style={{marginTop: '15px'}}
                    >
                        Завантажити ще коментарі
                    </button>
                ) : (
                    <p style={{color: '#666', marginTop: '15px', fontStyle: 'italic'}}>✨ Всі коментарі завантажено з сервера.</p>
                )}
            </div>
        );
    }
}

export default DictionaryPage;