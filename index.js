const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.render('pages/planetas');
});

app.get('/mercurio', (req, res) => {
    res.send('Mercurio');
});

app.get('/venus', (req, res) => {
    res.send('Venus');
});

app.get('/tierra', (req, res) => {
    res.send('Tierra');
});

app.get('/marte', (req, res) => {
    res.send('Marte');
});

app.get('/jupiter', (req, res) => {
    res.send('Jupiter');
});

app.get('/saturno', (req, res) => {
    res.send('Saturno');
});

app.get('/urano', (req, res) => {
    res.send('Urano');
});

app.get('/neptuno', (req, res) => {
    res.send('Neptuno');
});

app.listen(4000, () => {
    console.log('Servidor corriendo en http://localhost:4000');
});
