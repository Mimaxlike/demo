import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    const navigate = useNavigate();

    const isAuth = localStorage.getItem('isAuth') === 'true';
    const isAdmin = localStorage.getItem('isAdmin') === 'true';

    const handleLogout = () => {
        localStorage.removeItem('isAuth');
        localStorage.removeItem('isAdmin');
        localStorage.removeItem('userId');
        navigate('/login');
    };

    return (
        <div className="navbar">
            <div className="nav-brand">
                <Link to="/" className="logo">Банкетам.Нет</Link>
            </div>

            <div className="nav-links">
                {!isAuth && (
                    <>
                        <Link to="/registration">Регистрация</Link>
                        <Link to="/login">Авторизация</Link>
                    </>
                )}

                {isAuth && (
                    <>
                        <Link to="/requests">Личный кабинет</Link>
                        <Link to="/makerequest">Форма заявки</Link>
                        {isAdmin && <Link to="/admin" className="admin-link">Админ панель</Link>}
                        <button onClick={handleLogout}>Выйти</button>
                    </>
                )}
            </div>
        </div>
    );
}