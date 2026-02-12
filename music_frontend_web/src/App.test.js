import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders sign in page when logged out", () => {
  render(<App />);
  const title = screen.getByText(/sign in/i);
  expect(title).toBeInTheDocument();
});
