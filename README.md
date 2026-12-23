# Binuharu — 포트폴리오 사이트 (GitHub Pages)

`Binuharu`의 영구 포트폴리오 웹사이트입니다. 정적 HTML/CSS/JS만 있어서 GitHub Pages에 그대로 올리면 바로 운영됩니다.
(외부 프레임워크·CDN 없음 — 폰트도 `assets/fonts/`에 함께 들어 있어 인터넷 연결만 있으면 됩니다.)

```
binuharu_portfolio_site/
├── index.html          # 페이지 본문 (Hero · 3D Clay & Assets · Published Books · About · Lightbox)
├── style.css           # 전체 스타일 (크림/샌드/세이지/차콜 팔레트, 반응형)
├── script.js           # 카테고리 필터 · 라이트박스 · 모바일 메뉴 · 스크롤 등장 효과 (바닐라 JS)
├── assets/
│   ├── profile.jpg     # Hero 아치 창문 대표 일러스트 (900px JPG)
│   ├── og-image.jpg    # 링크 미리보기용 1200×630 이미지
│   ├── favicon.png
│   ├── sets/           # 3D 클레이·목업 미리보기 시트 12장 (긴 변 1400px, 품질 82 JPG)
│   ├── books/          # 책 표지 18장 (Live 16 + In review 2, 긴 변 700px JPG)
│   └── fonts/          # Cormorant Garamond · Inter (woff2, latin)
└── README.md
```

> **원본 보호 원칙**: 이 폴더에는 300dpi 투명 PNG·PDF·ZIP 원본이 **하나도 없습니다.** 모든 이미지는 웹용으로 새로 변환한 미리보기 JPG뿐이며, 저장소 용량은 전체 3MB 안팎입니다(상한 10MB).

---

## 1. 로컬에서 미리 보기

```bash
cd binuharu_portfolio_site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기 (끝나면 Ctrl+C로 종료)
```

`index.html`을 더블클릭해도 대부분 보이지만, 로컬 서버로 여는 편이 가장 정확합니다.

---

## 2. GitHub Pages에 배포하기 (약 5분, 1회만)

1. GitHub에 새 저장소를 만듭니다 — 이름 예: `binuharu-portfolio`, 공개 범위 **Public**.
2. 아래 **방법 A** 또는 **방법 B**로 파일을 올립니다.
   - **A. 웹에서 올리기**: 빈 저장소 화면의 `uploading an existing file` → 이 폴더 **안의 내용물**(`index.html`, `style.css`, `script.js`, `assets/`, `README.md`)을 끌어다 놓기 → `Commit changes`.
   - **B. 터미널에서 올리기**:
     ```bash
     cd binuharu_portfolio_site
     git init
     git add .
     git commit -m "Binuharu portfolio site"
     git branch -M main
     git remote add origin https://github.com/<깃허브아이디>/binuharu-portfolio.git
     git push -u origin main
     ```
3. 저장소의 **Settings → Pages**로 이동 →
   - `Build and deployment` → **Source: Deploy from a branch**
   - **Branch: `main`**, 폴더 **`/ (root)`** → **Save**
4. 1~2분 기다리면 `https://<깃허브아이디>.github.io/binuharu-portfolio/` 주소로 열립니다.

### 배포 후 한 번만 해 두면 좋은 것 (링크 미리보기)
카카오톡·페이스북·X에서 링크를 공유할 때 제대로 된 이미지가 뜨려면 주소가 **절대 URL**이어야 합니다.
`index.html`의 `<head>`에서 아래 두 곳을 실제 주소로 바꿔 주세요.

- `<!-- <meta property="og:url" content="..."> -->` 주석을 풀고 실제 사이트 주소 입력
- `og:image`와 `twitter:image`를 `https://<깃허브아이디>.github.io/binuharu-portfolio/assets/og-image.jpg`로 변경

### 내 도메인(예: binuharu.com)을 쓰고 싶다면
**Settings → Pages → Custom domain**에 도메인을 입력하고, 도메인 업체에서 CNAME 레코드를 `binuharu.com → <깃허브아이디>.github.io`로 연결합니다. 저장소에 생기는 `CNAME` 파일은 지우지 마세요.

---

## 3. 새 3D 세트 추가하기 (초간단 4단계)

1. **이미지 준비** — 미리보기 시트를 `assets/sets/`에 **JPG**로 저장합니다.
   - 긴 변 **1400px 이하**, **품질 82 전후** (예: Pillow `im.save(..., quality=82, optimize=True)`).
   - 파일명은 영문 소문자·하이픈만: `spring-garden.jpg`
   - ❌ 300dpi PNG 원본, PDF, ZIP은 넣지 않습니다.
2. **카드 복사** — `index.html`에서 `#assets` 안의 `.asset-card` 하나를 통째로 복사해 아래 값을 바꿉니다.
   - 카드 속성: `data-category` (`seasonal` / `work-tech` / `hobbies` / `fitness` / `mockups` 중 하나), `data-title`, `data-tag`, `data-desc`, `data-img="assets/sets/새파일.jpg"`, `data-count="20 elements"`, `data-size="1400 × 1134"`
   - 카드 안: `<img src alt width height>` · `.asset-tag` · `.count-chip` · `.asset-title` · `.asset-desc` · 버튼의 `aria-label`
   - `loading="lazy"`는 그대로 두세요.
3. **숫자 맞추기** — 필터 탭의 개수(`<span>2</span>`), 상단 뱃지의 `220+ Original Assets`, Hero 통계의 `220+`·`12`를 새 합계로 바꿉니다.
4. **새 카테고리가 필요하면** — `.filter-bar`에 `<button class="filter-btn" type="button" data-filter="새이름" aria-pressed="false">이름 <span>개수</span></button>`을 추가하고, 카드에는 `data-category="새이름"`을 씁니다. (JS가 자동으로 연결합니다.)

> 카드의 **DOM 순서**가 필터·라이트박스의 이전/다음 순서입니다. 순서를 바꾸면 라이트박스 탐색 순서도 그대로 바뀝니다.

---

## 4. 새 책 추가하기 (초간단 3단계)

1. **표지 준비** — 앞표지 이미지를 `assets/books/`에 JPG로 저장 (긴 변 **700px**, 품질 85~88, progressive).
   - 전개 표지(뒤+책등+앞)뿐이면 책이 실제로 보이는 **앞표지 트림 면만** 좌우 대칭으로 잘라 씁니다. **오른쪽 끝에서 `6.625 in` / `8.625 in`을 그대로 자르면 오른쪽 바깥 랩·도련이 남아 내용이 왼쪽으로 치우칩니다.**
     - 하드커버 6×9 (케이스 래미네이트, FullCover 폭 ≈ 14.04 in): 오른쪽 가장자리에서 **0.5906 in(랩)을 뺀 자리**가 앞 보드 오른쪽 끝입니다. 앞 보드는 오른쪽 끝에서 왼쪽으로 **6.1969 in × 9.2362 in** (446.17 × 664.96 pt) → 470×700 px.
     - 페이퍼백 8.5×11·8.5×8.5: 바깥 도련 **0.125 in**을 빼고 오른쪽 끝에서 **8.5 in** 폭, 위아래도 각 0.125 in 안쪽 → 541×700 px (정사각은 700×700 px).
     - 바르게 자르면 제목·프레임의 가로 중심이 이미지 중심과 정확히 맞습니다.
2. **카드 추가** — `index.html`의 `#books` 안에 `.book-card` 하나를 복사해 제목·시리즈·포맷·표지 경로를 바꾸고, 링크를 `https://www.amazon.com/dp/<ASIN>`으로 맞춥니다.
   - ✅ **KDP Bookshelf에서 `Live`로 확인한 ASIN만** 링크에 넣습니다. 추측·미확인 ASIN 금지.
   - ⏳ 아직 심사 중이면 `.book-card`에 `book-card--soon` 클래스를 더하고, 링크 대신 `<p class="book-link book-link--soon">In review — not yet available</p>`로 두며, `.book-cover` 안에 `<span class="soon-chip">Coming Soon</span>`을 넣습니다. (지금의 #31·#32 카드가 그 예시입니다.)
3. **개수 문구 갱신** — 상단 뱃지의 `16 Live Titles`, 소개 문장의 `16 live titles`, 필터/About의 권수 문구를 새 숫자로 바꿉니다.

---

## 5. 유지보수 메모

- **용량 확인**: `du -sh .` — 전체 10MB를 넘지 않게, 가급적 5MB 안팎을 유지합니다(현재 약 3.7MB).
- **팔레트**: 크림 `#FAF6F0` · 소프트 샌드 `#EFE7DC` · 세이지 `#7A8B7A` · 딥 차콜 `#2C2824` (모두 `style.css` 상단 `:root` 변수).
- **폰트**: 세리프 헤딩 `Cormorant Garamond`, 본문 `Inter` — `style.css` 맨 위 `@font-face`에서 자체 호스팅.
- **외부 링크**: Pinterest `https://www.pinterest.com/binuuharuu/`, Amazon은 책별 `/dp/<ASIN>` 링크. Etsy는 오픈 전까지 `Coming Soon` 표시.
- **접근성**: 라이트박스는 `Esc` 닫기 · `←`/`→` 이동 · 터치 스와이프를 지원하고, 필터·모달에 ARIA 속성이 붙어 있습니다. `prefers-reduced-motion` 환경에서는 등장 애니메이션이 꺼집니다.
