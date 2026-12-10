import AddEmployee from "./AddEmp";
import EmpList from "./EmpList";
import EmpUpdate from "./EmpUpdate";
import EmpCount from "./EmpCount";

function MyApp() {
    return (
        <div>
            <h1>Employee Management System</h1>
            <EmpCount />

            <h2>Add Employee</h2>
            <AddEmployee />

            <hr />

            <h2>Employee List</h2>
            <EmpList />

            <hr />

            <h2>Update Employee Salary</h2>
            <EmpUpdate />
        </div>
    );
}

export default MyApp;