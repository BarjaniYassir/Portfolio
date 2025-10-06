import React from 'react';
import styled from 'styled-components';

const CertificatesSection = styled.section`
  padding: 4rem 2rem;
  background-color: #e0f7fa;
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #00796b;
  text-align: center;
`;

const Card = styled.div`
  background: white;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const CertName = styled.h3`
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const Issuer = styled.p`
  font-style: italic;
  margin-bottom: 0.5rem;
`;

const Link = styled.a`
  color: #00796b;
  text-decoration: none;
  font-weight: bold;

  &:hover {
    color: #004d40;
  }
`;

function Certificates() {
  const certificates = [
    {
      name: "The Arduino Platform and C Programming",
      issuer: "University of California, Irvine (avril 2024)",
      link: "https://www.coursera.org/account/accomplishments/records/6LSBYW998RSW"
    },
    {
      name: "HTML, CSS, and Javascript for Web Developers",
      issuer: "Johns Hopkins University (avril 2024)",
      link: "https://www.coursera.org/account/accomplishments/records/U29CL6Z5P82Q"
    },
    {
      name: "Interactivity with JavaScript",
      issuer: "University of Michigan (novembre 2024)",
      link: "https://www.coursera.org/account/accomplishments/records/NTAAXE1DMT24"
    },
    {
      name: "The Unix Workbench",
      issuer: "Johns Hopkins University (novembre 2024)",
      link: "https://www.coursera.org/account/accomplishments/records/X26ENP0CMCWZ"
    },
    {
      name: "Introduction à la programmation orientée objet (en C++)",
      issuer: "EPFL (décembre 2024)",
      link: "https://www.coursera.org/account/accomplishments/records/0TGHEO0ULSVQ"
    },
    {
      name: "Basics of Cisco Networking",
      issuer: "LearnQuest (janvier 2025)",
      link: "https://www.coursera.org/account/accomplishments/records/X11B2EQZY7WA"
    },
    {
      name: "Software Engineering: Software Design and Project Management",
      issuer: "THE HONG KONG University of Science And Technology (avril 2025)",
      link: "https://www.coursera.org/account/accomplishments/records/HCCOV1EALV5U"
    },
    {
      name: "Using Python to Access Web Data",
      issuer: "University of Michigan (avril 2025)",
      link: "https://www.coursera.org/account/accomplishments/records/340C4PH9RHCI"
    }
  ];

  return (
    <CertificatesSection id="certificates">
      <Title>Certificates</Title>
      {certificates.map((cert, index) => (
        <Card key={index}>
          <CertName>{cert.name}</CertName>
          <Issuer>{cert.issuer}</Issuer>
          <Link href={cert.link} target="_blank" rel="noopener noreferrer">Voir le certificat</Link>
        </Card>
      ))}
    </CertificatesSection>
  );
}

export default Certificates;
