import { Avatar, Heading, VStack, Text, HStack } from "@chakra-ui/react";
import FullScreenSection from "./FullScreenSection";
import avatarImg from "../images/my photo.jpeg";
import { gradients, personalInfo } from "../constants";

const LandingSection = () => (
  <FullScreenSection
    justifyContent="center"
    alignItems="center"
    isDarkBackground
    bgGradient={gradients.landing}
  >
    <VStack spacing={8}>
      <Avatar src={avatarImg} size="2xl" name={personalInfo.name} />

      <Heading as="h4" size="md">
        Hello, I am {personalInfo.name}!
      </Heading>

      <VStack spacing={3}>
        <Heading as="h1" size="xl">
          {personalInfo.title}
        </Heading>
        <Text fontSize="lg" textAlign="center">
          {personalInfo.subtitle}
        </Text>
      </VStack>

      <HStack spacing={6} fontSize="md" opacity={0.9}>
        {personalInfo.skills.map((skill, index) => (
          <HStack key={skill} spacing={6}>
            {index > 0 && <Text>•</Text>}
            <Text>{skill}</Text>
          </HStack>
        ))}
      </HStack>

      <Text fontSize="sm" maxW="600px" textAlign="center" opacity={0.8}>
        Based in {personalInfo.location} • Building elegant solutions for
        complex problems
      </Text>
    </VStack>
  </FullScreenSection>
);

export default LandingSection;
