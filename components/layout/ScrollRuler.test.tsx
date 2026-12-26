import { act, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ScrollRuler } from "./ScrollRuler";

describe("ScrollRuler", () => {
  const originalScrollHeight = Object.getOwnPropertyDescriptor(document.documentElement, "scrollHeight");
  const originalInnerHeight = Object.getOwnPropertyDescriptor(window, "innerHeight");
  const originalScrollY = Object.getOwnPropertyDescriptor(window, "scrollY");

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    if (originalScrollHeight) {
      Object.defineProperty(document.documentElement, "scrollHeight", originalScrollHeight);
    }
    if (originalInnerHeight) {
      Object.defineProperty(window, "innerHeight", originalInnerHeight);
    }
    if (originalScrollY) {
      Object.defineProperty(window, "scrollY", originalScrollY);
    }
  });

  it("renders desktop-only aria-hidden ruler and formats scroll percentage", () => {
    vi.useFakeTimers();
    Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 2000 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 1000 });
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) =>
      window.setTimeout(() => cb(0), 0),
    );
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) =>
      window.clearTimeout(id),
    );

    const { container } = render(<ScrollRuler />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("aria-hidden")).toBe("true");
    expect(root.classList.contains("hidden")).toBe(true);
    expect(root.classList.contains("lg:block")).toBe(true);
    expect(container.textContent).toContain("000%");

    Object.defineProperty(window, "scrollY", { configurable: true, value: 500 });
    fireEvent.scroll(window);
    act(() => {
      vi.runAllTimers();
    });
    expect(container.textContent).toContain("050%");

    Object.defineProperty(window, "scrollY", { configurable: true, value: 1000 });
    fireEvent.scroll(window);
    act(() => {
      vi.runAllTimers();
    });
    expect(container.textContent).toContain("100%");
  });
});
