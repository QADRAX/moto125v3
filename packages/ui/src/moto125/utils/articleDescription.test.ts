import { describe, expect, it } from "vitest";
import { articleDetailFullData } from "@moto125/ui-fixtures/loaders.js";
import {
  computeArticleDescription,
  extractArticleDescriptionFromMarkdown as describeMd,
} from "./articleDescription.js";

describe("extractArticleDescriptionFromMarkdown", () => {
  it("keeps the text of links", () => {
    expect(
      describeMd("Probamos la [nueva moto](https://example.com/a_(b)) hoy."),
    ).toBe("Probamos la nueva moto hoy.");
  });

  it("removes tags without leaving pieces behind", () => {
    expect(
      describeMd("<p>Probamos la <strong>nueva moto</strong> en ciudad</p>"),
    ).toBe("Probamos la nueva moto en ciudad");
    expect(
      describeMd("<<b>script>alert(1)</script> texto de relleno"),
    ).not.toMatch(/[<>]/);
  });

  it("keeps hyphens inside words and drops list markers", () => {
    expect(describeMd("- Un scooter de gama-alta para la ciudad")).toBe(
      "Un scooter de gama-alta para la ciudad",
    );
  });

  it("prefers the emphasised lead, ignoring image names", () => {
    expect(
      describeMd(
        "![a](https://example.com/una_foto_de_portada_larga.jpg)\n\n*Una entradilla con [enlace](https://example.com)*\n\nCuerpo del texto.",
      ),
    ).toBe("Una entradilla con enlace");
  });

  it("does not read underscores in link addresses as emphasis", () => {
    expect(
      describeMd(
        "Vuelve al [salón](https://example.com/una_direccion_bastante_larga) de este año.",
      ),
    ).toBe("Vuelve al salón de este año.");
  });

  it("keeps bold runs inside the italic lead", () => {
    expect(
      describeMd(
        "[![banner](https://example.com/b.gif)](https://example.com)*Llegamos al **final de la prueba** con el scooter **Daelim XQ1**.*![foto](https://example.com/f.jpg)***Pie de foto*** Resto.",
      ),
    ).toBe("Llegamos al final de la prueba con el scooter Daelim XQ1.");
  });

  it("ignores italics in the middle of the text", () => {
    expect(
      describeMd(
        "La **Honda PCX** da un gran salto con el *Smart Key* y un *nuevo chasis* este año.",
      ),
    ).toBe(
      "La Honda PCX da un gran salto con el Smart Key y un nuevo chasis este año.",
    );
  });

  it("skips headings and photo captions", () => {
    expect(
      describeMd(
        "# **Primer vistazo**\n\n![a](https://example.com/a.jpg)***La moto en el salón*** Zontes presenta su nuevo scooter de 125 cc.",
      ),
    ).toBe("Zontes presenta su nuevo scooter de 125 cc.");
  });

  it("keeps descriptions to what a search result shows", () => {
    expect(
      describeMd("palabra ".repeat(60))!.length,
    ).toBeLessThanOrEqual(161);
  });

  it("truncates at a word", () => {
    const out = describeMd("palabra ".repeat(40), { maxLength: 100 })!;
    expect(out.endsWith("palabra…")).toBe(true);
    expect(out.length).toBeLessThanOrEqual(101);
  });
});

describe("computeArticleDescription", () => {
  it("falls back to the author text when there is no body", () => {
    expect(
      computeArticleDescription({ ...articleDetailFullData, content: [] }),
    ).toBe(articleDetailFullData.authorText);
  });
});
