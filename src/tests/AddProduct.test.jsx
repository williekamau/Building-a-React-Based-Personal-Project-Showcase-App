
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { vi, describe, test, expect, beforeEach, afterEach } from "vitest";
import AddProduct from "../pages/AddProduct";
import { useProductContext } from "../context/useProductContext";

const mockNavigate = vi.fn();
const mockRefreshProducts = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("../context/useProductContext", () => ({
  useProductContext: vi.fn(),
}));

describe("AddProduct", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    useProductContext.mockReturnValue({
      refreshProducts: mockRefreshProducts,
    });

    mockRefreshProducts.mockResolvedValue(undefined);

    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("renders all product form fields", () => {
    render(
      <MemoryRouter>
        <AddProduct />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: /add new product/i })
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/product name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/quantity/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/product image url/i)).toBeInTheDocument();
  });

  test("submits a new product using POST and refreshes products", async () => {
    const user = userEvent.setup();

    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        id: "5",
        name: "Lenovo Laptop",
      }),
    });

    render(
      <MemoryRouter>
        <AddProduct />
      </MemoryRouter>
    );

    await user.type(
      screen.getByLabelText(/product name/i),
      "Lenovo Laptop"
    );

    await user.type(
      screen.getByLabelText(/description/i),
      "Laptop with 16GB RAM"
    );

    await user.selectOptions(
      screen.getByLabelText(/category/i),
      "Computers"
    );

    await user.type(
      screen.getByLabelText(/price/i),
      "75000"
    );

    await user.type(
      screen.getByLabelText(/quantity/i),
      "8"
    );

    await user.type(
      screen.getByLabelText(/product image url/i),
      "https://example.com/laptop.jpg"
    );

    await user.click(
      screen.getByRole("button", { name: /add product/i })
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        "http://localhost:3000/products",
        expect.objectContaining({
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        })
      );
    });

    const requestOptions = global.fetch.mock.calls[0][1];
    const submittedProduct = JSON.parse(requestOptions.body);

    expect(submittedProduct).toEqual({
      name: "Lenovo Laptop",
      description: "Laptop with 16GB RAM",
      category: "Computers",
      price: 75000,
      quantity: 8,
      image: "https://example.com/laptop.jpg",
    });

    await waitFor(() => {
      expect(mockRefreshProducts).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith("/products");
    });
  });

  test("displays an error when the server rejects the product", async () => {
    const user = userEvent.setup();

    global.fetch.mockResolvedValue({
      ok: false,
    });

    render(
      <MemoryRouter>
        <AddProduct />
      </MemoryRouter>
    );

    await user.type(
      screen.getByLabelText(/product name/i),
      "Test Product"
    );

    await user.type(
      screen.getByLabelText(/description/i),
      "A product for testing"
    );

    await user.selectOptions(
      screen.getByLabelText(/category/i),
      "Other"
    );

    await user.type(
      screen.getByLabelText(/price/i),
      "1000"
    );

    await user.type(
      screen.getByLabelText(/quantity/i),
      "5"
    );

    await user.click(
      screen.getByRole("button", { name: /add product/i })
    );

    expect(
      await screen.findByText("Failed to add product.")
    ).toBeInTheDocument();

    expect(mockRefreshProducts).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
