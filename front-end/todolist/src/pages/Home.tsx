import React from "react";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
    const navigate = useNavigate();

    const goToLoginPage = () => {
        navigate('/login');
    }

    const goToRegisterPage = () => {
        navigate('/register');
    }
    return (
        <React.Fragment>
            <h1>Welcome to ToDoList!</h1>
            <button onClick={goToLoginPage}> Login </button>
            <button onClick={goToRegisterPage}> Register </button>
        </React.Fragment>
    );
}

export default Home;