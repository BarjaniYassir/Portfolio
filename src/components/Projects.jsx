import React from 'react';
import styled from 'styled-components';

const ProjectsSection = styled.section`
  padding: 4rem 2rem;
  background-color: #e0e7ff;
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
  text-align: center;
  color: #4f46e5;
`;

const ProjectGrid = styled.div`
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
`;

const Card = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
`;

const ProjectTitle = styled.h3`
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const ProjectDesc = styled.p`
  font-size: 0.95rem;
`;

function Projects() {
  return (
    <ProjectsSection id="projects">
      <Title>Projects</Title>
      <ProjectGrid>
        <Card>
          <ProjectTitle>Projet Vélos Libre Service</ProjectTitle>
          <ProjectDesc>Ce projet est une simulation d'un système de location de vélos en libre service, similaire aux systèmes V'Lille ou Vélib. Développé dans le cadre de l'UE Conception Orientée Objet (L3 Informatique, Université de Lille, 2024-2025).
            lien du projet : <a href="https://github.com/BarjaniYassir/Projet_Velo">GitHub</a>
          </ProjectDesc>
        </Card>
        <Card>
          <ProjectTitle>Portfolio</ProjectTitle>
          <ProjectDesc>Mon portfolio interactif en React.js présente mes projets et compétences. Il inclut une galerie dynamique, un formulaire de contact fonctionnel, une section admin pour gérer les projets, et un design responsive avec animations modernes pour une expérience fluide.
            lien du projet : <a href=" https://github.com/BarjaniYassir/Portfolio">GitHub</a>
          </ProjectDesc>
        </Card>
      </ProjectGrid>
    </ProjectsSection>
  );
}

export default Projects;
