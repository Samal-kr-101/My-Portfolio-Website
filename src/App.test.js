import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

jest.mock("lenis", () => jest.fn());

beforeEach(() => {
  window.matchMedia = jest.fn(() => ({
    matches: true,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.scrollIntoView = jest.fn();
});

test("navigation targets exist and the return link goes home", () => {
  render(<App />);
  const links = document.querySelectorAll('nav a[href^="#"]');
  expect(links.length).toBeGreaterThanOrEqual(7);
  links.forEach((link) => expect(document.querySelector(link.hash)).toBeInTheDocument());
  expect(screen.getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#home");
});

test("theme changes are saved", () => {
  render(<App />);
  fireEvent.click(screen.getByLabelText("Switch to light mode"));
  expect(document.documentElement.dataset.theme).toBe("light");
  expect(localStorage.getItem("portfolio-theme")).toBe("light");
});
