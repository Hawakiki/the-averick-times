// 호마다 날짜와 제호 귀퉁이. 새 호를 낼 때 한 줄 추가한다.
//
// 플롯마다 이야기 날짜가 다르다. 그래서 신문은 날짜별 호로 나누고, 플롯은 자기 시작 날짜의 호
// (/issues/번호/)로 링크한다. 한 호에는 그 날짜까지 세상에 알려진 것만 싣는다.
// 어떤 호에도 플롯의 진상(범인, 결말)은 싣지 않는다. 그래야 어느 날짜의 호를 읽어도
// 다른 플롯의 스포일러가 되지 않는다.
export interface Issue {
  /** 옛 제국력. 달력은 현실과 같다. */
  year: number;
  month: number;
  day: number;
  /** 석간은 매일 저녁, 호외는 큰 사건이 난 아침 */
  edition: "석간" | "호외";
  /** 왼쪽 귀퉁이: 내일 낮의 볕 (볕돌이 얼마나 차는지) */
  forecast: string;
  /** 오른쪽 귀퉁이: 한 부 값 */
  price: string;
}

export const issues: Record<number, Issue> = {
  1: { year: 1887, month: 6, day: 1, edition: "석간", forecast: "맑음. 볕돌이 가득 찹니다.", price: "한 닢" },
  2: { year: 1887, month: 6, day: 6, edition: "호외", forecast: "맑음. 강변에는 아직 재가 날립니다.", price: "한 닢" },
};

export function issueOf(n: number): Issue {
  const issue = issues[n];
  if (!issue) throw new Error(`src/issues.ts 에 제${n}호가 없음`);
  return issue;
}

/** 오래된 호부터 */
export const issueNumbers = (): number[] =>
  Object.keys(issues)
    .map(Number)
    .sort((a, b) => a - b);

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

/** 예: 1887년 6월 1일 수요일 */
export function dateText({ year, month, day }: Issue): string {
  const weekday = weekdays[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return `${year}년 ${month}월 ${day}일 ${weekday}요일`;
}

/** 1면에 싣는 순서. 섹션 제목이 없는 것은 null. */
export const sections = [
  { key: "경제", heading: "경제" },
  { key: "사회", heading: "사회" },
  { key: "해외", heading: "해외 소식" },
  { key: "단신", heading: "단신" },
  { key: "광고", heading: null },
] as const;
