export const ITEMS = {
  fruit: {
    id: 'fruit',
    name: '달콤한 과일',
    shortName: '과일',
    emoji: '🍎',
    bg: '#FFE4E6',
    border: '#FDA4AF',
    desc: '따뜻한 햇빛을 받고 자란 새콤달콤한 사과와 귤이에요.',
  },
  cloth: {
    id: 'cloth',
    name: '따뜻한 옷',
    shortName: '옷',
    emoji: '👕',
    bg: '#E0F2FE',
    border: '#7DD3FC',
    desc: '공장과 기술로 튼튼하고 예쁘게 만든 옷이에요.',
  },
  fish: {
    id: 'fish',
    name: '싱싱한 물고기',
    shortName: '물고기',
    emoji: '🐟',
    bg: '#CCFBF1',
    border: '#5EEAD4',
    desc: '넓은 바다에서 갓 잡아 올린 신선한 생선이에요.',
  },
  toy: {
    id: 'toy',
    name: '나무 장난감',
    shortName: '나무 장난감',
    emoji: '🧸',
    bg: '#FEF3C7',
    border: '#FCD34D',
    desc: '튼튼한 나무를 깎아 만든 귀엽고 안전한 장난감이에요.',
  },
  rice: {
    id: 'rice',
    name: '맛있는 쌀',
    shortName: '쌀',
    emoji: '🌾',
    bg: '#FEF9C3',
    border: '#FDE047',
    desc: '넓은 들판에서 햇빛과 물을 듬뿍 받고 자란 쌀이에요.',
  },
  bread: {
    id: 'bread',
    name: '밀과 빵',
    shortName: '밀과 빵',
    emoji: '🍞',
    bg: '#FFEDD5',
    border: '#FDBA74',
    desc: '고소한 밀가루로 구워 낸 따끈따끈한 빵이에요.',
  },
};

export const PROD_LEVELS = {
  4: { label: '매우 높음', stars: 4, percent: 100, color: '#10B981', badgeBg: '#D1FAE5', badgeText: '#065F46' },
  3: { label: '높음', stars: 3, percent: 75, color: '#3B82F6', badgeBg: '#DBEAFE', badgeText: '#1E40AF' },
  2: { label: '보통', stars: 2, percent: 50, color: '#F59E0B', badgeBg: '#FEF3C7', badgeText: '#92400E' },
  1: { label: '낮음', stars: 1, percent: 25, color: '#94A3B8', badgeBg: '#F1F5F9', badgeText: '#475569' },
};

export const COUNTRIES = [
  {
    id: 'sun',
    name: '햇살나라',
    tagline: '따뜻하고 햇빛이 풍부해 과일과 밀이 잘 자라요.',
    envLabel: '풍부한 햇빛 · 비옥한 땅',
    theme: {
      bg: '#FFFBEB',
      accent: '#F59E0B',
      text: '#92400E',
      border: '#FDE68A',
    },
    signatureItem: 'fruit',
    signatureReason: '햇빛이 풍부해 당도 높은 과일 생산 능력이 매우 높아요.',
    commonLevel: 3,
    commonReason: '따뜻한 날씨 덕분에 공통 물품도 꽤 잘 만들어요.',
  },
  {
    id: 'snow',
    name: '눈꽃나라',
    tagline: '추운 날씨지만 양털과 방직 기술이 발달해 옷을 잘 만들어요.',
    envLabel: '풍부한 양털 · 방직 기술',
    theme: {
      bg: '#F0F9FF',
      accent: '#38BDF8',
      text: '#075985',
      border: '#BAE6FD',
    },
    signatureItem: 'cloth',
    signatureReason: '양털과 직물 기술이 뛰어나 옷 생산 능력이 매우 높아요.',
    commonLevel: 1,
    commonReason: '날씨가 추워 공통 물품은 조금만 생산할 수 있어요.',
  },
  {
    id: 'sea',
    name: '바다나라',
    tagline: '넓은 바다와 항구가 있어 물고기가 아주 많이 잡혀요.',
    envLabel: '넓은 바다 · 무역 항구',
    theme: {
      bg: '#F0FDFA',
      accent: '#14B8A6',
      text: '#115E59',
      border: '#99F6E4',
    },
    signatureItem: 'fish',
    signatureReason: '바다가 넓어 물고기를 잡는 능력이 매우 높아요.',
    commonLevel: 2,
    commonReason: '바닷가 작은 밭에서 공통 물품을 보통 수준으로 만들어요.',
  },
  {
    id: 'forest',
    name: '숲속나라',
    tagline: '울창한 숲이 있어 나무 장난감을 만들기 아주 좋아요.',
    envLabel: '울창한 숲 · 튼튼한 나무',
    theme: {
      bg: '#F0FDF4',
      accent: '#22C55E',
      text: '#166534',
      border: '#BBF7D0',
    },
    signatureItem: 'toy',
    signatureReason: '질 좋은 나무가 많아 나무 장난감 생산 능력이 매우 높아요.',
    commonLevel: 2,
    commonReason: '숲 사이 작은 터에서 공통 물품을 보통 수준으로 만들어요.',
  },
  {
    id: 'ga',
    name: '가 나라 (기술마을)',
    tagline: '높은 기술과 공장을 갖추어 옷을 아주 빠르게 만들어요.',
    envLabel: '높은 기술 · 발달한 공장',
    theme: {
      bg: '#EEF2FF',
      accent: '#6366F1',
      text: '#3730A3',
      border: '#C7D2FE',
    },
    signatureItem: 'cloth',
    signatureReason: '기술 수준이 높아 같은 시간과 비용으로 옷을 아주 많이 만들어요.',
    commonLevel: 2,
    commonReason: '농사지을 땅이 넓지 않아 쌀은 보통 수준으로 생산해요.',
  },
  {
    id: 'na',
    name: '나 나라 (들판마을)',
    tagline: '넓고 비옥한 들판이 있어 쌀을 재배하기에 아주 좋아요.',
    envLabel: '넓은 논밭 · 풍부한 물',
    theme: {
      bg: '#FEFCE8',
      accent: '#EAB308',
      text: '#854D0E',
      border: '#FEF08A',
    },
    signatureItem: 'rice',
    signatureReason: '쌀 재배에 알맞은 넓은 들판이 있어 생산 능력이 매우 높아요.',
    commonLevel: 1,
    commonReason: '공장 기술이 부족해 옷은 조금밖에 만들지 못해요.',
  },
];

/**
 * 나라당 2가지 물품만 생성:
 * - 1개는 서로 다른 특산품 (매우 높음 4)
 * - 1개는 두 나라가 함께 생산하는 공통 물품 (단, 나라별 생산성은 서로 다르게 설정)
 */
export function getCountryPairGoods(myCountry, neighborCountry) {
  // 교과서 속 가 나라 vs 나 나라 조합: 둘 다 [옷, 쌀] 2가지 생산
  if (
    (myCountry.id === 'ga' && neighborCountry.id === 'na') ||
    (myCountry.id === 'na' && neighborCountry.id === 'ga')
  ) {
    const gaFirst = myCountry.id === 'ga';
    const gaGoods = [
      { itemId: 'cloth', level: 4, count: 4, reason: myCountry.id === 'ga' ? myCountry.signatureReason : neighborCountry.signatureReason },
      { itemId: 'rice', level: 2, count: 2, reason: myCountry.id === 'ga' ? myCountry.commonReason : neighborCountry.commonReason },
    ];
    const naGoods = [
      { itemId: 'rice', level: 4, count: 4, reason: myCountry.id === 'na' ? myCountry.signatureReason : neighborCountry.signatureReason },
      { itemId: 'cloth', level: 1, count: 1, reason: myCountry.id === 'na' ? myCountry.commonReason : neighborCountry.commonReason },
    ];
    return {
      myGoods: gaFirst ? gaGoods : naGoods,
      neighborGoods: gaFirst ? naGoods : gaGoods,
    };
  }

  // 그 외 조합: 각 나라 특산품 1개 + 공통 물품(밀과 빵) 1개
  const commonId = 'bread';
  const myCommonLv = myCountry.commonLevel;
  let neighborCommonLv = neighborCountry.commonLevel;
  if (neighborCommonLv === myCommonLv) {
    neighborCommonLv = myCommonLv >= 2 ? 1 : 3;
  }

  return {
    myGoods: [
      {
        itemId: myCountry.signatureItem,
        level: 4,
        count: 4,
        reason: myCountry.signatureReason,
      },
      {
        itemId: commonId,
        level: myCommonLv,
        count: myCommonLv,
        reason: myCountry.commonReason,
      },
    ],
    neighborGoods: [
      {
        itemId: neighborCountry.signatureItem,
        level: 4,
        count: 4,
        reason: neighborCountry.signatureReason,
      },
      {
        itemId: commonId,
        level: neighborCommonLv,
        count: neighborCommonLv,
        reason: neighborCountry.commonReason,
      },
    ],
  };
}

export const STEP_GUIDES = {
  1: '우리나라와 무역할 이웃나라 2곳을 골라 보세요! 나라마다 자연환경과 기술이 달라요.',
  2: '각 나라가 생산하는 2가지 물품과 나라별 생산 능력의 차이를 비교해 보아요!',
  3: '우리나라 물건을 수출(보내기)하고, 이웃나라 물건을 수입(받기)하며 무역을 해 보아요!',
  4: '무역 전과 후, 두 나라의 물품이 어떻게 달라졌는지 나란히 비교하고 분석해 보아요!',
  5: '아래 퀴즈를 한눈에 보면서 모두 풀어 보고, 오늘 배운 내용을 정리해 보아요!',
};
