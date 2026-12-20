# 더 에버릭 타임즈

가상의 세계 에버릭의 신문. Astro 정적 사이트.

## 개발

```sh
pnpm install
pnpm dev            # http://localhost:4321/the-averick-times/
pnpm astro check    # 타입 검사 (TypeScript 6 필요)
pnpm build          # dist/ 로 빌드
```

## 기사 쓰기

`src/content/articles/` 에 마크다운 파일 하나 = 기사 한 편. 앞머리 항목은 `src/content.config.ts` 의 schema 를 따른다.
1면에는 가장 큰 `issue` 번호의 기사들이 실리고, `lead: true` 가 머리기사가 된다.

## 배포

`main` 에 push 하면 GitHub Actions 가 GitHub Pages 로 올린다 (`.github/workflows/deploy.yml`).
지도 `public/map.jpg` 는 플롯 저장소의 `pnpm map` 결과를 복사한 것.
