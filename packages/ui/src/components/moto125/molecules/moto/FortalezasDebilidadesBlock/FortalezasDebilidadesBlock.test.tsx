import { describe, expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { esMessages } from "../../../../../messages/es.js";
import { FortalezasDebilidadesBlock } from "./FortalezasDebilidadesBlock.js";

const labels = esMessages.fortalezas;

describe("FortalezasDebilidadesBlock", () => {
  it("renders pros, cons and column headings", () => {
    renderWithUi(
      <FortalezasDebilidadesBlock
        fortalezas={[{ id: 1, value: "Buen motor" }]}
        debilidades={[{ id: 1, value: "Asiento alto" }]}
        labels={labels}
      />,
    );
    expect(screen.getByText("Buen motor")).toBeInTheDocument();
    expect(screen.getByText("Asiento alto")).toBeInTheDocument();
    expect(screen.getByText(labels.pros)).toBeInTheDocument();
    expect(screen.getByText(labels.cons)).toBeInTheDocument();
  });

  it("renders nothing when both lists are empty", () => {
    const { container } = renderWithUi(
      <FortalezasDebilidadesBlock
        fortalezas={[{ id: 1, value: "  " }]}
        debilidades={null}
        labels={labels}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
