const path = require("path");
const { readJSON, writeJSON } = require("../utils/fileStorage");

// Absolute path to the data file (works no matter where the app is started from)

// /home/fm-pc-lt-352/Documents/kings-college/web415/backend/
const DATA_FILE = path.join(__dirname, "..", "..", "data", "movies.json");
console.log(__dirname,"__dirname");
console.log(DATA_FILE,"DATA_FILE")

// cd ../../
// Fields a client is allowed to send in the request body
const ALLOWED_FIELDS = ["title", "director", "year"];

/**
 * Small helper to create an error with an HTTP status code.
 * The central error handler reads `statusCode` to build the response.
 */
function createError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

// ---------- Validation helpers ----------

/**
 * Converts the :id route parameter to a number and checks it is valid.
 * Throws a 400 error for things like "abc", "1.5", "-3" or "0".
 */
function parseId(rawId) {   3.1 
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw createError(400, "Invalid movie ID. ID must be a positive integer");
  }
  return id;
}

/**
 * Validates the request body for creating or updating a movie.
 * Collects ALL problems so the client can fix them in one go.
 * Returns a clean movie object (trimmed strings, only allowed fields).
 */
function validateMovieData(body) {
  // Body must be a plain JSON object (not missing, not an array, not a string)
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw createError(400, "Request body must be a JSON object");
  }

  // Clients must never set or change the ID - the server controls it
  if ("id" in body) {
    throw createError(400, "Movie ID cannot be set or changed");
  }

  const errors = [];
  const { title, director, year } = body;
  const maxYear = new Date().getFullYear() + 5;

  // Reject fields we do not know about (helps catch typos like "titel")
  const unknownFields = Object.keys(body).filter((key) => !ALLOWED_FIELDS.includes(key));
  if (unknownFields.length > 0) {
    errors.push(`Unknown field(s): ${unknownFields.join(", ")}`);
  }

  if (title === undefined) {
    errors.push("Title is required");
  } else if (typeof title !== "string" || title.trim() === "") {
    errors.push("Title cannot be empty");
  }

  if (director === undefined) {
    errors.push("Director is required");
  } else if (typeof director !== "string" || director.trim() === "") {
    errors.push("Director cannot be empty");
  }

  if (year === undefined) {
    errors.push("Year is required");
  } else if (!Number.isInteger(year)) {
    errors.push("Year must be a valid integer (e.g. 2010)");
  } else if (year < 1888 || year > maxYear) {
    // 1888 is the year of the earliest surviving film
    errors.push(`Year must be between 1888 and ${maxYear}`);
  }

  if (errors.length > 0) {
    const error = createError(400, "Validation failed");
    error.errors = errors;
    throw error;
  }

  return {
    title: title.trim(),
    director: director.trim(),
    year,
  };
}

// ---------- Data access helpers ----------

async function loadMovies() {
  const movies = await readJSON(DATA_FILE, []);
  // Guard against a data file that is valid JSON but not a list
  if (!Array.isArray(movies)) {
    throw createError(500, "Data file must contain an array of movies");
  }
  return movies;
}

async function saveMovies(movies) {
  await writeJSON(DATA_FILE, movies);
}
// ---------- Business logic ----------
/**
 * Returns all movies. If `director` is given, only movies whose director
 * name contains that text (case-insensitive) are returned.
 */
async function getAllMovies(director) { 
  //  db -> movies list 
  const movies = await loadMovies();

  // No filter -> return everything
  if (director === undefined) {
    return movies;
  }

  if (typeof director !== "string" || director.trim() === "") {
    throw createError(400, "Director filter cannot be empty");
  }

  const search = director.trim().toLowerCase();
  return movies.filter((movie) => movie.director.toLowerCase().includes(search));
}

/**
 * Aggregation: summarises the movie list instead of returning every record.
 * Works like a small "GROUP BY" done in plain JavaScript.
 * Accepts the same optional `director` filter as getAllMovies, so
 * GET /api/movies/stats?director=nolan gives stats for Nolan films only.
 */
async function getMovieStats(director) {
  const movies = await getAllMovies(director);

  if (movies.length === 0) {
    return {
      totalMovies: 0,
      uniqueDirectors: 0,
      oldestMovie: null,
      newestMovie: null,
      averageYear: null,
      byDirector: [],
      byDecade: [],
    };
  }

  // Count movies per director: { "Christopher Nolan": 2, ... }
  const directorCounts = {};
  // Count movies per decade: { "2010s": 3, ... }
  const decadeCounts = {};
  let yearSum = 0;
  let oldest = movies[0];
  let newest = movies[0];

  for (const movie of movies) {
    directorCounts[movie.director] = (directorCounts[movie.director] || 0) + 1;

    const decade = `${Math.floor(movie.year / 10) * 10}s`;
    decadeCounts[decade] = (decadeCounts[decade] || 0) + 1;

    yearSum += movie.year;
    if (movie.year < oldest.year) oldest = movie;
    if (movie.year > newest.year) newest = movie;
  }

  // Turn the count objects into sorted arrays (easier for clients to use)
  const byDirector = Object.entries(directorCounts)
    .map(([name, count]) => ({ director: name, count }))
    .sort((a, b) => b.count - a.count || a.director.localeCompare(b.director));

  const byDecade = Object.entries(decadeCounts)
    .map(([decade, count]) => ({ decade, count }))
    .sort((a, b) => a.decade.localeCompare(b.decade));

  return {
    totalMovies: movies.length,
    uniqueDirectors: byDirector.length,
    oldestMovie: oldest,
    newestMovie: newest,
    averageYear: Math.round(yearSum / movies.length),
    byDirector,
    byDecade,
  };
}

async function getMovieById(rawId) {
  const id = parseId(rawId);
  const movies = await loadMovies();

  const movie = movies.find((m) => m.id === id);
  if (!movie) {
    throw createError(404, "Movie not found"); //404 not found
  }
  return movie;
}

async function createMovie(body) {
  const movieData = validateMovieData(body);
  const movies = await loadMovies();

  // New ID = highest existing ID + 1 (IDs are never reused while records exist)
  const nextId = movies.length > 0 ? Math.max(...movies.map((m) => m.id)) + 1 : 1;
  const newMovie = { id: nextId, ...movieData };

  movies.push(newMovie);
  await saveMovies(movies);
  return newMovie;
}

async function updateMovie(rawId, body) {
  const id = parseId(rawId);
  const movieData = validateMovieData(body);
  const movies = await loadMovies();

  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) {
    throw createError(404, "Movie not found");
  }

  // Keep the original ID - only title, director and year are replaced
  movies[index] = { id, ...movieData };
  await saveMovies(movies);
  return movies[index];
}

async function deleteMovie(rawId) {
  const id = parseId(rawId);
  const movies = await loadMovies();

  const index = movies.findIndex((m) => m.id === id);
  if (index === -1) {
    throw createError(404, "Movie not found");
  }

  // splice removes the movie from the array and returns it
  const [deletedMovie] = movies.splice(index, 1);
  await saveMovies(movies);
  return deletedMovie;
}

module.exports = {
  getAllMovies,
  getMovieStats,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
