/* ============ الشيت: كل الأسئلة في صفحة واحدة، تصحيح في الآخر، وشرح لأي سؤال ============ */
const SN=10; // عدد أسئلة الشيت
const SX={en:{sheet:'Worksheet',mix:'Give me a worksheet',mixP:`${SN} questions from all the lessons. Write your answers, then press Correct.`,mid:'Midterm revision',fin:'Final revision',one:'Choose one lesson',ex:'Explain',hide:'Close',idea:'The idea',steps:'Show me the solution, step by step',stepsM:'It will count as solved with help, and it will come back later.',ch:'Show choices',cor:'Correct my worksheet',write:'Write your answer',ways:'Write it in your own words',yours:'You wrote',ans:'Correct answer',model:'Model answer',miss:'Missing idea',have:'Your answer has the main ideas.',part:'Good start. Part of the idea is missing.',doubt:'I am not sure about this one. Compare it with the model answer.',same:'I wrote the same meaning',help:'Solved with help',ok:'Correct',no:'Not yet',half:'Half',none:'Not answered',again:'More questions on my mistakes',nw:'New worksheet',back:'Back to the revision',nextS:'Next worksheet',solved:'Solved example',read:'1. Read it quickly',readP:'The main ideas of every lesson, in one place.',solve:'2. Solve',solveP:(q,s)=>`${q} chosen questions in ${s} worksheets.`,sh:n=>'Worksheet '+n,start:'Start',cont:'Continue',fixT:'3. My mistakes',fixP:n=>`${n} questions you got wrong before.`,fixB:'Solve them again',fixN:'No mistakes yet. They will appear here after you solve.',newSet:'Choose new questions',nl:n=>n+' lessons',tot:(a,b)=>`${a} of ${b}`,wh:n=>`${n} with help`,left:n=>`${n} question${n>1?'s are':' is'} empty. Correct it now?`,all:'You solved this set',min:'min'},
ar:{sheet:'ورقة أسئلة',mix:'أعطني ورقة أسئلة',mixP:`${SN} أسئلة من كل الدروس. اكتب إجاباتك ثم اضغط: صحّح.`,mid:'مراجعة نصف الفصل',fin:'المراجعة النهائية',one:'اختر درسًا واحدًا',ex:'اشرح لي',hide:'إغلاق',idea:'الفكرة',steps:'أرني الحل خطوة خطوة',stepsM:'سيُحسب السؤال محلولًا بمساعدة، وسيعود إليك لاحقًا.',ch:'أظهر الاختيارات',cor:'صحّح ورقتي',write:'اكتب إجابتك',ways:'اكتبها بأسلوبك',yours:'كتبتَ',ans:'الإجابة الصحيحة',model:'الإجابة النموذجية',miss:'فكرة ناقصة',have:'إجابتك فيها الأفكار الأساسية.',part:'بداية جيدة، وينقصها جزء من الفكرة.',doubt:'لستُ متأكدًا من هذه الإجابة. قارنها بالإجابة النموذجية.',same:'كتبتُ المعنى نفسه',help:'محلول بمساعدة',ok:'صحيحة',no:'ليس بعد',half:'نصف الدرجة',none:'لا توجد إجابة',again:'أسئلة أخرى على أخطائي',nw:'ورقة جديدة',back:'العودة إلى المراجعة',nextS:'الورقة التالية',solved:'مثال محلول',read:'1. اقرأ سريعًا',readP:'أهم أفكار الدروس كلها في مكان واحد.',solve:'2. حُلّ',solveP:(q,s)=>`${q} سؤالًا مختارًا في ${s} أوراق.`,sh:n=>'الورقة '+n,start:'ابدأ',cont:'أكمل',fixT:'3. أخطائي',fixP:n=>`عدد الأسئلة التي أخطأتَ فيها من قبل: ${n}`,fixB:'حُلّها مرة أخرى',fixN:'لا توجد أخطاء بعد. ستظهر هنا بعد أن تحل.',newSet:'اختر أسئلة جديدة',nl:n=>'الدروس: '+n,tot:(a,b)=>`${a} من ${b}`,wh:n=>`بمساعدة: ${n}`,left:n=>`عدد الأسئلة الفارغة: ${n}. هل تريد التصحيح الآن؟`,all:'حللتَ هذه المجموعة',min:'د'}};
const big=()=>me.g>=5;

/* ---- أمثلة محلولة لدروس الرياضيات ---- */
const HOW={'Ratio and proportion':['Share 60 pounds in the ratio 2 : 3.','Add the parts: `2 + 3 = 5` parts.','One part: `60 ÷ 5 = 12`.','Multiply: `2 × 12 = 24` and `3 × 12 = 36`.','Check: `24 + 36 = 60`.'],
'Scale drawing':['A road is 3 km. It is 6 cm on the map. Find the scale.','Use the same unit: `3 km = 300,000 cm`.','Scale = drawing ÷ real = `6 ÷ 300,000`.','Simplify: `1 : 50,000`.'],
'Percentage applications':['A shirt costs 200 pounds. The discount is 20%. What do you pay?','You pay `100% − 20% = 80%`.','`80 ÷ 100 × 200 = 160` pounds.','Check: the discount is 40, and `200 − 40 = 160`.'],
'Sets':['X = {1, 2, 3} and Y = {2, 3, 4}.','**Intersection** (in both): `{2, 3}`.','**Union** (in either, no repeats): `{1, 2, 3, 4}`.','**X − Y** (in X but not in Y): `{1}`.'],
'Integers and operations':['Find `−3 + 5 × (−2)`.','Multiply first: `5 × (−2) = −10`. Different signs give a negative.','Then add: `−3 + (−10) = −13`.'],
'Algebraic terms and expressions':['Simplify `3x + 2y + 5x − y`.','Collect like terms: `3x + 5x` and `2y − y`.','Add the numbers in front: `8x` and `y`.','The answer is `8x + y`.'],
'Solving equations':['Solve `2x + 3 = 11`.','Subtract 3 from both sides: `2x = 8`.','Divide both sides by 2: `x = 4`.','Check: `2 × 4 + 3 = 11`.'],
'Angles and parallel lines':['Two parallel lines are cut by a third line. One angle is 70°.','Its corresponding angle is equal: 70°.','Its alternate angle is equal: 70°.','The interior angle on the same side: `180 − 70 = 110°`.'],
'Triangles':['Two angles of a triangle are 50° and 60°. Find the third.','The three angles add up to 180°.','Add the two you know: `50 + 60 = 110`.','Subtract: `180 − 110 = 70°`.'],
'Quadrilaterals and polygons':['One angle of a parallelogram is 65°. Find the others.','The opposite angle is equal: 65°.','The next angle: `180 − 65 = 115°`.','The angles are 65°, 115°, 65°, 115°.'],
'Coordinate plane':['Find the midpoint of A(2, 3) and B(6, 9).','x: `(2 + 6) ÷ 2 = 4`.','y: `(3 + 9) ÷ 2 = 6`.','The midpoint is (4, 6).'],
'Mean, median, mode and charts':['Values: 7, 3, 9, 3, 8.','Put them in order: 3, 3, 7, 8, 9.','**Mean**: `30 ÷ 5 = 6`. **Median** (the middle): 7.','**Mode** (the most repeated): 3. **Range**: `9 − 3 = 6`.']};
/* ---- إزاي تقرا الشكل ---- */
const sl='**Stem = tens, leaf = ones.** So stem 3 with leaf 8 means 38.';
const FHOW={stem1:[sl,'All the values: 9, 10, 12, 12, 13, 13, 14, 15, 16, 16, 20, 21, 21, 25, 27, 28, 29, 31, 32, 33.'],stem2:[sl,'All the values: 7, 8, 9, 10, 12, 12, 12, 13, 14, 15, 20, 21, 21, 25, 27.'],stem3:[sl,'All the values: 38, 39, 41, 42, 42, 42, 45, 46, 50, 53, 54.'],mass:['**Frequency** means how many times the value is repeated.'],drinks:['First find the total: `150 + 350 + 100 = 600`.'],pie:['The whole circle is 100%, which is 360°.']};

/* ---- التصحيح بالمعنى: كل إجابة مقالية لها أفكار لازمة. [جزء من السؤال، أفكار، ممنوع] ---- */
const nq='(?:not|n\'t|never)';
const RB=[
['electrically neutral',[['protons (positive)',/proton|positive/],['electrons (negative)',/electron|negative/],['their numbers are equal',/equal|same|as many/]],/(?:not|n't) (?:be )?(?:equal|the same)|\bmore\b|\bless\b|fewer/],
['concentrated in its nucleus',[['the electrons',/electron/],['their mass is very small',/negligib|small|tiny|light|less|neglect|ignor|almost (?:no|zero)/]]],
['Energy level (L)',[['the rule 2n²',/2 ?\(?n\)? ?(?:²|\^? ?2|squared)|2 ?[x×*] ?\(?2\)? ?(?:²|\^ ?2)|2 ?[x×*] ?4/],['L is level number 2',/n ?= ?2|second|(?:number|level) 2|2 ?[x×*] ?\(?2|2 ?[x×*] ?4/]]],
['different atomic masses',[['the neutrons',/neutron/],['their number is different',/differ|vary|vari|not (?:the )?same|n't (?:the )?same|more|isotop/]]],
['inert gases is zero',[['the outermost energy level',/outer|last|valence/],['it is completely full',/full|fill|complete|satur|(?:8|eight) elec|stable/]],/(?:not|n't) (?:completely )?(?:full|fill|complete|satur)/],
['halogen',[['the outermost energy level',/outer|last|valence/],['7 electrons',/\b7\b|seven/]]],
['alkaline earth',[['the outermost energy level',/outer|last|valence/],['2 electrons',/\b2\b|two/]]],
['Seawater',[['we can\'t tell apart',/(?:can ?not|can't|cant|unable|hard|impossible|n't|not).*(?:distinguish|see|tell|separate|differentiate|identif|notice)|indistinguish|uniform|same (?:all|every)|looks? (?:like )?(?:one|the same)/],['its components (salt and water)',/component|part|salt|substance|material|them|content|one|same/]]],
['Wood floats',[['the density',/dens/],['wood is less dense than water',/wood(?:(?!iron).)*(?:less|light|low|small)/],['iron is denser than water',/iron(?:(?!wood).)*(?:more|great|high|heav|larg|bigger|denser)/]]],
['Iron filings',[['iron is attracted to a magnet',/iron.*magnet|magnet.*iron|(?:they|it).*magnet/],['flour is not',/flour(?:(?!iron).)*(?:not|n't)|only (?:the )?iron|(?:not|n't).*flour/]]],
['Helium',[['its density is less than air',/less dens|lower? dens|light|dens.*(?:less|low|small)/],['it does not burn',/(?:not|n't|non|\bin|never).{0,12}(?:flam|burn|explo|fire|react)|safe|inert|noble/]]],
['metal loses an electron',[['protons',/proton|positive (?:charge|part)/],['electrons',/electron/],['protons become more',/more|great|exceed|larg|higher|less|fewer/]],/electrons? (?:is |are |become |becomes )?(?:more|greater)|more electrons|(?:less|fewer) protons/],
['sodium chloride is ionic',[['attraction (or electron transfer)',/attract|force|transfer|los|gain|give/],['a positive ion',/positive|na ?\+|cation|sodium/],['a negative ion',/negative|cl ?-|anion|chlor/]]],
['oxygen molecule is double',[['sharing',/shar/],['two electrons from each atom',/\b2\b|two|pair/]]],
['glass rod',[['glass loses',/los|give|transfer|leave|move/],['electrons',/electron/]],/silk (?:loses|gives)|glass gains/],
['Iron is a magnetic',[['it is attracted',/attract|pull|stick/],['to the magnet',/magnet/]],/(?:not|n't) attract/],
['Satellites',[['gravity (attraction)',/gravit|attract|pull/],['the Earth',/earth|planet|gravit/]]],
['field forces',[['electrostatic force',/electr/],['gravitational force',/gravit/]]],
['Bacteria differ',[['bacteria are prokaryotes',/bacteria(?:(?!euglena).)*(?:prokary|no (?:true |real )?nucle|without|(?:not|n't) have)/],['Euglena is a eukaryote',/euglena(?:(?!bacteria).)*(?:eukary|nucle)/]]],
['stem cells',[['a single cell',/single|one cell|unicell/],['not specialized, it does everything',/unspeciali|(?:not|n't|no) speciali|(?:all|every).*(?:process|function|activit|job|thing)/]]],
['organisms are classified',[['to make it easier',/eas|simpl|facilit|help/],['studying and identifying them',/stud|identif|know|recogni|learn/]]],
['Green algae',[['they make their own food',/(?:make|produc|manufactur|prepar).*food|own food/],['photosynthesis',/photosynth|sunlight|light|chloroph/]],/(?:not|n't) (?:make|produce)/],
['Rabbits',[['they depend on',/depend|eat|feed|rely|get/],['other organisms',/plant|organism|other|living|producer|grass/]]],
['shadow length at noon',[['the Sun',/sun/],['it is at its highest',/high|max|overhead|top|above/]],/lowest|minimum height/],
['four seasons',[['the Earth goes around the Sun',/revol|around the sun|orbit/],['its axis is tilted',/tilt|inclin|slant/]]],
['new moon phase',[['the side facing the Earth',/fac|toward|near side|our side|side/],['it is dark',/dark|not (?:lit|illumin)|no light|unlit|n't (?:lit|reflect|illumin)/]]],
['every full moon',[['the Moon\'s orbit',/orbit|path|plane/],['it is tilted (5 degrees)',/tilt|inclin|\b5\b|angle|slant/]]],
['Shadow is formed',[['an opaque object',/opaque|object|body/],['it blocks the light',/block|path|stop|prevent|way|front|pass/],['light',/light|ray/]]],
['عرّف علم النحو',[['قواعد وضبط',/قواعد|قانون|ضبط/],['أواخر الكلمات',/اواخر|اخر|نهاي/],['الإعراب والبناء',/اعراب|بناء|معرب|مبني/]]],
['سبب وضع علم النحو',[['ظهور اللحن (الخطأ)',/لحن|خطا|اخطاء/],['الاختلاط بالأعاجم',/اعاجم|عجم|اختلاط|غير العرب/],['الخوف على القرآن والسنة',/قران|قرءان|سنه/]]],
['عرّف التنوين',[['نون ساكنة',/نون/],['تُنطق ولا تُكتب',/لفظ|تنطق|ننطق|نسمع|لا تكتب|لا نكتب/],['يدخل على الأسماء',/اسم|اسماء/]]],
['(الأمانة) اسم مظهر',[['دل على معناه',/معن|دل/],['بغير واسطة',/واسط|بنفسه|وحده|بدون|من غير|بلا/]]],
['ما أنواع الإعراب',[['الرفع والضمة',/رفع.*ضم|ضم.*رفع/],['النصب والفتحة',/نصب.*فتح|فتح.*نصب/],['الجر والكسرة',/جر.*كسر|كسر.*جر/],['الجزم والسكون',/جزم.*سكون|سكون.*جزم/]]],
['إعراب (فو)',[['خالية من الميم',/ميم/]]],
['شروط إعراب الأسماء الستة',[['مفردة',/مفرد/],['مكبرة',/مكبر|غير مصغر|ليست مصغر/],['مضافة',/مضاف|اضاف/],['لغير ياء المتكلم',/ياء/],['ذو بمعنى صاحب',/صاحب/],['فو بلا ميم',/ميم/]]],
['المعتل الآخر بالياء',[['الفتحة',/فتح/],['في حالة النصب',/نصب|منصوب/]]]];
const SW=new Set('because the and are was were that this with from its their than have has which when they them there into also only very more some لان انه انها التي الذي على الى هذا هذه وهو وهي كان من في عن او ثم'.split(' '));
const stemW=w=>w.replace(/^(?:ال|وال|بال|لل|و)(?=.{3})/,'').replace(/(?:ing|ed|es|s|ly)$/,'');
function meaning(q,t){const n=norm(t);if(!n)return{r:0,miss:[]};const R=RB.find(x=>q.q.includes(x[0]));let hit,miss,tot;
 if(R&&!q.a2){const bad=R[2]&&R[2].test(n);hit=bad?0:R[1].filter(x=>x[1].test(n)).length;tot=R[1].length;miss=R[1].filter(x=>bad||!x[1].test(n)).map(x=>x[0])}
 else{const W=x=>[...new Set(norm(x).split(/[^a-z0-9\u0621-\u064a]+/).filter(w=>w.length>2&&!SW.has(w)).map(stemW))],k=W(q.a),h=W(t);const f=k.filter(w=>h.some(y=>y===w||(w.length>4&&lev(w,y)<=1)));tot=k.length||1;hit=f.length;miss=[];if(hit/tot>=.6)hit=tot}
 return{r:hit>=tot?2:hit/tot>=.5?1:0,miss,doubt:hit<tot&&n.length>8}}

/* ---- شكل السؤال في الشيت: الكتابة أولًا ---- */
const bare=x=>norm(x).replace(/ ?(cm|mm|km|kg|m|pounds?|le)$/,''),canType=q=>q.k==='m'&&!isNaN(num(bare(q.o[q.a])))&&!/which|following|nearest|closest|best|except|ما يلي|الآتي/i.test(q.q)&&!q.o.some(x=>/all|both|none|كل|لا شيء/i.test(x));
function sv(q){if(sess.ch[q.id])return q.k==='w'?view(q):q;if(q.k==='w')return{...q,k:'f'};if(canType(q))return{...q,k:'f',a:[q.o[q.a],bare(q.o[q.a])]};return q}

/* ---- اختيار الأسئلة: من كل الدروس، واللي غلط فيه أو ماشافوش الأول ---- */
function pickSet(L,n,only){const p=prog(me.id),sc=q=>{const e=p['q:'+q.id];return(!e?1:e.b===0?0:e.b===1?.8:2.5+e.b)*10+Math.random()*7-(q.v===2?2:0)};
 const by=L.map(l=>qsOf(l.id).filter(q=>!only||only(q)).map(q=>[sc(q),q]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])).filter(x=>x.length),all=by.flat(),out=[],has=new Set,add=q=>{if(q&&!has.has(q.id)&&out.length<n){has.add(q.id);out.push(q);return 1}};
 const S=all.filter(q=>q.k==='s'),ns=big()?Math.min(S.length,Math.max(L.length>1?1:0,Math.round(n*.2))):0;S.map(q=>[sc(q),q]).sort((a,b)=>a[0]-b[0]).slice(0,ns).forEach(x=>add(x[1]));
 const G=shuf(by.map(x=>x.filter(q=>q.k!=='s')));for(let go=1;go&&out.length<n;){go=0;for(const g of G){while(g.length){if(add(g.shift())){go=1;break}}}}
 return out}
const byLv=a=>[...a].sort((x,y)=>x.v-y.v);
function sheetStart(o){sess=null;LS.del('cur_'+me.id);if(!o.qs.length)return toast(TL(langOf(o)).noQ);start({mode:'sheet',help:{},ch:{},...o,qs:byLv(o.qs)})}

/* ---- نطاق المراجعة ---- */
const midN=s=>{const ls=lessons(s),v=DB.get('extra')['m:'+s]?.n;if(v)return Math.min(v,ls.length);const U=[...units(ls).values()];return U.slice(0,Math.ceil(U.length/2)).flat().length};
const scope=(s,k)=>k==='m'?lessons(s).slice(0,midN(s)):lessons(s);
const wrongs=L=>{const p=prog(me.id);return L.flatMap(l=>qsOf(l.id)).filter(q=>{const e=p['q:'+q.id];return e&&e.w>0&&e.b<2})};
const RS={m:20,f:30};
const plan=(s,k)=>{const L=scope(s,k),e=prog(me.id)['r:'+s+k];if(e?.ids){const q=e.ids.map(i=>C.Q.get(i)).filter(q=>q&&L.some(l=>l.id===q.l));if(q.length)return{qs:q,d:e.d||{},n:e.n||SN}}return newPlan(s,k)};
function newPlan(s,k){const n=big()?SN:8,t=big()?RS[k]:k==='m'?16:24,q=pickSet(scope(s,k),t),m=Math.max(1,Math.ceil(q.length/n)),b=[...Array(m)].map(()=>[]);byLv(q).forEach((x,i)=>b[i%m].push(x));const o=b.flat();DB.put('p_'+me.id,'r:'+s+k,{ids:o.map(x=>x.id),d:{},n:b[0].length});return{qs:o,d:{},n:b[0].length}}
const chunks=P=>{const o=[];for(let i=0;i<P.qs.length;i+=P.n)o.push(P.qs.slice(i,i+P.n));return o};
const notesHtml=l=>`<ul class="notes">${l.notes.map(x=>`<li dir="${dirOf(x)}">${rich(x)}</li>`).join('')}</ul>${howHtml(l)}`;
const howHtml=l=>{const h=l.s==='g7-math'&&HOW[l.t];return h?`<div class="how" dir="ltr"><b>${SX.en.solved}: ${rich(h[0])}</b><ol>${h.slice(1).map(x=>`<li>${rich(x)}</li>`).join('')}</ol></div>`:''};
function runPart(s,k,i){const P=plan(s,k),c=chunks(P)[i];if(!c)return;const X=SX[C.S.get(s).lang==='en'?'en':'ar'],t=(k==='m'?X.mid:X.fin)+' · '+X.sh(i+1);if(big())return sheetStart({title:t,qs:c,s,rv:k,part:i});sess=null;start({mode:'practice',title:t,qs:c,fixed:1,s,rv:k,part:i})}
function revision(h){const[,s,k]=h.match(/^r-(.+)-([mf])$/)||[],S=C.S.get(s);if(!S||S.g!=me.g)return go('home');const X=SX[S.lang==='en'?'en':'ar'],L=scope(s,k),P=plan(s,k),K=chunks(P),W=wrongs(L),cur=LS.get('cur_'+me.id),all=K.every((_,i)=>P.d[i]);
 shell(k==='m'?X.mid:X.fin,`<div class="q" style="gap:26px"><section class="hero"><h1>${k==='m'?X.mid:X.fin}</h1><p><bdi>${esc(nm(S))}</bdi> · ${X.nl(L.length)}</p></section>
 <section class="card g"><h2>${X.read}</h2><p class="m">${X.readP}</p>${L.map(l=>`<details><summary><span dir="auto">${esc(lt(l))}</span></summary><div class="g" style="padding-bottom:12px">${notesHtml(l)}</div></details>`).join('')}</section>
 <section class="card g"><h2>${X.solve}</h2><p class="m">${X.solveP(P.qs.length,K.length)}</p>${K.map((c,i)=>{const on=cur?.mode==='sheet'&&cur.s===s&&cur.rv===k&&cur.part===i;return`<div class="row sp prt"><b>${X.sh(i+1)}${P.d[i]?` · ${esc(X.tot(P.d[i][0],P.d[i][1]))}`:''}</b><button data-pt="${i}" class="${!P.d[i]&&(on||K.findIndex((_,j)=>!P.d[j])===i)?'p':''}">${on?X.cont:P.d[i]?X.nw&&TL(S.lang).test:X.start}</button></div>`}).join('')}${all?`<p>${X.all}</p>`:''}<div class="row"><button class="t" id="np">${X.newSet}</button></div></section>
 <section class="card g"><h2>${X.fixT}</h2>${W.length?`<p class="m">${X.fixP(W.length)}</p><div class="row"><button class="y" id="fx">${X.fixB}</button></div>`:`<p class="m">${X.fixN}</p>`}</section></div>`,'s-'+s,S.lang);
 $$('[data-pt]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pt;if(cur?.mode==='sheet'&&cur.s===s&&cur.rv===k&&cur.part===i)return resume(cur);runPart(s,k,i)});
 $('#np').onclick=()=>{newPlan(s,k);if(cur?.rv===k&&cur.s===s)LS.del('cur_'+me.id);revision(h);toast(X.newSet+' ✓')};
 $('#fx')&&($('#fx').onclick=()=>{const q=shuf(W).slice(0,SN);big()?sheetStart({title:X.fixT.slice(3),qs:q,s,rv:k}):start({mode:'practice',title:X.fixT.slice(3),qs:q,fixed:1,s,rv:k})})}
const resume=cur=>{sess={...cur,qs:cur.ids.map(i=>C.Q.get(i)).filter(Boolean)};go('run')};

/* ---- الشيت نفسه ---- */
function sheet(){const s=sess,lang=langOf(s)||'en',en=lang==='en',X=SX[en?'en':'ar'],T=TL(lang),d=en?'ltr':'rtl',D=s.done,home=s.rv?`r-${s.s}-${s.rv}`:s.l?'l-'+s.l:'s-'+s.s;
 const save=()=>{if(!s.done)LS.set('cur_'+me.id,pack())};
 const inp=q=>{const v=s.ans[q.id],x=sv(q),dis=D?' disabled':'';
  if(x.k==='m')return`<div class="op" dir="${d}">${order(x).map(i=>`<button data-o="${i}" class="${D?(i===x.a?'ok':x.o[i]===v?'no':''):x.o[i]===v?'sel':''}"${dis}>${rich(x.o[i])}</button>`).join('')}</div>`;
  if(x.k==='t')return`<div class="op tf" dir="${d}">${[1,0].map(b=>`<button data-o="${b}" class="${D?(!!b===x.a?'ok':v===!!b?'no':''):v===!!b?'sel':''}"${dis}>${tf(x)[b?0:1]}</button>`).join('')}</div>`;
  if(x.k==='s')return`<textarea data-i rows="3" dir="${d}" aria-label="${X.ways}" placeholder="${X.ways}"${dis}>${esc(v??'')}</textarea>`;
  return`<input data-i dir="${x.k==='o'?d:/[\u0621-\u064a]/.test(x.a[0])?'rtl':'ltr'}" value="${esc(v??'')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${X.write}" placeholder="${X.write}"${dis}>`};
 const words=q=>q.k==='o'?`<p class="m">${order(q).map(i=>esc(q.a[i])).join(' / ')}</p>`:'';
 const steps=q=>{const F=(q.fig&&FHOW[q.fig]||[]),E=(q.e||'').split(/(?<=[.!؟])\s+(?=\S)/).filter(Boolean),A=[...F,...E];return`${A.length>1?`<ol dir="${dirOf(A.join(''))}">${A.map(x=>`<li>${rich(x)}</li>`).join('')}</ol>`:A.length?`<p dir="${dirOf(A[0])}">${rich(A[0])}</p>`:''}`};
 const idea=q=>{const l=C.L.get(q.l),w=new Set(norm(q.q+' '+(q.e||'')).split(/[^a-z0-9\u0621-\u064a]+/).filter(x=>x.length>3).map(stemW)),N=(l.notes||[]).map(x=>[norm(x).split(/[^a-z0-9\u0621-\u064a]+/).filter(y=>w.has(stemW(y))).length,x]).sort((a,b)=>b[0]-a[0]).slice(0,1).map(x=>x[1]);return`${N.length?`<b class="h">${X.idea}</b>${N.map(x=>`<p dir="${dirOf(x)}">${rich(x)}</p>`).join('')}`:''}${(h=>h?`<details><summary>${X.solved}</summary>${h}</details>`:'')(howHtml(l))}`};
 const right=q=>`<p>${q.k==='s'?X.model:X.ans}: <b><bdi dir="${dirOf(ansTxt(q))}">${rich(ansTxt(q))}</bdi></b></p>`;
 const verdict=(q,r)=>{const c=r.r===2?(r.help?'hi':'ok'):r.r===1?'hi':'no',tt=r.help&&r.r===2?X.help:r.r===2?X.ok:r.r===1?X.half:X.no,emp=r.a==null||r.a==='';
  return`<div class="fb ${c}"><b class="h">${tt}</b>${q.k==='s'&&!emp?`<p>${r.r===2?X.have:r.r===1?X.part:X.doubt}</p>${r.miss?.length&&r.r<2?`<p>${X.miss}: <b>${r.miss.map(esc).join(en?', ':'، ')}</b></p>`:''}`:''}${emp?`<p>${X.none}</p>`:''}${r.near?`<p>${esc(r.near)}</p>`:''}${r.r<2||q.k==='s'?right(q):''}${steps(q)}${q.k==='s'&&!emp&&r.r<2&&!r.self?`<div class="row"><button data-same>${X.same}</button></div>`:''}</div>`};
 const res=D&&s.res,sc=D&&score(s);
 shell(s.title,`${D?`<section class="hero" style="margin-bottom:18px"><div class="sc"><b>${X.tot(sc,s.qs.length)}</b>${res.some(r=>r.help&&r.r===2)?`<span>${X.wh(res.filter(r=>r.help&&r.r===2).length)}</span>`:''}</div><h2>${T.msg[sc/s.qs.length>=.9?0:sc/s.qs.length>=.75?1:sc/s.qs.length>=.5?2:3]}</h2><div class="row" id="top"></div></section>`:''}
 <div class="sh">${s.qs.map((q,n)=>{const x=sv(q);return`<article class="card" data-q="${q.id}"><div class="row sp"><b class="qnm">${n+1}</b>${D?'':`<button class="t" data-e aria-expanded="false">${X.ex}</button>`}</div>${qHead(q)}${words(q)}${inp(q)}${!D&&x.k==='f'&&(q.k==='m'||q.k==='w')?`<button class="t ch" data-c>${X.ch}</button>`:''}<div class="xp">${D?verdict(q,res[n]):''}</div></article>`}).join('')}</div>
 ${D?`<div class="row ctr" id="bot" style="margin-top:20px"></div>`:`<div class="bar2"><span id="cnt" class="m"></span><button class="p" id="cor">${X.cor}</button></div>`}`,home,lang);
 $('main').classList.add('wide');
 if(D){const wr=res.filter(r=>r.r<2||r.help),P=s.rv&&s.part!=null?plan(s.s,s.rv):null,nx=P?chunks(P).findIndex((_,i)=>!P.d[i]):-1,B=`${nx>=0?`<button class="p" data-n>${X.nextS}</button>`:''}${wr.length?`<button class="${nx>=0?'':'p'}" data-w>${X.again}</button>`:''}${s.rv?`<button data-go="${home}">${X.back}</button>`:`<button data-nw>${X.nw}</button><button data-go="home">${T.home}</button>`}`;
  for(const e of['#top','#bot'])$(e).innerHTML=B;wire();$$('[data-n]').forEach(b=>b.onclick=()=>runPart(s.s,s.rv,nx));
  $$('[data-nw]').forEach(b=>b.onclick=()=>mixSheet(s.s,s.l));
  $$('[data-w]').forEach(b=>b.onclick=()=>{const L=[...new Set(wr.map(r=>r.q.l))].map(i=>C.L.get(i)),old=new Set(s.qs.map(q=>q.id)),a=pickSet(L,SN-Math.min(4,wr.length),q=>!old.has(q.id));sheetStart({title:X.again,qs:[...shuf(wr).slice(0,SN-a.length).map(r=>r.q),...a],s:s.s||C.L.get(s.qs[0].l).s,rv:s.rv})});
  $$('[data-same]').forEach(b=>b.onclick=()=>{const q=b.closest('[data-q]').dataset.q,r=res.find(x=>x.q.id===q);r.r=2;r.self=1;mark(me.id,r.q,1);log(s);const y=scrollY;sheet();scrollTo(0,y)});return}
 const cnt=()=>{const n=s.qs.filter(q=>s.ans[q.id]!=null&&s.ans[q.id]!=='').length;$('#cnt').textContent=X.tot(n,s.qs.length)};cnt();
 const bind=c=>{const q=C.Q.get(c.dataset.q),x=sv(q),I=$('[data-i]',c),xp=$('.xp',c);
  if(I)I.oninput=()=>{s.ans[q.id]=I.value;save();cnt()};
  $$('[data-o]',c).forEach(b=>b.onclick=()=>{const i=+b.dataset.o;s.ans[q.id]=x.k==='m'?x.o[i]:!!i;$$('[data-o]',c).forEach(z=>z.classList.toggle('sel',z===b));save();cnt()});
  const cb=$('[data-c]',c);if(cb)cb.onclick=()=>{s.ch[q.id]=1;delete s.ans[q.id];const w=document.createElement('div');w.innerHTML=inp(q);I.replaceWith(w.firstElementChild);cb.remove();save();cnt();bind(c)};
  const e=$('[data-e]',c);e.onclick=()=>{const o=e.getAttribute('aria-expanded')==='true';e.setAttribute('aria-expanded',!o);e.textContent=o?X.ex:X.hide;if(o)return xp.innerHTML='';
   const sol=()=>{xp.innerHTML=`<div class="fb hi">${steps(q)}${right(q)}</div>`};if(s.help[q.id])return sol();
   xp.innerHTML=`<div class="fb hi">${idea(q)}<div class="row"><button class="y" data-st>${X.steps}</button></div><p class="m">${X.stepsM}</p></div>`;$('[data-st]',xp).onclick=()=>{s.help[q.id]=1;save();sol()}}};
 $$('[data-q]').forEach(bind);save();
 $('#cor').onclick=()=>{const left=s.qs.filter(q=>s.ans[q.id]==null||s.ans[q.id]==='').length;if(!left)return grade();dlg.dir=d;dlg.onclose=()=>dlg.dir='rtl';dlg.className='';dlg.innerHTML=`<div class="g"><h2>${X.left(left)}</h2><div class="row"><button class="p" id="dn">${T.keep}</button><button id="dy">${X.cor}</button></div></div>`;dlg.showModal();$('#dn').onclick=()=>{dlg.close();const q=s.qs.find(q=>s.ans[q.id]==null||s.ans[q.id]==='');$(`[data-q="${q.id}"]`).scrollIntoView({block:'center'})};$('#dy').onclick=()=>{dlg.close();grade()}}}
const score=s=>s.res.reduce((t,r)=>t+(r.r===2?(r.help||r.self?.5:1):r.r===1?.5:0),0);
/* السجل بيحفظ إجاباته المكتوبة عشان ولي الأمر يشوفها */
function log(s){DB.put('p_'+me.id,s.log,{t:s.title,m:'sheet',sc:score(s),tot:s.qs.length,sec:s.sec,s:s.s||'',wa:s.res.filter(r=>r.q.k==='s'&&r.a).map(r=>({q:r.q.id,a:String(r.a).slice(0,240),r:r.self?3:r.r}))});if(s.rv&&s.part!=null){const k='r:'+s.s+s.rv,e=prog(me.id)[k];if(e)DB.put('p_'+me.id,k,{ids:e.ids,n:e.n,d:{...e.d,[s.part]:[score(s),s.qs.length]}})}}
function grade(){const s=sess;s.res=s.qs.map(q=>{const a=s.ans[q.id],x=sv(q),help=!!s.help[q.id],o={q,a,help};if(q.k==='s')Object.assign(o,meaning(q,a||''));else{const c=a==null||a===''?{ok:false}:check(x,x.k==='m'?x.o.indexOf(a):x.k==='o'?String(a).trim().split(/\s+/):a);o.r=c.ok?2:0;o.near=c.near}mark(me.id,q,o.r===2?(help?1:2):o.r);return o});
 s.sec=Math.min(7200,Math.round((now()-s.t0)/1e3));s.done=1;s.log='t:'+id();LS.del('cur_'+me.id);log(s);sheet()}
function mixSheet(sid,l){const L=l?[C.L.get(l)]:lessons(sid),S=C.S.get(sid||C.L.get(l).s),X=SX[S.lang==='en'?'en':'ar'];sheetStart({title:(l?lt(L[0]):nm(S))+' · '+X.sheet,qs:pickSet(L,SN),...(l?{l,s:S.id}:{s:S.id})})}
