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
          <ProjectTitle>Projet 1</ProjectTitle>
          <ProjectDesc>Description du projet 1.</ProjectDesc>
        </Card>
        <Card>
          <ProjectTitle>Projet 2</ProjectTitle>
          <ProjectDesc>Description du projet 2.</ProjectDesc>
        </Card>
      </ProjectGrid>
    </ProjectsSection>
  );
}

export default Projects;
