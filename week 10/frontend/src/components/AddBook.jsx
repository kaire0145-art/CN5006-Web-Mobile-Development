import React, { useState } from "react";
import axios from "axios";

export default function Book_Form() {

    const url = "http://localhost:5001/";

    const [state, setState] = useState({
        booktitle: "",
        author: "",
        formate: "",
        Topic: "",
        PubYear: 1990
    });

    // Handle input changes
    const handleChange = (e) => {
        const value = e.target.value;

        setState({
            ...state,
            [e.target.name]: value
        });
    };

    // Submit the book details
    const OnSubmit = (e) => {
        e.preventDefault();

        const bookdata = {
            booktitle: state.booktitle,
            PubYear: state.PubYear,
            author: state.author,
            Topic: state.Topic,
            formate: state.formate
        };

        console.log("Adding book:", bookdata);

        axios.post(url + "addbooks", bookdata)
            .then(res => {
                console.log(res.data);
                alert("Book added successfully!");
            })
            .catch(err => {
                console.error("Error adding book:", err);
                alert("Failed to add book.");
            });
    };

    return (
        <div style={{ marginTop: 10 }}>

            <h3>Add Book</h3>

            <form onSubmit={OnSubmit}>

                <div className="form-group">
                    <label>Book Title:</label>

                    <input
                        className="form-control"
                        type="text"
                        name="booktitle"
                        value={state.booktitle}
                        onChange={handleChange}
                        required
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
                        <option value="">Select Topic</option>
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

                <div className="form-group">
                    <button type="submit" className="btn btn-primary">
                        Add This Book
                    </button>
                </div>

            </form>

        </div>
    );
}