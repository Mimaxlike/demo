import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import './style.css';

export default function Admin() {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [filter, setFilter] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        const isAdmin = localStorage.getItem('isAdmin') === 'true';
        if (!isAdmin) {
            navigate('/login');
        }
        loadRequests();
    }, []);

    const loadRequests = async () => {
        const response = await fetch('http://localhost:5000/api/admin/requests');
        const data = await response.json();
        setRequests(data);
    };

    const changeStatus = async (id, newStatus) => {
        await fetch(`http://localhost:5000/api/admin/requests/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        loadRequests();
        alert('Статус изменен');
    };

    const filteredRequests = filter === 'all' 
        ? requests 
        : requests.filter(r => r.status === filter);

    const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
    const paginatedRequests = filteredRequests.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    return (
        <>
            <Navbar />
            <div className="container">
                <h1>Панель администратора</h1>
                
                <div className="filter-bar">
                    <label>Фильтр:</label>
                    <select value={filter} onChange={(e) => {
                        setFilter(e.target.value);
                        setCurrentPage(1);
                    }}>
                        <option value="all">Все</option>
                        <option value="Новая">Новая</option>
                        <option value="Банкет назначен">Банкет назначен</option>
                        <option value="Банкет завершен">Банкет завершен</option>
                    </select>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Пользователь</th>
                            <th>Помещение</th>
                            <th>Дата</th>
                            <th>Статус</th>
                            <th>Действие</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedRequests.map((req) => (
                            <tr key={req.id}>
                                <td>{req.id}</td>
                                <td>{req.fullname || req.login}</td>
                                <td>{req.course_name}</td>
                                <td>{req.start_date}</td>
                                <td className={`status-${req.status === 'Новая' ? 'new' : req.status === 'Банкет назначен' ? 'assigned' : 'completed'}`}>
                                    {req.status}
                                </td>
                                <td>
                                    <select 
                                        value={req.status}
                                        onChange={(e) => changeStatus(req.id, e.target.value)}
                                    >
                                        <option value="Новая">Новая</option>
                                        <option value="Банкет назначен">Банкет назначен</option>
                                        <option value="Банкет завершен">Банкет завершен</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {totalPages > 1 && (
                    <div className="pagination">
                        <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1}>Назад</button>
                        <span>{currentPage} / {totalPages}</span>
                        <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages}>Вперед</button>
                    </div>
                )}
            </div>
        </>
    );
}