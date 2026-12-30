import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import Header from "../src/components/Header";

afterEach(cleanup);

it("offers no sign-in: that happens only on the audit site", () => {
  render(<Header />);
  expect(screen.queryByRole("link", { name: /sign.?in/i })).toBeNull();
  expect(screen.getAllByRole("link").map((l) => l.getAttribute("href")).join(" ")).not.toContain("audit.");
});

it("keeps the Contact link", () => {
  render(<Header />);
  expect(screen.getByRole("link", { name: "Contact" }).getAttribute("href")).toBe("#contact");
});

it("is reached with the Tab key, in reading order", async () => {
  render(<Header />);
  const user = userEvent.setup();
  const names: (string | null)[] = [];
  for (let i = 0; i < 2; i += 1) {
    await user.tab();
    names.push(document.activeElement!.getAttribute("aria-label") ?? document.activeElement!.textContent);
  }
  expect(names).toEqual(["RAIVAN Global — home", "Contact"]);
});
