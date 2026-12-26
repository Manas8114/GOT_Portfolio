import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroWebGLField } from "./HeroWebGLField";

function mockMatchMedia(matchesMap: Record<string, boolean>) {
  return vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: Boolean(matchesMap[query]),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

function createFakeGl() {
  return {
    VERTEX_SHADER: 0x8b31,
    FRAGMENT_SHADER: 0x8b30,
    LINK_STATUS: 0x8b82,
    TRIANGLES: 0x0004,
    createShader: vi.fn(() => ({})),
    shaderSource: vi.fn(),
    compileShader: vi.fn(),
    createProgram: vi.fn(() => ({})),
    attachShader: vi.fn(),
    linkProgram: vi.fn(),
    getProgramParameter: vi.fn(() => true),
    useProgram: vi.fn(),
    getUniformLocation: vi.fn(() => ({})),
    uniform3f: vi.fn(),
    uniform2f: vi.fn(),
    uniform1f: vi.fn(),
    viewport: vi.fn(),
    drawArrays: vi.fn(),
    getExtension: vi.fn(() => ({ loseContext: vi.fn() })),
  };
}

describe("HeroWebGLField gating", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe = vi.fn();
        disconnect = vi.fn();
        unobserve = vi.fn();
      },
    );
    vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("activates WebGL2 on desktop fine-pointer devices without reduced motion", () => {
    mockMatchMedia({
      "(hover: hover) and (pointer: fine)": true,
      "(min-width: 1024px)": true,
      "(prefers-reduced-motion: reduce)": false,
    });
    const fakeGl = createFakeGl();
    const getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue(fakeGl as unknown as RenderingContext);

    const { container } = render(<HeroWebGLField />);
    const canvas = container.querySelector("canvas")!;
    expect(getContextSpy).toHaveBeenCalledWith(
      "webgl2",
      expect.objectContaining({ alpha: true, antialias: false }),
    );
    expect(canvas.dataset.webglActive).toBe("true");
  });

  it("skips WebGL2 on mobile viewports", () => {
    mockMatchMedia({
      "(hover: hover) and (pointer: fine)": false,
      "(min-width: 1024px)": false,
      "(prefers-reduced-motion: reduce)": false,
    });
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, "getContext");

    const { container } = render(<HeroWebGLField />);
    const canvas = container.querySelector("canvas")!;
    expect(getContextSpy).not.toHaveBeenCalled();
    expect(canvas.dataset.webglActive).toBeUndefined();
  });

  it("skips WebGL2 when prefers-reduced-motion is enabled", () => {
    mockMatchMedia({
      "(hover: hover) and (pointer: fine)": true,
      "(min-width: 1024px)": true,
      "(prefers-reduced-motion: reduce)": true,
    });
    const getContextSpy = vi.spyOn(HTMLCanvasElement.prototype, "getContext");

    const { container } = render(<HeroWebGLField />);
    const canvas = container.querySelector("canvas")!;
    expect(getContextSpy).not.toHaveBeenCalled();
    expect(canvas.dataset.webglActive).toBeUndefined();
  });
});
