import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import Contact from "../src/components/Contact";
import { copy } from "../src/content";
import { enquiry } from "../src/extended";

// The server side of this form lives outside this repo: these pin what it is sent.
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function submit(response: () => Promise<Response>) {
  const send = vi.fn((_url: string, _init: RequestInit) => response());
  vi.stubGlobal("fetch", send);
  render(<Contact openDialog={() => {}} />);
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(enquiry.name), "Test Person");
  await user.type(screen.getByLabelText(enquiry.contact), "test@example.com");
  await user.click(screen.getByLabelText(enquiry.kinds[1]));
  await user.click(screen.getByRole("button", { name: copy.contact.action }));
  return send;
}

it("posts the form to /api/enquiry on this site, hidden field included", async () => {
  const send = await submit(async () => new Response("{}", { status: 200 }));
  const [url, init] = send.mock.calls[0];
  expect(url).toBe("/api/enquiry");
  expect(init.method).toBe("POST");
  expect(JSON.parse(init.body as string)).toEqual({
    name: "Test Person",
    contact: "test@example.com",
    kind: "business",
    website: "",
  });
  expect(await screen.findByText(enquiry.sentTitle)).toBeTruthy();
});

it("says so when the server refuses", async () => {
  await submit(async () => new Response("{}", { status: 429 }));
  expect(await screen.findByText(enquiry.failed)).toBeTruthy();
});

it("says so when the server cannot be reached", async () => {
  await submit(async () => {
    throw new TypeError("offline");
  });
  expect(await screen.findByText(enquiry.failed)).toBeTruthy();
});
