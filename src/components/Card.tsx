import { Heading, HStack, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { CardProps } from "../types/props";

const Card = ({ title, description, imageSrc }: CardProps) => (
  <VStack
    bg="white"
    borderRadius="xl"
    overflow="hidden"
    alignItems="flex-start"
    spacing={0}
    transition="all 0.3s"
    _hover={{
      transform: "translateY(-8px)",
      shadow: "2xl",
    }}
    cursor="pointer"
    boxShadow="lg"
  >
    <Image src={imageSrc} alt={title} w="full" h="200px" objectFit="cover" />

    <VStack alignItems="flex-start" p={6} spacing={4} w="full">
      <Heading as="h3" size="md" color="black">
        {title}
      </Heading>

      <Text color="gray.600" fontSize="sm" lineHeight="1.6">
        {description}
      </Text>

      <HStack spacing={2} color="purple.600" fontWeight="medium">
        <Text fontSize="sm">View details</Text>
        <FontAwesomeIcon icon={faArrowRight} size="sm" />
      </HStack>
    </VStack>
  </VStack>
);

export default Card;
