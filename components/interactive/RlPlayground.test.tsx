import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RlPlayground } from "./RlPlayground";

function grid() {
  return screen.getByRole("group");
}

function cells() {
  return Array.from(grid().querySelectorAll<HTMLButtonElement>("[data-cell-index]"));
}

describe("RlPlayground keyboard controls", () => {
  it("renders a 6x6 grid with exactly one tabbable cell", () => {
    render(<RlPlayground />);
    const all = cells();
    expect(all).toHaveLength(36);
    expect(all.filter((c) => c.tabIndex === 0)).toHaveLength(1);
    expect(grid().getAttribute("aria-label")).toMatch(/arrow keys/i);
    expect(grid().getAttribute("aria-label")).toMatch(/Space or Enter/i);
  });

  it("arrow keys move focus between cells", () => {
    render(<RlPlayground />);
    const first = cells().find((c) => c.tabIndex === 0)!;
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(document.activeElement).toBe(cells()[1]);
    fireEvent.keyDown(cells()[1], { key: "ArrowDown" });
    expect(document.activeElement).toBe(cells()[7]);
  });

  it("clicking a cell toggles an obstacle (Space/Enter activate natively)", () => {
    render(<RlPlayground />);
    const cell = cells()[31];
    expect(cell.getAttribute("aria-label")).toMatch(/empty/i);
    fireEvent.click(cell);
    expect(cell.getAttribute("aria-label")).toMatch(/obstacle/i);
    expect(document.body.textContent).toContain("Current obstacle count: 5");
  });

  it("arrow keys skip locked cells (start cell)", () => {
    render(<RlPlayground />);
    const cell = cells()[31];
    cell.focus();
    fireEvent.keyDown(cell, { key: "ArrowLeft" });
    // Cell 30 is the locked start cell, so focus must stay put.
    expect(document.activeElement).toBe(cell);
  });
  it("epsilon slider shows its value as a percentage and updates on input", () => {
    render(<RlPlayground />);
    const slider = screen.getByRole("slider", { name: /Exploration rate/i }) as HTMLInputElement;
    expect(slider.value).toBe("0.2");
    expect(document.body.textContent).toContain("20%");
    fireEvent.change(slider, { target: { value: "0.75" } });
    expect(slider.value).toBe("0.75");
    expect(document.body.textContent).toContain("75%");
  });
});
