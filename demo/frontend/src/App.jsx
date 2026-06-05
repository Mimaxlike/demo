import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import one from './imgs/one.png';
import four from './imgs/four.png';
import five from './imgs/five.png';
import seven from './imgs/seven.png';
import './App.css';

export default function App() {
    const [currentSlide, setCurrentSlide] = useState(0);
    
    const images = [one, four, five, seven];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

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
                <h1>Добро пожаловать на портал «Банкетам.Нет»</h1>
                
                <div className="slider-container">
                    <button className="slider-btn prev" onClick={prevSlide}>❮</button>
                    <img src={images[currentSlide]} alt="Слайд" className="slider-image" />
                    <button className="slider-btn next" onClick={nextSlide}>❯</button>
                    <div className="slider-dots">
                        {images.map((_, idx) => (
                            <span 
                                key={idx} 
                                className={`dot ${idx === currentSlide ? 'active' : ''}`}
                                onClick={() => setCurrentSlide(idx)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}