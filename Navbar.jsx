import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.div`
  background: #111;
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);

  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Logo = styled.h2`
  color: white;
  margin: 0;
  font-size: 24px;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
`;

const StyledLink = styled(Link)`
  color: white;
  margin-left: 20px;
  text-decoration: none;
  font-size: 16px;
  transition: 0.3s;

  &:hover {
    color: #2563eb;
  }
`;

export default function Navbar() {
  return (
    <Nav>
      {/* Logo */}
      <Logo>Book Store 📚</Logo>

      {/* Links */}
      <NavLinks>
        <StyledLink to="/">Home</StyledLink>

        <StyledLink to="/catalog">
          Catalog
        </StyledLink>

        <StyledLink to="/login">
          Login
        </StyledLink>

        <StyledLink to="/cart">
          Cart
        </StyledLink>
      </NavLinks>
    </Nav>
  );
}