import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { profile } from "@/lib/content/profile";
import { CopyEmailButton } from "./CopyEmailButton";

describe("CopyEmailButton", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("copies email to clipboard and announces copied state", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<CopyEmailButton />);
    const button = screen.getByRole("button", { name: /copy email/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(profile.email);
      expect(button.textContent).toContain("Copied!");
      expect(screen.getByRole("status").textContent).toContain(
        `${profile.email} copied to clipboard.`,
      );
    });
  });
});
