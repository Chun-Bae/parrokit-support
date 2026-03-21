# 🦜 Parrokit Support Center

![Parrokit Support Logo](public/pa_logo.png)

> **"어학 쉐도잉과 스마트 미디어 감상의 새로운 기준, Parrokit 공식 고객지원 센터입니다."**

본 프로젝트는 지능형 어학 쉐도잉 앱 **Parrokit(패로킷)** 사용자를 위한 **통합 고객지원 및 정책 안내 (Support & Legal Hub) 웹사이트**입니다. 사용자가 앱을 이용하며 겪는 궁금증을 빠르게 해결하고, 각종 법적 근거가 되는 약관을 편리하게 조회할 수 있도록 디자인되었습니다. 최신 React 19와 Next.js 프레임워크를 기반으로 제작되었습니다.

---

## ✨ 주요 기능 및 페이지 (Key Features)

### 1. 홈 & 네비게이션 (`/`)
* 사용자가 궁금한 점을 즉시 타자 칠 수 있도록 큼직한 **메인 검색바**를 배치하여 정보 탐색 속도를 높였습니다.
* 브랜드 컬러(Blue 톤)와 Glassmorphism UI를 조합하여 Parrokit만의 깔끔하고 세련된 브랜드 아이덴티티를 구축했습니다.

### 2. FAQ 기반 고객지원 센터 (`/support`)
* Parrokit만의 강력한 핵심 기능과 정책들에 맞춰진 **12종의 인앱(In-App) 특화 FAQ**가 제공됩니다.
  * **자막 자동 생성 코인 차감** (30초당 1코인)
  * **데이터 로컬 저장 정책** 및 **수동 백업 안내**
  * **업로드 영상 제한** (최대 5분)
  * 자막 미세 조정, 쇼츠 모드, 구간별 쉐도잉 반복 기능 등
* **아코디언 형태의 리스트뷰**와 함께 **동적 페이지네이션(넘기기)**을 탑재하여 스와이프 하듯 편리하게 정보 열람이 가능합니다.
* 홈에서 입력받은 검색어를 감지해 **관련된 FAQ 항목만 즉시 필터링(Search & Filter)**하여 볼 수 있습니다. (검색 일치 결과 없을 시 친절한 이메일 문의 유도)
* **1:1 이메일 문의하기 기능** 연동 (`mailto:` 링킹).

### 3. 이용약관 안내 (`/terms`)
* 회원가입부터 결제(App Store IAP), 영상 업로드(저작권), 쉐도잉 발음 생성 서비스 등 Parrokit의 실제 운영 스펙에 정확하게 대응하는 맞춤형 이용약관을 제공합니다.
* 숫자가 매겨진 배지 형태의 `<Article>` UI 컴포넌트를 사용하여 가독성을 극대화했습니다.

### 4. 개인정보처리방침 (`/privacy`)
* 수집 항목, 보유 기간, 제3자 제공, 파기 절차 등에 대해 매우 상세히 기술된 공식 문서 페이지입니다.
* 이용약관과 동일한 레이아웃 형태를 활용해 사용자가 이질감 없이 편안하게 문서를 살펴볼 수 있습니다.

---

## 🛠️ 개발 스택 (Tech Stack)

* **Framework:** Next.js (App Router)
* **Library:** React 19
* **Styling:** Tailwind CSS (Custom Color System & Variables)
* **Font:** `next/font` (Geist Sans & Mono)

---

## 🚀 프로젝트 실행 방법 (Getting Started)

저장소를 클론한 후 패키지를 설치하고 로컬 개발 서버를 실행하세요:

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (localhost:3000)
npm run dev
```

이제 브라우저에서 `http://localhost:3000`에 접속하여 Parrokit Help Center의 디자인과 기능을 직접 확인하실 수 있습니다.

---
*© 2026 Parrokit team. All rights reserved.*
