import { RegisterWrapper, RegisterCard, Title, Input, Button, Link } from "./RegisterStyles";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <RegisterWrapper>
      <RegisterCard>
        <Title>Create Account</Title>

        <Input placeholder="Full Name" />
        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Password" />
        <Input type="password" placeholder="Confirm Password" />

        <Button>Register</Button>

        <Link>
          Already have an account? <span onClick={() => navigate("/login")}>Login</span>
        </Link>
      </RegisterCard>
    </RegisterWrapper>
  );
}

export default Register;
