const { movieModel } = require("../model/movieModel");

// add movie
exports.addMovie = async (req,res) =>{ 
    try {
        const movie = new movieModel(req.body);
        await movie.save();
        res.status(200).json({message: "Movie added successfully"});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Error adding movie"});
    }
}

//edit movie
exports.editMovie = async (req,res) =>{
    try {
        const movie = await movieModel.findByIdAndUpdate(req.params.id, req.body);
        if(!movie){
            res.status(404).json({message: "Movie not found"});
        }else{
            res.status(200).json({message: "Movie updated successfully"});
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Error updating movie"});
    }
}

//delete movie 
exports.deleteMovie = async (req,res) =>{
    try {
      const movie = await movieModel.findByIdAndDelete(req.params.id);
      if(!movie){
          res.status(404).json({message: "Movie not found"});
      }else{
          res.status(200).json({message: "Movie deleted successfully"});
      }  
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Error deleting movie"});
    }
}

//show all movies
exports.showMovies = async (req,res) =>{
    try {
        const movies = await movieModel.find(); 
        res.status(200).json(movies);
    } catch (error) {           
        console.log(error);
        res.status(500).json({message: "Error fetching movies"});
    }   
}

//show a movie
exports.showMovie = async(req,res) =>{
    try {
        const movie = await movieModel.findById(req.params.id);
        if(!movie){
            res.status(404).json({message: "Movie not found"});
        }else{
            res.status(200).json(movie);
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Error fetching movie"});
    }
}