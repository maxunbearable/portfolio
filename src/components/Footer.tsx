import { Box, Flex, Text, HStack } from "@chakra-ui/react";
import { personalInfo } from "../constants";

const Footer = () => (
  <Box bgGradient="linear-gradient(180deg, #16213e 0%, #0f3460 100%)">
    <Flex
      margin="0 auto"
      px={12}
      color="white"
      justifyContent="center"
      alignItems="center"
      maxWidth="1024px"
      height={20}
    >
      <HStack spacing={2}>
        <Text>{personalInfo.name}</Text>
        <Text>•</Text>
        <Text>© 2025</Text>
        <Text>•</Text>
        <Text fontSize="sm" opacity={0.7}>
          Built with React & TypeScript
        </Text>
      </HStack>
    </Flex>
  </Box>
);

export default Footer;
