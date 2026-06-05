const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();

const pool = new Pool({
    database: 'postgres',
    password: '1234',
    user: 'postgres',
    host: 'localhost',
    port: 5432,
});

app.use(express.json());
app.use(cors());

app.post('/api/register', async (req, res) => {
    const { login, password, fullname, phone, email } = req.body;

    await pool.query(
        `insert into users (login, password, fullname, phone, email) values ($1, $2, $3, $4, $5)`,
        [login, password, fullname, phone, email]
    );
    res.send('Успешная регистрация');
});

app.post('/api/login', async (req, res) => {
    const { login, password } = req.body;

    const result = await pool.query(
        `select * from users where login = $1;`,
        [login]
    );
    const user = result.rows[0];
    if (user && user.password === password) {
        res.send('Успешная авторизация');
    } else {
        res.send('Ошибка при авторизации');
    }
});

app.post('/api/requests', async (req, res) => {
    const { course_name, start_date, method } = req.body;
    const userID = 1;

    await pool.query(
        `insert into requests (user_id, course_name, start_date, method) values ($1, $2, $3, $4)`,
        [userID, course_name, start_date, method]
    );
    res.send('Успешное создание заявки');
});

app.get('/api/requests', async (req, res) => {
    const { userID } = req.query;
    const result = await pool.query(
        'select * from requests where user_id = $1;',
        [userID]
    );
    res.send(result.rows);
});

app.get('/api/admin/requests', async (req, res) => {
    const result = await pool.query(
        'select * from requests order by id desc'
    );
    res.json(result.rows);
});

app.put('/api/admin/requests/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    
    await pool.query(
        'update requests set status = $1 where id = $2',
        [status, id]
    );
    res.send('ok');
});

app.get('/api/reviews', async (req, res) => {
    const { userID } = req.query;
    const result = await pool.query(
        'select * from reviews where user_id = $1',
        [userID]
    );
    res.json(result.rows);
});

app.post('/api/reviews', async (req, res) => {
    const { requestId, review, userId } = req.body;
    
    const existing = await pool.query(
        'select * from reviews where request_id = $1 and user_id = $2',
        [requestId, userId]
    );
    
    if (existing.rows.length > 0) {
        await pool.query(
            'update reviews set review_text = $1 where request_id = $2 and user_id = $3',
            [review, requestId, userId]
        );
    } else {
        await pool.query(
            'insert into reviews (request_id, user_id, review_text) values ($1, $2, $3)',
            [requestId, userId, review]
        );
    }
    
    res.send('ok');
});

app.listen(5000);