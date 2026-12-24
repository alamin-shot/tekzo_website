import { describe, expect, it } from "vitest";
import { withoutArticleText } from "@/helpers/Blog/blogList.helpers";

describe("withoutArticleText", () => {
  it("drops the article text and keeps everything else", () => {
    const page = { current_page: 1, last_page: 3, data: [{ id: 1, title: "A", content: "<p>long</p>" }] };
    expect(withoutArticleText(page)).toEqual({ current_page: 1, last_page: 3, data: [{ id: 1, title: "A" }] });
  });

  it("accepts a plain list and leaves other answers alone", () => {
    expect(withoutArticleText([{ id: 1, content: "x" }])).toEqual([{ id: 1 }]);
    expect(withoutArticleText(null)).toBeNull();
  });
});
