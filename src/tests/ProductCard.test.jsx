
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import ProductCard from "../components/ProductCard";

describe("ProductCard", () => {
  const product = {
    id: "1",
    name: "HP Laptop",
    description: "Laptop with 8GB RAM and 512GB SSD.",
    category: "Computers",
    price: 65000,
    quantity: 10,
    image: "https://example.com/laptop.jpg",
  };

  it("displays product information", () => {
    render(
      <MemoryRouter>
        <ProductCard product={product} onDelete={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText("HP Laptop")).toBeInTheDocument();
    expect(screen.getByText("Computers")).toBeInTheDocument();
    expect(screen.getByText(/65,000/)).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("displays the product image", () => {
    render(
      <MemoryRouter>
        <ProductCard product={product} onDelete={vi.fn()} />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("img", { name: "HP Laptop" })
    ).toHaveAttribute("src", product.image);
  });

  it("provides an edit link", () => {
    render(
      <MemoryRouter>
        <ProductCard product={product} onDelete={vi.fn()} />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: "Edit" })
    ).toHaveAttribute("href", "/products/1/edit");
  });

  it("calls the delete handler when Delete is clicked", async () => {
    const user = userEvent.setup();
    const handleDelete = vi.fn();

    render(
      <MemoryRouter>
        <ProductCard product={product} onDelete={handleDelete} />
      </MemoryRouter>
    );

    await user.click(screen.getByRole("button", { name: "Delete" }));

    expect(handleDelete).toHaveBeenCalledWith("1");
  });
});
