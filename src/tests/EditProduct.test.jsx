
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

import EditProduct from "../pages/EditProduct";
import { useProductContext } from "../context/useProductContext";

const mockNavigate = vi.fn();
const mockRefreshProducts = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");

  return {
    ...actual,
    useParams: () => ({ id: "1" }),
    useNavigate: () => mockNavigate,
  };
});

vi.mock("../context/useProductContext", () => ({
  useProductContext: vi.fn(),
}));

const existingProduct = {
  id: "1",
  name: "HP Laptop",
  description: "Laptop with 8GB RAM",
  category: "Computers",
  price: 65000,
  quantity: 10,
  image: "https://example.com/hp.jpg",
};

describe("EditProduct", () => {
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

  test("displays a loading message while fetching the product", () => {
    global.fetch.mockReturnValue(new Promise(() => {}));

    render(
      <MemoryRouter>
        <EditProduct />
      </MemoryRouter>
    );

    expect(screen.getByText(/loading product/i)).toBeInTheDocument();
  });

  test("fetches and displays the existing product details", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => existingProduct,
    });

    render(
      <MemoryRouter>
        <EditProduct />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole("heading", { name: /edit product/i })
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/product name/i)).toHaveValue("HP Laptop");
    expect(screen.getByLabelText(/description/i)).toHaveValue(
      "Laptop with 8GB RAM"
    );
    expect(screen.getByLabelText(/category/i)).toHaveValue("Computers");
    expect(screen.getByLabelText(/price/i)).toHaveValue(65000);
    expect(screen.getByLabelText(/quantity/i)).toHaveValue(10);
    expect(screen.getByLabelText(/product image url/i)).toHaveValue(
      "https://example.com/hp.jpg"
    );

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:3000/products/1",
      expect.objectContaining({
        signal: expect.any(AbortSignal),
      })
    );
  });

  test("updates a product using PATCH and refreshes the product list", async () => {
    const user = userEvent.setup();

    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => existingProduct,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          ...existingProduct,
          name: "Updated HP Laptop",
        }),
      });

    render(
      <MemoryRouter>
        <EditProduct />
      </MemoryRouter>
    );

    const nameInput = await screen.findByLabelText(/product name/i);

    await user.clear(nameInput);
    await user.type(nameInput, "Updated HP Laptop");

    await user.clear(screen.getByLabelText(/price/i));
    await user.type(screen.getByLabelText(/price/i), "70000");

    await user.clear(screen.getByLabelText(/quantity/i));
    await user.type(screen.getByLabelText(/quantity/i), "12");

    await user.click(
      screen.getByRole("button", { name: /update product/i })
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledTimes(2);
    });

    expect(global.fetch).toHaveBeenLastCalledWith(
      "http://localhost:3000/products/1",
      expect.objectContaining({
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      })
    );

    const requestOptions = global.fetch.mock.calls[1][1];
    const updatedProduct = JSON.parse(requestOptions.body);

    expect(updatedProduct).toEqual({
      name: "Updated HP Laptop",
      description: "Laptop with 8GB RAM",
      category: "Computers",
      price: 70000,
      quantity: 12,
      image: "https://example.com/hp.jpg",
    });

    await waitFor(() => {
      expect(mockRefreshProducts).toHaveBeenCalled();
      expect(mockNavigate).toHaveBeenCalledWith("/products");
    });
  });

  test("displays an error when the product cannot be loaded", async () => {
    global.fetch.mockResolvedValue({
      ok: false,
    });

    render(
      <MemoryRouter>
        <EditProduct />
      </MemoryRouter>
    );

    expect(
      await screen.findByText("Failed to load product.")
    ).toBeInTheDocument();
  });

  test("displays an error when the update request fails", async () => {
    const user = userEvent.setup();

    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => existingProduct,
      })
      .mockResolvedValueOnce({
        ok: false,
      });

    render(
      <MemoryRouter>
        <EditProduct />
      </MemoryRouter>
    );

    await screen.findByRole("heading", { name: /edit product/i });

    await user.click(
      screen.getByRole("button", { name: /update product/i })
    );

    expect(
      await screen.findByText("Failed to update product.")
    ).toBeInTheDocument();

    expect(mockRefreshProducts).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });
});
