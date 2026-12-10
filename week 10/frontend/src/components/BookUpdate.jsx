import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function Book_UpDateForm() {

    const [state, setState] = useState({
        booktitle: "",
        author: "",
        formate: "",
        Topic: "",
        PubYear: 1990
    });

    const url = "http://localhost:5001/";

    const params = useParams();

    // Handle input changes
    const handleChange = (e) => {
        const value = e.target.value;

        setState({
            ...state,
            [e.target.name]: value
        });
    };

    // Retrieve existing book details
    useEffect(() => {

        axios.get(url + "getbook/" + params.id)
            .then(res => {
                console.log("Book details:", res.data);
                setState(res.data);
            })
            .catch(err => {
                console.error("Error retrieving book:", err);
            });

    }, [params.id]);

    // Submit updated book details
    const OnSubmit = (e) => {

        e.preventDefault();

        const bookdata = {
            booktitle: state.booktitle,
            PubYear: state.PubYear,
            author: state.author,
            Topic: state.Topic,
            formate: state.formate
        };

        axios.post(url + "updatebook/" + params.id, bookdata)
            .then(res => {
                console.log(res.data);
                alert("Book updated successfully!");
            })
            .catch(err => {
                console.error("Error updating book:", err);
            });

    };

    return (
        <div style={{ marginTop: 10 }}>

            <h3>Update Book: {state.booktitle}</h3>

            <form onSubmit={OnSubmit}>

                <div className="form-group">
                    <label>Book Title:</label>

                    <input
                        className="form-control"
                        type="text"
                        name="booktitle"
                        value={state.booktitle}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Book Author:</label>

                    <input
                        className="form-control"
                        type="text"
                        name="author"
                        value={state.author}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Book Topic:</label>

                    <select
                        className="form-control"
                        name="Topic"
                        value={state.Topic}
                        onChange={handleChange}
                    >
                        <option value="Computer Science">Computer Science</option>
                        <option value="Programming">Programming</option>
                        <option value="Data Science">Data Science</option>
                        <option value="AI">AI</option>
                        <option value="Engineering">Engineering</option>
                    </select>
                </div>

                <div className="form-group">

                    <label>Format:</label>

                    <div>
                        <input
                            type="radio"
                            name="formate"
                            value="Hard Copy"
                            checked={state.formate === "Hard Copy"}
                            onChange={handleChange}
                        />

                        <label> Hard Copy </label>
                    </div>

                    <div>
                        <input
                            type="radio"
                            name="formate"
                            value="Electronic Copy"
                            checked={state.formate === "Electronic Copy"}
                            onChange={handleChange}
                        />

                        <label> Electronic Copy </label>
                    </div>

                </div>

                <div>
                    <label>
                        Publication Year: {state.PubYear}

                        <input
                            type="range"
                            name="PubYear"
                            min="1980"
                            max="2025"
                            value={state.PubYear}
                            onChange={handleChange}
                        />
                    </label>
                </div>

                <button type="submit" className="btn btn-primary">
                    Update Book
                </button>

            </form>

        </div>
    );
}

export default Book_UpDateForm;