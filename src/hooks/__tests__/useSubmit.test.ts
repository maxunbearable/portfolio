import { renderHook, waitFor, act } from "@testing-library/react";
import useSubmit from "../useSubmit";

describe("useSubmit", () => {
  it("should initialize with correct default values", () => {
    const { result } = renderHook(() => useSubmit());

    expect(result.current.isLoading).toBe(false);
    expect(result.current.response).toBeNull();
    expect(typeof result.current.submit).toBe("function");
  });

  it("should return response after submission", async () => {
    const { result } = renderHook(() => useSubmit());

    const formData = {
      firstName: "John",
      email: "john@example.com",
      type: "hireMe",
      comment: "This is a test message with more than 25 characters",
    };

    await act(async () => {
      await result.current.submit(formData);
    });

    await waitFor(
      () => {
        expect(result.current.response).not.toBeNull();
        expect(result.current.response?.type).toMatch(/success|error/);
        expect(result.current.isLoading).toBe(false);
      },
      { timeout: 3000 }
    );
  });
});

