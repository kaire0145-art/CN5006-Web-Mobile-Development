import { useState, useEffect } from "react";


function EmpCount() {

    const [total, setTotal] = useState(0);

    useEffect(() => {
        fetch("http://localhost:5001/api/persons/count")
            .then(response => response.json())
            .then(data => setTotal(data.totalDocuments))
            .catch(error => console.error(error));
    }, []);

    return (
        <div>
            <h2>Total Employees: {total}</h2>
        </div>
    );
}

export default EmpCount;