import FullScreenSection from "./FullScreenSection";
import { Box, Heading } from "@chakra-ui/react";
import Card from "./Card";
import { Project } from "../types/project";
import { gradients } from "../constants";

const projects: Project[] = [
  {
    title: "Multifunctional Audit Platform",
    description:
      "Developed and maintained a comprehensive audit platform using Python and Angular with PostgreSQL. Led architecture modernization efforts to implement modern development tools and practices.",
    imageSrc:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop",
  },
  {
    title: "IoT Gateway Solution",
    description:
      "Built full-stack features for the Gateway subproduct at Thingsboard, integrating Angular front-end with Node.js back-end. Developed reusable cross-platform IoT tools including a UI constructor for client solutions.",
    imageSrc:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&h=300&fit=crop",
  },
  {
    title: "Ad Management Platform",
    description:
      "Developed and maintained a multifunctional ad management platform at Boostr. Significantly improved test coverage and built a corporate Gmail extension with React front-end and Node.js back-end.",
    imageSrc:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
  },
  {
    title: "Business Planning Software",
    description:
      "Led development of a business planning and management software solution platform using Angular and React. Created a Monorepo with Web Components and developed an AgGrid wrapper to simplify complex table setups.",
    imageSrc:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
  },
];

const ProjectsSection = () => (
  <FullScreenSection
    bgGradient={gradients.projects}
    isDarkBackground
    p={8}
    alignItems="flex-start"
    spacing={8}
  >
    <Heading as="h1" id="projects-section" pt={8}>
      Featured Projects
    </Heading>

    <Box
      display="grid"
      gridTemplateColumns="repeat(2, minmax(0, 1fr))"
      gridGap={8}
      width="100%"
      maxWidth="1024px"
      margin="0 auto"
      pb={8}
    >
      {projects.map((project) => (
        <Card
          key={project.title}
          title={project.title}
          description={project.description}
          imageSrc={project.imageSrc}
        />
      ))}
    </Box>
  </FullScreenSection>
);

export default ProjectsSection;
