import React from 'react';
import Navbar from './components/Navbar';
import Me from './components/Me';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experiences';
import Certificates from './components/Certificates';
import Footer from './components/Footer';
import styled from 'styled-components';

const AppContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f0f4f8;
  min-height: 100vh;
`;

function App() {
  return (
    <AppContainer>
      <Navbar />
     <Me/>
      <About />
      <Projects />
      <Experience />
      <Certificates />
      <Footer />
    </AppContainer>
  );
}

export default App;
