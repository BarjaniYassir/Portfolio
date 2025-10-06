import React from 'react';
import styled from 'styled-components';

const FooterSection = styled.footer`
  text-align: center;
  padding: 2rem;
  background-color: #4f46e5;
  color: white;
`;

const ContactInfo = styled.div`
  margin-bottom: 1rem;
`;

const Links = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 0.5rem;
`;

const Link = styled.a`
  color: white;
  text-decoration: none;
  font-weight: bold;

  &:hover {
    color: #fbbf24; 
  }
`;

function Footer() {
  return (
    <FooterSection>
      <ContactInfo>
        Tel: +33 669 501 760 | Mail: <a href="yassir.barjanii@gmail.com" style={{ color: 'white' }}>yassir.barjanii@gmail.com</a>
      </ContactInfo>
      <Links>
        <Link href="https://www.linkedin.com/in/yassir-barjani-b789b52a0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app/" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </Link>
        <Link href="https://github.com/BarjaniYassir" target="_blank" rel="noopener noreferrer">
          GitHub
        </Link>
      </Links>
      <p> 2025 Yassir Barjani</p>
    </FooterSection>
  );
}

export default Footer;
