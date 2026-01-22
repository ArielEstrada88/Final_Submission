const Movie = require("../models/Movie");

// -------------------
// GET all movies
// -------------------
const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ message: "Error fetching movies", error: err.message });
  }
};

// -------------------
// GET single movie by ID
// -------------------
const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.status(200).json(movie);
  } catch (err) {
    res.status(500).json({ message: "Error fetching movie", error: err.message });
  }
};

// -------------------
// CREATE a new movie
// -------------------
const createMovie = async (req, res) => {
  try {
    const { title, year, genre, director, actors, plot } = req.body;

    const newMovie = new Movie({ title, year, genre, director, actors, plot });
    const savedMovie = await newMovie.save();

    res.status(201).json({
      message: "Movie created",
      movieId: savedMovie._id,
    });
  } catch (err) {
    res.status(500).json({ message: "Error creating movie", error: err.message });
  }
};

// -------------------
// UPDATE a movie
// -------------------
const updateMovie = async (req, res) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedMovie) return res.status(404).json({ message: "Movie not found" });
    res.status(200).json(updatedMovie);
  } catch (err) {
    res.status(500).json({ message: "Error updating movie", error: err.message });
  }
};

// -------------------
// DELETE a movie
// -------------------
const deleteMovie = async (req, res) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id);
    if (!deletedMovie) return res.status(404).json({ message: "Movie not found" });
    res.status(200).json({ message: "Movie deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting movie", error: err.message });
  }
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
};
