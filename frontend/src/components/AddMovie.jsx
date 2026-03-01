import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { NavLink } from 'react-router-dom'

const AddMovie = () => {
  const [movie, setMovie] = useState({ title: '', rating: '', genre: '', duration: '', language: '', poster: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:4000/movies/add", movie)
      .then(() => {
        navigate("/");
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
          <div className="col-5">
            <div className="card">

              <div className="card-body shadow-lg bg-dark rounded-bottom">
                <h2 className="card-title text-center fw-bold text-primary">Add Movie</h2>
                <form onSubmit={handleSubmit}>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) => setMovie({ ...movie, title: e.target.value })}
                    />
                    <label for="formId1">Movie Title</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="number"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) => setMovie({ ...movie, rating: e.target.value })}
                    />
                    <label for="formId1">Movie Rating</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) => setMovie({ ...movie, genre: e.target.value })}
                    />
                    <label for="formId1">Movie Genre</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="number"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) => setMovie({ ...movie, duration: e.target.value })}
                    />
                    <label for="formId1">Movie Duration</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) => setMovie({ ...movie, language: e.target.value })}
                    />
                    <label for="formId1">Movie Language</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      name="formId1"
                      id="formId1"
                      placeholder=""
                      onChange={(e) => setMovie({ ...movie, poster: e.target.value })}
                    />
                    <label for="formId1">Movie Poster URL</label>
                  </div>
                  <div className='text-center'>
                    <button
                      type="submit"
                      className="btn btn-primary"
                    >
                      Add Movie
                    </button> &nbsp;
                    <NavLink
                      name=""
                      id=""
                      className="btn btn-secondary"
                      to={`/`}
                      role="button"
                    >Back</NavLink>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>

      </div>

    </>
  )
}

export default AddMovie
