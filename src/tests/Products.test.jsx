
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import {
  vi,
  describe,
  test,
  expect,
  beforeEach,
  afterEach,
} from "vitest";

import Products from "../pages/Products";
import { useProductContext } from "../context/useProductContext";

vi.mock("../context/useProductContext", () => ({
  useProductContext: vi.fn(),
}));
const sampleProducts = [
  {
    id: "1",
    name: "HP Laptop",
    description: "Laptop with 8GB RAM",
    category: "Computers",
    price: 65000,
    quantity: 10,
    image: "https://example.com/hp.jpg",
  },
  {
    id: "2",
    name: "Samsung Galaxy",
    description: "Samsung smartphone",
    category: "Phones",
    price: 45000,
    quantity: 15,
    image: "https://example.com/samsung.jpg",
  },
];

const mockDeleteProduct = vi.fn();

describe("Products", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    useProductContext.mockReturnValue({
      products: sampleProducts,
      loading: false,
      error: "",
      deleteProduct: mockDeleteProduct,
    });

    mockDeleteProduct.mockResolvedValue(undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("displays the products heading and product cards", () => {
    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: /our products/i })
    ).toBeInTheDocument();

    expect(screen.getByText("HP Laptop")).toBeInTheDocument();
    expect(screen.getByText("Samsung Galaxy")).toBeInTheDocument();
  });

  test("displays the loading message", () => {
    useProductContext.mockReturnValue({
      products: [],
      loading: true,
      error: "",
      deleteProduct: mockDeleteProduct,
    });

    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    );

    expect(screen.getByText(/loading products/i)).toBeInTheDocument();
  });

  test("displays an error message when loading fails", () => {
    useProductContext.mockReturnValue({
      products: [],
      loading: false,
      error: "Unable to connect to server",
      deleteProduct: mockDeleteProduct,
    });

    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    );

    expect(
      screen.getByText(/error: unable to connect to server/i)
    ).toBeInTheDocument();
  });

  test("filters products by product name", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    );

    const searchInput = screen.getByPlaceholderText(
      /search products by name or category/i
    );

    await user.type(searchInput, "HP");

    expect(screen.getByText("HP Laptop")).toBeInTheDocument();
    expect(screen.queryByText("Samsung Galaxy")).not.toBeInTheDocument();
  });

  test("filters products by category", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    );

    const searchInput = screen.getByPlaceholderText(
      /search products by name or category/i
    );

    await user.type(searchInput, "Phones");

    expect(screen.getByText("Samsung Galaxy")).toBeInTheDocument();
    expect(screen.queryByText("HP Laptop")).not.toBeInTheDocument();
  });

  test("deletes a product after confirmation", async () => {
    const user = userEvent.setup();

    vi.spyOn(window, "confirm").mockReturnValue(true);

    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    );

    const deleteButtons = screen.getAllByRole("button", {
      name: /delete/i,
    });

    await user.click(deleteButtons[0]);

    expect(window.confirm).toHaveBeenCalledWith(
      "Are you sure you want to delete this product?"
    );

    await waitFor(() => {
      expect(mockDeleteProduct).toHaveBeenCalledWith("1");
    });
  });

  test("does not delete a product when confirmation is cancelled", async () => {
    const user = userEvent.setup();

    vi.spyOn(window, "confirm").mockReturnValue(false);

    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>
    );

    const deleteButtons = screen.getAllByRole("button", {
      name: /delete/i,
    });

    await user.click(deleteButtons[0]);

    expect(mockDeleteProduct).not.toHaveBeenCalled();
  });
});
