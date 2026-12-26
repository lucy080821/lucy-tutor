# Ghép giọng đọc + từ tiếng Anh, xuất timeline.json (cảnh, mốc, phụ đề từng từ) và voice.wav
import json,re,subprocess,numpy as np,os
SR=44100;RATE=.93;GAP=.34
EN='../../public/audio/speaking/a/'
def load(f,af='anull'):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-af',af,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def norm(x,db=-20):
    f=np.abs(x);a=x[f>.02*f.max()];return x*(10**(db/20)/np.sqrt((a**2).mean()))
A=[]
def S(n):A.append(('s',n))
def V(t,gap=GAP):A.append(('v',t,gap))
def E(w,cue,rate=1,gap=.4):A.append(('e',w,cue,rate,gap))
def P(s,cue=None):A.append(('p',s,cue))
S('quan');P(.5)
V('Bạn vào một quán ăn, {goi}gọi món bằng tiếng Anh.');V('Bạn nói rất tự tin:',.2);E('soap','noi',1,.5)
V('Anh phục vụ gật đầu, rồi {bung}bưng ra...',.45)
S('xaphong');V('một cục {xp}xà phòng!',.8)
S('khoan');V('Khoan, sao lại {sao}xà phòng?');V('Bạn muốn ăn {sup}súp mà!',.5);V('Bạn không {quen}quên từ.');V('Bạn chỉ đọc {lech}lệch đúng một âm.',.5)
S('cap');V('{a}Súp là:',.15);E('soup','a1');E('soup','a2',.7,.5);V('{b}Còn xà phòng là:',.15);E('soap','b1');E('soap','b2',.7,.5);V('Sai một âm, thành {khac}một từ khác.',.7)
S('title');P(.25);V('Vậy, {t}vì sao nên học phát âm?',1.1)
S('cau');V('Bạn có thể thuộc cả {nghin}nghìn từ, mà người nghe vẫn {hoi}hỏi lại,',.05);V('vì họ {khong}không nhận ra từ bạn vừa nói.',.5);V('Phát âm là {cay}cây cầu, {noi}nối từ bạn biết với từ người ta nghe được.',.7)
S('bon');V('Học phát âm, bạn được {bon}bốn thứ.',.6)
S('ly1');V('Thứ nhất, {h}người khác hiểu ngay.',.05);V('Nghe thử hai từ này nhé.',.3);E('ship','s1',1,.3);V('{sm}Con tàu.',.3);E('sheep','c1',1,.3);V('{cm}Con cừu.',.5)
S('cuoi');V('{d}Đọc lẫn hai từ này, bạn đi tàu ra đảo mà người ta tưởng bạn {cuoi}cưỡi cừu!',.8)
S('ly2');V('Thứ hai, {h}nghe tốt hơn.',.45);V('{tu}Từ này, nhiều bạn nhớ trong đầu là {co}cờ nâu.');V('Nhưng người ta nói:',.2);E('no','n1');E('no','n2',.7,.5)
V('Hai bên {lk}không khớp, nên từ quen mà nghe vẫn không ra.',.5);V('Sửa cách đọc, là {tai}sửa luôn cái tai.',.7)
S('ly3');V('Thứ ba, {h}tự học được từ mới.',.45);V('Chữ viết tiếng Anh hay đánh lừa lắm.');V('Cùng {ea}hai chữ e a, mà:',.25);E('tea','w1',1,.45);E('bread','w2',1,.45);E('great','w3',1,.5);V('Ba từ, {ba}ba cách đọc.',.5)
S('tudien');V('Biết đọc {pa}phiên âm thì mở từ điển ra là đọc được, {khoi}khỏi chờ ai đọc mẫu.',.7)
S('ly4');V('Thứ tư, {h}có ích khi đi thi.',.4);V('Trong bài thi nói {ie}IELTS, phát âm là một trong bốn tiêu chí, chiếm {pt}một phần tư điểm.',.9)
S('tay');V('Vậy có cần nói {g}giống hệt người Tây không?',.45);V('{ko}Không cần!',.3);V('Có {gv}giọng Việt là chuyện bình thường.');V('Mục tiêu là {ro}nói rõ, để ai cũng hiểu.',.7)
S('module');V('Khóa học có {bay}bảy module.',.3);V('{m1}Module một, làm quen bảng phiên âm, môi lưỡi và trọng âm.');V('{m2}Module hai đến năm, học đủ bốn mươi bốn âm, mỗi buổi hai âm dễ nhầm.');V('{m6}Module sáu, âm cuối.');V('{m7}Module bảy, nói cả câu cho tự nhiên.',.8)
S('quiz');P(.2);V('Thử tai chút nhé.',.3);V('Đây là {q}từ nào?',.25);E('soap','q1',1,.5);E('soap','q2',.7,.3);P(3,'dem');V('Là {da}xà phòng!',.9)
S('noi');V('Giờ tới {l}lượt bạn.',.2);V('Nghe, rồi đọc to theo nhé.',.4)
S('n1');E('soup','w');V('{mieng}Chu môi thật tròn, và kéo dài.',.3);E('soup','cham',.65,.3);P(3,'dem');P(.3)
S('n2');E('soap','w');V('{mieng}Miệng thả lỏng, rồi {tron}chu tròn dần lại.',.3);E('soap','cham',.65,.3);P(3,'dem');P(.3)
S('n3');E('ship','w',1,.3);E('ship','cham',.65,.3);P(3,'dem');P(.2)
S('n4');E('sheep','w',1,.3);E('sheep','cham',.65,.3);P(3,'dem');P(.2)
S('gioi');V('{g}Giỏi lắm!',.8)
S('nho');V('{n}Nhớ nhé:',.1);V('{r1}sai một âm là thành từ khác.');V('{r2}Sửa cách đọc là sửa luôn cái tai.');V('{r3}Và chỉ cần nói rõ.',.7)
S('het');V('Bấm {tiep}Tiếp để thử micro với hai câu đầu tiên.',.35);V('Hẹn {hen}gặp bạn ở bước sau!',1.8)

FN={'v2':'v2tam'}
parts=[p for p in('v1','v2','v3') if os.path.exists(f'a/{FN.get(p,p)}.json')]
PCM={p:norm(load(f'a/{FN.get(p,p)}.mp3',f'atempo={RATE if p!="v2" else 1.0}')) for p in parts}
words=[(p,w,s/(RATE if p!='v2' else 1),e/(RATE if p!='v2' else 1)) for p in parts for w,s,e in json.load(open(f'a/{FN.get(p,p)}.json'))]
def quiet(p,t0,t1):  # điểm im nhất giữa 2 từ
    x=PCM[p];i0,i1=int(max(t0-.07,0)*SR),int((t1+.05)*SR);h=int(.012*SR)
    e=[(np.sqrt((x[i:i+h]**2).mean()) if i+h<=len(x) else 0,i) for i in range(i0,max(i1,i0+1),h//2)]
    return min(e)[1]
out=[];t=0;scenes=[];subs=[];k=0;en=[]
def put(x):
    global t
    n=int(.006*SR);x=x.copy();x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);out.append((t,x));t+=len(x)/SR
for a in A:
    if a[0]=='s': 
        if scenes: scenes[-1]['end']=t
        scenes.append(dict(id=a[1],start=t,cues={}))
    elif a[0]=='p':
        if a[2]: scenes[-1]['cues'][a[2]]=t
        t+=a[1]
    elif a[0]=='e':
        scenes[-1]['cues'][a[2]]=t;f='a/soap.mp3' if a[1]=='soap' else EN+a[1]+'.mp3'
        x=norm(load(f,f'atempo={a[3]}'),-18);i=np.where(np.abs(x)>.015)[0];x=x[max(i[0]-400,0):i[-1]+1500]
        en.append([t,t+len(x)/SR,a[1]]);put(x);t+=a[4]
    else:
        toks=[(re.match(r'\{(\w+)\}',w),re.sub(r'\{\w+\}','',w)) for w in a[1].split()]
        n=len(toks);seg=words[k:k+n]
        if len(seg)<n: print('thiếu giọng:',a[1]);break
        for (m,w),g in zip(toks,seg): assert w.strip(',.!?:').lower()==g[1].strip(',.!?:').lower(),(w,g)
        p=seg[0][0];pr=words[k-1] if k else None;nx=words[k+n] if k+n<len(words) else None
        i0=quiet(p,pr[3],seg[0][2]) if pr and pr[0]==p else 0
        i1=quiet(p,seg[-1][3],nx[2]) if nx and nx[0]==p else len(PCM[p])
        off=t-i0/SR
        for (m,w),g in zip(toks,seg):
            if m: scenes[-1]['cues'][m[1]]=g[2]+off
        subs.append(dict(a=t,b=t+(i1-i0)/SR,w=[[w,round(g[2]+off,3),round(g[3]+off,3)] for (m,w),g in zip(toks,seg)]))
        put(PCM[p][i0:i1]);t+=a[2];k+=n
scenes[-1]['end']=t
y=np.zeros(int((t+.1)*SR),np.float32)
for s,x in out: i=int(s*SR);y[i:i+len(x)]+=x[:len(y)-i]
y.tofile('voice.f32');json.dump(dict(dur=t,scenes=scenes,subs=subs,en=en),open('timeline.json','w'),ensure_ascii=False,indent=0)
print('dài',round(t,1),'dùng',k,'/',len(words));print([(s['id'],round(s['start'],1)) for s in scenes])
