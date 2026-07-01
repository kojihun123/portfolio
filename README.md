# 포트폴리오 사이트

순수 HTML / CSS / JavaScript로 만든 개인 포트폴리오입니다.

## 로컬에서 미리보기

브라우저로 `index.html`을 열거나, 간단한 로컬 서버를 띄웁니다:

```bash
# Python이 있으면
python3 -m http.server 8000
# 또는 Node가 있으면
npx serve
```

그 다음 브라우저에서 http://localhost:8000 접속.

## 파일 구조

```
portfolio/
├── index.html      # 페이지 구조/내용
├── css/style.css   # 스타일 (색상은 :root 변수에서 조정)
├── js/main.js      # 테마 토글 · 스크롤 애니메이션
└── .nojekyll       # GitHub Pages가 파일을 그대로 서빙하도록
```

## GitHub Pages 배포 방법

1. GitHub에서 새 저장소를 만듭니다.
   - **개인 대표 사이트**(`<username>.github.io`)로 쓰려면 저장소 이름을 정확히 `<username>.github.io` 로.
   - 그냥 프로젝트 페이지로 쓰려면 아무 이름이나 (예: `portfolio`).
2. 이 폴더를 push 합니다:
   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git branch -M main
   git push -u origin main
   ```
3. 저장소 → **Settings → Pages** → Source를 `Deploy from a branch`, 브랜치 `main` / `/ (root)` 선택 후 저장.
4. 몇 분 뒤 `https://<username>.github.io/` (또는 `/<repo>/`) 에서 확인.

## 커스터마이징 팁

- 색상: `css/style.css` 맨 위 `:root` 변수만 바꾸면 전체 톤이 바뀝니다.
- 프로젝트 카드: `index.html`의 `.card` 블록을 복사/붙여넣기 해서 개수를 늘립니다.
- 폰트: `index.html` `<head>`의 Google Fonts 링크에서 변경.
