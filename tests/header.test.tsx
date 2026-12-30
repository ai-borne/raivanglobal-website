import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it } from "vitest";
import Header from "../src/components/Header";

afterEach(cleanup);

it("opens the audit app's sign-in page from the header", () => {
  render(<Header />);
  const link = screen.getByRole("link", { name: "Sign in" });
  expect(link.getAttribute("href")).toBe("https://audit.raivanglobal.com/auth/signin");
});

it("keeps the Contact link", () => {
  render(<Header />);
  expect(screen.getByRole("link", { name: "Contact" }).getAttribute("href")).toBe("#contact");
});

it("is reached with the Tab key, in reading order", async () => {
  render(<Header />);
  const user = userEvent.setup();
  const names: (string | null)[] = [];
  for (let i = 0; i < 3; i += 1) {
    await user.tab();
    names.push(document.activeElement!.getAttribute("aria-label") ?? document.activeElement!.textContent);
  }
  expect(names).toEqual(["RAIVAN Global — home", "Contact", "Sign in"]);
});
