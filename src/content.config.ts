import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// 기사 한 편 = src/content/articles 의 마크다운 파일 하나.
const articles = defineCollection({
  loader: glob({ base: "./src/content/articles", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    /** 제목 아래 작은 부제 */
    deck: z.string().optional(),
    /** 몇 호에 실렸는지. 1면은 가장 큰 호수를 보여 준다. */
    issue: z.number().int().positive(),
    section: z.enum(["1면", "경제", "사회", "해외", "단신", "광고"]),
    /** 1면 머리기사 */
    lead: z.boolean().default(false),
    /** 검색과 공유 미리보기에 쓰는 한 줄 요약 */
    summary: z.string(),
    /** 이 기사에 깜짝 등장하는 플롯 (제타 플롯 이름) */
    plot: z.string().optional(),
  }),
});

export const collections = { articles };
