import { render, screen } from "@testing-library/react";
import { describe, test, expect } from "vitest";
import App from "./App";

describe("App Component", () => {
  test("アプリが起動し、初期タイトルが表示されること", async () => {
    render(<App />);
    const title = await screen.findByRole("heading", { name: /todo app/i });
    expect(title).toBeInTheDocument();
  });
});
