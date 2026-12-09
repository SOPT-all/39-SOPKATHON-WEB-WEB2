import type { Place } from '@/pages/place/api/types';
import imgOwnerProfileWoman1 from '@/shared/assets/images/img-owner-profile-woman-1.png';
import imgOwnerProfileWoman2 from '@/shared/assets/images/img-owner-profile-woman-2.png';
import imgPlace1 from '@/shared/assets/images/img-place-1.jpg';
import imgPlace2 from '@/shared/assets/images/img-place-2.jpg';
import imgPlace3 from '@/shared/assets/images/img-place-3.jpg';
import imgPlace4 from '@/shared/assets/images/img-place-4.jpg';
import imgPlace5 from '@/shared/assets/images/img-place-5.jpg';
import imgPlace6 from '@/shared/assets/images/img-place-6.jpg';
import imgPlace7 from '@/shared/assets/images/img-place-7.jpg';
import imgPlace8 from '@/shared/assets/images/img-place-8.jpg';
import { MATCHING_PREVIEW_PROFILES } from '@/shared/constants/matching-preview';
import type { ReceivedRequest } from '@/shared/types/received-request';

// 목업 모드(VITE_USE_MOCK=true)에서만 쓰는 가짜 데이터예요.
// 전화번호는 실제로 걸리지 않는 010-0000-xxxx 번호만 써요.

export interface MockMatchUser {
  userId: number;
  nickname: string;
  age: number;
  profileImageUrl: string;
  // 단위는 미터예요.
  distance: number;
}

export const MOCK_MATCH_USERS: MockMatchUser[] = [
  ...MATCHING_PREVIEW_PROFILES.map(
    ({ id, name, age, distanceKm, imageUrl }) => ({
      userId: id,
      nickname: name,
      age,
      profileImageUrl: imageUrl,
      distance: distanceKm * 1000,
    }),
  ),
  {
    userId: 3,
    nickname: '박순자',
    age: 68,
    profileImageUrl: imgOwnerProfileWoman1,
    distance: 1200,
  },
  {
    userId: 4,
    nickname: '최말순',
    age: 63,
    profileImageUrl: imgOwnerProfileWoman2,
    distance: 3400,
  },
];

export const MOCK_RECEIVED_REQUESTS: ReceivedRequest[] = [
  {
    requestId: 101,
    status: 'PENDING',
    message: '안녕하세요. 동네 산책 같이 하실래요?',
    createdAt: '2026-12-09T10:00:00',
    requester: {
      userId: 11,
      nickname: '정옥희',
      gender: 'FEMALE',
      age: 65,
      profileImageUrl: imgOwnerProfileWoman1,
      phoneNumber: '01000000001',
      distance: 800,
    },
  },
  {
    requestId: 102,
    status: 'PENDING',
    message: '사진 보고 반가워서 쪽지 남겨요.',
    createdAt: '2026-12-09T11:30:00',
    requester: {
      userId: 12,
      nickname: '한명숙',
      gender: 'FEMALE',
      age: 67,
      profileImageUrl: imgOwnerProfileWoman2,
      phoneNumber: '01000000002',
      distance: 2100,
    },
  },
  {
    requestId: 103,
    status: 'PENDING',
    message: null,
    createdAt: '2026-12-09T13:15:00',
    requester: {
      userId: 13,
      nickname: '오금자',
      gender: 'FEMALE',
      age: 70,
      profileImageUrl: null,
      phoneNumber: '01000000003',
      distance: null,
    },
  },
];

// 장소마다 사진이 달라요. 1~3은 Figma 안심장소 화면, 4~8은 Unsplash(무료 라이선스) 사진이에요.
const PLACE_INFOS = [
  ['느티나무 분식카페', '음료 10% 할인', imgPlace1],
  ['오작교 덮밥', '두 분 오시면 계란 추가 무료', imgPlace2],
  ['솔바람 칼국수', '공깃밥 무료', imgPlace3],
  ['숲속 한옥 찻집', '쌍화차 한 잔 무료', imgPlace4],
  ['청춘 다방', '음료 1+1', imgPlace5],
  ['햇살 베이커리 카페', '빵 하나 더 드려요', imgPlace6],
  ['꽃담 비빔밥', '된장국 무료 리필', imgPlace7],
  ['정갈한 한정식', '식혜 서비스', imgPlace8],
] as const;

export const MOCK_PLACES: Place[] = PLACE_INFOS.map(
  ([name, benefitText, imageUrl], index) => ({
    placeId: index + 1,
    name,
    imageUrl,
    address: `서울시 가상구 오작로 ${(index + 1) * 10}`,
    distance: (index + 1) * 300,
    benefitText,
    naverMapUrl: `https://map.naver.com/p/search/${encodeURIComponent(name)}`,
  }),
);
