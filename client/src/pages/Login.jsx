import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const data = await loginUser({
                email,
                password
            });

            console.log("Login Success:", data);

            localStorage.setItem("token", data.token);

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            console.log("===== LOGIN ERROR =====");
            console.log("Full Error:", error);

            if (error.response) {

                console.log("Status:", error.response.status);
                console.log("Response:", error.response.data);

                alert(error.response.data.message);

            } else {

                console.log("Message:", error.message);

                alert(error.message);

            }

        }

    };

    return (

        <div>

            <h1>Login</h1>

            <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={handleLogin}>
                Login
            </button>

            <br /><br />

            <button onClick={() => navigate("/register")}>
                Register
            </button>

        </div>

    );

}

export default Login;