const express = require("express");
const movieController = require("../controllers/movie.controller");

// A Router is a mini Express app that only holds related routes.
// It is mounted at /api/movies in app.js, so "/" here means "/api/movies".
const router = express.Router();

// restful apis guidelines 
// method get 
// create post 
//  update patch put 
// stasuts code get successful => 200 

// api/movies/ 

//  => [{},{},{}]

// 1 2 3 4 
// 1 id data retrieve 
// 3 data view details => 3 detail 

// get /api/movies/1 => shreya 


// /api/movies/ => [{1},{2},{3},{4}]
// /api/movies/:id => /api/movies/1 

// /stats must come BEFORE /:id, otherwise Express treats "stats" as an id
router.get("/stats", movieController.getMovieStats); // aggregation
router.get("/:id", movieController.getMovieById);// get specific data
router.get("/search", movieController.getMovieById);// get specific data 
router.get("/", movieController.getAllMovies); //get 
router.post("/", movieController.createMovie); //create 
router.put("/:id", movieController.updateMovie); // update 
router.delete("/:id", movieController.deleteMovie); //delete 

module.exports = router;
