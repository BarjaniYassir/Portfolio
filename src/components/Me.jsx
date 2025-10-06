import React from 'react';
import styled from 'styled-components';

const MeSection = styled.section`
  background: linear-gradient(135deg, #4f46e5, #9333ea);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
`;

const MeTitle = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const MeSubtitle = styled.p`
  font-size: 1.2rem;
`;

function Me() {
  return (
    <MeSection>
      <MeTitle>Yassir Barjani</MeTitle>
      <MeSubtitle>Étudiant en 3ᵉ année de Licence en Informatique, je suis passionné par le développement et les nouvelles technologies. Actuellement à la recherche d’un stage de 3 mois à partir de mi-avril, je souhaite mettre mes compétences en programmation et en conception de projets au service d’une entreprise dynamique afin de contribuer activement à ses projets tout en enrichissant mon expérience professionnelle.</MeSubtitle>
    </MeSection>
  );
}

export default Me;
