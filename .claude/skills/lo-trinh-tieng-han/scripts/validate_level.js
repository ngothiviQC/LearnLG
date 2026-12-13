// node validate_level.js <qa/korean-lvN.js> <id>   exit 0 = đạt, 1 = lỗi
const fs=require('fs'),vm=require('vm');
const [,, file, id]=process.argv;
if(!file||!id){console.error('dùng: node validate_level.js qa/korean-lv2.js 2');process.exit(1)}
const win={};vm.runInNewContext(fs.readFileSync(file,'utf8'),{window:win,console});
const d=(win.KO_LV||{})[id];const err=[];
if(!d){console.error('Không thấy window.KO_LV['+id+']');process.exit(1)}
const kr=s=>/[\u3130-\u318f\uac00-\ud7af]/.test(s);
const dist={a:[0,0,0],c:[0,0,0],bT:0,bF:0};let vocab=0,gram=0;
d.lessons.forEach((l,i)=>{
  const t='Bài '+l.n+': ';
  if(l.n!==i+1)err.push(t+'n không liên tục (mong '+(i+1)+')');
  ['ko','vi'].forEach(k=>{if(!l[k])err.push(t+'thiếu '+k)});
  if(!(l.p>0))err.push(t+'thiếu trang p');
  ['skill','vocab','gram','culture'].forEach(k=>{if(!l.goal||!l.goal[k])err.push(t+'goal.'+k+' trống')});
  if(!Array.isArray(l.vocab)||l.vocab.length<8)err.push(t+'vocab quá ít ('+(l.vocab||[]).length+')');
  (l.vocab||[]).forEach(r=>{if(r.length!==2||!r[0].trim()||!r[1].trim())err.push(t+'dòng vocab lỗi: '+r.join('|'))});
  vocab+=(l.vocab||[]).length;
  if(!Array.isArray(l.gram)||!l.gram.length)err.push(t+'chưa có ngữ pháp');
  (l.gram||[]).forEach(g=>{gram++;if(!g.t||!g.m||!g.d)err.push(t+'ngữ pháp thiếu t/m/d: '+g.t);
    if(!Array.isArray(g.ex)||g.ex.length<1)err.push(t+'ngữ pháp '+g.t+' cần ≥1 ví dụ');
    (g.ex||[]).forEach(e=>{if(e.length!==2||!kr(e[0])||!e[1])err.push(t+'ví dụ lỗi trong '+g.t)})});
  const x=(d.nghe||{})[l.n];if(!x){err.push(t+'thiếu bài nghe');return}
  if(!x.a||x.a.length!==5)err.push(t+'a cần 5 câu');
  (x.a||[]).forEach(q=>{if(!kr(q[0])||q[1].length!==3||!(q[2]>=0&&q[2]<=2))err.push(t+'a lỗi: '+q[0]);else dist.a[q[2]]++;
    q[1].forEach(o=>{if(!o.trim())err.push(t+'lựa chọn a rỗng')})});
  ['b','c'].forEach(k=>{const L=(x[k]||{}).l;if(!L||L.length<4)err.push(t+k+'.l cần ≥4 lượt');
    (L||[]).forEach(s=>{if(!/^[AB]: ./.test(s))err.push(t+k+' dòng sai dạng "A: …": '+s)})});
  if(!x.b||!x.b.s||x.b.s.length!==4)err.push(t+'b.s cần 4 câu');else x.b.s.forEach(s=>s[2]?dist.bT++:dist.bF++);
  if(!x.c||!x.c.q||x.c.q.length!==3)err.push(t+'c.q cần 3 câu');
  else x.c.q.forEach(q=>{if(q[1].length!==3||!(q[2]>=0&&q[2]<=2))err.push(t+'c lỗi: '+q[0]);else dist.c[q[2]]++});
  if(!x.d||!x.d.r||!(x.d.w||[]).length||!(x.d.s||[]).length)err.push(t+'d thiếu r/w/s');
});
console.log('Cấp',id,'| bài',d.lessons.length,'| từ',vocab,'| ngữ pháp',gram);
console.log('Phân bố đáp án a',dist.a.join('/'),'| c',dist.c.join('/'),'| b đúng/sai',dist.bT+'/'+dist.bF);
if(err.length){console.log('LỖI ('+err.length+'):');err.slice(0,60).forEach(e=>console.log(' -',e));process.exit(1)}
console.log('ĐẠT');
