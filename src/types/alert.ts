import { AlertType } from "./common";

export interface AlertState {
  isOpen: boolean;
  type: AlertType;
  message: string;
}

export interface AlertContextType extends AlertState {
  onOpen: (type: AlertType, message: string) => void;
  onClose: () => void;
}

