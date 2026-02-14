import styled from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";

const Nav = styled.div`
  background: #0f4c81;
  color: white;
  padding: 18px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-size: 22px;
  font-weight: bold;
  cursor: pointer;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 20px;
`;

const NavLink = styled.button`
  background: transparent;
  color: white;
  border: 2px solid white;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;

  &:hover {
    background: white;
    color: #0f4c81;
  }
`;

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoginPage = location.pathname === "/" || location.pathname === "/login";

  return (
    <Nav>
      <Logo onClick={() => navigate("/")}>🏛️ CivicFix</Logo>
      {!isLoginPage && (
        <NavLinks>
          <NavLink onClick={() => navigate("/")}>Logout</NavLink>
        </NavLinks>
      )}
    </Nav>
  );
}

export default Navbar;
