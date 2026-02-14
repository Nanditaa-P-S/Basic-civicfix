import { LoginWrapper, LoginCard, Input, Button, Title, Link } from "./LoginStyles";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleLogin = (role) => {
    const userName = name || "User";
    localStorage.setItem("userName", userName);
    
    if (role === "user") navigate("/user");
    else if (role === "admin") navigate("/admin");
    else navigate("/officer");
  };



  return (
    <LoginWrapper>
      <LoginCard>
        <Title>Login</Title>

        <Input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input placeholder="Email" />
        <Input type="password" placeholder="Password" />

        <Button onClick={() => handleLogin("user")}>Login as User</Button>
        <Button onClick={() => handleLogin("admin")}>Login as Admin</Button>
        <Button onClick={() => handleLogin("officer")}>Login as Officer</Button>



        <Link>
          Don't have an account? <span onClick={() => navigate("/register")}>Register</span>
        </Link>
      </LoginCard>
    </LoginWrapper>
  );
}

export default Login;
