/* Ghép track CD của giáo trình với từng bài.
   Đĩa CD1 = track 1–84 (file 001–084). Đĩa CD2 đánh số lại từ 01 = file 085–153 (file = 84 + số track).
   Mỗi bài: [đĩa, [bài nghe 1], [bài nghe 2], [bài nghe 3], [phát âm]] — mỗi nhóm là [track đầu, track cuối]. */
const AUD_SEC=[['Nghe 1 · Làm quen'],['Nghe 2 · Luyện nghe'],['Nghe 3 · Nâng cao'],['Phát âm: lưu ý, đọc theo, đọc đoạn văn']];
const AUD_RANGE={
 1:[1,[5,6],[7,8],[9,10],[11,13]], 2:[1,[14,16],[17,18],[19,20],[21,23]], 3:[1,[24,25],[26,28],[29,30],[31,33]],
 4:[1,[34,36],[37,39],[40,41],[42,44]], 5:[1,[45,47],[48,50],[51,52],[53,55]], 6:[1,[56,57],[58,60],[61,62],[63,65]],
 7:[1,[66,68],[69,70],[71,72],[73,75]], 8:[1,[76,77],[78,79],[80,81],[82,84]],
 9:[2,[1,2],[3,4],[5,6],[7,9]], 10:[2,[10,12],[13,14],[15,16],[17,19]], 11:[2,[20,21],[22,23],[24,25],[26,28]],
 12:[2,[29,31],[32,34],[35,36],[37,39]], 13:[2,[40,41],[42,43],[44,45],[46,48]], 14:[2,[49,51],[52,53],[54,55],[56,58]],
 15:[2,[59,61],[62,64],[65,66],[67,69]]};
const audFile=(cd,t)=>String(cd===1?t:84+t).padStart(3,'0');
const PRON_LBL=['Nghe và lưu ý phần gạch chân','Nghe và đọc theo','Đọc to đoạn văn / từ'];
function audioFor(n){
  const r=AUD_RANGE[n];if(!r)return [];
  return AUD_SEC.map((s,i)=>{
    const [a,b]=r[i+1],items=[];
    for(let t=a;t<=b;t++)items.push({f:audFile(r[0],t),t:t,l:i===3?PRON_LBL[t-a]:'Bài tập '+(t-a+1)});
    return {h:s[0],items,cd:r[0]};
  });
}
