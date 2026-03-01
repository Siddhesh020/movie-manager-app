import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { NavLink, useNavigate, useParams } from 'react-router-dom'

const ShowMovie = () => {
    const [movie, setMovie] = useState({});
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(() =>{
        axios.get(`http://localhost:4000/movies/movie/${id}`)
        .then((res) => {
            setMovie(res.data)
        }).catch((err) => {
            console.log(err)    
        });
    },[]);

    const handleDelete = () =>{
        axios.delete(`http://localhost:4000/movies/delete/${id}`)
        .then(() => {
            navigate('/');
        }).catch((err) => {
            console.log(err);
        });
    }
    return (
        <>
            <div
                className="container mt-4"
            >
                <div
                    className="row justify-content-center align-items-center g-2"
                >
                    <div
                        className="col-4"
                    >
                        <div className="card shadow">
                            <img className="card-img-top" style={{ height: "300px", objectFit: "cover" }} src={movie.poster} alt="Movie Poster" />
                            <div className="card-body bg-dark rounded-bottom">
                                <small className='text-warning'>Rating: {movie.rating} | Duration: {movie.duration} minutes</small>
                                <h4 className="card-title text-light">{movie.title}</h4>
                                <p className="card-text text-light">Language: {movie.language}</p>
                                <p className="card-text text-light">Genre: {movie.genre}</p>
                                <NavLink
                                    name=""
                                    id=""
                                    className="btn btn-warning"
                                    to={`/edit/${movie._id}`}
                                    role="button"
                                >Edit</NavLink>&nbsp;
                                <button
                                    type="button"
                                    class="btn btn-danger"
                                    onClick={handleDelete}
                                >
                                    Delete
                                </button>&nbsp;
                                <NavLink
                                    name=""
                                    id=""
                                    className="btn btn-secondary"
                                    to='/'
                                    role="button"
                                >Back</NavLink>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </>
    )
}

export default ShowMovie
