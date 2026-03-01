const express = require('express');
const { addMovie, showMovies, showMovie, editMovie, deleteMovie } = require('../controller/movieController');

const routes = express();

routes.post('/add', addMovie)
routes.get('/', showMovies) 
routes.get('/movie/:id', showMovie)
routes.put('/edit/:id', editMovie)
routes.delete('/delete/:id', deleteMovie)

module.exports = routes 