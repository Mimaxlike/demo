import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import one from './imgs/one.png';
import four from './imgs/four.png';
import five from './imgs/five.png';
import seven from './imgs/seven.png';
import './style.css';

export default function Request() {
    const [requests, setRequests] = useState([]);
    const [reviews, setReviews] = useState({});
    const [currentSlide, setCurrentSlide] = useState(0);
    const userID = 1;
    
    const images = [one, four, five, seven];

    useEffect(() => {
        loadRequests();
        loadReviews();
        
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const loadRequests = async () => {
        const response = await fetch(`http://localhost:5000/api/requests?userID=${userID}`);
        const data = await response.json();
        setRequests(data);
    };

    const loadReviews = async () => {
        const response = await fetch(`http://localhost:5000/api/reviews?userID=${userID}`);
        const data = await response.json();
        const reviewsMap = {};
        data.forEach(review => {
            reviewsMap[review.request_id] = review.review_text;
        });
        setReviews(reviewsMap);
    };

    const saveReview = async (requestId, reviewText) => {
        if (!reviewText.trim()) return;
        
        await fetch('http://localhost:5000/api/reviews', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ requestId, review: reviewText, userId: userID })
        });
        
        setReviews({ ...reviews, [requestId]: reviewText });
        alert('Отзыв сохранен');
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % images.length);
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h1>Личный кабинет</h1>
                
                <div className="slider-container">
                    <button className="slider-btn prev" onClick={prevSlide}>❮</button>
                    <img src={images[currentSlide]} alt="Слайд" className="slider-image" />
                    <button className="slider-btn next" onClick={nextSlide}>❯</button>
                    <div className="slider-dots">
                        {images.map((_, idx) => (
                            <span key={idx} className={`dot ${idx === currentSlide ? 'active' : ''}`} onClick={() => setCurrentSlide(idx)} />
                        ))}
                    </div>
                </div>

                <h2>Мои заявки</h2>

                <table>
                    <thead>
                        <tr>
                            <th>Помещение</th>
                            <th>Дата</th>
                            <th>Способ оплаты</th>
                            <th>Статус</th>
                            <th>Отзыв</th>
                        </tr>
                    </thead>
                    <tbody>
                        {requests.map((request) => (
                            <tr key={request.id}>
                                <td>{request.course_name}</td>
                                <td>{request.start_date?.slice(0, 10)}</td>
                                <td>{request.method}</td>
                                <td>{request.status || 'Новая'}</td>
                                <td>
                                    <textarea
                                        placeholder="Оставьте отзыв..."
                                        rows="2"
                                        value={reviews[request.id] || ''}
                                        onChange={(e) => {
                                            const newReviews = { ...reviews, [request.id]: e.target.value };
                                            setReviews(newReviews);
                                        }}
                                        onBlur={(e) => saveReview(request.id, e.target.value)}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}