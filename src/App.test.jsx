import { render, screen, fireEvent } from "@testing-library/react";

import { ThemeProvider } from "./context/ThemeContext";

import App from "./App";

describe("App", () => {
  it("should have light mode initially", () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );

    const appElem = screen.getByTestId("app");
    const formElem = screen.getByTestId("form");

    expect(appElem).toHaveClass("App light");
    expect(formElem).toHaveClass("form form-light");
  });

  it("should toggle between light and dark mode", () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    const appElem = screen.getByTestId("app");
    const formElem = screen.getByTestId("form");

    expect(appElem).toHaveClass("App dark");
    expect(formElem).toHaveClass("form form-dark");
  });
});
