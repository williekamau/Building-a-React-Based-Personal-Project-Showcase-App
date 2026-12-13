
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../pages/Home";
import { useProductContext } from "../context/useProductContext";

vi.mock("../context/useProductContext", () => ({
  useProductContext: vi.fn(),
}));

describe("Home Dashboard", () => {
  it("displays the dashboard heading", () => {
    useProductContext.mockReturnValue({
      products: [],
      loading: false,
      error: "",
    });

    render(<Home />);

    expect(
      screen.getByText("Welcome to ElectroHub!")
    ).toBeInTheDocument();
  });

 
it("displays the correct total number of products", () => {
  useProductContext.mockReturnValue({
    products: [
      {
        id: "1",
        name: "HP Laptop",
        category: "Computers",
        price: 65000,
        quantity: 10,
      },
      {
        id: "2",
        name: "Samsung Phone",
        category: "Phones",
        price: 45000,
        quantity: 15,
      },
    ],
    loading: false,
    error: "",
  });

  render(<Home />);

  const heading = screen.getByRole("heading", {
    name: "Total Products",
  });

  expect(heading.nextElementSibling).toHaveTextContent("2");
});

  it("displays the correct number of categories", () => {
    useProductContext.mockReturnValue({
      products: [
        { id: "1", category: "Computers", price: 65000, quantity: 10 },
        { id: "2", category: "Phones", price: 45000, quantity: 15 },
        { id: "3", category: "Computers", price: 55000, quantity: 5 },
      ],
      loading: false,
      error: "",
    });

    render(<Home />);

    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("displays a loading message", () => {
    useProductContext.mockReturnValue({
      products: [],
      loading: true,
      error: "",
    });

    render(<Home />);

    expect(
      screen.getByText("Loading dashboard...")
    ).toBeInTheDocument();
  });

  it("displays an error message when loading fails", () => {
    useProductContext.mockReturnValue({
      products: [],
      loading: false,
      error: "Failed to fetch products.",
    });

    render(<Home />);

    expect(
      screen.getByText("Error: Failed to fetch products.")
    ).toBeInTheDocument();
  });
});
