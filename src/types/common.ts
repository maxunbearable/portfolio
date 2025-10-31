export type AlertType = "success" | "error";

export interface Response {
  type: AlertType;
  message: string;
}

