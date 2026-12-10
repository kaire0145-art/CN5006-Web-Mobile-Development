import React, { useEffect, useState } from "react";
import axios from "axios";
import DisplayData from "./DisplayData";

export default function FncDisplayBooks() {

    const [Books, setBooks] = useState([]);

    const url = "http://localhost:5001/allbooks/";

    // Retrieve all books
    useEffect(() => {

        axios.get(url)

            .then(res => {

                setBooks(res.data);

                console.log("Books retrieved:", res.data);

            })

            .catch(err => {

                console.error("Error retrieving books:", err);

            });

    }, []);

    return (

        <div>

            <DisplayData Books={Books} />

        </div>

    );

}