
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "../components/SearchBar";

describe("SearchBar", () => {
  it("displays the search input", () => {
    render(
      <SearchBar
        searchTerm=""
        onSearchChange={vi.fn()}
      />
    );

    expect(
      screen.getByRole("textbox")
    ).toBeInTheDocument();
  });

  it("updates the search term when the user types", async () => {
    const user = userEvent.setup();
    const onSearchChange = vi.fn();

    render(
      <SearchBar
        searchTerm=""
        onSearchChange={onSearchChange}
      />
    );

    await user.type(
      screen.getByRole("textbox"),
      "Laptop"
    );

    expect(onSearchChange).toHaveBeenCalledWith("L");
    expect(onSearchChange).toHaveBeenLastCalledWith("p");
  });
});
