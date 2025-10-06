import React from 'react';
import styled from 'styled-components';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #4f46e5;
  color: white;
`;

const Logo = styled.div`
  font-weight: bold;
  font-size: 1.5rem;
`;

const NavLinks = styled.div`
  & > a {
    margin-left: 1.5rem;
    text-decoration: none;
    color: white;
    font-weight: 500;
    &:hover {
      text-decoration: underline;
    }
  }
`;

function Navbar() {
  return (
    <Nav>
      <Logo>Yassir Barjani</Logo>
      <NavLinks>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experiences</a>
        <a href="#certificates">Certificat</a>
      </NavLinks>
    </Nav>
  );
}

export default Navbar;
