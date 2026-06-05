import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import './style.css';

export default function MakeRequest() {
    const [requestData, setRequestData] = useState({
        course_name: '',
        start_date: '',
        method: ''
    });

    const handleChange = (e) => {
        setRequestData({
            ...requestData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch('http://localhost:5000/api/requests', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestData)
        });

        alert(await response.text());
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h1>Форма заявки</h1>

                <form onSubmit={handleSubmit}>
                    <select
                        name="course_name"
                        value={requestData.course_name}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Выберите помещение</option>
                        <option value="Банкетный зал Люкс">Банкетный зал Люкс</option>
                        <option value="Ресторан Уют">Ресторан Уют</option>
                        <option value="Летняя веранда">Летняя веранда</option>
                        <option value="Закрытая веранда">Закрытая веранда</option>
                    </select>

                    <input
                        type="date"
                        name="start_date"
                        value={requestData.start_date}
                        onChange={handleChange}
                        required
                    />

                    <select
                        name="method"
                        value={requestData.method}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Выберите способ оплаты</option>
                        <option value="Наличными">Наличными</option>
                        <option value="Банковской картой">Банковской картой</option>
                        <option value="Переводом по номеру телефона">Переводом по номеру телефона</option>
                    </select>

                    <button type="submit">Отправить заявку</button>
                </form>

                <div className="back-link">
                    <Link to="/requests">← Назад к заявкам</Link>
                </div>
            </div>
        </>
    );
}