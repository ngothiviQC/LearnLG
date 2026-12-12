/* Phân tích thành phần từ, đợt 6: các unit hậu tố -able … -y. */
addParts(`
# -able/-ible
testable|test=G=kiểm thử~-able=H=có thể được|có thể kiểm thử|
usable|use=G=dùng~-able=H=có thể được|có thể dùng|
reliable|rely=G=dựa vào~-able=H=có thể được|có thể dựa vào|
scalable|scale=G=mở rộng quy mô~-able=H=có thể được|có thể mở rộng quy mô|
acceptable|accept=G=chấp nhận~-able=H=có thể được|có thể chấp nhận|
reproducible|re-=P=lại~produc=G=dẫn ra~-ible=H=có thể được|có thể dẫn ra lại|
available|avail=G=có ích~-able=H=có thể được|có thể dùng được|
predictable|pre-=P=trước~dict=G=nói~-able=H=có thể được|có thể nói trước|
# -age
package|pack=G=gói~-age=H=kết quả|thứ đã được đóng gói|
storage|stor=G=chứa, cất~-age=H=nơi, kết quả|nơi cất giữ|
baggage|bag=G=túi~-age=H=tập hợp|tập hợp các túi|
shortage|short=G=thiếu~-age=H=tình trạng|tình trạng thiếu|
usage|us=G=dùng~-age=H=hành động|cách dùng|
coverage|cover=G=che phủ~-age=H=mức độ|mức độ che phủ|
percentage|percent=G=phần trăm~-age=H=kết quả|con số theo phần trăm|
leakage|leak=G=rò~-age=H=kết quả|việc bị rò|
voltage|volt=G=đơn vị điện áp~-age=H=lượng|lượng vôn|
damage|dam=G=thiệt hại (Latinh damnum)~-age=H=kết quả|kết quả bị thiệt hại|
# -al/-ial/-ual
critical|critic=G=phê phán, quyết định~-al=H=thuộc về|thuộc về lúc quyết định|
additional|add=G=thêm~-ition=H=sự~-al=H=thuộc về|thuộc về phần thêm vào|
essential|essent=G=bản chất~-ial=H=thuộc về|thuộc về bản chất|
potential|potent=G=có sức mạnh~-ial=H=thuộc về|thuộc về sức mạnh sẵn có|
typical|typ=G=kiểu mẫu~-ic=H=thuộc về~-al=H=thuộc về|thuộc về kiểu mẫu|
approval|approve=G=phê duyệt~-al=H=hành động|việc phê duyệt|
proposal|propose=G=đề xuất~-al=H=hành động|việc đề xuất|
arrival|arrive=G=đến~-al=H=hành động|việc đến nơi|
survival|survive=G=sống sót~-al=H=hành động|việc sống sót|
# -ance/-ence
performance|perform=G=thực hiện~-ance=H=hành động|việc thực hiện|
maintenance|maintain=G=giữ~-ance=H=hành động|việc giữ cho vận hành|
importance|import=G=mang vào, có sức nặng~-ance=H=trạng thái|trạng thái có sức nặng|
assurance|assure=G=bảo đảm~-ance=H=hành động|việc bảo đảm|
dependence|depend=G=treo vào~-ence=H=trạng thái|trạng thái treo vào|
difference|dif-=P=tách ra~fer=G=mang~-ence=H=trạng thái|trạng thái mang đi hướng khác|
presence|pre-=P=trước~es=G=là, có mặt~-ence=H=trạng thái|trạng thái có mặt ở trước|
absence|ab-=P=xa~es=G=là, có mặt~-ence=H=trạng thái|trạng thái không có mặt|
experience|ex-=P=ra ngoài~peri=G=thử~-ence=H=trạng thái|điều đã thử qua|
violence|viol=G=sức mạnh, xâm phạm~-ence=H=trạng thái|trạng thái dùng sức mạnh|
# -ant
assistant|assist=G=giúp~-ant=H=người|người giúp|
consultant|consult=G=hỏi ý kiến~-ant=H=người|người được hỏi ý kiến|
applicant|applic=G=nộp, áp vào~-ant=H=người|người nộp đơn|
instant|in-=P=vào~st=G=đứng~-ant=H=có tính|đứng sát ngay|Đứng ngay sát bên nên là tức thì.
constant|con-=P=cùng~st=G=đứng~-ant=H=có tính|đứng yên cùng chỗ|
variant|vari=G=thay đổi~-ant=H=vật|thứ mang sự thay đổi|
pollutant|pollut=G=làm bẩn~-ant=H=vật|chất làm bẩn|
relevant|re-=P=lại~lev=G=nâng~-ant=H=có tính|nâng lên đúng chỗ|
significant|sign=G=dấu~-i-=H=nối~fic=G=làm~-ant=H=có tính|làm nên dấu hiệu|
resistant|re-=P=lại~sist=G=đứng~-ant=H=có tính|đứng lại chống|
# -ate
validate|valid=G=có giá trị~-ate=H=làm cho|làm cho có giá trị|
integrate|in-=P=không~tegr=G=chạm, nguyên vẹn~-ate=H=làm cho|làm cho nguyên vẹn|
accurate|ac-=P=hướng tới (dạng của ad-)~cur=G=chăm sóc~-ate=H=có tính|được chăm sóc kỹ|
separate|se-=P=tách ra~par=G=sắp xếp~-ate=H=làm cho|sắp xếp tách ra|
immediate|im-=P=không (dạng của in-)~mediate=G=ở giữa|không có gì ở giữa|Không có gì xen vào giữa nên là ngay lập tức.
moderate|moder=G=chừng mực~-ate=H=có tính|có chừng mực|
migrate|migr=G=di chuyển~-ate=H=làm cho|làm cho di chuyển|
terminate|termin=G=giới hạn, điểm cuối~-ate=H=làm cho|đưa tới điểm cuối|
duplicate|du-=P=hai~plic=G=gấp~-ate=H=làm cho|gấp thành hai|
# -er/-or
tester|test=G=kiểm thử~-er=H=người|người kiểm thử|
developer|develop=G=phát triển~-er=H=người|người phát triển|
reviewer|review=G=xem xét~-er=H=người|người xem xét|
administrator|ad-=P=hướng tới~minist=G=phục vụ~-ator=H=người|người phục vụ việc quản lý|
browser|browse=G=lướt xem~-er=H=vật|vật để lướt xem|
server|serve=G=phục vụ~-er=H=vật|vật phục vụ|
router|route=G=tuyến đường~-er=H=vật|vật chọn tuyến đường|
monitor|monit=G=nhắc nhở, cảnh báo~-or=H=vật|vật nhắc nhở|
validator|valid=G=có giá trị~-ate=H=làm cho~-or=H=vật|vật làm cho có giá trị|
compiler|compile=G=gom lại~-er=H=vật|vật gom mã lại|
emulator|emul=G=bắt chước~-ator=H=vật|vật bắt chước|
# -ee/-ian/-ist
employee|employ=G=thuê~-ee=H=người nhận|người được thuê|
trainee|train=G=đào tạo~-ee=H=người nhận|người được đào tạo|
interviewee|interview=G=phỏng vấn~-ee=H=người nhận|người được phỏng vấn|
payee|pay=G=trả~-ee=H=người nhận|người được trả|
musician|music=G=âm nhạc~-ian=H=người|người làm âm nhạc|
electrician|electric=G=điện~-ian=H=người|người làm việc về điện|
technician|technic=G=kỹ thuật~-ian=H=người|người làm kỹ thuật|
magician|magic=G=phép thuật~-ian=H=người|người làm phép thuật|
specialist|special=G=riêng biệt~-ist=H=người|người chuyên một lĩnh vực|
scientist|scient=G=tri thức~-ist=H=người|người theo đuổi tri thức|
tourist|tour=G=chuyến đi~-ist=H=người|người đi theo chuyến|
journalist|journal=G=nhật ký, báo~-ist=H=người|người viết báo|
# -ary/-ery/-ory
mandatory|mandat=G=giao, lệnh~-ory=H=thuộc về|thuộc về lệnh phải làm|
temporary|tempor=G=thời gian~-ary=H=thuộc về|thuộc về một thời gian|
primary|prim=G=đầu tiên~-ary=H=thuộc về|thuộc về thứ nhất|
necessary|necess=G=cần~-ary=H=thuộc về|thuộc về điều cần|
directory|direct=G=chỉ đường~-ory=H=nơi|nơi chỉ đường|
library|libr=G=sách~-ary=H=nơi|nơi để sách|
inventory|invent=G=tìm ra~-ory=H=nơi, danh sách|danh sách thứ tìm thấy|
laboratory|labor=G=làm việc~-atory=H=nơi|nơi làm việc|
summary|summ=G=tổng~-ary=H=thuộc về|thuộc về tổng thể|
category|categor=G=phân loại~-y=H=danh từ|nhóm đã phân loại|
history|hist=G=tìm hiểu~-ory=H=danh từ|điều tìm hiểu được|
delivery|deliver=G=giao~-y=H=hành động|việc giao|
# -ful
helpful|help=G=giúp~-ful=H=đầy|đầy sự giúp đỡ|
useful|use=G=dùng~-ful=H=đầy|đầy sự dùng được|
meaningful|meaning=G=ý nghĩa~-ful=H=đầy|đầy ý nghĩa|
insightful|insight=G=cái nhìn sâu~-ful=H=đầy|đầy cái nhìn sâu|
successful|success=G=thành công~-ful=H=đầy|đầy thành công|
careful|care=G=sự để ý~-ful=H=đầy|đầy sự để ý|
powerful|power=G=sức mạnh~-ful=H=đầy|đầy sức mạnh|
thoughtful|thought=G=suy nghĩ~-ful=H=đầy|đầy suy nghĩ|
harmful|harm=G=tác hại~-ful=H=đầy|đầy tác hại|
painful|pain=G=đau~-ful=H=đầy|đầy sự đau|
stressful|stress=G=căng thẳng~-ful=H=đầy|đầy căng thẳng|
doubtful|doubt=G=nghi ngờ~-ful=H=đầy|đầy nghi ngờ|
# -ify
simplify|simpl=G=đơn giản~-ify=H=làm cho|làm cho đơn giản|
clarify|clar=G=rõ~-ify=H=làm cho|làm cho rõ|
modify|mod=G=mức, cách thức~-ify=H=làm cho|làm cho đổi cách thức|
justify|just=G=đúng~-ify=H=làm cho|làm cho thấy là đúng|
verify|ver=G=thật~-ify=H=làm cho|làm cho thấy là thật|
identify|ident=G=giống hệt~-ify=H=làm cho|làm cho thấy giống hệt|
notify|not=G=biết~-ify=H=làm cho|làm cho biết|
certify|cert=G=chắc chắn~-ify=H=làm cho|làm cho chắc chắn|
classify|class=G=nhóm~-ify=H=làm cho|xếp vào nhóm|
amplify|ampl=G=rộng, lớn~-ify=H=làm cho|làm cho lớn|
specify|spec=G=loại, hình dạng~-ify=H=làm cho|làm cho rõ loại|
quantify|quant=G=bao nhiêu~-ify=H=làm cho|làm cho đếm được số lượng|
# -ic/-tic
dynamic|dynam=G=sức mạnh~-ic=H=thuộc về|thuộc về sức mạnh chuyển động|
static|stat=G=đứng~-ic=H=thuộc về|thuộc về đứng yên|
electronic|electron=G=điện tử~-ic=H=thuộc về|thuộc về điện tử|
basic|bas=G=nền~-ic=H=thuộc về|thuộc về nền tảng|
specific|speci=G=loại~fic=G=làm~-ic=H=thuộc về|làm thành một loại riêng|
realistic|real=G=thật~-ist=H=người theo~-ic=H=thuộc về|theo hướng thấy điều thật|
systematic|system=G=hệ thống~-at-=H=nối~-ic=H=thuộc về|thuộc về hệ thống|
analytic|analyt=G=phân tích~-ic=H=thuộc về|thuộc về phân tích|
strategic|strateg=G=chiến lược~-ic=H=thuộc về|thuộc về chiến lược|
periodic|period=G=chu kỳ~-ic=H=thuộc về|thuộc về chu kỳ|
# -ion/-ation
validation|valid=G=có giá trị~-ation=H=sự|việc làm cho có giá trị|
verification|ver=G=thật~-ific-=H=làm cho~-ation=H=sự|việc làm cho thấy là thật|
authentication|authentic=G=chính hiệu~-ation=H=sự|việc xác nhận là chính hiệu|
configuration|con-=P=cùng~figur=G=hình dạng~-ation=H=sự|việc cùng tạo hình|
registration|regist=G=ghi~-ration=H=sự|việc ghi vào sổ|
notification|not=G=biết~-ific-=H=làm cho~-ation=H=sự|việc làm cho biết|
integration|in-=P=không~tegr=G=nguyên vẹn~-ation=H=sự|việc làm cho nguyên vẹn|
authorization|author=G=người có quyền~-iz-=H=làm cho~-ation=H=sự|việc làm cho có quyền|
regression|re-=P=lại, về~gress=G=bước~-ion=H=sự|việc bước lùi lại|
session|sess=G=ngồi~-ion=H=sự|việc ngồi lại làm việc|
exception|ex-=P=ra ngoài~cept=G=cầm lấy~-ion=H=sự|điều bị lấy ra ngoài quy tắc|
# -ise/-ize
optimize|optim=G=tốt nhất~-ize=H=làm cho|làm cho tốt nhất|
prioritize|priorit=G=thứ tự trước~-ize=H=làm cho|xếp thứ tự trước|
maximize|maxim=G=lớn nhất~-ize=H=làm cho|làm cho lớn nhất|
minimize|minim=G=nhỏ nhất~-ize=H=làm cho|làm cho nhỏ nhất|
standardize|standard=G=chuẩn~-ize=H=làm cho|làm cho theo chuẩn|
organize|organ=G=bộ phận, công cụ~-ize=H=làm cho|làm cho thành một thể có bộ phận|
normalize|normal=G=bình thường~-ize=H=làm cho|làm cho bình thường|
customize|custom=G=thói quen, riêng~-ize=H=làm cho|làm theo riêng|
visualize|visual=G=thuộc thị giác~-ize=H=làm cho|làm cho nhìn thấy|
realize|real=G=thật~-ize=H=làm cho|làm cho thấy là thật|
utilize|util=G=có ích~-ize=H=làm cho|làm cho có ích|
# -ism
mechanism|mechan=G=máy~-ism=H=hệ thống|hệ thống như máy|
organism|organ=G=bộ phận~-ism=H=hệ thống|hệ thống các bộ phận|
minimalism|minimal=G=tối thiểu~-ism=H=quan điểm|quan điểm dùng tối thiểu|
vandalism|vandal=G=người Vandal~-ism=H=hành vi|hành vi như người Vandal phá hoại|
pragmatism|pragmat=G=việc thực~-ism=H=quan điểm|quan điểm coi trọng việc thực|
criticism|critic=G=phê bình~-ism=H=hoạt động|việc phê bình|
optimism|optim=G=tốt nhất~-ism=H=quan điểm|quan điểm nhìn về điều tốt nhất|
skepticism|skeptic=G=người hoài nghi~-ism=H=quan điểm|quan điểm hoài nghi|
tourism|tour=G=chuyến đi~-ism=H=hoạt động|hoạt động đi chơi|
journalism|journal=G=báo~-ism=H=hoạt động|nghề làm báo|
capitalism|capital=G=vốn~-ism=H=hệ thống|hệ thống dựa trên vốn|
realism|real=G=thật~-ism=H=quan điểm|quan điểm nhìn đúng sự thật|
# -ity/-ty
quality|qual=G=loại, kiểu~-ity=H=tính chất|tính chất của một thứ|
security|se-=P=không có~cur=G=lo lắng~-ity=H=tính chất|tính chất không phải lo lắng|
usability|use=G=dùng~-able=H=có thể được~-ity=H=tính chất|tính có thể dùng|
reliability|rely=G=dựa vào~-able=H=có thể được~-ity=H=tính chất|tính có thể dựa vào|
compatibility|compat=G=chịu cùng~-ible=H=có thể được~-ity=H=tính chất|tính có thể chịu cùng nhau|
accessibility|access=G=đi tới~-ible=H=có thể được~-ity=H=tính chất|tính có thể đi tới|
availability|avail=G=có ích~-able=H=có thể được~-ity=H=tính chất|tính có thể dùng được|
priority|prior=G=trước~-ity=H=tính chất|tính chất đứng trước|
severity|sever=G=nghiêm khắc~-ity=H=tính chất|tính nghiêm khắc|
stability|stab=G=đứng vững~-ility=H=tính chất|tính đứng vững|
capacity|cap=G=cầm, chứa~-ac-=H=nối~-ity=H=tính chất|khả năng chứa|
# -ive/-itive
responsive|respons=G=đáp lại~-ive=H=có tính|có tính đáp lại|
intuitive|intuit=G=nhìn vào bên trong~-ive=H=có tính|có tính nhìn thẳng vào bản chất|
effective|ef-=P=ra ngoài (dạng của ex-)~fect=G=làm~-ive=H=có tính|làm ra được kết quả|
selective|se-=P=tách ra~lect=G=chọn~-ive=H=có tính|có tính chọn tách ra|
subjective|sub-=P=dưới~ject=G=ném, đặt~-ive=H=có tính|thuộc về chủ thể bên dưới|
creative|creat=G=tạo ra~-ive=H=có tính|có tính tạo ra|
sensitive|sens=G=cảm~-itive=H=có tính|có tính cảm nhận|
positive|posit=G=đặt~-ive=H=có tính|được đặt vững|
# -less
useless|use=G=dùng~-less=H=không có|không có công dụng|
meaningless|meaning=G=ý nghĩa~-less=H=không có|không có ý nghĩa|
worthless|worth=G=giá trị~-less=H=không có|không có giá trị|
pointless|point=G=mục đích~-less=H=không có|không có mục đích|
wireless|wire=G=dây~-less=H=không có|không có dây|
seamless|seam=G=đường nối~-less=H=không có|không có đường nối|
effortless|effort=G=nỗ lực~-less=H=không có|không cần nỗ lực|
stateless|state=G=trạng thái~-less=H=không có|không lưu trạng thái|
flawless|flaw=G=khuyết điểm~-less=H=không có|không có khuyết điểm|
careless|care=G=sự để ý~-less=H=không có|không có sự để ý|
endless|end=G=điểm cuối~-less=H=không có|không có điểm cuối|
harmless|harm=G=tác hại~-less=H=không có|không có tác hại|
# -logy
ontology|onto=G=tồn tại~-logy=H=ngành học|ngành học về tồn tại|
ecology|eco=G=nhà, môi trường sống~-logy=H=ngành học|ngành học về nơi sinh sống|
zoology|zoo=G=động vật~-logy=H=ngành học|ngành học về động vật|
psychology|psycho=G=tâm hồn~-logy=H=ngành học|ngành học về tâm hồn|
sociology|socio=G=xã hội~-logy=H=ngành học|ngành học về xã hội|
anthropology|anthropo=G=con người~-logy=H=ngành học|ngành học về con người|
archaeology|archaeo=G=cổ xưa~-logy=H=ngành học|ngành học về điều cổ xưa|
# -ment
requirement|require=G=đòi hỏi~-ment=H=kết quả|điều được đòi hỏi|
environment|environ=G=bao quanh~-ment=H=kết quả|thứ bao quanh|
development|develop=G=phát triển~-ment=H=kết quả|kết quả của việc phát triển|
deployment|deploy=G=triển khai~-ment=H=hành động|việc triển khai|
improvement|improve=G=cải thiện~-ment=H=kết quả|kết quả cải thiện|
enhancement|enhance=G=nâng cao~-ment=H=kết quả|kết quả nâng cao|
replacement|replace=G=thay thế~-ment=H=kết quả|thứ thay thế|
attachment|attach=G=đính kèm~-ment=H=kết quả|thứ được đính kèm|
measurement|measure=G=đo~-ment=H=kết quả|kết quả đo|
assessment|assess=G=đánh giá~-ment=H=kết quả|kết quả đánh giá|
agreement|agree=G=đồng ý~-ment=H=kết quả|điều đã đồng ý|
# -ness
slowness|slow=G=chậm~-ness=H=trạng thái|trạng thái chậm|
weakness|weak=G=yếu~-ness=H=trạng thái|trạng thái yếu|
robustness|robust=G=vững chắc~-ness=H=trạng thái|trạng thái vững chắc|
stillness|still=G=im lặng~-ness=H=trạng thái|trạng thái im lặng|
usefulness|useful=G=có ích~-ness=H=trạng thái|trạng thái có ích|
happiness|happy=G=vui~-ness=H=trạng thái|trạng thái vui|
awareness|aware=G=biết~-ness=H=trạng thái|trạng thái biết|
forgiveness|forgive=G=tha thứ~-ness=H=trạng thái|trạng thái tha thứ|
readiness|ready=G=sẵn sàng~-ness=H=trạng thái|trạng thái sẵn sàng|
fairness|fair=G=công bằng~-ness=H=trạng thái|trạng thái công bằng|
business|busy=G=bận rộn~-ness=H=trạng thái|trạng thái bận rộn|Ban đầu là "bận rộn", sau thành "việc bận rộn làm", tức công việc kinh doanh.
# -ous/-ious
dangerous|danger=G=nguy hiểm~-ous=H=đầy|đầy nguy hiểm|
serious|ser=G=nặng~-ious=H=đầy|đầy sức nặng|
suspicious|suspic=G=nghi~-ious=H=đầy|đầy điều đáng nghi|
various|vari=G=khác nhau~-ous=H=đầy|đầy sự khác nhau|
numerous|numer=G=số~-ous=H=đầy|đầy số lượng|
continuous|continu=G=liền nhau~-ous=H=đầy|đầy sự liền mạch|
enormous|e-=P=ra ngoài~norm=G=chuẩn~-ous=H=có tính|vượt ra ngoài chuẩn|
curious|cur=G=chăm sóc, lo~-ious=H=đầy|đầy sự để tâm|
ambiguous|ambi-=P=cả hai bên~ag=G=dẫn~-ous=H=có tính|dẫn đi cả hai hướng|
# -ure
failure|fail=G=thất bại~-ure=H=kết quả|kết quả thất bại|
closure|clos=G=đóng~-ure=H=kết quả|việc đóng lại|
exposure|expos=G=phơi ra~-ure=H=kết quả|việc phơi ra|
feature|feat=G=làm~-ure=H=kết quả|thứ được làm ra|
procedure|proced=G=tiến hành~-ure=H=kết quả|cách tiến hành|
measure|meas=G=đo~-ure=H=kết quả|việc đo|
departure|depart=G=khởi hành~-ure=H=hành động|việc khởi hành|
temperature|temper=G=pha cho vừa độ~-ature=H=kết quả|mức pha vừa độ nóng lạnh|
signature|sign=G=dấu~-ature=H=kết quả|dấu ký|
mixture|mix=G=trộn~-ture=H=kết quả|thứ đã trộn|
# -y
buggy|bug=G=lỗi~-y=H=có|có nhiều lỗi|
risky|risk=G=rủi ro~-y=H=có|có rủi ro|
flaky|flak=G=mảnh bong~-y=H=có|dễ bong vỡ|Test flaky lúc qua lúc hỏng, như lớp sơn dễ bong.
glitchy|glitch=G=trục trặc~-y=H=có|hay trục trặc|
noisy|noise=G=tiếng ồn~-y=H=có|có nhiều tiếng ồn|
messy|mess=G=sự bừa bộn~-y=H=có|có nhiều bừa bộn|
slippery|slipper=G=trơn~-y=H=có|có tính trơn|
healthy|health=G=sức khoẻ~-y=H=có|có sức khoẻ|
speedy|speed=G=tốc độ~-y=H=có|có tốc độ|
handy|hand=G=tay~-y=H=có|tiện cho tay|
`);
addParts(`
# bổ sung các từ còn thiếu ở đợt trước
correspondence|cor-=P=cùng (dạng của com-)~re-=P=lại~spond=G=hứa, đáp~-ence=H=trạng thái|việc đáp lại cùng nhau|
corrosion|cor-=P=hoàn toàn (dạng của com-)~ros=G=gặm~-ion=H=sự|việc gặm mòn hoàn toàn|
debug|de-=P=bỏ đi~bug=G=lỗi, con bọ|bắt bọ ra khỏi|Bỏ lỗi ra khỏi chương trình.
deactivate|de-=P=ngược lại~activate=G=kích hoạt|làm ngược lại việc kích hoạt|
decode|de-=P=ngược lại~code=G=mã|làm ngược lại việc mã hoá|
decrypt|de-=P=ngược lại~crypt=G=ẩn giấu|làm ngược lại việc giấu|
irrecoverable|ir-=P=không (dạng của in-)~re-=P=lại~cover=G=lấy được~-able=H=có thể được|không thể lấy lại được|
transport|trans-=P=qua~port=G=mang (Latinh portare)|mang qua|
unable|un-=P=không (đi với tính từ)~able=G=có thể|không có khả năng|
unresponsive|un-=P=không (đi với tính từ)~responsive=G=đáp lại|không đáp lại|
unavailable|un-=P=không (đi với tính từ)~available=G=có sẵn|không có sẵn|
uninstall|un-=P=làm ngược lại (đi với động từ)~install=G=cài đặt|làm ngược lại việc cài đặt|
unsubscribe|un-=P=làm ngược lại (đi với động từ)~subscribe=G=đăng ký|làm ngược lại việc đăng ký|
unexpected|un-=P=không (đi với phân từ)~expected=G=được mong đợi|không được mong đợi|
unsupported|un-=P=không (đi với phân từ)~supported=G=được hỗ trợ|không được hỗ trợ|
unauthorized|un-=P=không (đi với phân từ)~authorized=G=được cho phép|không được cho phép|
`);
