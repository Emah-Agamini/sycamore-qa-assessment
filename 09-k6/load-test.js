// NOT EXECUTED: https://test-api.k6.io now redirects to quickpizza.grafana.com.
// Do not point this script at another target without approval.
import http from 'k6/http';
import { check, sleep, fail } from 'k6';

const BASE_URL = 'https://test-api.k6.io';
const JSON_HEADERS = { 'Content-Type': 'application/json' };

export const options = {
  stages: [
    { duration: '30s', target: 10 }, // ramp up
    { duration: '1m', target: 10 },  // hold
    { duration: '15s', target: 0 },  // ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<800'],
    http_req_failed: ['rate<0.01'],
  },
};

export function setup() {
  const unique = `qa_${Date.now()}`;
  const credentials = { username: unique, password: `Pw!${unique}` };

  const registered = http.post(`${BASE_URL}/user/register/`, JSON.stringify({
    ...credentials,
    first_name: 'Test',
    last_name: 'User',
    email: `${unique}@example.com`,
  }), { headers: JSON_HEADERS });
  if (registered.status !== 201) fail(`Registration failed: ${registered.status}`);

  const login = http.post(`${BASE_URL}/auth/token/login/`,
    JSON.stringify(credentials), { headers: JSON_HEADERS });
  if (login.status !== 200) fail(`Login failed: ${login.status}`);

  return { token: login.json('access') };
}

export default function (data) {
  const params = {
    headers: { ...JSON_HEADERS, Authorization: `Bearer ${data.token}` },
  };

  const list = http.get(`${BASE_URL}/my/crocodiles/`, params);
  check(list, { 'list returns 200': (r) => r.status === 200 });

  const created = http.post(`${BASE_URL}/my/crocodiles/`, JSON.stringify({
    name: `croc-${__VU}-${__ITER}`,
    sex: 'M',
    date_of_birth: '2020-01-01',
  }), params);
  check(created, { 'create returns 201': (r) => r.status === 201 });

  sleep(1);
}
