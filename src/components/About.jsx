import React from 'react';
import styled from 'styled-components';

const AboutSection = styled.section`
  padding: 4rem 2rem;
  max-width: 800px;
  margin: auto;
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #4f46e5;
`;

const Text = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 1rem;
`;


function About() {
  return (
    <AboutSection id="about">
      <Title>About Me</Title>
      <Text>
       <Paragraph>
         <strong>Formation :</strong>
        <ul>
          <li>Licence 3 Informatique – Université de Lille ( en cours )</li>
          <li>1ère année cycle ingénierie Informatique et Réseaux - EMSI (2024/2025)</li>
          <li>2 années préparatoires tronc commun – EMSI (2022/2024)</li>
          <li>1ère année Physique Chimie et Sciences de l’ingénieur – Koutoubia Prepa Marrakech (2021/2021)</li>
          <li>Baccalauréat Sciences Physiques – Elaraki Ennakhi (2020/2021)</li>
        </ul>
       </Paragraph>
       
         <Paragraph>
        <strong>Compétences :</strong> <ul>Python, PyTorch, C, C++, PHP, Haskell, Java, JavaScript, CSS, HTML, Visual Studio Code, Microsoft Office, Haskell, Java, MongoDB, MySQL Lite, SQL</ul>
      </Paragraph>

      <Paragraph>
        <strong>Langues :</strong>   <ul>Français (bilingue), Anglais (Avancé), Arabe (bilingue)</ul>
      </Paragraph>

      <Paragraph>
        <strong>Atouts :</strong>  <ul>Organisation, esprit d’équipe, polyvalence, réactivité, gestion du temps</ul>
      </Paragraph>

      <Paragraph>
        <strong>Centres d’intérêt :</strong> <ul>Bénévolat, cultures étrangères, football, jeux vidéo</ul>
      </Paragraph>
      </Text>
    </AboutSection>
  );
}

export default About;
