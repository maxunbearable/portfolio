import { VStack } from "@chakra-ui/react";
import { FullScreenSectionProps } from "../types/props";

const FullScreenSection = ({
  children,
  isDarkBackground,
  ...boxProps
}: FullScreenSectionProps) => (
  <VStack
    color={isDarkBackground ? "white" : "black"}
    minHeight="100vh"
    {...boxProps}
  >
    {children}
  </VStack>
);

export default FullScreenSection;
