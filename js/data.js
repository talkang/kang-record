// 레마 노트 (모바일) - 기본 자료: 전례색·종이색·매일 체크 6종
'use strict';

// 교회력 절기색 (전례색) — 대림절·사순절·고난주간 보라, 성탄·부활 금색, 주현·성령강림·창조 초록
const SEASON_COLORS = {
  '대림절': '#5b3f8c',
  '성탄절': '#c9a227',
  '주현절': '#2e7d4f',
  '사순절': '#5b3f8c',
  '고난주간': '#8b1e2d',
  '부활절': '#c9a227',
  '성령강림절': '#c0392b',
  '창조절': '#2e7d4f',
  '평상절': '#2e7d4f'
};

// 종이색 (바탕 테마) — paper: 속지, grid: 모눈/줄, frame: 장정, accent: 강조, soft: 옅은 강조
const BG_THEMES = {
  '아이보리': { paper: '#fbf8f1', grid: '#e6ddcc', frame: '#6b4a34', accent: '#2f6b4f', soft: '#e2efe6' },
  '크림': { paper: '#fbf6e9', grid: '#ece3cc', frame: '#4a3b2a', accent: '#8a5a2b', soft: '#f1e6d4' },
  '하늘': { paper: '#eef5fa', grid: '#d4e4ef', frame: '#23415a', accent: '#2f6f9f', soft: '#dbe8f2' },
  '벚꽃': { paper: '#fcf1f3', grid: '#f0d8de', frame: '#5a2f3d', accent: '#a2405a', soft: '#f5dde3' },
  '흰종이': { paper: '#ffffff', grid: '#ececec', frame: '#2b2b2b', accent: '#3b4a5c', soft: '#e8ecf0' },
  '회색': { paper: '#f1f1ef', grid: '#dddcd7', frame: '#3a3a38', accent: '#4a5a6a', soft: '#e5e8ea' },
  '연두': { paper: '#f4f7ec', grid: '#dfe8cf', frame: '#2f4a3a', accent: '#2e7d4f', soft: '#dcebd9' }
};

// 매일 체크 6종 — 앞의 다섯은 원탭 체크, 마지막 수면시간은 시간(0.5시간 단위)까지 기록
// v1.2.9: 여섯째 '다이어트' 추가 (18시 이후 금식 — hint는 툴팁·읽어주기용)
const ROUTINE_ITEMS = [
  { key: 'move', label: '움직이기', short: '움직', icon: '🏃', color: '#c0392b' },
  { key: 'bible', label: '성경', short: '성경', icon: '📖', color: '#2471a3' },
  { key: 'prayer', label: '기도', short: '기도', icon: '🙏', color: '#6b3fa0' },
  { key: 'vitamin', label: '영양제', short: '영양', icon: '💊', color: '#d68910' },
  { key: 'sleep', label: '수면시간', short: '수면', icon: '😴', color: '#17a589', type: 'sleep' },
  { key: 'diet', label: '다이어트', short: '다이어트', icon: '🥗', color: '#2e8b57', hint: '18시 이후 금식' }
];
