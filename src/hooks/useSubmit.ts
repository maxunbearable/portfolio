import { useState } from "react";
import { ContactFormValues } from "../types/form";
import { Response } from "../types/common";

interface UseSubmitReturn {
  isLoading: boolean;
  response: Response | null;
  submit: (data: ContactFormValues) => Promise<void>;
}

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

const useSubmit = (): UseSubmitReturn => {
  const [isLoading, setLoading] = useState(false);
  const [response, setResponse] = useState<Response | null>(null);

  const submit = async (data: ContactFormValues): Promise<void> => {
    setLoading(true);
    setResponse(null);

    try {
      await wait(2000);

      if (Math.random() < 0.5) {
        throw new Error("Something went wrong");
      }

      setResponse({
        type: "success",
        message: `Thanks for your submission ${data.firstName}, we will get back to you shortly!`,
      });
    } catch (error) {
      setResponse({
        type: "error",
        message: "Something went wrong, please try again later!",
      });
    } finally {
      setLoading(false);
    }
  };

  return { isLoading, response, submit };
};

export default useSubmit;
