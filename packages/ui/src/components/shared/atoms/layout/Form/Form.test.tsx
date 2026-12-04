import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { Form } from "./Form.js";

describe("Form", () => {
  it("renders a form landmark", () => {
    renderWithUi(
      <Form role="search">
        <input aria-label="Query" />
      </Form>,
    );
    expect(screen.getByRole("search")).toBeInTheDocument();
  });
});
