import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import './style.css';

export default function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        login: '',
        password: '',
        fullname: '',
        phone: '',
        email: '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setErrors({});
    };

    const validate = () => {
        const newErrors = {};
        const loginRegex = /^[a-zA-Z0-9]{6,}$/;
        
        if (!loginRegex.test(formData.login)) {
            newErrors.login = 'Логин: латиница и цифры, мин 6 символов';
        }
        
        if (!formData.password || formData.password.length < 8) {
            newErrors.password = 'Пароль должен быть не менее 8 символов';
        }
        
        if (!formData.fullname) {
            newErrors.fullname = 'Введите ФИО';
        }
        
        if (!formData.phone) {
            newErrors.phone = 'Введите телефон';
        }
        
        if (!formData.email) {
            newErrors.email = 'Введите email';
        }
        
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        fetch('http://localhost:5000/api/register', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json'},
           body: JSON.stringify(formData), 
        })
        .then(response => response.text())
        .then(data =>{
            alert(data);
            if (data === 'Успешная регистрация') {
                localStorage.setItem('isAuth', 'true');
                navigate('/requests');
            }
        });
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h1>Регистрация</h1>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="login"
                        placeholder="Логин"
                        value={formData.login}
                        onChange={handleChange}
                        required
                    />
                    {errors.login && <div className="error-message">{errors.login}</div>}

                    <input
                        type="password"
                        name="password"
                        placeholder="Пароль"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                    {errors.password && <div className="error-message">{errors.password}</div>}

                    <input
                        type="text"
                        name="fullname"
                        placeholder="ФИО"
                        value={formData.fullname}
                        onChange={handleChange}
                        required
                    />
                    {errors.fullname && <div className="error-message">{errors.fullname}</div>}

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Телефон"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                    {errors.phone && <div className="error-message">{errors.phone}</div>}

                    <input
                        type="email"
                        name="email"
                        placeholder="Электронная почта"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    {errors.email && <div className="error-message">{errors.email}</div>}

                    <button type="submit">Создать пользователя</button>
                </form>
                <p>Уже зарегистрированы? <Link to="/login">Войти</Link></p>
            </div>
        </>
    );
}