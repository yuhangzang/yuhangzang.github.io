// Figures for Leibniz (1703), Babbage (1832, 1837), Jevons (1870), Kempe (1877),
// Marquand & Peirce (1880s), Hollerith (1889), Carroll (1896) and Ludgate (1909).
// Run node scripts/lineage-machines.mjs to regenerate the committed SVGs.
import assert from 'node:assert/strict';
import { volume, path, rect, circle, text, group, repeat, dot, line, arrow, oval, curve, sample, polar, n2,
    ink, paper, brass, pale, red, teal, grey, night, it, bold, left, right, dash, shade } from './figure-kit.mjs';

const combos=[...Array(16)].map((_,i)=>'ABCD'.split('').map((c,j)=>i>>(3-j)&1?c.toLowerCase():c));
const letterStyle=c=>c===c.toLowerCase()?it:bold;

function jevons() {
    const save=volume('jevons');
    const keys=['终了','或','d','D','c','C','b','B','a','A','是','A','a','B','b','C','c','D','d','或','句点'];
    assert.equal(keys.length,21);
    const pressed=[9,10,13,20];
    const keyboard=(x,y,w,h,numbers=false)=>keys.map((k,i)=>{
        const c=i===0||i===20?red:i===1||i===19||i===10?teal:ink;
        const body=rect(x+i*w,y,w-3,h,i>=2&&i<=9||i>=11&&i<=18?'#fffdf4':pale,ink,1.4,3);
        return body+(k.length>1?[...k].map((s,j)=>text(x+i*w+(w-3)/2,y+h/2-3+j*17,s,14,c)).join('')
            :text(x+i*w+(w-3)/2,y+h/2+7,k,19,c,/[a-z]/.test(k)?it:''))
            +(numbers&&pressed.includes(i)?dot(x+i*w+(w-3)/2,y-13,10,red)+text(x+i*w+(w-3)/2,y-8,pressed.indexOf(i)+1,14,'#fff',bold):'');
    }).join('');
    const gone=c=>c[0]==='A'&&c[1]==='b';
    const window=(x,y)=>repeat(4,r=>rect(x,y+r*55,580,34,'#fffdf4',ink,1.5)
        +combos.map((c,i)=>rect(x+3+i*36,y+r*55+3,34,28,gone(c)?'#ded6c4':pale,'none')
            +(gone(c)?'':text(x+20+i*36,y+r*55+24,c[r],20,ink,letterStyle(c[r])))).join(''));
    save('machine',720,520,'逻辑机的正面。含 A 而不含 B 的四种组合已经离开窗口',
        rect(24,24,672,326,'#d7bb85',ink,2.4,6)+rect(48,46,624,284,'#e7cf9d',ink,1.4)+window(70,70)
        +path('M24 350L10 372V482H710V372L696 350Z',ink,2.4,'#c9a768')+keyboard(29,396,31.8,66)
        +text(360,505,'A 是 B：四种含 A 而不含 B 的组合不见了',16,red));
    const rows=['终了','连词','系词','句点'];
    const letters=['A','a','B','b','C','c','D','d'], shown=['ABCD','AbCd','abcd'];
    save('pins',720,390,'三根木杆上钉子的分布。字母格里没有钉的，就是这根杆代表的字母',
        text(60,62,'运算钉',16,teal)+text(60,136,'字母钉',16,teal)
        +letters.map((c,i)=>text(200,136+i*28,c,19,ink,c===c.toLowerCase()?it:'')).join('')+text(200,60,rows.join(' · '),14)
        +shown.map((w,k)=>{
            const x=330+k*130;
            return rect(x-28,22,56,334,'#ead3a4',ink,1.8,3)+dot(x,40,5,brass)+dot(x,68,5,brass)+line(x-28,94,x+28,94,ink,1)
                +letters.map((c,i)=>w.includes(c)?circle(x,130+i*28,8,'none',red,1.4).replace('/>',' '+dash.replace('5 5','2 3')+'/>'):dot(x,130+i*28,5.5,brass)+circle(x,130+i*28,5.5,'none',ink,1)).join('')
                +text(x,380,[...w].join(' '),18,ink);
        }).join('')
        +dot(48,250,5.5,brass)+text(62,255,'有钉',14,ink,left)+circle(48,284,8,'none',red,1.4)+text(62,289,'无钉',14,ink,left)+text(48,316,'（这根杆的字母）',13,red,left));
    save('keyboard',720,170,'二十一个键，数字标出“A 是 B”的四次按键',
        keyboard(26,62,31.8,72,true)+text(170,160,'主　语',16)+text(534,160,'谓　语',16));
    const levels={4:52,3:112,1:172,2:232}, stages=['起初','按主语 A','按谓语 B','按句点'];
    const pos={AB:[1,1,1,1],Ab:[1,1,3,4],aB:[1,2,2,1],ab:[1,2,2,1]}, colors={AB:ink,Ab:red,aB:teal,ab:grey};
    save('positions',720,300,'“A 是 B”的四次按键怎样移动四类木杆',
        Object.entries(levels).map(([p,y])=>line(140,y,700,y,'#c8bda3',1.2,dash)+text(26,y+5,'第'+'一二三四'[p-1]+'位置',16,p==='4'?red:ink,left)).join('')
        +text(26,72,'高 1 英寸',13,ink,left)+text(26,132,'高 ½ 英寸',13,ink,left)+text(26,252,'低 ½ 英寸',13,ink,left)
        +Object.entries(pos).map(([w,p],k)=>{
            const at=(i)=>[200+i*145+k*31-46,levels[p[i]]];
            return p.map((q,i)=>i?line(...at(i-1),...at(i),colors[w],1.3):'').join('')
                +p.map((q,i)=>circle(...at(i),14,paper,colors[w],2)+text(at(i)[0],at(i)[1]+5,w,14,colors[w],w===w.toUpperCase()?'':it)).join('');
        }).join('')+stages.map((s,i)=>text(200+i*145,284,s,16)).join(''));
}

function marquand() {
    const save=volume('marquand-peirce');
    const cols=['AB','Ab','aB','ab'], rows=['CD','Cd','cD','cd'];
    const stands=(c,r)=>(c==='AB'&&r[0]==='C')||(c==='ab'&&r[0]==='c');
    const pointer=(x,y,up)=>group(x,y,circle(0,0,5,brass,ink,1.2)+path('M-3 0L0 -30L3 0Z',up?ink:red,1,up?ink:red),up?0:122);
    const label=(x,y,s,n=18)=>text(x,y,[...s].map(c=>`${c}`).join(' '),n);
    const board=cols.map((c,i)=>label(150+i*74,62,c)+rows.map((r,j)=>rect(114+i*74,76+j*66,74,66,stands(c,r)?pale:'#fffdf4',ink,1.3)
        +pointer(150+i*74,122+j*66,stands(c,r))).join('')).join('')+rows.map((r,j)=>label(90,116+j*66,r)).join('');
    const keys=['A','a','B','b','0','1','c','C','d','D'];
    save('face',520,440,'十六根指针。立着的四根表示仍然可能的组合',
        rect(48,18,424,408,'#dcc290',ink,2.4,5)+rect(62,34,396,316,'#ecdbb4',ink,1.2)+board
        +keys.map((k,i)=>line(84+i*39,350,84+i*39,376,ink,1.4)+circle(84+i*39,391,15,k==='0'||k==='1'?pale:'#fffdf4',ink,1.6)+text(84+i*39,397,k,18,k==='0'||k==='1'?red:ink,/[a-z]/.test(k)?it:'')).join(''));
    const vx=i=>190+i*86, hy=j=>76+j*72;
    save('inside',620,440,'盘面背后。竖杆管 A、B，横杆管 C、D，肠线把键同转杆连起来',
        rect(130,30,360,306,'#f0e4c7',ink,2)
        +cols.map((c,i)=>rect(vx(i)-5,38,10,290,brass,ink,1.2)+text(vx(i)-24,56,c,14,teal)).join('')
        +rows.map((r,j)=>rect(138,hy(j)-5,344,10,'#d2b176',ink,1.2)+text(510,hy(j)+5,r,16,teal)).join('')
        +cols.map((c,i)=>rows.map((r,j)=>path(`M${vx(i)+12} ${hy(j)-12}h24v26h-24Z`,ink,1.2,grey)+dot(vx(i)+4,hy(j)-10,3,red)+dot(vx(i)+10,hy(j)+4,3,red)).join('')).join('')
        +path(`M${vx(0)} 38C150 8 92 60 92 200V384M${vx(1)} 38C190 -6 74 40 74 200V384`,red,2)
        +path(`M138 ${hy(0)}C112 ${hy(0)+20} 548 330 548 384M138 ${hy(1)}C116 ${hy(1)+30} 566 330 566 384`,teal,2)
        +circle(83,400,16,'#fffdf4',ink,1.8)+text(83,406,'A',18)+circle(557,400,16,'#fffdf4',ink,1.8)+text(557,406,'C',18)
        +text(310,376,'A 键拉动两根竖杆，C 键拉动两根横杆',16)+text(310,404,'转杆一动，那一行坠片就失去一枚钉子',16));
    const discs=['ADBC ABDC AdBC'].length&&[
        [['A','D','B','C',1],['A','b','D','C',1],['A','d','b','C',1],['A','B','d','C',1]],
        [['c','D','B','A',1],['c','b','D','A',1],['c','d','b','A',0],['c','B','d','A',0]],
        [['a','D','B','c',1],['a','b','D','c',0],['a','d','b','c',0],['a','B','d','c',0]],
        [['C','D','B','a',1],['C','b','D','a',0],['C','d','b','a',0],['C','B','d','a',1]]];
    assert.equal(discs.flat().filter(d=>d[4]).length,9);
    assert.equal(new Set(discs.flat().map(d=>d.slice(0,4).sort().join(''))).size,16);
    save('circles',520,520,'皮尔士原注的盘面。九个涂暗的圆是改变了的组合',discs.map((row,j)=>row.map(([a,b,c,d,s],i)=>
        group(74+i*124,74+j*124,circle(0,0,50,s?'#4b5b5d':'#fffdf4',ink,1.8)
            +[[a,0,-24],[b,-30,7],[c,30,7],[d,0,38]].map(([w,x,y])=>text(x,y,w,20,s?'#fff':ink,/[a-z]/.test(w)?it:'')).join(''))).join('')).join(''));
}

function hollerith() {
    const save=volume('hollerith');
    const cell=(x,y,w,h,s,hole)=>rect(x,y,w,h,'none','#a18f68',.9)+(hole?circle(x+w/2,y+h/2,Math.min(w,h)*.36,ink,ink,1):text(x+w/2,y+h/2+5,s,13));
    const block=(x,y,title,list,cols,hole,w=36,h=28)=>text(x+cols*w/2,y-9,title,14,teal)
        +list.map((s,i)=>cell(x+i%cols*w,y+Math.floor(i/cols)*h,w,h,s,hole.includes(i))).join('');
    save('card',720,388,'一张打好孔的卡片，各区分别记登记区、性别、人种、婚姻、出生地、年龄和职业',
        path('M46 24H698V362H22V48Z',ink,2,'#f3e4bb')
        +block(44,80,'登记区',[...Array(27)].map((_,i)=>i%9+1),3,[2,13,24],30,28)
        +line(148,40,148,346,'#a18f68',1.4,dash)
        +block(172,80,'性别',['男','女'],2,[0])+block(268,80,'人种',['白','黑','混','华','印'],5,[0])+block(472,80,'婚姻',['未','已','丧','离'],4,[1])
        +block(172,162,'出生地',['本国','外国'],2,[0],46)+block(290,162,'父亲',['本国','外国'],2,[1],46)+block(408,162,'母亲',['本国','外国'],2,[0],46)
        +block(172,246,'年龄',['0','10','20','30','40','50','60','70','80','90'],10,[3],34)+block(530,246,'余数',['0','1','2','3','4'],5,[4],30)
        +block(172,316,'职业',[...'ABCDEFGHabcdefgh'],16,[2,12],31.4,26));
    const pin=(x,through)=>{
        const y=through?22:0;
        return rect(x-17,40,34,96,'#fffdf4',ink,1.4)+path('M'+curve(sample(14,t=>[x+(Math.round(t*14)%2?8:-8),44+t*(60+y)])).slice(1),teal,2)
            +rect(x-7,104+y,14,10,brass,ink,1.2)+path(`M${x-2.5} ${114+y}L${x-2} ${184+y*1.8}L${x} ${192+y*1.8}L${x+2} ${184+y*1.8}L${x+2.5} ${114+y}Z`,ink,1,ink);
    };
    save('press',640,360,'压机剖面。只有中间那根针穿过卡片的孔，碰到水银',
        rect(96,28,448,32,brass,ink,2)+rect(96,60,448,76,'#e8d6ab',ink,1.6)+[190,320,450].map((x,i)=>pin(x,i===1)).join('')
        +path('M96 194H302V200H96ZM338 194H544V200H338Z',ink,1.3,'#f3e4bb')+rect(96,206,448,92,'#474a49',ink,2)
        +[190,320,450].map((x,i)=>path(`M${x-20} 206V244Q${x} 268 ${x+20} 244V206Z`,ink,1.2,paper)+path(`M${x-20} 222V244Q${x} 268 ${x+20} 244V222Z`,'#76838a',1,'#b9c4c8')+line(x,254,x,322,i===1?red:'#bba574',i===1?4:2.4)).join('')
        +text(60,202,'卡片',16)+text(592,50,'压板',16)+text(592,256,'硬橡胶',16)+text(592,276,'底板',16)+line(342,236,404,346,'#76838a',1)+text(424,350,'水银',16)+text(320,344,'通',18,red,bold)+text(190,344,'断',16)+text(484,344,'断',16));
    const hand=(deg,r,c,w)=>group(200,200,path(`M${-w} 12L0 ${-r}L${w} 12Z`,c,1,c),deg);
    save('counter',400,400,'计数器刻度盘，读数 1237',
        rect(18,18,364,364,'#e6cf9e',ink,2.4,8)+circle(200,200,164,'#fffdf4',ink,2)
        +repeat(100,i=>{const [a,b]=polar(158,i*3.6-90,200,200),[c,d]=polar(i%5?150:143,i*3.6-90,200,200);return line(a,b,c,d,ink,i%5?1:1.8);})
        +repeat(10,i=>{const [a,b]=polar(124,i*36-90,200,200);return text(a,b+6,i*10,18);})
        +hand(12*3.6,88,teal,7)+hand(37*3.6,134,red,5)+circle(200,200,9,brass,ink,1.6)+text(200,272,'12 × 100 + 37',16));
    const box=(x,open)=>rect(x+20,120,190,150,'#ead7ad',ink,2.2)
        +(open?path(`M${x+20} 120L${x+54} 20l10 4L${x+30} 124Z`,ink,1.8,brass):rect(x+20,110,190,11,brass,ink,1.8))
        +path(curve(sample(18,t=>open?[x+4+(Math.round(t*18)%2?5:-5),40+t*82]:[x+4+(Math.round(t*18)%2?5:-5),106+t*46])),teal,1.8)
        +path(open?`M${x+238} 92V180`:`M${x+226} 92V180`,ink,5)+path(open?`M${x+238} 104h-13l8 10`:`M${x+226} 104h-15l7 8`,ink,2.2,ink)
        +rect(x+258,132,46,42,'#c78f59',ink,1.8)+repeat(6,i=>line(x+263+i*7,133,x+263+i*7,173,ink,1))+rect(x+248,146,10,14,grey,ink,1)
        +text(x+(open?84:116),open?42:102,'L',18,ink,it)+text(x+6,open?142:174,'S',18,teal,it)+text(x+(open?212:204),open?96:98,'a',18,red,it)+text(x+(open?238:226),200,'A',18,ink,it)+text(x+281,196,'E',18,ink,it)
        +(open?path(`M${x+281} 132V84M${x+275} 96l6 -12 6 12`,red,2.2)+text(x+288,74,'通电',15,red):'')+text(x+115,300,open?'盖子弹开':'盖子扣住',17);
    save('sorter',700,326,'分类箱一格的关闭与打开两种状态',box(20,false)+box(368,true));
    const origin=['本国白人','外国白人','有色人种'], sex=['男','女'];
    let c=line(40,200,110,200,red,4)+path('M28 180V220M40 190V210',ink,3)+text(34,248,'电池',15);
    origin.forEach((o,i)=>{
        const y=70+i*130,on=i===0;
        c+=line(110,200,110,y,on?red:ink,on?4:1.8)+line(110,y,176,y,on?red:ink,on?4:1.8)+dot(176,y,5,on?red:ink)
            +line(176,y,214,on?y:y-20,on?red:ink,on?4:2.4)+dot(216,y,5,on?red:ink)+text(196,y-28,o,16,on?red:ink)+line(216,y,270,y,on?red:ink,on?4:1.8);
        sex.forEach((s,j)=>{
            const v=y-28+j*56,hot=on&&j===0;
            c+=line(270,y,270,v,hot?red:ink,hot?4:1.8)+line(270,v,330,v,hot?red:ink,hot?4:1.8)+dot(330,v,5,hot?red:ink)
                +line(330,v,368,j===0?v:v-17,hot?red:ink,hot?4:2.4)+dot(370,v,5,hot?red:ink)+text(346,v-(j?22:10),s,16,j?ink:red)+line(370,v,462,v,hot?red:ink,hot?4:1.8)
                +circle(484,v,21,hot?pale:'#fffdf4',hot?red:ink,hot?3:1.8)+line(484,v,484+(hot?8:0),v-15,hot?red:ink,2)+text(518,v+6,o+s,16,hot?red:ink,left);
        });
    });
    save('relays',660,410,'三路出身触点，每路再分男女，通向六只计数器',c);
}

function ludgate(en=false) {
    const save=volume(en?'ludgate/en':'ludgate'), t=(zh,s)=>en?s:zh;
    const box=(x,y,w,h,s,sub='',fill=pale)=>rect(x,y,w,h,fill,ink,1.8,6)+text(x+w/2,y+h/2+(sub?-3:6),s,18)+(sub?text(x+w/2,y+h/2+20,sub,14,teal):'');
    save('plan',720,360,t('算式纸发令，数从梭子盒经指数尺到磨坊，再写回梭子','The formula-paper gives the orders; numbers pass from the shuttle-boxes through the index to the mill and back to a shuttle'),
        rect(26,20,668,56,'#f6ecd0',ink,1.8)+repeat(26,i=>[0,1,2].map(j=>(i*7+j*5)%4<2?dot(172+i*20,34+j*14,3,ink):'').join(''))+text(en?96:88,54,t('算式纸','Formula-paper'),t(18,17))
        +box(36,140,150,78,t('外梭子盒','Outer box'))+box(36,250,150,78,t('内梭子盒','Inner box'))+text(111,350,t('两盒共 192 只梭子','192 shuttles in all'),14,teal)
        +box(292,180,150,100,t('指数尺','Index'),t('查指数，相加','index numbers added'))+box(540,180,150,100,t('磨坊','Mill'),t('加，进位','adds and carries'))
        +arrow(186,180,290,214,ink,2.4)+arrow(186,288,290,248,ink,2.4)+arrow(442,230,538,230,ink,2.4)
        +path('M615 280V342H210V310',teal,2.2)+arrow(210,310,188,300,teal,2.2)+text(420,334,t('结果写回梭子','result written back to a shuttle'),15,teal)
        +[[111,138],[367,178],[615,178]].map(([x,y])=>line(x,76,x,y-6,red,1.8,dash)+path(`M${x-6} ${y-10}L${x} ${y}L${x+6} ${y-10}`,red,1.8)).join('')+text(238,120,t('命令','orders'),15,red)
        +text(238,t(184,178),t('被乘数','multiplicand'),15)+text(238,294,t('乘数','multiplier'),15));
    const digits=[...'0000000008132'].map(Number), rods=['+',...digits];
    save('shuttle',720,260,t('一只梭子，字杆伸出的长短就是数字','A shuttle: how far each rod protrudes gives its digit'),
        path('M20 130Q50 64 116 58H604Q670 64 700 130Q670 196 604 202H116Q50 196 20 130Z',ink,2.2,'#e0c58e')
        +rods.map((d,i)=>{const x=112+i*37;const e=i?d*8:14;return rect(x,96-e,20,96+e,i?'#cfd6d6':'#b26a57',ink,1.3)+line(x,96,x+20,96,ink,1)
            +text(x+10,i?88-e:74,d,18,i&&d?red:i?grey:ink,bold);}).join('')
        +line(100,96,632,96,ink,1.2,dash)+text(122,230,t('符号杆','sign rod'),15)+text(545,230,t('8　1　3　2','8 1 3 2'),18,red,bold)+arrow(664,96,664,32,teal,2)+text(676,58,t('伸出','length'),14,teal,left)+text(676,78,t('即数','= digit'),14,teal,left));
    const idx=[0,50,0,1,7,2,23,8,33,3,14], ix=d=>idx[d+1], multiplicand=[8,1,3,2], cell=20;
    let art='';
    multiplicand.forEach((d,k)=>{
        const y=46+k*70, sum=ix(d)+14, x0=70;
        art+=text(38,y+22,d,22,ink,bold)+rect(x0,y,ix(d)*cell||2,30,pale,ink,1.4)+rect(x0+ix(d)*cell,y,14*cell,30,'#c9dcda',ink,1.4)
            +(ix(d)?text(x0+ix(d)*cell/2,y+21,ix(d),17):text(x0-10,y+21,0,17))+text(x0+(ix(d)+7)*cell,y+21,14,17,teal)
            +path(`M${x0+sum*cell} ${y-6}v42`,red,3)+text(x0+sum*cell+26,y+22,sum,18,red,bold)+arrow(x0+sum*cell+48,y+16,582,y+16,'#b7a981',1.4)+text(638,y+22,`${d} × 9 = ${d*9}`,19);
    });
    [72,9,27,18].forEach((v,i)=>assert.equal(multiplicand[i]*9,v));
    assert.deepEqual(multiplicand.map(d=>ix(d)+14),[17,14,21,15]);
    save('slides',720,350,t('四位数的指数各加 14，和就是乘积的号码','14 is added to the index number of each of four digits; each sum is the index number of a product'),
        text(360,26,t('9 的指数是 14，一次加到四根滑杆上','The index number of 9 is 14, added to all four slides at once'),16,teal)+art+line(70,322,540,322,ink,1.4)+repeat(24,i=>line(70+i*20,322,70+i*20,i%5?316:310,ink,1.2)+(i%5===0?text(70+i*20,342,i,14):'')));
}

function leibniz() {
    const save=volume('leibniz');
    const bits=(n,w=6)=>n.toString(2).padStart(w,'0');
    const cells=[...Array(33)].map((_,n)=>{
        const col=Math.floor(n/11),row=n%11,x=64+col*220,y=62+row*32,b=bits(n),first=b.indexOf('1');
        return (row%2?'':rect(x-34,y-22,196,32,'#f2e8cd','none'))+[...b].map((d,i)=>text(x+i*20,y,d,20,i<first||(n===0&&i<5)?'#c4b999':ink)).join('')+text(x+140,y,n,18,red);
    }).join('');
    save('table',700,420,'零到三十二的二进制写法',cells+[1,2].map(i=>line(i*220+16,30,i*220+16,404,'#cbbd97',1.2)).join(''));
    // Leibniz counts the top line as units.
    const names=['坤','艮','坎','巽','震','离','兑','乾'];
    save('trigrams',720,214,'莱布尼茨排列的八卦，每卦最上一爻是个位',names.map((s,n)=>{
        const x=62+n*85;
        return [0,1,2].map(i=>(n>>i&1)?rect(x-28,30+i*22,56,11,ink,'none'):rect(x-28,30+i*22,23,11,ink,'none')+rect(x+5,30+i*22,23,11,ink,'none')).join('')
            +text(x,126,s,19,teal)+text(x,158,bits(n,3).replace(/^0+(?=\d)/,m=>m),19)+text(x,190,n,19,red);
    }).join(''));
    const disc=(x,y,r,d)=>circle(x,y,r,'#fffdf4',ink,1.6)+repeat(10,i=>{const [a,b]=polar(r-9,i*36-90,x,y);return text(a,b+4,i,11);})
        +line(x,y,...polar(r-18,d*36-90,x,y),red,2.4)+dot(x,y,3);
    save('machine',760,430,'固定部分显示 111085，可动部分存着 1709',
        rect(20,24,720,104,'#e2c994',ink,2.2,4)+[...'000000111085'].map((d,i)=>circle(62+i*57.8,76,23,'#fffdf4',ink,1.6)+text(62+i*57.8,84,d,24,i<6?grey:ink,bold)).join('')+text(380,46,'固定部分',15)
        +rect(130,152,610,262,'#ead9b1',ink,2.2,4)+text(180,398,'可动部分',15)
        +[...'00001709'].map((d,i)=>rect(n2(165.6+i*57.8),164,24,25,'#fffdf4',ink,1.2)+text(n2(177.6+i*57.8),183,d,19,i<4?grey:red,bold)+disc(n2(177.6+i*57.8),222,26,+d)).join('')
        +[...Array(8)].map((_,i)=>line(n2(177.6+i*57.8),162,n2(177.6+i*57.8),102,'#8f7d53',1.1,dash)).join('')
        +circle(330,334,60,brass,ink,2)+circle(330,334,46,pale,ink,1.4)+repeat(6,i=>line(330,334,...polar(46,i*60,330,334),ink,2))+circle(330,334,9,ink,ink)+text(420,384,'大轮',14)
        +circle(610,336,60,'#fffdf4',ink,2)+circle(610,336,44,pale,ink,1.4)+repeat(10,i=>{const [a,b]=polar(52,i*36-90,610,336),[c,d]=polar(35,i*36-90,610,336);return text(a,b+5,i,13)+circle(c,d,4,i===3?red:ink,'none');})
        +(()=>{const [a,b]=polar(35,18,610,336);return line(a,b,a+40,b+42,red,4)+text(a+54,b+62,'短针',15,red);})()+text(700,300,'大盘',14));
}

function labour() {
    const save=volume('mental-labour');
    const rows=[['拉丝',.3636,1.25],['拉直',.3,.426],['磨尖',.3,1.775],['剪针头',.04,.225],['装针头',4,5],['镀锡',.1071,.9999],['插纸',2.1314,3.1973]];
    const total=rows.reduce((s,r)=>s+r[2],0); assert(Math.abs(total-12.8732)<1e-4);
    const W=620,hours=rows.reduce((s,r)=>s+r[1],0),k=W/hours,H=24;
    let x=66,art='';
    const at={0:[66,196],1:[118,322],2:[104,112],3:[206,132],5:[504,72]};
    rows.forEach(([s,h,c],i)=>{
        const w=h*k, y=c/h*H, hot=i===4||i===6;
        art+=rect(n2(x),n2(300-y),n2(w),n2(y),hot?'#c9dcda':pale,ink,1.2);
        if(hot) art+=text(x+w/2,294-y,s,17)+text(x+w/2,324,h.toFixed(2)+' 小时',14,teal);
        else {const [a,b]=at[i];art+=text(a+(i?0:14),b,s,15)+line(a+(i===5?20:i===3?-20:i===1?0:14),b+(i===0||i===2?6:i===1?-14:-4),x+w/2,i===1?302:300-y+4,'#8c8060',.9);}
        x+=w;
    });
    save('pin',720,350,'七道工序。横为所费小时，竖为每小时工价，面积为费用',
        line(66,300,692,300,ink,2)+line(66,300,66,22,ink,2)+art+[0,3,6,9].map(v=>line(60,300-v*H,66,300-v*H)+text(50,305-v*H,v,14)).join('')+text(70,16,'每小时工价（便士）',14,ink,left)+text(682,344,'小时',14,ink,right));
    save('sections',700,350,'普罗尼的三组人',
        path('M350 20L425 110H275Z',ink,2,'#d7e5e2')+path('M269 118H431L506 208H194Z',ink,2,pale)+path('M187 216H513L600 324H100Z',ink,2,'#e8c8a7')
        +text(350,92,'第一组',17)+text(350,158,'第二组',18)+text(350,186,'七八人',15)+text(350,262,'第三组',20)+text(350,294,'六十到八十人',16)
        +text(446,64,'五六人　选公式',16,ink,left)+text(526,166,'把公式化成数',16,ink,left)+text(610,268,'只做',16,ink,left)+text(610,292,'加减',16,ink,left)
        +rect(20,240,82,54,'#fffdf4',red,2,5)+text(61,264,'差分机',17,red)+text(61,284,'接手',15,red)+arrow(102,267,140,267,red,2.2));
}

function bridgewater() {
    const save=volume('bridgewater');
    // y⁴ − 4y² + 4 = h(x), where h is a quartic with two maxima. Only its constant changes.
    const zeros=[-2.1,-1.25,1.5], k=.62;
    const dq=x=>-k*zeros.reduce((p,z)=>p*(x-z),1);
    const [e1,e2,e3]=[zeros[0]+zeros[1]+zeros[2],zeros[0]*zeros[1]+zeros[0]*zeros[2]+zeros[1]*zeros[2],zeros[0]*zeros[1]*zeros[2]];
    const q=x=>-k*(x**4/4-e1*x**3/3+e2*x*x/2-e3*x);
    const root=(f,a,b)=>{for(let i=0;i<70;i++){const m=(a+b)/2;f(a)*f(m)<=0?b=m:a=m;}return (a+b)/2;};
    const crit=zeros;
    const [ql,qv,qr]=crit.map(q); assert(ql>qv&&qr>ql);
    const cases=[-qv+.35,-qv+.01,(-ql-qv)/2,-ql];
    assert(qr-ql>4);
    const sx=27, sy=44;
    // Drop points that lie within .05 of the chord joining their neighbours.
    const thin=p=>{
        if(p.length<3) return p;
        const [a,b]=[p[0],p.at(-1)], d=Math.hypot(b[0]-a[0],b[1]-a[1]);
        const off=p.map(q=>d<1e-9?Math.hypot(q[0]-a[0],q[1]-a[1]):Math.abs((b[0]-a[0])*(a[1]-q[1])-(a[0]-q[0])*(b[1]-a[1]))/d), k=off.indexOf(Math.max(...off));
        return off[k]<.05?[a,b]:[...thin(p.slice(0,k+1)).slice(0,-1),...thin(p.slice(k))];
    };
    const drawing=(c,i)=>{
        const h=x=>q(x)+c, roots=[]; let art='';
        for(let x=-4;x<4;x+=.01) if(h(x)*h(x+.01)<0) roots.push(root(h,x,x+.01));
        for(let j=0;j+1<roots.length;j+=2) {
            const [l,r]=[roots[j],roots[j+1]], xs=sample(2400,t=>l+(r-l)*(1-Math.cos(Math.PI*t))/2);
            const out=x=>Math.sqrt(2+Math.sqrt(Math.max(0,h(x)))), inner=x=>Math.sqrt(Math.max(0,2-Math.sqrt(Math.max(0,h(x)))));
            [1,-1].forEach(s=>{
                art+=path(curve(thin(xs.map(x=>[x*sx,-s*out(x)*sy]))),teal,2.6);
                let run=[];
                xs.forEach((x,m)=>{ if(h(x)<=4){ if(!run.length&&m) run.push([x*sx,0]); run.push([x*sx,-s*inner(x)*sy]); } if((h(x)>4||m===xs.length-1)&&run.length){if(h(x)>4) run.push([x*sx,0]); art+=path(curve(thin(run)),teal,2.6);run=[];} });
            });
        }
        if(i===3) art+=[-1,1].map(s=>dot(n2(crit[0]*sx),n2(-s*Math.SQRT2*sy),4,red)+text(n2(crit[0]*sx-16),n2(-s*Math.SQRT2*sy+6),s>0?'P':'Q',18,red,it)).join('');
        return art+text(0,150,'图'+'一二三四'[i],16);
    };
    save('curves',760,330,'只改一个常数，曲线从相连变到分离，再缩成两点',cases.map((c,i)=>group(110+i*184,150,drawing(c,i),0,1)).join(''));
    const rings=(x,y,n,color,w=1.7)=>repeat(n,i=>circle(x,y,24+i*28,'none',color,n2(w-i*.09)));
    save('ripples',720,330,'两组圆圈彼此穿过，碰到岸边又折回来',
        `<clipPath id="pond"><rect x="16" y="16" width="620" height="298"/></clipPath><g clip-path="url(#pond)">`+rect(16,16,620,298,'#dfeaea','none')+rings(230,120,10,teal)+rings(410,215,9,'#8a5a34')
        +repeat(5,i=>circle(862,215,24+(i+8.2)*28,'none','#8a5a34',1).replace('/>',' stroke-dasharray="3 5"/>'))+dot(230,120,6)+dot(410,215,6)+'</g>'+rect(16,16,620,298,'none',ink,1.6)+rect(636,16,68,298,'#d5bd8c',ink,1.6)+text(670,172,'岸',22));
}

function carroll() {
    const save=volume('carroll');
    const board=(s=100,inner=.52)=>rect(-s,-s,2*s,2*s,'#fffdf4',ink,2.2)+line(-s,0,s,0,ink,1.8)+line(0,-s,0,s,ink,1.8)+(inner?rect(-s*inner,-s*inner,2*s*inner,2*s*inner,'none',ink,2):'');
    const mark=(x,y,s,r=13)=>circle(x,y,r,s==='I'?'#c8553f':'#9aa5a3',ink,1.4)+text(x,y+r*.42,s,r*1.25,'#fff',bold);
    const S='′', labels=(s,f=17)=>text(-s+14,-s-9,'x',f,teal,it)+text(-s+14,s+20,'x'+S,f,teal,it)+text(-s-14,-s+22,'y',f,teal,it)+text(s+16,-s+22,'y'+S,f,teal,it);
    save('table',480,330,'书按新旧和国别分成四格',group(240,168,board(130,0)
        +[[-65,-65,'旧英国书','xy'],[65,-65,'旧外国书','xy′'],[-65,65,'新英国书','x′y'],[65,65,'新外国书','x′y′']].map(([x,y,a,b])=>text(x,y-2,a,20)+text(x,y+28,b,18,teal,it)).join(''))
        +text(74,108,'旧',18)+text(74,238,'新',18)+text(175,28,'英国',17)+text(305,28,'外国',17));
    const small=(x,art,cap)=>group(x,108,board(66,0)+art+text(0,100,cap,17)+text(-82,-28,'x',16,teal,it)+text(-82,38,'x′',16,teal,it)+text(-33,-74,'y',16,teal,it)+text(33,-74,'y′',16,teal,it));
    save('props',760,232,'四种基本说法的摆法',small(108,mark(-33,-33,'I'),'有的 x 是 y')+small(292,mark(-33,-33,'O'),'没有 x 是 y')+small(476,mark(-33,-33,'I')+mark(33,-33,'O'),'凡 x 都是 y')+small(660,mark(0,-33,'I'),'有 x 存在'));
    const c8=[['x','y',-1,-1],['x','y′',1,-1],['x′','y',-1,1],['x′','y′',1,1]];
    save('three',620,310,'两字图加一个内框，变成三字图',
        group(150,155,board(110,0)+c8.map(([a,b,x,y])=>text(x*55,y*55+6,a+b,19,ink,it)).join(''))+text(310,162,'→',30)
        +group(470,155,board(110)+c8.map(([a,b,x,y])=>text(x*29,y*27+6,a+b+'m',15,red,it)+text(x*66,y*87+6,a+b+'m′',15,ink,it)).join('')));
    const tri=(x,marks)=>group(x,150,board(105)+marks), bi=(x,marks)=>group(x,150,board(62,0)+marks);
    const o=80,i=29;
    const pair=(name,title,a,b)=>save(name,620,300,title,tri(180,a)+text(362,158,'→',30)+bi(490,b)+text(180,284,'三字图',16)+text(490,242,'两字图',16));
    pair('sons','三字图上摆好前提，再把结论搬到两字图',mark(-o,-o,'O')+mark(o,-o,'O')+mark(i,-i,'O')+mark(i,i,'O')+mark(-i,0,'I'),mark(31,-31,'O'));
    pair('cats','红子只能进内框左上那一格',mark(-i,i,'O')+mark(i,i,'O')+mark(-i,-i,'I'),mark(-31,-31,'I'));
    save('prisoners',420,300,'两枚红子都坐在隔墙上，没有结论',group(210,150,board(105)+mark(-o,-o,'O')+mark(o,-o,'O')+mark(0,-i,'I')+mark(-i,0,'I')));
    const ring=(x,y,r,c,s,tx,ty)=>circle(x,y,r,c+'22',c,2.4)+text(tx,ty,s,20,c,it);
    save('euler',760,210,'欧拉的四种图',[
        [ring(0,0,62,teal,'y',0,-38)+ring(0,14,30,red,'x',0,20),'凡 x 都是 y'],
        [ring(0,0,62,red,'x',0,-38)+ring(0,14,30,teal,'y',0,20),'凡 y 都是 x'],
        [ring(-42,0,38,red,'x',-42,7)+ring(42,0,38,teal,'y',42,7),'没有 x 是 y'],
        [ring(-26,0,48,red,'x',-48,7)+ring(26,0,48,teal,'y',48,7),'有的 x 是 y']].map(([a,s],k)=>group(105+k*184,88,a+text(0,100,s,16))).join(''));
    const lens='M0 -44.6A52 52 0 0 1 0 44.6A52 52 0 0 1 0 -44.6Z';
    const crescent='M0 -44.6A52 52 0 1 0 0 44.6A52 52 0 0 1 0 -44.6Z';
    save('venn',640,210,'维恩的三幅两圆图',[['+','',''],['',lens,''],['+',crescent,'']].map(([p,s],k)=>group(120+k*200,92,
        (s?path(s,'none',0,shade):'')+circle(-26.8,0,52,'none',ink,2)+circle(26.8,0,52,'none',ink,2)+text(-58,-46,'x',19,teal,it)+text(58,-46,'y',19,teal,it)+(p?text(0,10,p,30,red,bold):'')+text(0,96,['有的 x 是 y','没有 x 是 y','凡 x 都是 y'][k],16))).join(''));
    const b=(n,s=58)=>{
        let a=rect(-s,-s,2*s,2*s,'#fffdf4',ink,1.8)+line(-s,0,s,0,ink,1.2)+line(0,-s,0,s,ink,1.2);
        if(n===3) a+=rect(-s*.55,-s*.55,1.1*s,1.1*s,'none',ink,1.4);
        if(n>=4) a+=rect(-s*.55,-s*.8,1.1*s,1.6*s,'none',teal,1.6)+rect(-s*.8,-s*.55,1.6*s,1.1*s,'none',red,1.6);
        if(n>=5) a+=[-1,1].flatMap(x=>[-1,1].flatMap(y=>[[.27,.27],[.27,.67],[.67,.27],[.9,.9]].map(([u,v])=>{const h=u===.9?.1:.115;return n===5?line((x*u-h)*s,(y*v+h)*s,(x*u+h)*s,(y*v-h)*s,'#8a5a34',1.2):line((x*u-h)*s,(y*v)*s,(x*u+h)*s,(y*v)*s,'#8a5a34',1.1)+line(x*u*s,(y*v-h)*s,x*u*s,(y*v+h)*s,'#8a5a34',1.1);}))).join('');
        return a;
    };
    save('family',760,190,'从四格到六十四格',[2,3,4,5,6].map((n,k)=>group(82+k*149,82,b(n)+text(0,88,2**n+' 格',17))).join(''));
}

leibniz(); labour(); bridgewater(); jevons(); marquand(); hollerith(); carroll(); ludgate(); ludgate(true);
