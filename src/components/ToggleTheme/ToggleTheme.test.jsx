import { render, screen, fireEvent } from "@testing-library/react";

import { ThemeProvider } from "../../context/ThemeContext";

import ToggleTheme from "./ToggleTheme";

describe("ToggleTheme", () => {
  it("should have toggle unchecked", () => {
    render(
      <ThemeProvider>
        <ToggleTheme />
      </ThemeProvider>
    );

    const checkbox = screen.getByRole("checkbox");

    expect(checkbox).not.toBeChecked();
  });

  it("should toggle", () => {
    render(
      <ThemeProvider>
        <ToggleTheme />
      </ThemeProvider>
    );

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();
  });
});
