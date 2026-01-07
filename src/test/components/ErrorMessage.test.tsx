import { render, screen, waitFor } from "@testing-library/react";
import { ErrorMessage } from "@components/ErrorMessage";

describe("Message", () => {
  it("renders message", async () => {
    render(<ErrorMessage>There was an error</ErrorMessage>);
    await waitFor(() => screen.getByText("There was an error"));
  });
});
