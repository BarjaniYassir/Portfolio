import React from 'react';
import styled from 'styled-components';

const ExperienceSection = styled.section`
  padding: 4rem 2rem;
  max-width: 800px;
  margin: auto;
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #4f46e5;
`;

const ExperienceCard = styled.div`
  background: #f3f4f6;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const JobTitle = styled.h3`
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const Duration = styled.p`
  font-style: italic;
  margin-bottom: 0.5rem;
`;

const Description = styled.p`
  font-size: 0.95rem;
  line-height: 1.5;
`;

function Experience() {
    return (
        <ExperienceSection id="experience">
            <Title>Experiences</Title>

            <ExperienceCard>
                <JobTitle>Stagiaire – Finance Consulting Groupe, Marrakech</JobTitle>
                <Duration>Juillet – Septembre 2023</Duration>
                <Description>
                    <ul> <strong>Accompagnement d'un salarié dans ses missions, en effectuant des tâches sous sa supervision :</strong>
                        <li>Saisie des données </li>
                        <li>Classement archivage et numérisation des documents</li>
                        <li> Participation au développement de solutions informatiques pour la gestion financière</li>
                        <li>Assistance des employés expérimentés dans leurs travail quotidien</li>
                    </ul>

                </Description>
            </ExperienceCard>

            <ExperienceCard>
                <JobTitle>Bénévolat – JLM EMSI</JobTitle>
                <Duration>Septembre 2022 – Juin 2023</Duration>
                <Description>
                    <ul>
                        <li>Collecte des fonds pour une organisation caritative par l'organisation d'évènement</li>
                        <li>Démonstration de raapidité d'adaptation à des nouvelles missions et acquisition de compétences variées</li>
                        <li>Collecte et distribution des fournitures scolaires pour les enfants défavorisés</li>
                        <li>Participation à des projets de nettoyage et de préservation de l'environnement</li>
                        <li>Contribution à l'organisation d'évènement communautaires</li>
                    </ul>

                </Description>
            </ExperienceCard>
        </ExperienceSection>
    );
}

export default Experience;
