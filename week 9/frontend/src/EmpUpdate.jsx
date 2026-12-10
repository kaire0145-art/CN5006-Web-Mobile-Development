import { useState } from "react";

function EmpUpdate() {
    const [gender, setGender] = useState("");
    const [salary, setSalary] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5001/api/persons/update-salary",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        gender: gender,
                        salary: Number(salary)
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                alert("Employee salaries updated successfully!");
                console.log(data);

                setGender("");
                setSalary("");
            } else {
                alert("Failed to update salaries");
                console.error(data);
            }

        } catch (error) {
            alert("Unable to connect to server");
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>

            <h2>Update Employee Salary</h2>

            <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                required
            >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select>

            <input
                type="number"
                placeholder="New Salary"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                required
            />

            <button type="submit">
                Update Salary
            </button>

        </form>
    );
}

export default EmpUpdate;