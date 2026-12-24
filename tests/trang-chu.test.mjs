// Chạy: node --test
// Kiểm tra trang chủ, file link-game.js và các trang mà Google Play, AdMob đang dùng.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const GOC = fileURLToPath(new URL('..', import.meta.url));
const doc = (f) => readFileSync(GOC + f, 'utf8');
const html = doc('index.html');
const lay = (re) => [...html.matchAll(re)].map((m) => m[1]);

const hop = { window: {} };
vm.runInNewContext(doc('link-game.js'), hop); // sai cú pháp là báo lỗi ngay ở đây
const { CHOI_NGAY, GOOGLE_PLAY } = hop.window;
const ham = html.match(/function hopLe\([\s\S]*?\n {2}}\n/)[0];
const hopLe = vm.runInNewContext(`(${ham})`, { URL });

test('mọi ảnh, font, trang con mà trang chủ trỏ tới đều có thật', () => {
  const noiBo = [...lay(/(?:href|src)="([^"]+)"/g), ...lay(/url\(([^)]+)\)/g), ...lay(/content="https:\/\/khoatn1993\.github\.io\/(img[^"]+)"/g)]
    .filter((l) => !/^(https?:|mailto:|#)/.test(l));
  assert.ok(noiBo.length > 40);
  for (const l of noiBo) {
    const f = GOC + l + (l.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync(f) && statSync(f).size > 0, `thiếu ${l}`);
  }
});

test('mọi link # trong trang có chỗ để tới', () => {
  const id = new Set(lay(/\sid="([^"]+)"/g));
  for (const l of lay(/href="#([^"]+)"/g)) assert.ok(id.has(l), `không có id ${l}`);
});

test('chữ có đủ tiếng Việt và tiếng Anh', () => {
  const vi = lay(/<span lang="vi">([^<]*)</g), en = lay(/<span lang="en">([^<]*)</g);
  assert.equal(vi.length, en.length);
  assert.ok([...vi, ...en].every((c) => c.trim()));
  assert.equal(lay(/<img lang="(vi)"/g).length, lay(/<img lang="(en)"/g).length);
});

test('link-game.js: mỗi nút có đúng một dòng, link trống hoặc đúng trang', () => {
  assert.deepEqual(Object.keys(CHOI_NGAY).sort(), lay(/data-choi="([^"]+)"/g).sort());
  assert.deepEqual(Object.keys(GOOGLE_PLAY).sort(), lay(/data-play="([^"]+)"/g).sort());
  for (const [g, l] of Object.entries(CHOI_NGAY)) assert.ok(l === '' || hopLe(l, 'crazygames.com'), `${g}: "${l}" không phải link CrazyGames`);
  for (const [g, l] of Object.entries(GOOGLE_PLAY)) assert.ok(l === '' || hopLe(l, 'play.google.com'), `${g}: "${l}" không phải link Google Play`);
});

test('nút chỉ nhận link https đúng trang', () => {
  assert.ok(hopLe('https://www.crazygames.com/game/demon-night', 'crazygames.com'));
  assert.ok(hopLe('  https://crazygames.com/game/x  ', 'crazygames.com'));
  for (const sai of ['', undefined, 'abc', 'http://www.crazygames.com/game/x', 'https://crazygames.com.vidu.com/game/x', 'https://notcrazygames.com/game/x', 'javascript:alert(1)', 'https://www.crazygames.com/'])
    assert.equal(hopLe(sai, 'crazygames.com'), '', String(sai));
});

test('có link thì nút "sắp có" đổi thành link bấm được, link sai thì giữ nguyên', () => {
  const ma = html.match(/function mo\([\s\S]*?\n {2}}\n/)[0];
  const the = (ten, lop = '') => ({
    ten, con: [], cha: null,
    lop: new Set(lop.split(' ').filter(Boolean)),
    get className() { return [...this.lop].join(' '); },
    set className(c) { this.lop = new Set(c.split(' ')); },
    get classList() { return { remove: (c) => this.lop.delete(c) }; },
    get firstChild() { return this.con[0]; },
    appendChild(c) { c.cha?.con.splice(c.cha.con.indexOf(c), 1); c.cha = this; this.con.push(c); },
    querySelector(t) { return this.con.find((c) => c.ten === t); },
    remove() { this.cha.con.splice(this.cha.con.indexOf(this), 1); },
    replaceWith(a) { this.thay = a; },
  });
  const nut = () => { const o = the('span', 'nut choi cho'); for (const t of ['svg', 'span', 'em']) o.appendChild(the(t)); return o; };
  const mo = vm.runInNewContext(`${ham}\n(${ma})`, { URL, console: { warn() {} }, document: { createElement: (t) => the(t) } });

  const o = nut();
  const a = mo(o, 'https://www.crazygames.com/game/x', 'crazygames.com');
  assert.equal(o.thay, a);
  assert.equal(a.className, 'nut choi');
  assert.equal(a.href, 'https://www.crazygames.com/game/x');
  assert.deepEqual(a.con.map((c) => c.ten), ['svg', 'span']);

  for (const link of ['', 'https://vidu.com/x']) {
    const p = nut();
    assert.equal(mo(p, link, 'crazygames.com'), null);
    assert.equal(p.thay, undefined);
    assert.equal(p.className, 'nut choi cho');
  }
});

test('các trang Google Play và AdMob đang dùng vẫn còn', () => {
  assert.match(doc('app-ads.txt'), /^google\.com, pub-4405569958355308, DIRECT, f08c47fec0942fa0\s*$/);
  for (const t of ['amlich-privacy', 'app', 'dao-den-long', 'dem-ngay-yeu', 'dem-tru-yeu', 'giu-coc', 'gymflow', 'nhac-han-giay-to', 'shipper-oi', 'tiem-may-meo'])
    assert.ok(existsSync(`${GOC}${t}/index.html`), `thiếu trang ${t}/`);
  for (const t of ['privacy.html', 'terms.html', 'style.css']) assert.ok(existsSync(GOC + t), `thiếu ${t}`);
});
