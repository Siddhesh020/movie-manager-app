import React from 'react'
import axios from 'axios';
import { useEffect } from 'react';
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Home = () => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:4000/movies/')
            .then((res) => {
                setMovies(res.data);
            }).catch((err) => {
                console.log(err);
            });
    },[]);

    return (
        <>
            <div
                className="container mt-4"
            >
                <div
                    className="row justify-content-center align-items-center g-2"
                >
                    {
                        movies.map((movie) => (
                            <div
                                className="col-4      "
                            >
                                <div className="card shadow rounded">
                                    <img className="card-img-top" style={{ height: "300px", objectFit: "cover" }} src={movie.poster} alt="Movie Poster" />
                                    <div className="card-body bg-dark rounded-bottom">
                                        <h4 className="card-title text-light">{movie.title}</h4>
                                        <NavLink
                                            name=""
                                            id=""
                                            className="btn btn-primary"
                                            to={`/movie/${movie._id}`}
                                            role="button"
                                        >More Details...</NavLink>
                                    </div>
                                </div>
                            </div>
                        ))
                    }

                </div>

            </div>

        </>
    )
}

export default Home
