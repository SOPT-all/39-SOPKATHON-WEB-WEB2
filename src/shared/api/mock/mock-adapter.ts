import type { AxiosAdapter, InternalAxiosRequestConfig } from 'axios';

import {
  MOCK_MATCH_USERS,
  MOCK_PLACES,
  MOCK_RECEIVED_REQUESTS,
} from '@/shared/api/mock/mock-data';

// 서버 없이 화면 흐름을 확인하는 목업 어댑터예요. VITE_USE_MOCK=true일 때만 써요.
// 상태는 메모리에만 있어서 새로고침하면 처음으로 돌아가요.

const MOCK_DELAY_MS = 300;

const state = {
  nextUserId: 1000,
  nextRequestId: 1,
  // 온보딩을 마친 전화번호예요.
  onboardedPhones: new Set<string>(),
  userPhones: new Map<number, string>(),
  matches: [...MOCK_MATCH_USERS],
  requests: MOCK_RECEIVED_REQUESTS.map((request) => ({ ...request })),
};

const ok = (data: unknown) => ({
  success: true,
  code: 'GLB-S001',
  message: '요청이 성공했습니다.',
  data,
});

const parseBody = (data: unknown) => {
  if (typeof data !== 'string') return {};

  try {
    return JSON.parse(data) as Record<string, unknown>;
  } catch {
    return {};
  }
};

const getCurrentUserId = (config: InternalAxiosRequestConfig) =>
  Number(config.headers.get('X-User-Id'));

const handle = (config: InternalAxiosRequestConfig) => {
  const method = (config.method ?? 'get').toUpperCase();
  const url = config.url ?? '';
  const params = (config.params ?? {}) as Record<string, unknown>;
  const route = `${method} ${url}`;

  if (route === 'POST /api/v1/auth/login') {
    const phoneNumber = String(parseBody(config.data).phoneNumber ?? '');
    const userId = state.nextUserId++;

    state.userPhones.set(userId, phoneNumber);

    return ok({ userId, onboarded: state.onboardedPhones.has(phoneNumber) });
  }

  if (route === 'POST /api/v1/users/me/onboarding') {
    const userId = getCurrentUserId(config);
    const phoneNumber = state.userPhones.get(userId);

    if (phoneNumber !== undefined) state.onboardedPhones.add(phoneNumber);

    return ok({
      userId,
      nickname: '나',
      gender: 'MALE',
      age: 65,
      profileImageUrl: '',
    });
  }

  if (route === 'GET /api/v1/matches') {
    const limit = Number(params.limit ?? 10);

    return ok({
      users: state.matches.slice(0, limit),
      hasNext: state.matches.length > limit,
    });
  }

  const skipMatch = url.match(/^\/api\/v1\/matches\/(\d+)\/skip$/);

  if (method === 'POST' && skipMatch) {
    const targetId = Number(skipMatch[1]);

    state.matches = state.matches.filter((user) => user.userId !== targetId);

    return ok(null);
  }

  if (route === 'POST /api/v1/call-requests') {
    const receiverId = Number(parseBody(config.data).receiverId);

    state.matches = state.matches.filter((user) => user.userId !== receiverId);

    return ok({ requestId: state.nextRequestId++, status: 'PENDING' });
  }

  if (route === 'GET /api/v1/call-requests/received') {
    const status = String(params.called) === 'true' ? 'CONNECTED' : 'PENDING';

    return ok({
      requests: state.requests.filter((request) => request.status === status),
    });
  }

  const connect = url.match(/^\/api\/v1\/call-requests\/(\d+)\/connect$/);

  if (method === 'PATCH' && connect) {
    const requestId = Number(connect[1]);

    state.requests = state.requests.map((request) =>
      request.requestId === requestId
        ? { ...request, status: 'CONNECTED' }
        : request,
    );

    return ok({ requestId, status: 'CONNECTED' });
  }

  if (route === 'GET /api/v1/places') {
    const page = Number(params.page ?? 0);
    const size = Number(params.size ?? 20);
    const start = page * size;

    return ok({
      places: MOCK_PLACES.slice(start, start + size),
      page,
      size,
      hasNext: start + size < MOCK_PLACES.length,
    });
  }

  return null;
};

export const mockAdapter: AxiosAdapter = async (config) => {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));

  const data = handle(config);

  if (data === null) {
    return Promise.reject(
      new Error(
        `[Mock] 목업이 없는 요청이에요: ${config.method} ${config.url}`,
      ),
    );
  }

  return { data, status: 200, statusText: 'OK', headers: {}, config };
};
