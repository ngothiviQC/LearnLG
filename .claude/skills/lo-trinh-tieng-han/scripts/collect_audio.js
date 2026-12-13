// node collect_audio.js <qa/korean-lvN.js> <id> <thư mục ra>   -> tts.json, dialogs.json
const fs=require('fs'),vm=require('vm'),path=require('path');
const [,, file, id, out]=process.argv;
if(!file||!id||!out){console.error('dùng: node collect_audio.js qa/korean-lv2.js 2 <thư mục ra>');process.exit(1)}
const win={};vm.runInNewContext(fs.readFileSync(file,'utf8'),{window:win,console});
const d=win.KO_LV[id];
// giống hệt page: cyrb53 + chuẩn hoá của say()
function cyrb53(str,seed=0){let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0;i<str.length;i++){const ch=str.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (4294967296*(2097151&h2)+(h1>>>0)).toString(16)}
const VOW='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',INI='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const norm=t=>{t=t.replace(/\s*[\/(].*$/,'').trim();if(t.length===1){const v=VOW.indexOf(t),c=INI.indexOf(t);if(v>=0)t=String.fromCharCode(0xAC00+(11*21+v)*28);else if(c>=0)t=String.fromCharCode(0xAC00+(c*21)*28)}return t};
const isKr=s=>/[\u3130-\u318f\uac00-\ud7af]/.test(s)&&s.length<=30;
const tts={},dl={};const add=t=>{const n=norm(t);if(n&&isKr(n))tts[cyrb53(n)]=n};
d.lessons.forEach(l=>{
  l.vocab.forEach(r=>add(r[0]));(l.extra||[]).forEach(e=>e.rows.forEach(r=>add(r[0])));
  l.gram.forEach(g=>g.ex.forEach(e=>add(e[0])));
  const x=d.nghe[l.n];if(!x)return;
  x.a.forEach(i=>add(i[0]));x.d.w.concat(x.d.s).forEach(add);
  // dòng hội thoại hiển thị nút loa theo từng dòng (bỏ nhãn A:/B:)
  ['b','c'].forEach(k=>{dl['L'+id+'-'+l.n+k]=x[k].l;x[k].l.forEach(s=>add(s.replace(/^[AB]:\s*/,'')))});
});
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'tts.json'),JSON.stringify(tts));fs.writeFileSync(path.join(out,'dialogs.json'),JSON.stringify(dl));
console.log('tts',Object.keys(tts).length,'dialogs',Object.keys(dl).length,'->',out);
