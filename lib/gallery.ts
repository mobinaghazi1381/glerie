// @ts-nocheck
/* eslint-disable */
/* Original imperative gallery logic, unchanged; runs once after the React tree mounts. */
let started = false;
export function initGallery() {
  if (started) return;
  started = true;
const FA=window.__FA===true;
const T=FA?{reply:'پاسخ خود را بنویسید',email:'ایمیل شما (نمایش داده نمی‌شود)',btn:'پاسخ',newr:'جدید',to:'در پاسخ به',rc:['۱٫۲ هزار','۳۱۸','۲۰۴','۹۶'],all:'مشاهده همه',loc:'fa-IR'}
 :{reply:'Post your reply',email:'Your email (not shown publicly)',btn:'Reply',newr:'new',to:'Replying to',rc:['1.2K','318','204','96'],all:'Visit All',loc:'en-US'};
/* ===== DATA: swap images / copy here ===== */
const ARTWORKS = [
  {src:'/assets/img-5b52de0e27.webp',pos:'50% 50%',kicker:'Curated Artwork &<br>Handcrafted Homeware',title:'Lorem Ipsum Dolor',text:'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.',meta:'Lorem ipsum · 78 × 58 cm'},
  {src:'/assets/img-b3df1ad1c9.webp',pos:'50% 30%',kicker:'Oil on canvas<br>Lorem century',title:'Consectetur Elit',text:'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.',meta:'Lorem ipsum · 92 × 66 cm'},
  {src:'/assets/img-9cd3da26fe.webp',pos:'50% 50%',kicker:'Curated Artwork &<br>Handcrafted Homeware',title:'Sed Do Eiusmod',text:'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.',meta:'Lorem ipsum · 70 × 66 cm'},
  {src:'/assets/img-17857a3e96.webp',pos:'50% 35%',kicker:'Lorem school<br>Ipsum century',title:'Tempor Incididunt',text:'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',meta:'Lorem ipsum · 84 × 68 cm'},
  {src:'/assets/img-76e540a0e7.webp',pos:'50% 50%',kicker:'Lorem scene<br>Dolor century',title:'Ut Labore Magna',text:'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur quis autem vel eum iure.',meta:'Lorem ipsum · 60 × 76 cm'},
  {src:'/assets/img-3466719d7e.webp',pos:'50% 40%',kicker:'Detail<br>Lorem study',title:'Quis Nostrud',text:'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias.',meta:'Lorem ipsum · 50 × 88 cm'}
];

const FA_ART=[
 {kicker:'آثار هنری منتخب و<br>صنایع دستی',title:'نور و سکوت',text:'متن نمونه برای معرفی اثر. توضیح واقعی اثر، نام هنرمند و تکنیک را اینجا جایگزین کنید تا بازدیدکننده با آن آشنا شود.',meta:'نمونه · ۷۸ × ۵۸ سانتی‌متر'},
 {kicker:'رنگ روغن روی بوم<br>سده‌ی نمونه',title:'اتاق خالی',text:'متن نمونه برای معرفی اثر. می‌توانید درباره‌ی رنگ‌ها، نور، فضا و داستانی که پشت این تابلو پنهان است بنویسید.',meta:'نمونه · ۹۲ × ۶۶ سانتی‌متر'},
 {kicker:'آثار هنری منتخب و<br>صنایع دستی',title:'بعدازظهر آرام',text:'متن نمونه برای معرفی اثر. این بخش جای توضیح کوتاهی است درباره‌ی موضوع اثر و حال‌وهوایی که در بیننده ایجاد می‌کند.',meta:'نمونه · ۷۰ × ۶۶ سانتی‌متر'},
 {kicker:'مکتب نمونه<br>سده‌ی نمونه',title:'گذر زمان',text:'متن نمونه برای معرفی اثر. اطلاعاتی مثل سال خلق اثر، مکتب هنری و محل نگهداری را می‌توانید در اینجا بیاورید.',meta:'نمونه · ۸۴ × ۶۸ سانتی‌متر'},
 {kicker:'صحنه‌ی نمونه<br>سده‌ی نمونه',title:'سایه‌ی پنجره',text:'متن نمونه برای معرفی اثر. با چند جمله، نگاه بیننده را به جزئیات مهم تابلو و ترکیب‌بندی آن هدایت کنید.',meta:'نمونه · ۶۰ × ۷۶ سانتی‌متر'},
 {kicker:'جزئیات<br>مطالعه‌ی نمونه',title:'نگاهی از نزدیک',text:'متن نمونه برای معرفی اثر. این توضیح را با روایت واقعی اثر، منبع الهام و زمینه‌ی تاریخی آن عوض کنید.',meta:'نمونه · ۵۰ × ۸۸ سانتی‌متر'}
];
if(FA)ARTWORKS.forEach((a,i)=>Object.assign(a,FA_ART[i]));
const N=ARTWORKS.length,pad=n=>String(n).padStart(2,'0'),$=id=>document.getElementById(id);

$('grid').innerHTML=ARTWORKS.map(a=>`<div class="tile"><img src="${a.src}" alt=""></div>`).join('');
$('bg').innerHTML=ARTWORKS.map(a=>`<img src="${a.src}" alt="${a.title}" style="object-position:${a.pos}">`).join('');
$('slides').innerHTML=ARTWORKS.map(a=>`<article class="slide"><div class="kicker">${a.kicker}</div><h2>${a.title}</h2><p>${a.text}</p><div class="meta">${a.meta}</div></article>`).join('');
$('total').textContent=pad(N);
$('story').style.height=(N*100)+'vh';

/* ===== PAINTERS (placeholder names/bios/portraits — replace with real ones) ===== */
const PORTRAITS=["/assets/img-7c0df1e61f.webp", "/assets/img-22614b1725.webp", "/assets/img-7d500a22d8.webp", "/assets/img-c30eb875e8.webp"];
const PAINTERS=[{"name": "Michelangelo", "handle": "@buonarroti", "role": "Italian · 1475–1564", "pos": "50% 25%", "img": 0, "bio": ["Michelangelo di Lodovico Buonarroti Simoni was a sculptor, painter, architect and poet of the High Renaissance, born near Arezzo, Tuscany.", "He carved the David and the Pietà, and between 1508 and 1512 painted the ceiling of the Sistine Chapel, followed by the Last Judgment on its altar wall. He considered himself a sculptor first."], "tweet": "Just finished the ceiling. Four years on my back, paint in my eyes. The Pope asks \"when will it be done?\" Bro, when it is done. 🎨😮‍💨", "date": "10:42 AM · Oct 31, 1512", "rt": "4.1K", "rp": 0, "lk": "21K", "vw": "88K"}, {"name": "Vincent van Gogh", "handle": "@vincent_v", "role": "Dutch · 1853–1890", "pos": "50% 25%", "img": 1, "bio": ["Vincent van Gogh was a Dutch Post-Impressionist who painted around 2,000 works in just over a decade, most of them in his last two years.", "Known for bold colour and energetic brushwork, as in The Starry Night and Sunflowers, he sold very few paintings in his lifetime and became hugely famous after his death."], "tweet": "Painted 3 sunflower canvases this week. Gauguin says \"maybe try another flower.\" No. Sunflowers are the whole personality now. 🌻", "date": "8:15 AM · Aug 21, 1888", "rt": "1.2K", "rp": 0, "lk": "9.6K", "vw": "52K"}, {"name": "Arnold Böcklin", "handle": "@arnold_b", "role": "Swiss · 1827–1901", "pos": "50% 30%", "img": 2, "bio": ["Arnold Böcklin was a Swiss Symbolist painter whose mythological and dreamlike scenes influenced Surrealism and de Chirico.", "His best-known work is Isle of the Dead (1880, in several versions). His Self-Portrait with Death Playing the Fiddle dates from 1872."], "tweet": "Tried to paint my self-portrait in peace today. Death showed up with a violin again and won't stop playing. Rude. At least he's in tune. 💀🎻", "date": "6:30 PM · Mar 3, 1872", "rt": "967", "rp": 0, "lk": "5.3K", "vw": "31K"}, {"name": "John Peter Russell", "handle": "@jpr_painter", "role": "Australian · 1858–1930", "pos": "50% 25%", "img": 3, "bio": ["John Peter Russell was an Australian Impressionist painter who studied in Paris and lived on Belle-Île, Brittany, where he hosted Monet and Rodin.", "His 1886 portrait of his friend Vincent van Gogh is one of the very few made of Van Gogh by another artist during his life."], "tweet": "Painted my friend Vincent today. Told him to hold still. He held a brush instead and stared at me like I owed him money. Great sitter 10/10. 🖌️", "date": "2:05 PM · Jun 12, 1886", "rt": "412", "rp": 0, "lk": "2.8K", "vw": "19K"}];

const FA_PAINT=[
 {name:'میکل‌آنژ',role:'ایتالیایی · ۱۴۷۵–۱۵۶۴',bio:['میکل‌آنژ دی لودوویکو بوئوناروتی سیمونی، مجسمه‌ساز، نقاش، معمار و شاعر دوران رنسانس اوج بود که در نزدیکی آرتسو در توسکانی به دنیا آمد.','او مجسمه‌های داوود و پیتا را تراشید و میان سال‌های ۱۵۰۸ تا ۱۵۱۲ سقف کلیسای سیستین را نقاشی کرد و پس از آن «داوری واپسین» را بر دیوار محراب همان کلیسا آفرید. او خود را پیش از هر چیز مجسمه‌ساز می‌دانست.'],tweet:'همین الان سقف رو تموم کردم. چهار سال پشت‌خوابیده، رنگ تو چشمم. پاپ می‌پرسه «کی تموم می‌شه؟» قربونت، وقتی تموم شد. 🎨😮‍💨',date:'۱۰:۴۲ قبل از ظهر · ۳۱ اکتبر ۱۵۱۲',rt:'۴٫۱ هزار',lk:'۲۱ هزار',vw:'۸۸ هزار'},
 {name:'ونسان ون‌گوگ',role:'هلندی · ۱۸۵۳–۱۸۹۰',bio:['ونسان ون‌گوگ نقاش پساامپرسیونیست هلندی بود که در کمی بیش از یک دهه حدود ۲۰۰۰ اثر خلق کرد که بیشترشان به دو سال آخر عمرش تعلق دارند.','او با رنگ‌های جسور و ضربه‌قلم‌های پرانرژی، مثل «شب پرستاره» و «آفتابگردان‌ها»، شناخته می‌شود. در زمان حیاتش آثار بسیار کمی فروخت و پس از مرگش به شهرتی عظیم رسید.'],tweet:'این هفته سه بوم آفتابگردان کشیدم. گوگن می‌گه «یه گل دیگه امتحان کن.» نه عزیزم. آفتابگردون الان تمام شخصیتمه. 🌻',date:'۸:۱۵ صبح · ۲۱ اوت ۱۸۸۸',rt:'۱٫۲ هزار',lk:'۹٫۶ هزار',vw:'۵۲ هزار'},
 {name:'آرنولد بوکلین',role:'سوئیسی · ۱۸۲۷–۱۹۰۱',bio:['آرنولد بوکلین نقاش سمبولیست سوئیسی بود که صحنه‌های اسطوره‌ای و رؤیاگونه‌اش بر سورئالیسم و دکیریکو تأثیر گذاشت.','مشهورترین اثر او «جزیره‌ی مردگان» (۱۸۸۰، در چند نسخه) است. «خودنگاره با مرگِ ویولن‌نواز» او به سال ۱۸۷۲ برمی‌گردد.'],tweet:'خواستم خودنگاره‌م رو تو آرامش بکشم، مرگ با ویولنش اومد. بی‌تعارف بگم، کوکه ولی مزاحمه. 💀🎻',date:'۶:۳۰ بعدازظهر · ۳ مارس ۱۸۷۲',rt:'۹۶۷',lk:'۵٫۳ هزار',vw:'۳۱ هزار'},
 {name:'جان پیتر راسل',role:'استرالیایی · ۱۸۵۸–۱۹۳۰',bio:['جان پیتر راسل نقاش امپرسیونیست استرالیایی بود که در پاریس درس خواند و در بل‌ایل در بریتانی زندگی می‌کرد، جایی که میزبان مونه و رودن بود.','پرتره‌ی ۱۸۸۶ او از دوستش ونسان ون‌گوگ یکی از معدود پرتره‌هایی است که نقاشی دیگر در زمان حیات ون‌گوگ از او کشیده است.'],tweet:'امروز دوستم ونسان رو کشیدم. گفتم تکون نخور. قلم‌مو برداشت و جوری نگاهم کرد انگار بهش بدهکارم. مدل ده از ده. 🖌️',date:'۲:۰۵ بعدازظهر · ۱۲ ژوئن ۱۸۸۶',rt:'۴۱۲',lk:'۲٫۸ هزار',vw:'۱۹ هزار'}
];
if(FA)PAINTERS.forEach((p,i)=>{p.en=p.name;Object.assign(p,FA_PAINT[i])});
$('pBg').innerHTML=ARTWORKS.map(a=>`<img src="${a.src}" alt="" style="object-position:${a.pos}">`).join('');
const pImgs=[...document.querySelectorAll('#pBg img')];let pi=0;
pImgs[0].classList.add('on');
setInterval(()=>{pImgs[pi].classList.remove('on');pi=(pi+1)%pImgs.length;pImgs[pi].classList.add('on')},4500);

$('pRow').innerHTML=PAINTERS.map((p,i)=>`<button class="p-item" data-i="${i}" style="transition-delay:${i*120}ms" aria-label="${p.name}">
  <span class="p-circle"><img src="${PORTRAITS[p.img]}" style="object-position:${p.pos}" alt="${p.name}"></span>
  <span class="p-name">${p.name}<small>${p.role}</small></span></button>`).join('')
  +'<div class="p-all"><a href="javascript:void(0)" id="visitAll" role="button">'+T.all+'</a></div>';
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){$('painters').classList.add('p-in');o.disconnect()}}),{threshold:.25}).observe($('painters'));

const prof=$('profile'),pc=$('pfCircle'),pt=$('pfText');let srcEl=null;
const setBox=(r)=>{pc.style.left=r.left+'px';pc.style.top=r.top+'px';pc.style.width=r.width+'px';pc.style.height=r.height+'px'};
function openProfile(el){
  const p=PAINTERS[el.dataset.i],c=el.querySelector('.p-circle'),r=c.getBoundingClientRect();srcEl=el;
  $('pfImg').src=PORTRAITS[p.img];$('pfImg').style.objectPosition=p.pos;
  $('pfBg').style.backgroundImage=`url(${PORTRAITS[p.img]})`;
  pt.innerHTML=`<h3>${p.name}</h3><div class="kicker">${p.role}</div>${p.bio.map(t=>`<p>${t}</p>`).join('')}${WIKI(p.en||p.name)?`<a class="d-link" href="${WIKI(p.en||p.name)}" target="_blank" rel="noopener">${FA?'مشاهده‌ی پروفایل کامل در ویکی‌پدیا ↗':'Full profile on Wikipedia ↗'}</a>`:''}`;
  pc.style.transition='none';setBox(r);pc.offsetWidth;pc.style.transition='';
  el.classList.add('hide-src');prof.classList.add('open');prof.setAttribute('aria-hidden','false');
  const vw=innerWidth,vh=innerHeight,s=Math.min(vw*.6,vh*.36,300),top=Math.max(70,(vh-s-250)/2);
  setBox({left:(vw-s)/2,top,width:s,height:s});
  pt.style.top=(top+s+26)+'px';pt.style.maxHeight=(vh-top-s-100)+'px';
  setTimeout(()=>prof.classList.add('show'),50);
}
function closeProfile(){
  if(!srcEl)return;
  prof.classList.remove('show');
  setBox((srcEl.matches('.p-item')?srcEl.querySelector('.p-circle'):srcEl).getBoundingClientRect());
  setTimeout(()=>{prof.classList.remove('open','story-open');pc.classList.remove('story','calm');prof.setAttribute('aria-hidden','true');srcEl.classList.remove('hide-src');srcEl=null},700);
}
$('pRow').addEventListener('click',e=>{const b=e.target.closest('.p-item');if(b)openProfile(b)});
$('pfClose').onclick=closeProfile;
prof.addEventListener('click',e=>{if(e.target===prof||e.target.id==='pfBg')closeProfile()});
addEventListener('keydown',e=>e.key==='Escape'&&closeProfile());

/* ===== TWEET PROFILE: story ring -> grow to centre -> bio + paintings grid ===== */
(()=>{
const L=FA?{h:'آثار',load:'در حال بارگذاری آثار…',none:'اثری پیدا نشد.',more:'جستجوی آثار در ویکی‌مدیا کامنز ↗',wk:'مشاهده‌ی پروفایل کامل در ویکی‌پدیا ↗'}:{h:'Paintings',load:'Loading paintings…',none:'No paintings found.',more:'Search paintings on Wikimedia Commons ↗',wk:'Full profile on Wikipedia ↗'};
const cache={},BAD=/signature|logo|\bmap\b|flag|icon|statue|grave|stamp|museum|commons-/i;
const api=(host,q)=>fetch('https://'+host+'/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=420&'+q)
  .then(r=>r.json()).then(j=>Object.values((j.query&&j.query.pages)||{}).sort((a,b)=>(a.index||0)-(b.index||0))).catch(()=>[]);
async function paintings(a){
  if(cache[a.en])return cache[a.en];
  const t=a.wiki&&a.wiki.includes('/wiki/')?decodeURIComponent(a.wiki.split('/wiki/')[1]):a.en.replace(/ /g,'_');
  const [w,c]=await Promise.all([
    api('en.wikipedia.org','generator=images&gimlimit=60&titles='+encodeURIComponent(t)),
    api('commons.wikimedia.org','generator=search&gsrnamespace=6&gsrlimit=30&gsrsearch='+encodeURIComponent(a.en+' painting filetype:bitmap'))]);
  const seen=new Set(),out=[];
  [...c,...w].forEach(p=>{const i=p.imageinfo&&p.imageinfo[0];
    if(!i||i.mime!=='image/jpeg'||Math.min(i.width,i.height)<400||BAD.test(p.title)||seen.has(p.title))return;
    seen.add(p.title);out.push({t:i.thumburl,u:i.descriptionurl,n:p.title.replace(/^File:|\.\w+$/g,''),f:p.title.replace(/^File:/,'')})});
  const r=out.slice(0,12);if(r.length)cache[a.en]=r;return r;
}
function artistOf(art){
  if(art.closest('#tFeed')){const p=PAINTERS[[...document.querySelectorAll('#tFeed>.tw')].indexOf(art)];if(!p)return;
    const en=p.en||p.name;return{en,name:p.name,role:p.role,bio:p.bio,img:PORTRAITS[p.img],pos:p.pos,wiki:WIKI(en)}}
  const d=DIRECTORY[art.dataset.d];if(!d)return;
  const ini=d.n.split(' ').filter(w=>/^[A-Za-z]/.test(w)).slice(0,2).map(w=>w[0]).join('');
  return{en:d.n,name:d.fa||d.n,role:d.r,bio:d.b,pos:'50% 25%',wiki:d.u,
    img:d.i||'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#2f3336"/><text x="50" y="63" font-size="36" fill="#e7e9ea" text-anchor="middle" font-family="serif">'+ini+'</text></svg>')};
}
let cur=[];
const yrs=r=>{const m=r.match(/(?:c\.|b\.|born|متولد|حدود)?\s*[0-9۰-۹]{3,4}.*$/);return m?m[0].replace(/\)\s*$/,'').trim():r};
const lb=document.createElement('div');lb.id='pfLb';
lb.innerHTML='<img alt=""><button class="lb-x" type="button" aria-label="Close">✕</button><button class="lb-p" type="button" aria-label="Previous">‹</button><button class="lb-nx" type="button" aria-label="Next">›</button>';
document.body.appendChild(lb);
const lbImg=lb.querySelector('img');let li=0;
function lbShow(i){li=(i+cur.length)%cur.length;const p=cur[li];lbImg.src=p.t;
  const big=new Image();big.onload=()=>{if(lb.classList.contains('open')&&cur[li]===p)lbImg.src=big.src};
  big.src='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(p.f)+'?width=1600'}
const lbClose=()=>lb.classList.remove('open');
lb.addEventListener('click',e=>{if(e.target===lb||e.target.closest('.lb-x'))lbClose();else if(e.target.closest('.lb-p'))lbShow(li-1);else if(e.target.closest('.lb-nx'))lbShow(li+1)});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;
  if(e.key==='Escape'){e.stopImmediatePropagation();lbClose()}
  else if(e.key==='ArrowLeft'){e.stopImmediatePropagation();lbShow(li-1)}
  else if(e.key==='ArrowRight'){e.stopImmediatePropagation();lbShow(li+1)}},true);
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('#pfArt a');if(!a)return;e.preventDefault();lbShow(+a.dataset.i);lb.classList.add('open')});
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('.tw>img,.tw>.tm-av,.tw-top b');
  if(!t||t.closest('.tw-rep')||srcEl)return;
  const art=t.closest('.tw');if(!art||!art.closest('#tFeed,#tmGrid'))return;
  const a=artistOf(art),src=art.querySelector(':scope>img,:scope>.tm-av');if(!a||!src)return;
  const r=src.getBoundingClientRect();srcEl=src;
  $('pfImg').src=a.img;$('pfImg').style.objectPosition=a.pos;$('pfBg').style.backgroundImage='url("'+a.img+'")';
  pt.innerHTML=`<h3>${esc(a.name)}</h3><div class="kicker">${esc(yrs(a.role))}</div><div class="pf-art" id="pfArt"></div><p class="pf-art-msg" id="pfMsg">${L.load}</p>`;
  /* 1) ring turns story-coloured on the avatar */
  pc.classList.remove('calm');pc.classList.add('story');pc.style.transition='none';setBox(r);pc.offsetWidth;pc.style.transition='';
  src.classList.add('hide-src');prof.classList.add('open','story-open');prof.setAttribute('aria-hidden','false');
  paintings(a).then(list=>{if(srcEl!==src)return;const g=$('pfArt'),m=$('pfMsg');if(!g)return;
    if(!list.length){m.innerHTML=L.none+' <a href="https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(a.en+' painting')+'&ns6=1" target="_blank" rel="noopener">'+L.more+'</a>';return}
    m.remove();cur=list;g.innerHTML=list.map((p,i)=>`<a data-i="${i}" href="${p.u}" target="_blank" rel="noopener" title="${esc(p.n)}"><img loading="lazy" src="${p.t}" alt="${esc(p.n)}" onerror="this.parentNode.remove()"></a>`).join('')});
  /* 2) grow to the centre, 3) bio + paintings */
  setTimeout(()=>{if(srcEl!==src||!prof.classList.contains('open'))return;
    const vw=innerWidth,vh=innerHeight,s=Math.min(vw*.5,vh*.3,250),top=Math.max(64,vh*.06);
    pc.classList.add('calm');
    setBox({left:(vw-s)/2,top,width:s,height:s});pt.style.top=(top+s+18)+'px';pt.style.maxHeight=(vh-top-s-88)+'px';pt.scrollTop=0;
    setTimeout(()=>prof.classList.add('show'),50)},1100);
});
})();
const DIRECTORY=[{"n":"Leonardo da Vinci","g":"f","r":"Italian polymath (1452–1519)","b":["Leonardo di ser Piero da Vinci (15 April 1452 – 2 May 1519), better known as Leonardo da Vinci, was an Italian polymath of the High Renaissance who was active as a painter, draughtsman, engineer, scientist, theorist, sculptor, and architect. While his fame initially rested on his achievements as a painter, he has also become known for his notebooks, in which he made drawings and notes on a variety of subjects, including anatomy, astronomy, botany, cartography, painting, and palaeontology. Leonardo is widely regarded as a genius who epitomised the Renaissance humanist ideal, and his collective works contributed to the development of European art to an extent rivalled only by that of his younger contemporary Michelangelo.","Born out of wedlock to a young peasant woman and a successful notary in (or near) Vinci in Tuscany, he was educated in Florence by the Italian painter and sculptor Andrea del Verrocchio. He began his career in the city, but then spent much time in the service of Ludovico Sforza in Milan."],"i":"/assets/img-aa40e9bd72.webp","u":"https://en.wikipedia.org/wiki/Leonardo_da_Vinci"},{"n":"Michelangelo","g":"f","r":"Italian artist and architect (1475–1564)","b":["Michelangelo di Lodovico Buonarroti Simoni (6 March 1475 – 18 February 1564), known mononymously as Michelangelo, was an Italian sculptor, painter, architect, and poet of the High Renaissance. He was born in the Republic of Florence but was mostly active in Rome from his 30s onwards. His work was inspired by models from classical antiquity and had a lasting influence on Western art. Michelangelo's creative abilities and mastery in a range of artistic arenas define him as an archetypal Renaissance man, along with his rival and elder contemporary, Leonardo da Vinci. Given the sheer volume of surviving correspondence, sketches, and reminiscences, Michelangelo is one of the best-documented artists of the 16th century.","Michelangelo achieved fame early. Two of his best-known works, the Pietà and David, were sculpted before the age of 30. Although he did not consider himself a painter, Michelangelo created two of the most influential frescoes in the history of Western art: the scenes from Genesis on the ceiling of the Sistine Chapel in Rome, and The Last Judgment on its altar wall."],"i":"/assets/img-26891c2fb1.webp","u":"https://en.wikipedia.org/wiki/Michelangelo"},{"n":"Raphael","g":"f","r":"Italian painter and architect (1483–1520)","b":["Raffaello Sanzio da Urbino (Italian: [raffaˈɛllo ˈsantsjo da urˈbiːno]; March 28 or 6 April 1483 – 6 April 1520), now generally known in English as Raphael (UK:  RAF-ay-əl, US:  RAF-ee-əl, RAY-fee-, RAH-fy-EL), was an Italian painter and architect of the High Renaissance. His work is admired for its clarity of form, ease of composition, and visual achievement of the Neoplatonic ideal of human grandeur. Together with Leonardo da Vinci and Michelangelo, he forms the traditional trinity of great masters of that period.","His father Giovanni Santi was court painter to the ruler of the small but highly cultured city of Urbino. He died when Raphael was eleven, and Raphael seems to have played a role in managing the family workshop from this point. He probably trained in the workshop of Pietro Perugino, and was described as a fully trained \"master\" by 1500. He worked in or for several cities in north Italy until in 1508 he moved to Rome at the invitation of Pope Julius II, to work on the Apostolic Palace at the Vatican. He was given a series of important commissions there and elsewhere in the city, and began to work as an architect. He was still at the height of his powers at his death in 1520."],"i":"/assets/img-b2c9720376.webp","u":"https://en.wikipedia.org/wiki/Raphael"},{"n":"Caravaggio","g":"f","r":"Italian painter (1571–1610)","b":["Michelangelo Merisi da Caravaggio (also Michele Angelo Merigi or Amerighi da Caravaggio; 29 September 1571 – 18 July 1610), known mononymously as Caravaggio, was an Italian painter active in Rome for a significant portion of his artistic life. He began his apprenticeship in Milan in 1584, and during the final four years of his life, he moved between Naples, Malta, and Sicily. His paintings have been characterized by art critics as combining a realistic observation of the human state, both physical and emotional, with a dramatic use of lighting, which had a formative influence on Baroque painting.","Caravaggio employed close physical observation with a dramatic use of chiaroscuro that came to be known as tenebrism. He made the technique a dominant stylistic element, transfixing subjects in bright shafts of light and darkening shadows. Caravaggio vividly expressed crucial moments and scenes, often featuring violent struggles, torture, and death. He worked rapidly with live models, preferring to forgo drawings and work directly on the canvas."],"i":"/assets/img-b5bec38936.webp","u":"https://en.wikipedia.org/wiki/Caravaggio"},{"n":"Rembrandt","g":"f","r":"Dutch painter and printmaker (1606–1669)","b":["Rembrandt Harmenszoon van Rijn (15 July 1606 – 4 October 1669), known mononymously as Rembrandt, was a Dutch Golden Age painter, printmaker, and draughtsman. He is generally considered one of the greatest visual artists in the history of Western art. It is estimated that Rembrandt's surviving works amount to about three hundred paintings, three hundred etchings, and several hundred drawings.","Unlike most Dutch painters of the 17th century, Rembrandt's works depict a wide range of styles and subject matter, from portraits and self-portraits to landscapes, genre scenes, allegorical and historical scenes, biblical and mythological subjects and animal studies. His contributions to art came in a period that historians call the Dutch Golden Age.","Rembrandt never went abroad, but was considerably influenced by the work of the Italian Old Masters and Dutch and Flemish artists who had studied in Italy. After he achieved youthful success as a portrait painter, Rembrandt's later years were marked by personal tragedy and financial hardships."],"i":"/assets/img-ded0cfe561.webp","u":"https://en.wikipedia.org/wiki/Rembrandt"},{"n":"Johannes Vermeer","g":"f","r":"Dutch painter (1632–1675)","b":["Johannes Vermeer ( vər-MEER, vər-MAIR, Dutch: [joːˈɦɑnəs fərˈmeːr]; see below; also known as Jan Vermeer; October 1632 – 15 December 1675) was a Dutch painter who specialized in domestic interior scenes of middle-class life. He is considered one of the greatest painters of the Dutch Golden Age. During his lifetime, he was a moderately successful provincial genre painter, recognized in Delft and The Hague. He produced relatively few paintings, primarily earning his living as an art dealer. He was not wealthy; at his death, his wife was left in debt.","Vermeer worked slowly and with great care, and frequently used very expensive pigments. He is particularly renowned for making masterful use of light in his work. \"Almost all his paintings\", Hans Koningsberger wrote, \"are apparently set in two smallish rooms in his house in Delft; they show the same furniture and decorations in various arrangements and they often portray the same people, mostly women.\"","The modest celebrity he enjoyed during his life gave way to obscurity after his death."],"i":"/assets/img-7cf1c3c8df.webp","u":"https://en.wikipedia.org/wiki/Johannes_Vermeer"},{"n":"Francisco Goya","g":"f","r":"Spanish painter and printmaker (1746–1828)","b":["Francisco José de Goya y Lucientes (; Spanish: [fɾanˈθisko xoˈse ðe ˈɣoʝa i luˈθjentes]; 30 March 1746 – 16 April 1828) was a Spanish romantic painter and printmaker. He is considered the most important Spanish artist of the late 18th and early 19th centuries. His paintings, drawings, and engravings reflected contemporary historical upheavals and influenced important 19th- and 20th-century painters. Goya is often referred to as the last of the Old Masters and the first of the moderns. He is widely regarded as one of the most influential figures in the history of Western art.","Goya was born in Fuendetodos, Aragon, to a middle-class family in 1746. He studied painting from age 14 under José Luzán y Martínez and moved to Madrid to study with Anton Raphael Mengs. He married Josefa Bayeu in 1773. Goya became a court painter to the Spanish Crown in 1786 and this early portion of his career is marked by portraits of the Spanish aristocracy and royalty, and Rococo-style tapestry cartoons designed for the royal palace."],"i":"/assets/img-f30669679b.webp","u":"https://en.wikipedia.org/wiki/Francisco_Goya"},{"n":"J. M. W. Turner","g":"f","r":"English painter (1775–1851)","b":["Joseph Mallord William Turner (23 April 1775 – 19 December 1851), known during his lifetime as William Turner, was an English Romantic painter who is regarded as one of the greatest British painters of the 19th century. His expressive renditions of light and atmosphere and bold use of colour in landscape painting inspired the early impressionist painters Claude Monet and Camille Pissarro.","Turner started his career as an architectural draughtsman and watercolourist and gained academic recognition as an oil painter. A child prodigy, he was accepted as a student at the Royal Academy of Arts at the age of 14 and quickly rose to fame and financial success. By his early twenties he was selling oil paintings at top market prices and gaining high praise from the academic establishment. By 27 he was a Royal Academician, the highest artistic honour at the time. He was one of the youngest painters to achieve this distinction in the Academy's history. Despite these accomplishments, a few influential critics in aristocratic circles constantly criticised him for his working-class origins."],"i":"/assets/img-57a68685f5.webp","u":"https://en.wikipedia.org/wiki/J._M._W._Turner"},{"n":"Eugène Delacroix","g":"f","r":"French painter (1798–1863)","b":["Ferdinand Victor Eugène Delacroix ( DEL-ə-krwah, -⁠KRWAH; French: [øʒɛn dəlakʁwa]; 26 April 1798 – 13 August 1863) was a French Romantic artist who was regarded as the leader of the French Romantic school.","In contrast to the Neoclassical perfectionism of his chief rival Ingres, Delacroix took for his inspiration the art of Rubens and painters of the Venetian Renaissance, with an attendant emphasis on colour and movement rather than clarity of outline and carefully modelled form. Dramatic and romantic content characterized the central themes of his maturity, and led him not to the classical models of Greek and Roman art, but to travel in North Africa in search of the exotic. Friend and spiritual heir to Théodore Géricault, Delacroix was also inspired by Lord Byron, with whom he shared a strong identification with the \"forces of the sublime\" of nature in often violent action.","However, Delacroix was given to neither sentimentality nor bombast, and his Romanticism was that of an individualist. In the words of Baudelaire, \"Delacroix was passionately in love with passion, but coldly determined to express passion as clearly as possible.\" Together with Ingres, Delacroix is considered one of the last old Masters of painting and is one of the few who was ever photographed."],"i":"/assets/img-a52e18dfe0.webp","u":"https://en.wikipedia.org/wiki/Eug%C3%A8ne_Delacroix"},{"n":"Claude Monet","g":"f","r":"French painter (1840–1926)","b":["Oscar-Claude Monet (UK: , US: ; French: [klod mɔnɛ]; 14 November 1840 – 5 December 1926) was a French painter and founder of Impressionism who is seen as a key precursor to modernism, especially in his attempts to paint nature as he perceived it. During his long career, he was the most consistent and prolific practitioner of Impressionism's philosophy of expressing one's perceptions of nature, especially as applied to plein air (outdoor) landscape painting. The term \"Impressionism\" is derived from the title of his painting Impression, Sunrise (Impression, soleil levant), which was exhibited in 1874 at the First Impressionist Exhibition, initiated by Monet and a number of like-minded artists as an alternative to the Salon.","Monet was raised in Le Havre, Normandy, and became interested in the outdoors and drawing from an early age. Although his mother, Louise-Justine Aubrée Monet, supported his ambitions to be a painter, his father, Claude-Adolphe, disapproved and wanted him to pursue a career in business."],"i":"/assets/img-4ebac33e42.webp","u":"https://en.wikipedia.org/wiki/Claude_Monet"},{"n":"Edvard Munch","g":"f","r":"Norwegian painter (1863–1944)","b":["Edvard Munch ( MUUNK; Norwegian: [ˈɛ̀dvɑɖ ˈmʊŋk] ; 12 December 1863 – 23 January 1944) was a Norwegian painter. His 1893 work The Scream has become one of the iconic and acclaimed images in all of Western art.","Munch's childhood was overshadowed by illness, bereavement and the dread of inheriting a mental condition that ran in the family. Studying at the Royal School of Art and Design in Kristiania (Oslo), Munch began to live a bohemian life under the influence of the nihilist Hans Jæger, who urged him to paint his own emotional and psychological state ('soul painting'); from this emerged his distinctive style.","Travel brought new influences and outlets. In Paris, he learned much from Paul Gauguin, Vincent van Gogh and Henri de Toulouse-Lautrec, especially their use of color. In Berlin, he met the Swedish dramatist August Strindberg, whom he painted, as he embarked on a major series of paintings he later called The Frieze of Life, depicting a series of deeply felt themes such as love, anxiety, jealousy and betrayal, steeped in atmosphere."],"i":"/assets/img-3979d2afbd.webp","u":"https://en.wikipedia.org/wiki/Edvard_Munch"},{"n":"Gustav Klimt","g":"f","r":"Austrian symbolist painter (1862–1918)","b":["Gustav Klimt (14 July 1862 – 6 February 1918) was an Austrian symbolist painter and a founding member of the Vienna Secession movement. His work helped define the Art Nouveau style in Europe. Klimt is known for his paintings, murals, sketches, and other objets d'art. Klimt's primary subject was the female body, and his works are marked by a frank eroticism. Amongst his figurative works, which include allegories and portraits, he painted landscapes. He is best known for The Kiss and Portrait of Adele Bloch-Bauer I. Among the artists of the Vienna Secession, Klimt was the most influenced by Japanese art and its methods.","Early in his career, he was a successful painter of architectural decorations in a conventional manner. As he began to develop a more personal style, his work was the subject of controversy that culminated when the paintings he completed around 1900 for the ceiling of the Great Hall of the University of Vienna were criticised as pornographic. He subsequently accepted no more public commissions, but achieved a new success with the paintings of his \"golden phase\", many of which include gold leaf. Klimt's work was an important influence on his younger peer Egon Schiele."],"i":"/assets/img-fc89ea2dc3.webp","u":"https://en.wikipedia.org/wiki/Gustav_Klimt"},{"n":"Pablo Picasso","g":"f","r":"Spanish painter and sculptor (1881–1973)","b":["Pablo Ruiz Picasso (25 October 1881 – 8 April 1973) was a Spanish painter and sculptor who spent most of his adult life in France. One of the most influential artists of the 20th century, he is known for co-founding the Cubist movement, the invention of constructed sculpture, the co-invention of collage, and for the wide variety of styles that he helped develop and explore. Among his most famous works are the proto-Cubist Les Demoiselles d'Avignon (1907) and the anti-war painting Guernica (1937), a dramatic portrayal of the bombing of Guernica by German and Italian air forces during the Spanish Civil War. His career spanned more than 76 years, from his late teens to his death in 1973.","Beginning his formal training under his father José Ruiz y Blasco aged seven, Picasso demonstrated extraordinary artistic talent from a young age, painting in a naturalistic manner through his childhood and adolescence. During the first decade of the 20th century, his style changed as he experimented with different theories, techniques, and ideas. After 1906, the Fauvist work of the older artist Henri Matisse motivated Picasso to explore more radical styles, beginning a fruitful rivalry between the two artists, who subsequently were often paired by critics as the leaders of modern art."],"i":"/assets/img-cc39be1ba9.webp","u":"https://en.wikipedia.org/wiki/Pablo_Picasso"},{"n":"Salvador Dalí","g":"f","r":"Spanish surrealist artist (1904–1989)","b":["Salvador Domingo Felipe Jacinto Dalí i Domènech, Marquess of Dalí de Púbol (11 May 1904 – 23 January 1989), known as Salvador Dalí, was a Spanish surrealist artist renowned for his technical skill, precise draftsmanship, and the striking and bizarre images in his work.","Born in Figueres in Catalonia, Dalí received his formal education in fine arts in Madrid. Influenced by Impressionism and the Renaissance masters from a young age, he became increasingly attracted to Cubism and avant-garde movements. He moved closer to Surrealism in the late 1920s and joined the Surrealist group in 1929, soon becoming one of its leading exponents. His best-known work, The Persistence of Memory, was completed in August 1931. Dalí lived in France throughout the Spanish Civil War (1936 to 1939) before leaving for the United States in 1940 where he achieved commercial success. He returned to Spain in 1948 where he announced his return to the Catholic faith and developed his \"nuclear mysticism\" style, based on his interest in classicism, mysticism, and recent scientific developments."],"i":"/assets/img-840747bbe4.webp","u":"https://en.wikipedia.org/wiki/Salvador_Dal%C3%AD"},{"n":"Frida Kahlo","g":"f","r":"Mexican painter (1907–1954)","b":["Magdalena Carmen Frida Kahlo y Calderón (Spanish pronunciation: [ˈfɾiða ˈkalo]; 6 July 1907 – 13 July 1954) was a Mexican painter known for her many portraits, self-portraits, and works inspired by the nature and artifacts of Mexico. Inspired by the country's popular culture, she employed a naïve folk art style to explore questions of identity, postcolonialism, gender, class, and race in Mexican society. Her paintings often had strong autobiographical elements and mixed realism with fantasy. In addition to belonging to the post-revolutionary Mexicayotl movement, which sought to define a Mexican identity, Kahlo has been described as a surrealist or magical realist. She is also known for painting about her experience of chronic pain. Her 1940 self-portrait titled The Dream (The Bed) holds the record for the most expensive work by a female artist ever auctioned, at $54.7 million.","Kahlo's interests in politics and art led her to join the Mexican Communist Party in 1927, through which she once again met fellow Mexican artist Diego Rivera, according to Zelazko."],"i":"/assets/img-19f92b7525.webp","u":"https://en.wikipedia.org/wiki/Frida_Kahlo"},{"n":"Georgia O'Keeffe","g":"f","r":"American modernist artist (1887–1986)","b":["Georgia Totto O'Keeffe (November 15, 1887 –  March 6, 1986) was an American modernist painter and draftswoman whose career spanned seven decades and whose work remained largely independent of major art movements. Called the \"Mother of American modernism\", O'Keeffe gained international recognition for her paintings of natural forms, particularly flowers, hills and desert-inspired landscapes, which were often drawn from and related to places and environments in which she lived. Although she was a figure associated with interpretations regarding feminism, she did not want to be seen as a \"woman artist\"; she wanted to be seen as an artist.","From 1905, when O'Keeffe began her studies at the School of the Art Institute of Chicago, until about 1920, she studied art or earned money as a commercial illustrator or teacher to pay for further education.","In June of 1918 O’Keeffe was invited by Stieglitz to live and work in New York City and accepted this invitation as well as his offer to underwrite her year of painting in the city. She resigned from teaching at West Texas State to do so."],"i":"/assets/img-93967bc1d1.webp","u":"https://en.wikipedia.org/wiki/Georgia_O'Keeffe"},{"n":"Hokusai","g":"f","r":"Japanese artist (1760–1849)","b":["Katsushika Hokusai (葛飾 北斎; c. 31 October 1760 – 10 May 1849) was a Japanese ukiyo-e artist of the Edo period, active as a painter and printmaker. His woodblock print series Thirty-Six Views of Mount Fuji includes the iconic print The Great Wave off Kanagawa. Hokusai was instrumental in developing ukiyo-e from a style of portraiture largely focused on courtesans and actors into a much broader style of art that focused on landscapes, plants, and animals. His works had a significant influence on Vincent van Gogh and Claude Monet during the wave of Japonisme that spread across Europe in the late 19th century.","Hokusai created the monumental Thirty-Six Views of Mount Fuji as a response to a domestic travel boom in Japan and as part of a personal interest in Mount Fuji. It was this series, specifically, The Great Wave off Kanagawa and Fine Wind, Clear Morning, that secured his fame both in Japan and overseas.","Hokusai was best known for his woodblock ukiyo-e prints, but he worked in a variety of mediums including painting and book illustration."],"i":"/assets/img-5b40df511f.webp","u":"https://en.wikipedia.org/wiki/Hokusai"},{"n":"Arnold Böcklin","g":"f","r":"Swiss Symbolist painter (1827–1901)","b":["Arnold Böcklin ([ˈaʁnɔlt ˈbœklin]; 16 October 1827 – 16 January 1901) was a Swiss Symbolist painter.  His five versions of the Isle of the Dead inspired works by several late Romantic composers."],"i":"/assets/img-b1d23e1bc3.webp","u":"https://en.wikipedia.org/wiki/Arnold_B%C3%B6cklin"},{"n":"John Russell","g":"f","r":"Australian painter (1858–1930)","b":["John Peter Russell (16 June 1858 – 30 April 1930) was an Australian impressionist painter.","Born and raised in Sydney, Russell moved to Europe in his late teenage years to attend art school. There, he befriended fellow pupil Vincent van Gogh and, in 1886, painted the first oil portrait of the artist, now held at the Van Gogh Museum. That same year, Russell painted with Claude Monet at Belle Île. Russell moved there soon after with his wife, Marianna Russell, one of sculptor Auguste Rodin's favourite models. Henri Matisse visited Russell at Belle Île in the 1890s, and later credited the Australian with introducing him to impressionist techniques and colour theory.","Despite painting prolifically and maintaining close ties with the European avant-garde, Russell rarely exhibited his works and, having received a large inheritance from his father, showed no interest in making money from art. After his wife died in 1908, Russell, grief-stricken, destroyed hundreds of his paintings. He returned to Sydney in old age where he died in relative obscurity."],"i":"/assets/img-d8c753f3b7.webp","u":"https://en.wikipedia.org/wiki/John_Russell_(Australian_painter)"},{"n":"Paul Cézanne","g":"f","r":"French painter (1839–1906)","b":["Paul Cézanne ( say-ZAN, UK also  siz-AN, US also  say-ZAHN; French: [pɔl sezan]; Occitan: Pau Cesana; 19 January 1839 – 22 October 1906) was a French Post-Impressionist painter whose work introduced new modes of representation, influenced avant-garde artistic movements of the early 20th century and formed the bridge between late 19th-century Impressionism and early 20th-century Cubism.","While his early works were influenced by Romanticism—such as the murals in the Jas de Bouffan country house—and Realism, Cézanne arrived at a new pictorial language through intense examination of Impressionist forms of expression. He altered conventional approaches to perspective and broke established rules of academic art by emphasizing the underlying structure of objects in a composition and the formal qualities of art. Cézanne strived for a renewal of traditional design methods on the basis of the impressionistic colour space and colour modulation principles.","Cézanne's often repetitive, exploratory brushstrokes are highly characteristic and recognizable. He used planes of colour and small brushstrokes that build up to form complex fields. The paintings convey Cézanne's intense study of his subjects."],"i":"/assets/img-3738a74e1d.webp","u":"https://en.wikipedia.org/wiki/Paul_C%C3%A9zanne"},{"n":"Vincent van Gogh","g":"f","r":"Dutch painter (1853–1890)","b":["Vincent Willem van Gogh (Dutch: [ˈvɪnsɛnt ˈʋɪləɱ vɑŋ ˈɣɔx] ; 30 March 1853 – 29 July 1890) was a Dutch Post-Impressionist painter who is among the most famous and influential figures in the history of Western art. In just over a decade he created about 2,100 artworks, including around 860 oil paintings, most of them in the last two years of his life. They include landscapes, still lifes, portraits and self-portraits, and are characterised by bold colours and dramatic, impulsive and expressive brushwork that contributed to the foundations of modern art. His suicide at age 37 followed years of mental illness and poverty.","Born into an upper-middle-class family in Zundert, Van Gogh drew as a child and was serious, quiet and thoughtful. As a young man he worked as an art dealer, often travelling, but became depressed after he was transferred to London. He turned to religion, and spent time as a Protestant missionary in southern Belgium. He drifted in ill health and solitude before taking up painting in 1881, having moved back home with his parents."],"i":"/assets/img-f877ee58df.webp","u":"https://en.wikipedia.org/wiki/Vincent_van_Gogh"},{"n":"Kamal-ol-molk","g":"i","r":"Iranian painter 1848–1940","b":["Mohammad Ghaffari (Persian: محمد غفاری; 29 September 1848 — 18 August 1940), better known as Kamal-ol-Molk (Persian: کمال‌المُلک, lit. 'Perfection of the Realm'), was an Iranian painter and part of the Ghaffari family in Kashan, Qajar Iran."],"i":"/assets/img-2a582ac848.webp","u":"https://en.wikipedia.org/wiki/Kamal-ol-molk"},{"n":"Reza Abbasi","g":"i","r":"Persian painter (1565–1635)","b":["Reza Abbasi (Persian: رضا عباسی), also known as Agha Reza (c. 1565 – 1635), was the leading Persian miniaturist of the Isfahan School during the later Safavid period, spending most of his career working for Shah Abbas I. He is considered to be the last great master of the Persian miniature, best known for his single miniatures for muraqqa or albums, especially single figures of beautiful youths."],"i":"/assets/img-3b115feffe.webp","u":"https://en.wikipedia.org/wiki/Reza_Abbasi"},{"n":"Kamāl ud-Dīn Behzād","g":"i","r":"Persian artist (c. 1455/1460 – 1535)","b":["Kamāl ud-Dīn Behzād (c. 1455/1460 – 1535), also known as Kamal al-din Bihzad or Kamaleddin Behzād (Persian: کمال‌الدین بهزاد), was a Persian painter and head of the royal ateliers in Herat and Tabriz during the late Timurid and early Safavid eras. He is regarded as marking the highpoint of the great tradition of Islamic miniature painting. He was well known for his very prominent role as kitābdār (the chairman of a library) in the Herat Academy as well as his position in the Royal Library in the city of Herat. His art is unique in that it includes the common geometric attributes of Persian painting, while also inserting his own style, such as vast empty spaces to which the subject of the painting dances around. His art includes masterful use of value and individuality of character, with one of his most famous pieces being \"The Seduction of Yusuf\" from Sa'di's Bustan of 1488. Behzād's fame and renown in his lifetime inspired many during, and after, his life to copy his style and works due to the wide praise they received. Due to the great number of copies and difficulty with tracing origin of works, proper attribution remains a subject of much research."],"i":"/assets/img-77ba23f8c1.webp","u":"https://en.wikipedia.org/wiki/Kam%C4%81l_ud-D%C4%ABn_Behz%C4%81d"},{"n":"Mahmoud Farshchian","g":"i","r":"Iranian artist (1930–2025)","b":["Mahmoud Farshchian (Persian: محمود فرشچیان, romanized: Mahmud Faršciyân; 24 January 1930 – 9 August 2025) was an Iranian painter and educator. He was a master of Persian miniature painting.","His paintings have been hosted by several museums and exhibitions worldwide."],"i":"/assets/img-e4444f72f2.webp","u":"https://en.wikipedia.org/wiki/Mahmoud_Farshchian"},{"n":"Sohrab Sepehri","g":"i","r":"Iranian poet and painter (1928–1980)","b":["Sohrab Sepehri (7 October 1928 – 21 April 1980; Persian: سهراب سپهری) was an Iranian poet and painter, who alongside Nima Youshij, Ahmad Shamlou, Mehdi Akhavan-Sales, and Forough Farrokhzad is considered one of the most important figures in modern Persian poetry."],"i":"/assets/img-fc7a5c4c23.webp","u":"https://en.wikipedia.org/wiki/Sohrab_Sepehri"},{"n":"Bahman Mohasses","g":"i","r":"Iranian artist (1931–2010)","b":["Bahman Mohassess (Persian: بهمن محصص, 1 March 1931 – 28 July 2010) was an Iranian painter, sculptor, translator, printmaker and theatre director. His oeuvre comprises paintings, sculptures, and collages. Known as \"the irreverent\" artist, Mohasses is said to have destroyed many of his own works, and those that become available at auction are now highly sought after. Mohassess is the most prominent artist who was openly gay in Iran, which is still stigmatized. He was the subject of the Mitra Farahani film documentary, Fifi Howls from Happiness (2013)."],"i":"/assets/img-e298cec838.webp","u":"https://en.wikipedia.org/wiki/Bahman_Mohasses"},{"n":"Hossein Zenderoudi","g":"i","r":"Iranian painter and printmaker (b. 1937)","b":["Charles Hossein Zenderoudi (Persian: (شارل) حسین زنده‌رودی; born 11 March 1937) is a French-Iranian painter, calligrapher and sculptor, known as a pioneer of Iranian modern art and as one of the earliest artists to incorporate Persian calligraphy elements into his artwork. He is a pioneer of the  Saqqakhaneh School of Art, a genre of neo-traditional modern art founded in Iran that is rooted in the history of Persian coffee-house paintings and Persian Shia visual elements. He lives in Paris and New York."],"i":"/assets/img-856bd70bec.webp","u":"https://en.wikipedia.org/wiki/Hossein_Zenderoudi"},{"n":"Behjat Sadr","g":"i","r":"Iranian female painter 1924–2009","b":["Behjat Sadr (Persian: بهجت صدر; 29 May 1924 – 10 August 2009) was an Iranian modernist painter whose works have been exhibited in New York, Paris, and Rome. She was known for applying paint with a palette knife to canvas and metallic surfaces, creating compositions characterised by visual rhythm, movement, and geometric forms."],"i":"/assets/img-6ffb08f5af.webp","u":"https://en.wikipedia.org/wiki/Behjat_Sadr"},{"n":"Abolhassan Sadighi","g":"i","r":"Iranian sculptor and painter 1894–1995","b":["Abolhassan Sadighi (Persian: ابوالحسن صدیقی) (5 October 1894 – 11 December 1995) was an Iranian sculptor and painter and was known as Ostad Sadighi (English: Master Sadighi). He was a student and disciple of Kamal-ol-molk.","The statue of Ferdowsi in the Ferdowsi square, the statue of Khayyam in Laleh Park of Tehran, the statue of Nader Shah at his mausoleum in Mashhad, and the portrait of Abu-Ali Sina are all examples of his works."],"i":"/assets/img-a280c613e3.webp","u":"https://en.wikipedia.org/wiki/Abolhassan_Sadighi"},{"n":"Iran Darroudi","g":"i","r":"Iranian female artist (1936–2021)","b":["Iran Darroudi (Persian: ایران درودی; 2 September 1936 – 29 October 2021) was a prominent Iranian modern artist. Her work is characterized by surreal paintings that incorporate Iranian-themed imagery and striking lighting effects. Over the years, Darroudi divided her time between Tehran and Paris, where she developed her distinctive artistic style. Her contributions to modern art have left a lasting impact on Iranian art scene."],"i":"/assets/img-11b123b559.webp","u":"https://en.wikipedia.org/wiki/Iran_Darroudi"},{"n":"Farideh Lashai","g":"i","r":"Iranian painter (1944–2013)","b":["Farideh Lashai (Persian: فریده لاشایی, romanized: Farideh Lāshāyī; 1944 – 24 February 2013) was an Iranian painter, printmaker, and video artist. She was also a writer and translator. Her foremost book is Shal Bamu. She is renowned for her abstract contemporary paintings, which are a combination of traditional and contemporary views of nature."],"i":"/assets/img-ca9e994148.webp","u":"https://en.wikipedia.org/wiki/Farideh_Lashai"},{"n":"Hossein Behzad","g":"i","r":"Iranian painter (1894–1968)","b":["Hossein Behzad (1894 – 13 October 1968; Persian: حسین بهزاد) was a prominent Iranian painter. His early work was in the styles of the old masters of Persian painting of the sixteenth and seventeenth centuries, hoping to save Persian miniature painting from oblivion."],"i":"/assets/img-c24f58befd.webp","u":"https://en.wikipedia.org/wiki/Hossein_Behzad"},{"n":"Aydin Aghdashloo","g":"i","r":"Iranian painter (born 1940)","b":["Aydin Aghdashloo (Persian: آیدین آغداشلو; born October 30, 1940) is an Iranian painter, graphic artist, art curator, writer, and film critic."],"i":"/assets/img-10599954b4.webp","u":"https://en.wikipedia.org/wiki/Aydin_Aghdashloo"}];
const FA_DIR=[["لئوناردو داوینچی", "همه‌چیزدان ایتالیایی (1452–1519)", "لئوناردو دی سر پیرو داوینچی، هنرمند و دانشمند رنسانس ایتالیا بود. او با «مونالیزا» و «شام آخر» شهرت یافت و در آناتومی، مهندسی و طبیعت‌شناسی نیز کاوش‌های بنیادین کرد."], ["میکل‌آنژ", "هنرمند و معمار ایتالیایی (1475–1564)", "میکل‌آنژ مجسمه‌ساز، نقاش و معمار رنسانس اوج بود. او «داوود» و «پیتا» را تراشید و سقف کلیسای سیستین را نقاشی کرد."], ["رافائل", "نقاش و معمار ایتالیایی (1483–1520)", "رافائل از بزرگ‌ترین استادان رنسانس اوج است و به ترکیب‌بندی‌های هماهنگ و روشن شهرت دارد. «مکتب آتن» او در واتیکان از مشهورترین آثار این دوره است."], ["کاراواجو", "نقاش ایتالیایی (1571–1610)", "کاراواجو نقاش دوران باروک بود و با تضاد شدید نور و سایه و واقع‌گرایی دراماتیک شناخته می‌شود. زندگی پرآشوبش به اندازه‌ی آثارش مشهور است."], ["رامبراند", "نقاش و چاپ‌کار هلندی (1606–1669)", "رامبراند از بزرگ‌ترین استادان عصر زرین هلند است. او در پرتره، خودنگاره و صحنه‌های تاریخی و مذهبی، با نور و ژرفای روانی بی‌همتا درخشید."], ["یوهانس ورمر", "نقاش هلندی (1632–1675)", "ورمر در دلفت زندگی می‌کرد و صحنه‌های آرام خانگی را با نوری لطیف نقاشی کرد. «دختری با گوشواره‌ی مروارید» مشهورترین اثر اوست."], ["فرانسیسکو گویا", "نقاش و چاپ‌کار اسپانیایی (1746–1828)", "گویا نقاش دربار اسپانیا بود و با آثاری چون «سوم ماه مه» و «نقاشی‌های سیاه»، از جنگ و تاریکی روح انسان پرده برداشت."], ["جی. ام. دبلیو. ترنر", "نقاش انگلیسی (1775–1851)", "ترنر استاد منظره‌های پرشور دریا و نور بود. شیوه‌ی آزاد و درخشان او راه را برای امپرسیونیسم هموار کرد."], ["اوژن دلاکروا", "نقاش فرانسوی (1798–1863)", "دلاکروا پیشگام رمانتیسم فرانسه بود و با رنگ‌های پرشور و صحنه‌های پرتحرک، مثل «آزادی، رهبر مردم»، شناخته می‌شود."], ["کلود مونه", "نقاش فرانسوی (1840–1926)", "مونه بنیان‌گذار امپرسیونیسم است. اثر «امپرسیون، طلوع خورشید» نام این جنبش را ساخت و نیلوفرهای آبی‌اش جاودانه شدند."], ["ادوارد مونک", "نقاش نروژی (1863–1944)", "مونک پیشگام اکسپرسیونیسم بود و «فریاد» او به نماد اضطراب انسان مدرن تبدیل شد."], ["گوستاو کلیمت", "نقاش سمبولیست اتریشی (1862–1918)", "کلیمت با ورق طلا و نقش‌های تزئینی در آثاری چون «بوسه» شناخته می‌شود و از چهره‌های اصلی جنبش جدایی وین بود."], ["پابلو پیکاسو", "نقاش و مجسمه‌ساز اسپانیایی (1881–1973)", "پیکاسو از بنیان‌گذاران کوبیسم و از اثرگذارترین هنرمندان سده‌ی بیستم است. «گرنیکا» از شاخص‌ترین آثار ضدجنگ اوست."], ["سالوادور دالی", "هنرمند سوررئالیست اسپانیایی (1904–1989)", "دالی با تصویرهای رؤیاگونه و شگفت، مثل «پایداری حافظه» با ساعت‌های ذوب‌شده، چهره‌ی سوررئالیسم شد."], ["فریدا کالو", "نقاش مکزیکی (1907–1954)", "فریدا کالو با خودنگاره‌های پرشور از درد، هویت و فرهنگ مکزیکی نقاشی کرد و به نمادی جهانی تبدیل شد."], ["جورجیا اوکیف", "هنرمند مدرنیست آمریکایی (1887–1986)", "اوکیف به گل‌های درشت، آسمان‌خراش‌های نیویورک و چشم‌اندازهای نیومکزیکو شهرت دارد و «مادر مدرنیسم آمریکایی» خوانده می‌شود."], ["هوکوسای", "هنرمند ژاپنی (1760–1849)", "هوکوسای استاد چاپ چوبی اوکیو-ائه بود. «موج بزرگ کاناگاوا» از مشهورترین تصویرهای هنر جهان است."], ["آرنولد بوکلین", "نقاش سمبولیست سوئیسی (1827–1901)", "بوکلین با صحنه‌های اسطوره‌ای و رؤیاگونه، مثل «جزیره‌ی مردگان»، بر سورئالیسم اثر گذاشت."], ["جان راسل", "نقاش استرالیایی (1858–1930)", "جان پیتر راسل نقاش امپرسیونیست استرالیایی بود که در فرانسه زیست و با مونه و ون‌گوگ دوستی داشت."], ["پل سزان", "نقاش فرانسوی (1839–1906)", "سزان پلی میان امپرسیونیسم و کوبیسم است. او با ساختار هندسی طبیعت و کوه سنت‌ویکتوار، هنر مدرن را دگرگون کرد."], ["ونسان ون‌گوگ", "نقاش هلندی (1853–1890)", "ون‌گوگ پساامپرسیونیست هلندی بود که با رنگ‌های جسور و ضربه‌قلم‌های پرانرژی، مانند «شب پرستاره»، به شهرتی جهانی رسید."], ["کمال‌الملک", "نقاش ایرانی (1848–1940)", "محمد غفاری، ملقب به کمال‌الملک، نقاش دربار قاجار و بنیان‌گذار مدرسه‌ی صنایع مستظرفه بود. «تالار آینه» از آثار برجسته‌ی اوست."], ["رضا عباسی", "نقاش ایرانی (1565–1635)", "رضا عباسی استاد مکتب اصفهان در دوره‌ی صفوی بود و با تک‌چهره‌ها و خطوط روان و زیبایش شناخته می‌شود."], ["کمال‌الدین بهزاد", "هنرمند ایرانی (حدود 1455 – 1535)", "بهزاد استاد بزرگ مینیاتور ایرانی در هرات و تبریز بود و با ظرافت و ترکیب‌بندی‌های روایی، مکتب نگارگری را به اوج رساند."], ["محمود فرشچیان", "هنرمند ایرانی (1930–2025)", "فرشچیان از برجسته‌ترین مینیاتوریست‌های معاصر ایران بود و آثارش در موزه‌های جهان نگهداری می‌شود."], ["سهراب سپهری", "شاعر و نقاش ایرانی (1928–1980)", "سهراب سپهری از شاعران بزرگ معاصر و نقاشی با نگاهی شاعرانه و مینیمال بود."], ["بهمن محصص", "هنرمند ایرانی (1931–2010)", "بهمن محصص نقاش و مجسمه‌ساز ایرانی بود و آثار تلخ و بی‌پروایش در هنر مدرن ایران جایگاه ویژه دارد."], ["حسین زنده‌رودی", "نقاش و چاپ‌کار ایرانی (متولد 1937)", "زنده‌رودی از بنیان‌گذاران جنبش سقاخانه است که خط و نقش‌های آیینی را با هنر مدرن درآمیخت."], ["بهجت صدر", "نقاش زن ایرانی (1924–2009)", "بهجت صدر از پیشگامان انتزاع در ایران بود و در آثارش با بافت و رنگ تجربه می‌کرد."], ["ابوالحسن صدیقی", "مجسمه‌ساز و نقاش ایرانی (1894–1995)", "ابوالحسن صدیقی هنرمند و استاد دانشکده‌ی هنرهای زیبا بود و مجسمه‌ی فردوسی در تهران از آثار اوست."], ["محسن وزیری‌مقدم", "نقاش و استاد ایرانی (1924–2018)", "وزیری‌مقدم از چهره‌های مهم نقاشی مدرن ایران و استاد دانشگاه تهران بود."], ["ایران درودی", "هنرمند زن ایرانی (1936–2021)", "ایران درودی نقاش ایرانی بود و آثارش در نمایشگاه‌های متعددی در ایران و جهان عرضه شد."], ["فریده لاشایی", "نقاش ایرانی (1944–2013)", "فریده لاشایی نقاش و هنرمند چندرسانه‌ای ایرانی بود و آثارش به حافظه، جنگ و مرگ می‌پردازند."], ["حسین بهزاد", "نقاش ایرانی (1894–1968)", "حسین بهزاد مینیاتوریست برجسته‌ی ایرانی بود و سنت نگارگری را در دوره‌ی معاصر ادامه داد."], ["منیر شاهرودی فرمانفرماییان", "هنرمند ایرانی (1922–2019)", "منیر فرمانفرماییان با آینه‌کاری و هندسه‌ی ایرانی، آثاری درخشان و مدرن آفرید."], ["ایدین آغداشلو", "نقاش ایرانی (متولد 1940)", "آغداشلو نقاش، منتقد و پژوهشگر هنر ایرانی است."], ["مارکوس گریگوریان", "هنرمند ایرانی-ارمنی (1925–2007)", "مارکوس گریگوریان از پیشگامان هنر مدرن ایران و جنبش سقاخانه بود و با مصالح خاکی و بافت‌های زمینی کار می‌کرد."]];
if(FA)DIRECTORY.forEach((p,i)=>{const d=FA_DIR[i];p.fa=d[0];p.r=d[1];p.b=[d[2]]});

/* ===== DIRECTORY (data: Wikipedia intros; portraits: Wikimedia Commons) ===== */
(()=>{
const dir=$('dir'),grid=$('dirGrid'),det=$('dirDet');let tab='all',q='';
const ini=n=>n.split(' ').filter(w=>/^[A-Za-zÀ-ž]/.test(w)).slice(0,2).map(w=>w[0]).join('');
const esc2=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function draw(){
  const L=DIRECTORY.map((p,i)=>[p,i]).filter(([p])=>(tab==='all'||p.g===tab)&&(p.n.toLowerCase().includes(q)||(p.fa||'').includes(q)));
  grid.innerHTML=L.length?L.map(([p,i])=>`<button class="d-card" data-i="${i}"><span class="d-av">${p.i?`<img src="${p.i}" alt="" loading="lazy">`:`<b>${ini(p.n)}</b>`}</span><span class="p-name">${esc2(p.fa||p.n)}<small>${esc2(p.r)}</small></span></button>`).join(''):'<p class="d-empty">'+(FA?'نقاشی پیدا نشد.':'No painters found.')+'</p>';
}
function open(){dir.classList.add('open');dir.setAttribute('aria-hidden','false');document.body.classList.add('locked');dir.scrollTop=0;draw()}
function close(){det.classList.remove('open','show');dir.classList.remove('open');dir.setAttribute('aria-hidden','true');document.body.classList.remove('locked')}
document.addEventListener('click',e=>{const v=e.target.closest&&e.target.closest('#visitAll');if(v){e.preventDefault();e.stopPropagation();open()}},true);
$('dirClose').onclick=close;
$('dirTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tab=b.dataset.t;[...$('dirTabs').children].forEach(x=>x.classList.toggle('on',x===b));draw()});
$('dirQ').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();draw()});
let fromEl=null;
const fbox=(f,r)=>{f.style.left=r.left+'px';f.style.top=r.top+'px';f.style.width=r.width+'px';f.style.height=r.height+'px'};
function openDet(card){
  const p=DIRECTORY[card.dataset.i],av=card.querySelector('.d-av'),r=av.getBoundingClientRect();fromEl=card;
  det.innerHTML=`<button class="d-x" id="dX">Back</button><div class="d-fly" id="dFly">${p.i?`<img src="${p.i}" alt="${esc2(p.n)}">`:`<b>${ini(p.n)}</b>`}</div><div class="d-txt" id="dTxt"><h3>${esc2(p.fa||p.n)}</h3><div class="kicker">${esc2(p.r)}</div>${p.b.map(t=>`<p>${esc2(t)}</p>`).join('')}<a class="d-link" href="${p.u}" target="_blank" rel="noopener">${FA?'مشاهده‌ی پروفایل کامل در ویکی‌پدیا ↗':'Full profile on Wikipedia ↗'}</a></div>`;
  const f=$('dFly'),t=$('dTxt');f.style.transition='none';fbox(f,r);f.offsetWidth;f.style.transition='';
  av.style.visibility='hidden';det.classList.add('open');
  const vw=innerWidth,vh=innerHeight,s=Math.min(vw*.55,vh*.34,260),top=Math.max(70,(vh-s-250)/2);
  fbox(f,{left:(vw-s)/2,top,width:s,height:s});
  t.style.top=(top+s+24)+'px';t.style.maxHeight=(vh-top-s-60)+'px';
  setTimeout(()=>det.classList.add('show'),50);
  $('dX').onclick=closeDet;
}
function closeDet(){
  if(!fromEl||!det.classList.contains('open'))return;
  det.classList.remove('show');const c=fromEl,av=c.querySelector('.d-av');
  const r=av.getBoundingClientRect();av.style.visibility='hidden';fbox($('dFly'),r);
  setTimeout(()=>{det.classList.remove('open');av.style.visibility='';fromEl=null},850);
}
grid.addEventListener('click',e=>{const b=e.target.closest('.d-card');if(b)openDet(b)});
det.addEventListener('click',e=>{if(e.target===det)closeDet()});
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(det.classList.contains('open'))closeDet();else if(dir.classList.contains('open'))close()});
// wiki links on the four featured profiles
window.WIKI=n=>{const k=n.split(' ').pop().toLowerCase();const m=DIRECTORY.find(p=>p.n.toLowerCase().includes(k));return m?m.u:''};
})();



const chk='<svg viewBox="0 0 24 24"><path d="M22.5 12.5c0-1.58-.88-2.95-2.18-3.66.54-1.4.3-3.04-.82-4.16-1.12-1.12-2.76-1.36-4.16-.82C14.63 2.58 13.26 1.7 11.68 1.7s-2.95.88-3.66 2.18c-1.4-.54-3.04-.3-4.16.82-1.12 1.12-1.36 2.76-.82 4.16C1.74 9.55.86 10.92.86 12.5s.88 2.95 2.18 3.66c-.54 1.4-.3 3.04.82 4.16 1.12 1.12 2.76 1.36 4.16.82.71 1.3 2.08 2.18 3.66 2.18s2.95-.88 3.66-2.18c1.4.54 3.04.3 4.16-.82 1.12-1.12 1.36-2.76.82-4.16 1.3-.71 2.18-2.08 2.18-3.66zm-12.2 4.2L6.6 13l1.4-1.4 2.3 2.3 5.7-5.7 1.4 1.4-7.1 7.1z"/></svg>';
const ic={rp:'<svg viewBox="0 0 24 24"><path d="M1.75 12c0-4.28 3.47-7.75 7.75-7.75h5c4.28 0 7.75 3.47 7.75 7.75s-3.47 7.75-7.75 7.75H9l-4.5 2.5v-3.2A7.74 7.74 0 011.75 12z"/></svg>',rt:'<svg viewBox="0 0 24 24"><path d="M4.5 3.9l4.4 4.4-1.1 1.1-2.5-2.5V16c0 1.1.9 2 2 2H13v1.5H7.3c-1.9 0-3.5-1.6-3.5-3.5V6.9L1.3 9.4.2 8.3l4.3-4.4zm15 16.2l-4.4-4.4 1.1-1.1 2.5 2.5V8c0-1.1-.9-2-2-2H11V4.5h5.7c1.9 0 3.5 1.6 3.5 3.5v9.1l2.5-2.5 1.1 1.1-4.3 4.4z"/></svg>',lk:'<svg viewBox="0 0 24 24"><path d="M12 21.4l-1.2-1C5.4 15.6 2 12.6 2 8.9 2 6 4.3 3.8 7.1 3.8c1.6 0 3.1.7 4.9 2.4 1.8-1.7 3.3-2.4 4.9-2.4C19.700 3.800 22 6 22 8.900c0 3.700-3.400 6.700-8.800 11.500z"/></svg>',vw:'<svg viewBox="0 0 24 24"><path d="M8.8 2.5h2.4v19H8.8zm-5 9h2.4v10H3.800zm10 -5h2.400v15h-2.400zm5 4h2.400v11h-2.400z"/></svg>'};
$('tFeed').innerHTML=PAINTERS.map((p,i)=>`<article class="tw" style="transition-delay:${i*150}ms">
  <img src="${PORTRAITS[p.img]}" style="object-position:${p.pos}" alt="${p.name}">
  <div class="tw-b"><div class="tw-top"><b>${p.en||p.name}</b>${chk}<span>${p.handle}</span></div>
  <div class="tw-txt">${p.tweet}</div><div class="tw-date">${p.date}</div>
  <div class="tw-act"><button class="rp" type="button" aria-label="Reply">${ic.rp}<em>${T.rc[i]}</em></button><span class="rt">${ic.rt}${p.rt}</span><span class="lk">${ic.lk}${p.lk}</span><span>${ic.vw}${p.vw}</span></div>
  <form class="tw-form" hidden><textarea required maxlength="280" placeholder="${T.reply}"></textarea><input type="email" required placeholder="${T.email}"><div><small></small><button>${T.btn}</button></div></form>
  <div class="tw-replies"></div></div></article>`).join('');
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store=JSON.parse(localStorage.getItem('paintComments')||'[]'); /* [{i,text,email,t}] */
function addReply(c,save){
  const box=document.querySelectorAll('#tFeed .tw')[c.i].querySelector('.tw-replies'),h=esc(c.email.split('@')[0]),
  d=new Date(c.t).toLocaleString(T.loc,{hour:'numeric',minute:'2-digit',month:'short',day:'numeric',year:'numeric'});
  box.insertAdjacentHTML('beforeend',`<div class="tw-rep"><span class="av">${h[0].toUpperCase()}</span><div><div class="tw-top"><b>${h}</b><span>@${h.toLowerCase()} · ${d}</span></div><div class="tw-txt">${esc(c.text)}</div><div class="tw-rto">${T.to} <a>${PAINTERS[c.i].handle}</a></div></div></div>`);
}
store.forEach(c=>addReply(c));
document.querySelectorAll('#tFeed .tw').forEach((a,i)=>{const n=store.filter(c=>c.i===i).length;if(n)a.querySelector('.rp em').textContent=n+' '+T.newr});
$('tFeed').addEventListener('click',e=>{const b=e.target.closest('.rp');if(!b)return;const f=b.closest('.tw').querySelector('.tw-form');f.hidden=!f.hidden;if(!f.hidden)f.querySelector('textarea').focus()});
$('tFeed').addEventListener('input',e=>{if(e.target.matches('textarea'))e.target.closest('form').querySelector('small').textContent=e.target.value.length+'/280'});
$('tFeed').addEventListener('submit',e=>{e.preventDefault();const f=e.target,a=f.closest('.tw'),i=[...document.querySelectorAll('#tFeed .tw')].indexOf(a);
  const c={i,text:f.querySelector('textarea').value.trim(),email:f.querySelector('input').value.trim(),t:Date.now()};if(!c.text)return;
  store.push(c);localStorage.setItem('paintComments',JSON.stringify(store));addReply(c);
  const em=a.querySelector('.rp em');em.textContent=store.filter(x=>x.i===i).length+' '+T.newr;f.reset();f.querySelector('small').textContent='';f.hidden=true});
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){$('tFeed').classList.add('t-in');o.disconnect()}}),{threshold:.15}).observe($('tFeed'));


/* ===== EXHIBITION ===== */
const WALL_SRC='/assets/img-1ac913ce3e.webp'; /* put the empty-wall image path/data-URI here; CSS plaster is used until then */
(()=>{
  const ex=$('exhibition'),img=$('exPaintImg'),walk=$('exWalk'),xb=$('exX'),cap=$('exCap');
  if(WALL_SRC)$('exWall').innerHTML='<img src="'+WALL_SRC+'" alt="">';
  let st=0,lock=false,P=0,idx=0,busy=false,vo=false;
  const setP=v=>{P=Math.max(0,Math.min(1,v));ex.style.setProperty('--p',P)};
  const view=()=>{const r=ex.getBoundingClientRect();return Math.abs(r.top)<innerHeight*.35};
  const upd=()=>xb.classList.toggle('on',st>=2&&view());
  function paint(i,fade){
    idx=(i+N)%N;const a=ARTWORKS[idx];
    const set=()=>{img.src=a.src;img.alt=a.title;
      cap.innerHTML='<b>'+a.title+'</b><small>'+pad(idx+1)+' / '+pad(N)+'</small>'};
    if(!fade){set();return}
    busy=true;img.classList.add('swap');
    setTimeout(()=>{set();(img.decode?img.decode():Promise.resolve()).catch(()=>{}).then(()=>{img.classList.remove('swap');setTimeout(()=>busy=false,350)})},350);
  }
  paint(0);
  $('exPrev').onclick=()=>{if(!busy&&st>=3)paint(idx-1,true)};
  $('exNext').onclick=()=>{if(!busy&&st>=3)paint(idx+1,true)};

  /* enter: button stays hidden (.in-ex) until the user leaves with the X */
  $('exEnter').onclick=()=>{if(st)return;st=1;ex.classList.add('entering','in-ex');
    setTimeout(()=>{ex.classList.add('inside');setTimeout(()=>{ex.classList.remove('entering');st=2;upd()},900)},1900)};

  /* walk: dragging scrubs painting + wall zoom together */
  function grow(){if(st!==2||lock)return false;lock=true;st=3;ex.classList.add('grown');setP(1);walk.classList.remove('drag');setTimeout(()=>lock=false,1500);return true}
  let drag=null;
  walk.addEventListener('pointerdown',e=>{if(st!==2)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId};walk.setPointerCapture(e.pointerId);
    walk.classList.add('drag');ex.classList.add('walking')});
  walk.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y,dist=Math.hypot(dx,dy),range=Math.min(innerHeight*.28,220);
    drag.max=Math.max(drag.max||0,dist);setP(dist/range);walk.style.transform=`translate(${dx*.35}px,${dy*.35}px)`});
  const endDrag=e=>{if(!drag||(e&&e.pointerId!==drag.id))return;const d=drag;drag=null;walk.style.transform='';
    ex.classList.remove('walking');walk.classList.remove('drag');
    if(P>.35||(!d.max||d.max<8))grow();else setP(0)};
  walk.addEventListener('pointerup',endDrag);walk.addEventListener('pointercancel',endDrag);
  walk.addEventListener('click',e=>{if(!e.detail&&st===2)grow()});

  /* full-screen viewer with zoom + pan */
  const vw=$('exView'),vs=$('evStage'),vi=$('evImg');let s=1,tx=0,ty=0;const pts=new Map();let pd=0;
  const clamp=()=>{s=Math.min(6,Math.max(1,s));const lx=vi.clientWidth*(s-1)/2,ly=vi.clientHeight*(s-1)/2;
    tx=Math.max(-lx,Math.min(lx,tx));ty=Math.max(-ly,Math.min(ly,ty));vi.style.transform=`translate(${tx}px,${ty}px) scale(${s})`};
  const zoomAt=(px,py,ns)=>{ns=Math.min(6,Math.max(1,ns));const r=ns/s;tx=px-(px-tx)*r;ty=py-(py-ty)*r;s=ns;clamp()};
  const cx=()=>innerWidth/2,cy=()=>innerHeight/2;
  function openView(){vi.src=ARTWORKS[idx].src;s=1;tx=ty=0;clamp();vw.classList.add('open');vw.setAttribute('aria-hidden','false');vo=true}
  function closeView(){vw.classList.remove('open');vw.setAttribute('aria-hidden','true');vo=false;pts.clear()}
  $('exViewBtn').onclick=()=>{if(st>=3)openView()};
  $('evClose').onclick=closeView;
  $('evIn').onclick=()=>zoomAt(0,0,s*1.5);$('evOut').onclick=()=>zoomAt(0,0,s/1.5);$('evReset').onclick=()=>{s=1;tx=ty=0;clamp()};
  vs.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX-cx(),e.clientY-cy(),s*Math.exp(-e.deltaY*.0015))},{passive:false});
  vs.addEventListener('dblclick',e=>{s>1.01?(s=1,tx=ty=0,clamp()):zoomAt(e.clientX-cx(),e.clientY-cy(),2.5)});
  vs.addEventListener('pointerdown',e=>{vs.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){const[a,b]=[...pts.values()];pd=Math.hypot(a.x-b.x,a.y-b.y)}vs.classList.add('pan')});
  vs.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;
    if(pts.size===2){const o=[...pts.entries()].find(([k])=>k!==e.pointerId)[1];
      p.x=e.clientX;p.y=e.clientY;const d=Math.hypot(p.x-o.x,p.y-o.y);if(pd)zoomAt((p.x+o.x)/2-cx(),(p.y+o.y)/2-cy(),s*d/pd);pd=d}
    else{tx+=e.clientX-p.x;ty+=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;clamp()}});
  const up=e=>{pts.delete(e.pointerId);pd=0;if(!pts.size)vs.classList.remove('pan')};
  vs.addEventListener('pointerup',up);vs.addEventListener('pointercancel',up);

  /* leave: fade to black, back to the door, Enter exhibition active again */
  xb.onclick=()=>{if(st<2||ex.classList.contains('leaving'))return;closeView();ex.classList.add('leaving');xb.classList.remove('on');
    setTimeout(()=>{ex.classList.remove('inside','grown','in-ex','walking');setP(0);lock=false;drag=null;walk.style.transform='';st=0;paint(0);
      requestAnimationFrame(()=>requestAnimationFrame(()=>ex.classList.remove('leaving')))},1000)};

  /* page scroll is locked on this section from the moment you enter until you press X */
  const hold=()=>st>=2&&view();
  addEventListener('wheel',e=>{if(!hold())return;e.preventDefault();if(!vo&&st===2&&e.deltaY>0)grow()},{passive:false});
  addEventListener('touchmove',e=>{if(hold())e.preventDefault()},{passive:false});
  addEventListener('keydown',e=>{
    if(e.key==='Escape'&&vo){closeView();return}
    if(!hold())return;
    if(['ArrowDown','PageDown','ArrowUp','PageUp','Home','End',' '].includes(e.key)){e.preventDefault();if(st===2&&!vo&&['ArrowDown','PageDown'].includes(e.key))grow()}
    else if(st>=3&&!vo&&e.key===(FA?'ArrowLeft':'ArrowRight')&&!busy)paint(idx+1,true);
    else if(st>=3&&!vo&&e.key===(FA?'ArrowRight':'ArrowLeft')&&!busy)paint(idx-1,true)});
  addEventListener('scroll',()=>{if(st===1&&view())scrollTo(0,ex.offsetTop);upd()},{passive:true});
})();

const burger=$('burger');
function toggleMenu(f){const o=document.body.classList.toggle('menu-open',f);burger.setAttribute('aria-expanded',o)}
burger.onclick=()=>toggleMenu();
document.querySelectorAll('#menu a').forEach(a=>a.onclick=()=>toggleMenu(false));
addEventListener('keydown',e=>e.key==='Escape'&&toggleMenu(false));
const bgs=[...document.querySelectorAll('#bg img')],slides=[...document.querySelectorAll('.slide')];
let current=-1;
function setActive(i){
  if(i===current)return;current=i;
  bgs.forEach((e,k)=>e.classList.toggle('active',k===i));
  slides.forEach((e,k)=>e.classList.toggle('active',k===i));
  $('cur').textContent=pad(i+1);
  $('prog').style.transform=`scaleX(${(i+1)/N})`;
}
function onScroll(){
  const el=$('story'),total=el.offsetHeight-innerHeight;
  const p=total>0?Math.min(Math.max(-el.getBoundingClientRect().top/total,0),.9999):0;
  setActive(Math.floor(p*N));
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);

/* ===== SPLASH ===== */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const imgs=[...document.querySelectorAll('#grid img')];let loaded=0;
Promise.all(imgs.map(im=>new Promise(res=>{
  const d=()=>{loaded++;$('splashCount').textContent=Math.round(loaded/N*100)+'%';res()};
  im.complete?d():(im.onload=im.onerror=d);
}))).then(async()=>{
  setActive(0);
  document.querySelectorAll('.tile').forEach((t,i)=>t.style.transitionDelay=(i*110)+'ms');
  await wait(150);$('grid').classList.add('in');
  await wait(2000);
  $('splashLabel').classList.add('hide');$('splashCount').classList.add('hide');
  document.querySelectorAll('.tile').forEach(t=>t.style.transitionDelay='0ms');
  await wait(300);
  $('grid').classList.add('enter');          // zoom in + opacity → 0
  await wait(900);
  $('splash').classList.add('done');         // hero revealed
  document.body.classList.remove('locked');
  document.body.classList.add('ready');
  scrollTo(0,0);onScroll();
});
const MORE_TW=[[0, "Started 14 paintings today. Finished 0. Productivity is a Renaissance myth.", -1], [1, "Client: 'Can you make it a little less ceiling?' Brother, it IS the ceiling.", -1], [2, "My art school group chat has been 'Leo is typing...' since 1503.", -1], [3, "My lighting is dramatic because my life is dramatic. Don't @ me.", -1], [4, "Painted myself again. Not vanity. Budget: models cost money, mirrors don't.", -1], [5, "Spent 3 months on one pearl earring. Commission said 'quick portrait'.", -1], [6, "Nobody: ... Me at 2am: let's add one more nightmare to the wall.", -1], [7, "Strapped myself to a ship mast for 'research'. Yes, the sea was rude.", -1], [8, "Liberty leading the people but nobody leading me to lunch.", -1], [9, "Fog? Haystack? Pond? I just keep painting the same thing at different times. It's called range.", -1], [10, "Having a wonderful time. Please don't look at my sky.", -1], [11, "More gold. Always more gold. The word 'subtle' is not in my studio.", -1], [12, "Changed my style again. Please update your expectations. And your noses.", -1], [13, "Wake up, melt a clock, eat chocolate. Normal Tuesday.", -1], [14, "Doctor: rest. Me: new self-portrait. Same energy.", -1], [15, "Yes it's a flower. No, it's not THAT. Stop it.", -1], [16, "Drew a wave, 36 views of a mountain. Still no one asks about my cat.", -1], [17, "Dead island, 5 versions. Why stop at one when gloom scales?", -1], [18, "Sunlight is just paint that arrived early. Prove me wrong.", -1], [19, "Apples will wait. Models won't. Chose apples.", -1], [20, "Sold one painting in my life. Now my sunflowers are on every mug. Wild.", -1], [21, "They said copy the masters. I did. Then I made it better. Respectfully.", -1], [22, "Safavid miniatures, but make it \u2728 elegant \u2728", -1], [23, "Detail is a love language. Ask any miniature.", -1], [24, "Painted a rain of light again. Sorry not sorry.", -1], [25, "Went to look for the sun. Found a poem. Took the poem.", -1], [26, "Not everyone is going to like my work. Good. Most people don't have taste either.", -1], [27, "Letters, but they're art. Calligraphy is a vibe.", -1], [28, "Abstract isn't 'I can't paint'. Abstract is 'I can, and chose not to'.", -1], [29, "Painting is just waiting with good brushes.", -1]];
if(FA){const FT=["امروز چهارده‌تا تابلو شروع کردم، هیچ‌کدوم تموم نشد. تهرانی‌ها بگن «فردا» یعنی رنسانس.", "مشتری: «ببخشید میشه یه کم سقفش کمتر باشه؟» داداش این خودِ سقفه، قربونت.", "گروه تلگرامی کلاس نقاشی از ۱۵۰۳ نوشته «لئوناردو در حال تایپ…». هنوز نیومده.", "نورپردازی کارم دراماتیکه چون زندگیم شبیه ترافیک ساعت ۶ عصر بزرگراه همته. منشن نکنید.", "باز خودمو کشیدم. غرور نیست؛ مدل پول می‌خواد، آینه فقط یه چایی می‌خواد.", "سه ماه رو یه گوشواره‌ی مروارید کار کردم. سفارش‌دهنده گفته بود «سریع‌ترین پرتره». تعارف نکنید، پولش کو؟", "هیچ‌کس: … من ساعت ۲ نصفه‌شب: بیاین یه کابوس دیگه هم به دیوار اضافه کنیم.", "برای «تحقیق» خودمو به دکل کشتی بستم. دریا خیلی بی‌ملاحظه بود، یه تعارف خشک و خالی هم نکرد.", "آزادی مردم رو رهبری می‌کنه، ولی کسی منو برای ناهار صدا نمی‌کنه. دلم یه چلوکباب می‌خواد.", "مه؟ انبار کاه؟ برکه؟ همون یه چیزو ساعت‌های مختلف می‌کشم. اسمش «تنوعه»، قیمتش هم دلاری.", "دارم خیلی خوش می‌گذرونم. فقط لطفاً به آسمون تابلوم نگاه نکنید، حالم بد می‌شه.", "طلا، طلای بیشتر، باز هم طلا. کلمه‌ی «ساده» تو کارگاه من ممنوعه، مثل پیک‌نیک بدون سیب‌زمینی.", "سبکمو دوباره عوض کردم. لطفاً انتظارتون رو آپدیت کنید. بینی‌هاتونو هم.", "صبح پا می‌شم، یه ساعت آب می‌کنم، شکلات می‌خورم. یه سه‌شنبه‌ی معمولی تو خونه‌ی ما.", "دکتر: «استراحت کنید.» من: «یه خودنگاره‌ی دیگه.» دکتر: «پس دست‌کم چای بخورید.»", "آره گله. نه، اون چیزی که شما فکر می‌کنید نیست. لطفاً تمومش کنید، خاله‌خانباجی بازی بسه.", "یه موج کشیدم، سی‌وشش‌تا نمای کوه. هنوز هیچ‌کس نپرسیده گربه‌م چطوره.", "جزیره‌ی مردگان، پنج نسخه. چرا یکی؟ غم رو که نباید قطره‌چکونی خرج کرد.", "نور خورشید فقط رنگیه که زودتر از بقیه رسیده، مثل مهمونی که ساعت ۶ میاد برای شام ۹. ثابت کنید اشتباهه.", "سیب‌ها صبر می‌کنن، مدل‌ها نه. من هم سیب رو انتخاب کردم و چایی‌ام هم سر جاشه.", "تو کل عمرم یه تابلو فروختم. الان آفتابگردون‌هام روی هر لیوانیه. دنیا عجیب جاییه، داداش.", "گفتن از استادها کپی کن. کردم. بعدش بهترش کردم. با کمال احترام و تعارف.", "مینیاتور صفوی، ولی ✨ شیک و مجلسی ✨ مثل سفره‌ی عقد.", "جزئیات زبون عشقه. از هر مینیاتوری بپرسید، سر قلم یه تار مو بود.", "دوباره بارونِ نور کشیدم. ببخشید، پشیمون نیستم. قربون شما.", "رفتم دنبال خورشید بگردم، یه شعر پیدا کردم. شعر رو برداشتم، خورشید رو بذارین واسه فردا.", "همه از کارم خوششون نمیاد. اشکال نداره؛ بعضی‌ها هم از فسنجون بدشون میاد.", "حروف، ولی هنر. خوشنویسی یه حال‌وهواست؛ یه «ن» که به جای نون، مغزتو سیر می‌کنه.", "انتزاعی یعنی «بلد نیستم بکشم» نیست. یعنی «بلدم، ولی نکشیدن رو انتخاب کردم» — مثل تعارف.", "نقاشی یعنی با قلم‌موی خوب منتظر موندن. مثل صف نون سنگک ساعت ۷ صبح."];MORE_TW.forEach((t,k)=>t[1]=FT[k])}

(()=>{
const ov=$('tMore'),box=$('tmGrid');
const dirAv=i=>DIRECTORY[i].i;
const hd=n=>'@'+n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z]/g,'').slice(0,14);
const ini=n=>n.split(' ').filter(w=>/^[A-Za-z]/.test(w)).slice(0,2).map(w=>w[0]).join('');
const kfmt=n=>n>=1000?(n/1000).toFixed(1).replace('.0','')+(FA?' هزار':'K'):n;
const R=(a,b)=>Math.floor(a+Math.random()*(b-a));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const mo=FA?['3 ژانویه','14 فوریه','9 مارس','21 آوریل','30 مه','8 ژوئن','17 ژوئیه','2 اوت','25 سپتامبر','11 اکتبر','6 نوامبر','19 دسامبر']:['Jan 3','Feb 14','Mar 9','Apr 21','May 30','Jun 8','Jul 17','Aug 2','Sep 25','Oct 11','Nov 6','Dec 19'];
function fill(){
  // different painters each time: one tweet per painter first
  const seen=new Set(),pick=[];
  shuf(MORE_TW).forEach(t=>{if(!seen.has(t[0])&&pick.length<12){seen.add(t[0]);pick.push(t)}});
  box.innerHTML=pick.map(([i,txt,a],k)=>{const p=DIRECTORY[i],rt=R(40,9000),lk=R(rt,rt*6);
  return `<article class="tw tm-card" data-d="${i}" style="transition-delay:${k*70}ms">
  ${p.i?`<img src="${p.i}" alt="">`:`<span class="tm-av">${ini(p.n)}</span>`}
  <div class="tw-b"><div class="tw-top"><b>${esc(p.n)}</b>${chk}<span>${hd(p.n)}</span></div>
  <div class="tw-txt">${esc(txt)}</div>${a>=0?`<img class="tm-art" src="${ARTWORKS[a%ARTWORKS.length].src}" alt="">`:''}
  <div class="tw-date">${mo[R(0,12)]}</div>
  <div class="tw-act"><span>${ic.rp}${kfmt(R(5,900))}</span><span class="rt">${ic.rt}${kfmt(rt)}</span><span class="lk">${ic.lk}${kfmt(lk)}</span><span>${ic.vw}${kfmt(lk*R(8,30))}</span></div></div></article>`}).join('');
  requestAnimationFrame(()=>requestAnimationFrame(()=>box.classList.add('t-in')));
}
function show(){box.classList.remove('t-in');fill();ov.classList.add('open');ov.setAttribute('aria-hidden','false');document.body.classList.add('locked');ov.scrollTop=0}
function hide(){ov.classList.remove('open');ov.setAttribute('aria-hidden','true');document.body.classList.remove('locked')}
$('tMoreBtn').addEventListener('click',show);
$('tmClose').onclick=hide;
$('tmShuffle').onclick=()=>{box.classList.remove('t-in');ov.scrollTop=0;setTimeout(fill,250)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('open')&&!prof.classList.contains('open'))hide()});
})();

/* ===== LANGUAGE (EN / FA) ===== */
$('lang').textContent=FA?'EN':'FA';
$('lang').onclick=()=>{const n=FA?'en':'fa';try{localStorage.setItem('lang',n)}catch(e){}
  /* reload this same file/URL (any path) with the new language */
  if(/^(https?|file):$/.test(location.protocol)){const u=new URL(location.href);u.hash='';u.searchParams.set('lang',n);location.replace(u.href)}else location.reload()};
if(FA){
  const q=(sel,h)=>{const e=document.querySelector(sel);if(e)e.innerHTML=h};
  q('.splash-label','<b>Galerie</b>ورود به دنیای تصاویر');
  [['۰۱','مجموعه'],['۰۲','نمایشگاه‌ها'],['۰۳','درباره'],['۰۴','تماس']].forEach((t,i)=>document.querySelectorAll('#menu a')[i].innerHTML='<small>'+t[0]+'</small>'+t[1]);
  const h=document.querySelectorAll('h1.main span i');h[0].textContent='هنر و حرکت';h[1].textContent='در هم‌آمیخته';
  document.querySelector('h1.main').setAttribute('aria-label','هنر و حرکت در هم‌آمیخته');
  q('.vert','برای دیدن اسکرول کنید');
  q('#exEnter .ex-enter-box','ورود به نمایشگاه <span>←</span>');
  $('exWalk').setAttribute('aria-label','برای نزدیک شدن به نقاشی بکشید');
  $('exViewBtn').setAttribute('aria-label','نمایش تمام‌صفحه‌ی نقاشی');
  $('exPrev').setAttribute('aria-label','نقاشی قبلی');$('exNext').setAttribute('aria-label','نقاشی بعدی');
  $('exX').setAttribute('aria-label','خروج از نمایشگاه');
  $('evClose').textContent='بستن';$('pfClose').textContent='بستن';
  $('evOut').setAttribute('aria-label','کوچک‌نمایی');$('evIn').setAttribute('aria-label','بزرگ‌نمایی');
  $('pHint').textContent='به چپ اسکرول کنید ←';
  q('.p-head .kicker','دست‌های پشت آثار');q('.p-head h2','نقاشان');
  q('.t-head .kicker','خط زمانی، تا ابد');q('.t-head h2','توییتر نقاشان');
  q('#about','هنر منتخب،<br>در حرکت.');
  q('.news label','خبرنامه');$('em').placeholder='ایمیل شما';q('.news button','عضویت');
  const c=document.querySelectorAll('.f-cols>div');
  c[0].innerHTML='<h4>Galerie</h4><p>گالری‌ای برای آثار هنری منتخب که تصویر و حرکت را کنار هم می‌گذارد. این متن نمونه است و می‌توانید آن را عوض کنید.</p>';
  c[1].innerHTML='<h4>کاوش</h4><a href="#story">مجموعه</a><a href="#exhibition">نمایشگاه‌ها</a><a href="#about">درباره</a><a href="#contact">تماس</a>';
  c[2].innerHTML='<h4>بازدید</h4><p>۵۸ خیابان بوآرگار<br>پاریس ۸۴۷۱۲<br>سه‌شنبه تا یکشنبه، ۱۰:۰۰ – ۱۹:۰۰</p>';
  c[3].innerHTML='<h4>دنبال کنید</h4><a href="#">اینستاگرام</a><a href="#">پینترست</a><a href="#">فیسبوک</a>';
  q('.f-bot','<span>© 2025 Galerie. تمامی حقوق محفوظ است.</span><a href="#">بازگشت به بالا ↑</a>');
  /* directory + "view more" overlay labels */
  $('tMoreBtn').textContent='مشاهده‌ی بیشتر';$('tmShuffle').textContent='تازه‌سازی';$('tmClose').textContent='بستن';
  q('.tm-bar h3','توییتر نقاشان');
  $('dirClose').textContent='بستن';q('#dir h2','همه‌ی نقاشان');
  [['all','همه'],['f','بین‌المللی'],['i','ایرانی']].forEach(([k,t])=>{const b=document.querySelector('#dirTabs [data-t="'+k+'"]');if(b)b.textContent=t});
  $('dirQ').placeholder='جستجو با نام…';
  new MutationObserver(()=>{const b=$('dX');if(b&&b.textContent==='Back')b.textContent='بازگشت'}).observe($('dirDet'),{childList:true});
  /* Persian digits for every text node, including ones added later */
  const D='۰۱۲۳۴۵۶۷۸۹',cv=t=>t.replace(/[0-9]/g,d=>D[d]),has=n=>/[0-9]/.test(n.nodeValue);
  const skip=n=>{const p=n.parentNode;return !p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)};
  const fix=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:x=>has(x)&&!skip(x)?1:2});
    const a=[];let x;while(x=w.nextNode())a.push(x);a.forEach(x=>x.nodeValue=cv(x.nodeValue))};
  fix(document.body);
  new MutationObserver(ms=>ms.forEach(m=>{
    if(m.type==='characterData'){if(has(m.target)&&!skip(m.target))m.target.nodeValue=cv(m.target.nodeValue)}
    else m.addedNodes.forEach(n=>n.nodeType===1?fix(n):(n.nodeType===3&&has(n)&&!skip(n)&&(n.nodeValue=cv(n.nodeValue))))
  })).observe(document.body,{childList:true,subtree:true,characterData:true});
}

}
