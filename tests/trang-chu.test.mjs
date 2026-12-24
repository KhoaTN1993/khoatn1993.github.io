// Chạy: node --test
// Trang chủ chỉ chuyển người xem sang Cloudflare. Các trang Google Play và AdMob đang dùng phải còn nguyên.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const GOC = fileURLToPath(new URL('..', import.meta.url));
const doc = (f) => readFileSync(GOC + f, 'utf8');
const MOI = 'https://khoa-apps-studio.pages.dev/';
const TRANG = ['amlich-privacy', 'app', 'dao-den-long', 'dem-ngay-yeu', 'dem-tru-yeu', 'giu-coc', 'gymflow', 'nhac-han-giay-to', 'shipper-oi', 'tiem-may-meo'].map((t) => `${t}/index.html`);

test('trang chủ chuyển sang địa chỉ mới, có cả link để bấm', () => {
  const h = doc('index.html');
  assert.ok(h.includes(`content="0; url=${MOI}"`));
  assert.ok(h.includes(`rel="canonical" href="${MOI}"`));
  assert.ok(h.includes(`<a href="${MOI}">`));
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
