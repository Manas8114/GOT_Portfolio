import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { KeywordTicker } from "./KeywordTicker";

describe("KeywordTicker", () => {
  it("toggles pause/play state and ticker-paused class", () => {
    const { container } = render(<KeywordTicker />);
    const track = container.querySelector(".ticker-track");
    expect(track).not.toBeNull();
    expect(track!.classList.contains("ticker-paused")).toBe(false);

    const pauseBtn = screen.getByRole("button", { name: /pause keyword ticker/i });
    fireEvent.click(pauseBtn);
    expect(track!.classList.contains("ticker-paused")).toBe(true);
    expect(pauseBtn.getAttribute("aria-label")).toMatch(/play keyword ticker/i);
    expect(pauseBtn.textContent).toMatch(/play/i);

    fireEvent.click(pauseBtn);
    expect(track!.classList.contains("ticker-paused")).toBe(false);
    expect(pauseBtn.getAttribute("aria-label")).toMatch(/pause keyword ticker/i);
  });
});
