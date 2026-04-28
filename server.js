const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// Middleware for parsing form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ==================== ROUTES ====================

// Dashboard (Home)
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Dashboard',
        activePage: 'dashboard'
    });
});

// Widget Page
app.get('/widget', (req, res) => {
    res.render('pages/widget', {
        title: 'Widgets',
        activePage: 'widget'
    });
});

// Form Page
app.get('/form', (req, res) => {
    res.render('pages/form', {
        title: 'Forms',
        activePage: 'form'
    });
});

// Table Page
app.get('/table', (req, res) => {
    res.render('pages/table', {
        title: 'Tables',
        activePage: 'table'
    });
});

// Chart Page
app.get('/chart', (req, res) => {
    res.render('pages/chart', {
        title: 'Charts',
        activePage: 'chart'
    });
});

// Button Page
app.get('/button', (req, res) => {
    res.render('pages/button', {
        title: 'Buttons',
        activePage: 'button'
    });
});

// Typography Page
app.get('/typography', (req, res) => {
    res.render('pages/typography', {
        title: 'Typography',
        activePage: 'typography'
    });
});

// Element Page
app.get('/element', (req, res) => {
    res.render('pages/element', {
        title: 'Other Elements',
        activePage: 'element'
    });
});

// Sign In Page
app.get('/signin', (req, res) => {
    res.render('pages/signin', {
        title: 'Sign In',
        activePage: 'signin'
    });
});

// Sign Up Page
app.get('/signup', (req, res) => {
    res.render('pages/signup', {
        title: 'Sign Up',
        activePage: 'signup'
    });
});

// Blank Page
app.get('/blank', (req, res) => {
    res.render('pages/blank', {
        title: 'Blank Page',
        activePage: 'blank'
    });
});

// 404 Page - catch all
app.use((req, res) => {
    res.status(404).render('pages/404', {
        title: '404 - Page Not Found',
        activePage: '404'
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
});
