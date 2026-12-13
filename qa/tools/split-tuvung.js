/* Tách tuvung-data.js thành tuvung-index.js (danh sách unit, nhẹ) + tuvung-units/<id>.js (nội dung từng unit).
   Chạy: node qa/tools/split-tuvung.js   (nguồn chỉnh sửa vẫn là qa/tuvung-data.js; sau khi sửa thì chạy lại lệnh này) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const qa = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(qa, 'tuvung-data.js'), 'utf8') + '\n;this.UNITS=UNITS;', ctx);
const units = ctx.UNITS;
const dir = path.join(qa, 'tuvung-units'); fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) fs.unlinkSync(path.join(dir, f));
const stubs = [];
for (const u of units) {
  const { branches, tip, ...stub } = u;
  stubs.push(stub);
  fs.writeFileSync(path.join(dir, u.id + '.js'), 'UNIT_LOADED(' + JSON.stringify({ id: u.id, tip, branches }) + ');\n');
}
fs.writeFileSync(path.join(qa, 'tuvung-index.js'),
  '/* Sinh tự động bởi tools/split-tuvung.js, đừng sửa tay. Danh sách unit (chưa có nhánh/từ); nội dung nạp theo nhu cầu từ tuvung-units/<id>.js */\n' +
  'const UNITS = ' + JSON.stringify(stubs) + ';\n' +
  'const UNIT_PENDING = {};\n' +
  'function loadUnit(u) {\n' +
  '  if (u.branches) return Promise.resolve(u);\n' +
  '  return UNIT_PENDING[u.id] || (UNIT_PENDING[u.id] = new Promise((res, rej) => {\n' +
  '    const s = document.createElement(\'script\'); s.src = \'tuvung-units/\' + u.id + \'.js\';\n' +
  '    s.onload = () => res(u); s.onerror = () => { delete UNIT_PENDING[u.id]; rej(new Error(u.id)); }; document.head.appendChild(s);\n' +
  '  }));\n' +
  '}\n' +
  'function UNIT_LOADED(d) { const u = UNITS.find(x => x.id === d.id); u.tip = d.tip; u.branches = d.branches; if (window.onUnitLoaded) window.onUnitLoaded(u); }\n');
console.log(units.length, 'unit; index', fs.statSync(path.join(qa, 'tuvung-index.js')).size, 'bytes');
