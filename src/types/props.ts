import { ReactNode } from "react";
import { StackProps } from "@chakra-ui/react";

export interface FullScreenSectionProps extends StackProps {
  children: ReactNode;
  isDarkBackground?: boolean;
}

export interface CardProps {
  title: string;
  description: string;
  imageSrc: string;
}

export interface AlertProviderProps {
  children: ReactNode;
}

