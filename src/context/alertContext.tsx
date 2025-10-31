import { createContext, useContext, useState, useRef } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogOverlay,
} from "@chakra-ui/react";
import { AlertState, AlertContextType } from "../types/alert";
import { AlertProviderProps } from "../types/props";
import { colors } from "../constants";

const AlertContext = createContext<AlertContextType | undefined>(undefined);

const initialState: AlertState = {
  isOpen: false,
  type: "success",
  message: "",
};

export const AlertProvider = ({ children }: AlertProviderProps) => {
  const [state, setState] = useState<AlertState>(initialState);
  const cancelRef = useRef<HTMLButtonElement>(null);

  const onOpen = (type: "success" | "error", message: string) => {
    setState({ isOpen: true, type, message });
  };

  const onClose = () => {
    setState(initialState);
  };

  return (
    <AlertContext.Provider value={{ ...state, onOpen, onClose }}>
      <AlertDialog
        isOpen={state.isOpen}
        leastDestructiveRef={cancelRef}
        onClose={onClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent
            backgroundColor={
              state.type === "success" ? colors.success : colors.error
            }
          >
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              {state.type === "success" ? "Success!" : "Error"}
            </AlertDialogHeader>
            <AlertDialogBody>{state.message}</AlertDialogBody>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
      {children}
    </AlertContext.Provider>
  );
};

export const useAlertContext = (): AlertContextType => {
  const context = useContext(AlertContext);

  if (!context) {
    throw new Error("useAlertContext must be used within AlertProvider");
  }

  return context;
};
