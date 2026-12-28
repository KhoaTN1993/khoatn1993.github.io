// Chạy: node --test
// Trang chủ giới thiệu ngắn và dẫn sang trang ở Cloudflare. Các trang Google Play và AdMob đang dùng phải còn nguyên.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const GOC = fileURLToPath(new URL('..', import.meta.url));
const doc = (f) => readFileSync(GOC + f, 'utf8');
const MOI = 'https://khoa-apps-studio.pages.dev/';
const TRANG = ['amlich-privacy', 'app', 'dao-den-long', 'dem-ngay-yeu', 'dem-tru-yeu', 'giu-coc', 'gymflow', 'tieng-mua', 'chuyen-nha-minh', 'nhac-han-giay-to', 'nihongo-han-viet', 'shipper-oi', 'tiem-may-meo'].map((t) => `${t}/index.html`);

test('trang chủ giới thiệu ngắn, có link sang trang mới và không tự chuyển đi', () => {
  const h = doc('index.html');
  assert.ok(h.includes(`<a class="nut" href="${MOI}">`));
  assert.ok(!/http-equiv="refresh"|location\.(replace|href)/.test(h));
  const vi = [...h.matchAll(/<span lang="vi">([^<]+)</g)], en = [...h.matchAll(/<span lang="en">([^<]+)</g)];
  assert.ok(vi.length > 10 && vi.length === en.length);
});

test('trang chủ có link tới trang quyền riêng tư của từng app', () => {
  const h = doc('index.html');
  for (const t of ['amlich-privacy/', 'dao-den-long/', 'dem-ngay-yeu/', 'dem-tru-yeu/', 'nhac-han-giay-to/', 'privacy.html', 'shipper-oi/', 'tiem-may-meo/', 'gymflow/'])
    assert.ok(h.includes(`href="${t}"`), `thiếu link ${t}`);
});

test('app-ads.txt cho AdMob còn nguyên', () => {
  assert.equal(doc('app-ads.txt').trim(), 'google.com, pub-4405569958355308, DIRECT, f08c47fec0942fa0');
});

test('trang quyền riêng tư và trang GymFlow còn đó, không trang nào bị chuyển đi', () => {
  for (const t of [...TRANG, 'privacy.html', 'terms.html']) {
    assert.ok(existsSync(GOC + t), `thiếu ${t}`);
    assert.ok(!doc(t).includes(MOI), `${t} không được chuyển đi`);
  }
});

test('ảnh và file của các trang còn lại đều có thật', () => {
  for (const t of [...TRANG, 'privacy.html', 'terms.html', 'index.html'])
    for (const [, l] of doc(t).matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|#)/.test(l)) continue;
      let f = fileURLToPath(new URL(l.split('#')[0], new URL(t, `file://${GOC}`)));
      if (f.endsWith('/')) f += 'index.html';
      assert.ok(existsSync(f), `${t}: thiếu ${l}`);
    }
});
