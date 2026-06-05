import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import './style.css';

export default function Login() {
    const navigate = useNavigate();
    const [loginData, setLoginData] = useState({ login: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (loginData.login === 'Admin26' && loginData.password === 'Demo20') {
            localStorage.setItem('isAuth', 'true');
            localStorage.setItem('isAdmin', 'true');
            navigate('/admin');
            return;
        }

        fetch('http://localhost:5000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(loginData),
        })
            .then(response => response.text())
            .then(data => {
                if (data === 'Успешная авторизация') {
                    localStorage.setItem('isAuth', 'true');
                    localStorage.removeItem('isAdmin');
                    navigate('/requests');
                } else {
                    setError('Неверный логин или пароль');
                }
            });
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h1>Авторизация</h1>
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <input type="text" name="login" placeholder="Логин" value={loginData.login} onChange={handleChange} required />
                    <input type="password" name="password" placeholder="Пароль" value={loginData.password} onChange={handleChange} required />
                    <button type="submit">Войти</button>
                </form>
                <p>Еще не зарегистрированы? <Link to="/registration">Регистрация</Link></p>
            </div>
        </>
    );
}