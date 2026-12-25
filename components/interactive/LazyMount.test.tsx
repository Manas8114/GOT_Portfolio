import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LazyMount } from "./LazyMount";

type Callback = (entries: Array<{ isIntersecting: boolean }>) => void;

function mockObserver() {
  const instances: Array<{ observe: ReturnType<typeof vi.fn>; disconnect: ReturnType<typeof vi.fn>; callback: Callback }> = [];
  class FakeObserver {
    observe = vi.fn();
    disconnect = vi.fn();
    callback: Callback;
    constructor(callback: Callback) {
      this.callback = callback;
      instances.push(this as never);
    }
  }
  vi.stubGlobal("IntersectionObserver", FakeObserver);
  return instances;
}

describe("LazyMount", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("shows the placeholder until the section intersects", () => {
    const instances = mockObserver();
    render(
      <LazyMount label="Loading demo">
        <p>Interactive content</p>
      </LazyMount>,
    );
    expect(screen.getByText("Loading demo")).toBeInTheDocument();
    expect(screen.queryByText("Interactive content")).not.toBeInTheDocument();

    act(() => instances[0].callback([{ isIntersecting: true }]));

    expect(screen.getByText("Interactive content")).toBeInTheDocument();
  });
});
