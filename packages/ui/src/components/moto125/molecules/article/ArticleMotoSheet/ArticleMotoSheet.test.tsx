import { expect, it } from "vitest";
import { renderWithUi, screen } from "@/__test__/renderWithUi.js";
import { listMotos } from "@moto125/ui-fixtures/loaders.js";
import { esMessages } from "../../../../../messages/es.js";
import { articleContentLabels } from "../../../organisms/article/ArticleContent/ArticleContent.utils.js";
import { ArticleMotoSheet } from "./ArticleMotoSheet.js";

it("is one link to the page of the moto, without buttons", () => {
  const moto = listMotos({ activeOnly: true })[0]!;
  renderWithUi(
    <ArticleMotoSheet
      moto={moto}
      labels={articleContentLabels(esMessages).motoSheet}
      Link="a"
    />,
  );
  expect(
    screen.getByRole("heading", { name: moto.fullName ?? moto.modelName }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link")).toHaveAttribute(
    "href",
    `/moto/${moto.moto125Id}`,
  );
  expect(screen.queryByRole("button")).toBeNull();
});
