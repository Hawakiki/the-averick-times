// 호마다 제호 귀퉁이에 들어가는 것. 새 호를 낼 때 한 줄 추가한다.
export interface Issue {
  /** 왼쪽 귀퉁이: 내일 낮의 볕 (볕돌이 얼마나 차는지) */
  forecast: string;
  /** 오른쪽 귀퉁이: 한 부 값 */
  price: string;
}

export const issues: Record<number, Issue> = {
  1: { forecast: "맑음. 볕돌이 가득 찹니다.", price: "한 닢" },
};

export const issueOf = (n: number): Issue => issues[n] ?? { forecast: "", price: "" };

/** 1면에 싣는 순서. 섹션 제목이 없는 것은 null. */
export const sections = [
  { key: "경제", heading: "경제" },
  { key: "사회", heading: "사회" },
  { key: "해외", heading: "해외 소식" },
  { key: "단신", heading: "단신" },
  { key: "광고", heading: null },
] as const;
