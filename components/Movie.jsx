'use client';

import axios from 'axios';
import { useEffect, useState, useReducer } from 'react';
import '@/styles/Movie.css';
import Navbar from './Navbar';

function OmdbMovies() {
    let [movies, setMovies] = useState([]);
    let [search, setSearch] = useState('');
    let [searchedMovie, setSearchedMovie] = useState('avengers');
    let [loading, setLoading] = useState(false);
    let [error, setError] = useState(false);

    let [votes, setVotes] = useState({});


    const Counter = (state, action) => {
        const { imdbID } = action;
        switch (action.type) {
            case 'INCREMENT':
                return { ...state, [imdbID]: (state[imdbID] || 0) + 1 };
            case 'DECREMENT':
                return { ...state, [imdbID]: state[imdbID] > 0 ? state[imdbID] - 1 : 0 };
            default:
                return state;
        }
    };

    const [voteState, dispatcher] = useReducer(Counter, votes);

    const updateUsers = async () => {
        setLoading(true);
        try {
            const { data: { Search } } = await axios.get(
                `https://www.omdbapi.com/?s=${searchedMovie}&apikey=4d8bec6f`
            );
            setMovies(Search);
            setLoading(false);
        } catch (err) {
            console.log(err);
            setError(true);
            setLoading(false);
        }
    };

    const updateSearch = ({ target: { value } }) => {
        setSearch(value);
    };

    useEffect(() => {
        updateUsers();
    }, [searchedMovie]);

    const searchMovie = () => {
        setSearchedMovie(search);
    };

    return (
        <>
            <Navbar />
            <section className="omdb">
                {error && <h1 style={{ color: 'Red', fontSize: '40px' }}>API Error</h1>}
                <div className="search">
                    <input type="search" placeholder="Movie Name" onChange={updateSearch} />
                    <button onClick={searchMovie}>Search</button>
                </div>
                <div className="movie-list">
                    {movies ? (
                        movies.map((movie) => (
                            <div key={movie.imdbID} className="movie">
                                <div className="movie-image">
                                    <img src={movie.Poster} alt="No Image" />
                                </div>
                                <div className="movie-info">
                                    <h2>{movie.Title}</h2>
                                    <details>
                                        <summary>Show more</summary>
                                        <h4>Year: {movie.Year}</h4>
                                        <h4>Rating : {movie.Year % 10}</h4>
                                    </details>
                                    <button onClick={() => dispatcher({ type: 'INCREMENT', imdbID: movie.imdbID })}>+</button>
                                    <div className="vote">Vote: {voteState[movie.imdbID] || 0}</div>
                                    <button onClick={() => dispatcher({ type: 'DECREMENT', imdbID: movie.imdbID })}>-</button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <h1 style={{ color: 'white' }}>No Movie Found</h1>
                    )}
                </div>
            </section>
        </>
    );
}

export default OmdbMovies;
