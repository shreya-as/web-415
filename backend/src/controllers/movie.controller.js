const movieService = require("../services/movie.service");

/*
 * Controllers handle the HTTP side only:
 *   1. read data from the request (params, query, body)
 *   2. call the service
 *   3. send the response with the right status code
 *
 * Express 5 automatically passes errors thrown inside async functions
 * to the central error handler, so no try/catch is needed here.
 */

// GET /api/movies  (optional: ?director=Nolan)
async function getAllMovies(req, res) {
  console.log(req.query,"req.que")
  const movies = await movieService.getAllMovies(req.query.director);
  res.status(200).json({
    success: true,
    count: movies.length,
    data: movies,
  });
}

// GET /api/movies/stats  (optional: ?director=Nolan)
async function getMovieStats(req, res) {
  const stats = await movieService.getMovieStats(req.query.director);
  res.status(200).json({ success: true, data: stats });
}

// GET /api/movies/:id
async function getMovieById(req, res) {
  const movie = await movieService.getMovieById(req.params.id);
  res.status(200).json({ success: true, data: movie });
}

// POST /api/movies
async function createMovie(req, res) {
  console.log(req.body,"req.body")
  const movie = await movieService.createMovie(req.body);
  // 201 Created = a new resource was created
  res.status(201).json({
    success: true,
    message: "Movie created successfully",
    data: movie,
  });
}

// PUT /api/movies/:id
async function updateMovie(req, res) {
  const movie = await movieService.updateMovie(req.params.id, req.body);
  res.status(200).json({
    success: true,
    message: "Movie updated successfully",
    data: movie,
  });
}

// DELETE /api/movies/:id
async function deleteMovie(req, res) {
  const movie = await movieService.deleteMovie(req.params.id);
  res.status(200).json({
    success: true,
    message: "Movie deleted successfully",
    data: movie,
  });
}

module.exports = {
  getAllMovies,
  getMovieStats,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
