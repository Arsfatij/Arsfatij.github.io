/**
 * ============================================================
 * 내 링크인바이오 설정 파일 (data.js)
 * ------------------------------------------------------------
 * 이 파일만 수정하면 프로필, SNS, 소개할 물건이 바로 바뀝니다.
 * 직접 수정하기 어렵다면 같은 폴더의 editor.html 을 열어
 * 화면에서 편하게 추가·수정 후 저장할 수 있어요.
 * ============================================================
 */

window.SITE_DATA = {
  // 1. 프로필 정보
  profile: {
    name: "온유한 기록",
    handle: "@onyu.archive",
    bio: "일상에 작은 여운을 남기는\n취향의 물건들을 천천히 모아둡니다.",
    avatar: "./assets/avatar.svg", // 본인 사진 파일명(예: ./assets/me.jpg)으로 바꾸세요
    badge: "Curated by Onyu",
  },

  // 2. 상단 SNS / 연락처 아이콘 링크 (필요 없는 항목은 지우거나 url을 비워두세요)
  socials: [
    { type: "instagram", label: "Instagram", url: "https://instagram.com/" },
    { type: "blog", label: "Blog", url: "https://blog.naver.com/" },
    { type: "youtube", label: "YouTube", url: "https://youtube.com/" },
    { type: "email", label: "Email", url: "mailto:hello@example.com" },
  ],

  // 3. 상단 공지 / 대표 배너 (사용하지 않으려면 enabled: false 로 변경)
  notice: {
    enabled: true,
    eyebrow: "NOTICE",
    text: "이번 주 새로 담은 오브제와 데일리 아이템을 업데이트했어요.",
    url: "", // 링크를 연결하고 싶으면 주소를 넣으세요
  },

  // 4. 카테고리 목록 ("전체"는 자동으로 맨 앞에 표시됩니다)
  categories: ["홈·오브제", "데일리", "향·케어", "문구"],

  // 5. 소개할 물건 목록
  products: [
    {
      id: "item-1",
      title: "세라믹 매트 머그컵",
      subtitle: "아침 커피가 더 따뜻해지는 묵직한 손맛의 도자기 머그",
      category: "홈·오브제",
      price: "28,000원",
      tag: "BEST", // 강조 배지 (없으면 "" 로 비워두세요)
      image: "./assets/item-1.svg",
      url: "https://example.com/product-1",
      featured: true, // true 로 하면 상단 큰 카드로 돋보이게 표시됩니다
    },
    {
      id: "item-2",
      title: "린넨 데일리 에코백",
      subtitle: "가볍게 툭 걸치기 좋은 내추럴 베이지 톤 린넨 백",
      category: "데일리",
      price: "34,000원",
      tag: "NEW",
      image: "./assets/item-2.svg",
      url: "https://example.com/product-2",
      featured: false,
    },
    {
      id: "item-3",
      title: "우디 시더우드 핸드크림",
      subtitle: "끈적임 없이 잔향이 오래 남는 차분한 숲 향기",
      category: "향·케어",
      price: "24,000원",
      tag: "",
      image: "./assets/item-3.svg",
      url: "https://example.com/product-3",
      featured: false,
    },
    {
      id: "item-4",
      title: "미니멀 위클리 노트",
      subtitle: "비침 적은 미색 종이로 만든 만년형 기록 노트",
      category: "문구",
      price: "16,500원",
      tag: "추천",
      image: "./assets/item-4.svg",
      url: "https://example.com/product-4",
      featured: false,
    },
  ],

  // 6. 하단 푸터 문구
  footer: {
    note: "일부 링크는 파트너스·제휴 링크를 포함할 수 있습니다.",
    copyright: "© 2026 onyu.archive",
  },
};
