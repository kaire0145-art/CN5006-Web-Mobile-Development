import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import DisplayData from "./DisplayData";

export default function DeleteBook() {

    const [state, setState] = useState([]);

    const params = useParams();

    useEffect(() => {

        console.log("Deleting book:", params.id);

        // Delete selected book
        axios.post("http://localhost:5001/deleteBook/" + params.id)

            .then(res => {

                console.log(res.data);

                // Retrieve remaining books
                axios.get("http://localhost:5001/allbooks")

                    .then(res => {
                        setState(res.data);
                    })

                    .catch(err => {
                        console.error("Error retrieving books:", err);
                    });

            })

            .catch(err => {
                console.error("Error deleting book:", err);
            });

    }, [params.id]);

    return (
        <div>

            <h3>Book Deleted</h3>

            <DisplayData Books={state} />

        </div>
    );
}