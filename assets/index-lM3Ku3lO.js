(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const oo=[{id:"food",stepLabel:"01 / 04 · Аппетит",title:"Насколько хочется поесть в воскресенье к 18:00?",leftLabel:"Просто кофе и болтать",rightLabel:"Вкусно и плотно поесть",stops:[{value:1,label:"Только напитки"},{value:2,label:"Кофе + булочка"},{value:3,label:"Небольшие закуски"},{value:4,label:"Нормальный ужин"},{value:5,label:"Плотно поесть"}],reactions:{1:"Ок, идём по кофейной и барной программе без тяжёлых тарелок.",2:"Лёгкий режим: кофе, выпечка и максимум внимания к разговору.",3:"Принято. Закуски тоже считаются ужином.",4:"Голодным тебя не оставим.",5:"Понял запрос: горячий рамен, том ям или пицца из печи на первом плане."}},{id:"drinks",stepLabel:"02 / 04 · Градус",title:"Что по напиткам на этот вечер?",leftLabel:"Кофе, какао, без алко",rightLabel:"Вино, коктейль или сидр",stops:[{value:1,label:"Строго без алко"},{value:2,label:"Скорее кофе/чай"},{value:3,label:"По настроению"},{value:4,label:"Бокал вина/сидра"},{value:5,label:"Давай в бар!"}],reactions:{1:"Безалкогольный маршрут: спешелти, какао, пряные чаи и десерты.",2:"Упор на вкусный кофе, а дальше уже как пойдёт вечер.",3:"Подойдут места, где есть и отличный кофе, и хороший бокал к вечеру.",4:"Бокал вина или крафтового сидра в непафосном месте звучит отлично.",5:"Поднимаем бары и места с настойками в верхнюю часть списка."}},{id:"indoor",stepLabel:"03 / 04 · Декабрьский фактор",title:"Прогулка по зимнему Питеру или сразу в тепло?",leftLabel:"Погулять в огоньках и у воды",rightLabel:"Сразу в уютное тепло",stops:[{value:1,label:"Хочу погулять"},{value:2,label:"Чуть пройтись и греться"},{value:3,label:"50 на 50"},{value:4,label:"Быстрее в тепло"},{value:5,label:"Сразу под крышу"}],reactions:{1:"Каток у залива, гирлянды, уличные очаги и горячий стаканчик в руках.",2:"Гуляем, пока не замёрзнем.",3:"И дворик в огоньках, и тёплый зал в паре шагов.",4:"Минимальный забег от метро и сразу под уютный мягкий свет.",5:"Руководство компании полностью поддерживает твой выбор."}},{id:"lively",stepLabel:"04 / 04 · Децибелы",title:"Какая атмосфера вокруг тебе ближе?",leftLabel:"Камерно и тихо",rightLabel:"Поживее: музыка, винил, люди",stops:[{value:1,label:"Тишина и камерность"},{value:2,label:"Спокойно"},{value:3,label:"Умеренный гул"},{value:4,label:"Живо и музыкально"},{value:5,label:"Движ и энергия"}],reactions:{1:"Укромный столик, свечи или крыша, где слышно каждое слово.",2:"Спокойный фон без толп, можно нормально поговорить.",3:"Живое городское место, но без необходимости перекрикивать музыку.",4:"Винил, живой фон или классный шум открытой кухни.",5:"Ставим повыше живые пространства с музыкой и вечерней суетой."}}],is=[{value:1,emoji:"😬",label:"Не очень"},{value:2,emoji:"🫤",label:"Ну такое"},{value:3,emoji:"🙂",label:"Можно"},{value:4,emoji:"✨",label:"Класс"},{value:5,emoji:"❤️‍🔥",label:"Да, хочу!"}],Os=[{id:"solaris",name:"Solaris Lab",category:"Кофейня на крыше завода",address:"Курляндская ул., 49",metro:"м. Нарвская",hours:"Вс 13:00–23:00",price:"~600–900 ₽",palette:"#5C3B3A",accent:"#E3A46F",tags:["круглые окна","старый кирпич","8-й этаж"],shortNote:"Кофейня на 8-м этаже старой солодовни. Из круглых окон-иллюминаторов открывается невероятно красивый вид на город и заснеженные крыши Питера.",insideHint:"Путь сюда сам по себе мини-квест через заводскую башню, а наверху тепло и тихо. Горит печка, а из окон открывается невероятно красивый вид на город.",vibe:{food:2,drinks:1,indoor:5,lively:2},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Solaris Lab Курляндская 49 Санкт-Петербург")},{id:"sevkabel",name:"Севкабель Порт",category:"Пространство у залива",address:"Кожевенная линия, 40Б",metro:"м. Горный институт",hours:"До 23:00",price:"~800–1 500 ₽",palette:"#354359",accent:"#E59B6B",tags:["каток у моря","деревянный мост","вид на ЗСД"],shortNote:"Каток у зимнего залива, гирлянды, ветер с моря и куча тёплых кафе и фудкортов в Цехе, чтобы согреться.",insideHint:"Если не замёрзнем на набережной, можно залипнуть у катка и потом уйти греться в Цех.",vibe:{food:3,drinks:3,indoor:1,lively:5},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Севкабель Порт Кожевенная линия 40Б Санкт-Петербург")},{id:"newholland",name:"Новая Голландия и «Бутылка»",category:"Остров и бистро",address:"наб. Адмиралтейского канала, 2",metro:"м. Адмиралтейская",hours:"Вс до 23:00",price:"~1 000–1 800 ₽",palette:"#593534",accent:"#F0B76E",tags:["круглая Бутылка","уличные очаги","ёлка и звёзды"],shortNote:"Остров в огоньках, уличные очаги во дворе круглой «Бутылки», глинтвейн и расслабленные бистро внутри.",insideHint:"Очень новогодняя картинка: походить у очагов во дворе, а потом занять столик внутри «Бутылки».",vibe:{food:4,drinks:3,indoor:2,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Новая Голландия Санкт-Петербург")},{id:"coffee22",name:"Coffee 22 / 22 Bistro",category:"Кофе, винил и вино",address:"Казанская ул., 22",metro:"м. Садовая / Невский",hours:"Вс 10:00–23:00",price:"~1 000–1 600 ₽",palette:"#5B4738",accent:"#D9A76E",tags:["деревянные панели","свечи и вино","уютные окна"],shortNote:"Камерное бистро на Казанской: тёплое дерево, старая штукатурка, мягкий свет ламп, кофе и бокал вина.",insideHint:"Редкое место в центре, где кофе вечером плавно превращается в винил и бокал без лишнего официоза.",vibe:{food:3,drinks:4,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Coffee 22 Казанская 22 Санкт-Петербург")},{id:"podpisnye",name:"«Подписные издания» + «Джо»",category:"Книжный и кофейня",address:"Литейный пр., 57",metro:"м. Маяковская / Чернышевская",hours:"10:00–22:00",price:"~500–900 ₽",palette:"#4B3B3A",accent:"#E0A168",tags:["два этажа книг","ар-деко люстры","булочки"],shortNote:"Два этажа деревянных стеллажей, тёплые лампы, выбор странных книг друг другу и кофе с фирменными булочками.",insideHint:"Идеально, если хочется побродить вдоль полок, поспорить про обложки и осесть с кофе на балконе.",vibe:{food:2,drinks:1,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Подписные издания Литейный 57 Санкт-Петербург")},{id:"berthold",name:"Бертгольд Центр",category:"Двор-колодец и бары",address:"Гражданская ул., 13–15",metro:"м. Садовая / Сенная",hours:"До 00:00",price:"~700–1 300 ₽",palette:"#5F453B",accent:"#E8B86D",tags:["винтовая лестница","двор-колодец","гирлянды"],shortNote:"Питерский двор-колодец в гирляндах, винтовые лестницы, смотровая, маленькие кофейни и бары.",insideHint:"За аркой двор с гирляндами и винтовой лестницей. Можно заглянуть в одну из кофеен или в бар.",vibe:{food:2,drinks:3,indoor:2,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Бертгольд Центр Гражданская 13 Санкт-Петербург")},{id:"tigerlily",name:"Tiger Lily",category:"Секретное азиатское бистро",address:"Итальянская ул., 19 (внутри «Пассажа»)",metro:"м. Невский / Гостиный двор",hours:"До 23:00",price:"~1 200–1 600 ₽",palette:"#3B4D45",accent:"#E09266",tags:["арочные окна","вход через цветы","чай в термосах"],shortNote:"Тайный вход через цветочную лавку, огромные окна-витражи, много зелени, дим-самы и чай в ретро-термосах.",insideHint:"Заходишь как будто в обычный цветочный магазин, а за дверью светлый зал с высокими арочными окнами.",vibe:{food:5,drinks:3,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Tiger Lily Итальянская 19 Санкт-Петербург")},{id:"chang",name:"Chang",category:"Тайская кухня и том ям",address:"Большая Конюшенная ул., 9",metro:"м. Невский / Адмиралтейская",hours:"До 23:00",price:"~1 500–1 800 ₽",palette:"#474B3C",accent:"#D8C768",tags:["эталонный том ям","неоновое кольцо","без официоза"],shortNote:"Тайское бистро на Большой Конюшенной: знаменитый том ям и бегущая строка под потолком.",insideHint:"Если за окном слякоть и минус, миска обжигающего том яма под старинными потолками решает всё.",vibe:{food:5,drinks:3,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Chang Большая Конюшенная 9 Санкт-Петербург")},{id:"slurp",name:"Slurp Ramen Bar",category:"Рамен-бар на Петроградке",address:"Большой пр. П.С., 65",metro:"м. Петроградская",hours:"До 23:00",price:"~800–1 100 ₽",palette:"#3A3646",accent:"#E88A7E",tags:["горячий рамен","каллиграфия","ноль пафоса"],shortNote:"Горячий наваристый рамен, бетон, неон, хип-хоп из колонок и ноль официоза.",insideHint:"Рамен-бар на Петроградке. Сели, согрелись бульоном и пошли гулять дальше.",vibe:{food:5,drinks:2,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Slurp Ramen Bar Большой проспект ПС 65 Санкт-Петербург")},{id:"camorra",name:"Camorra Isola Grande",category:"Пицца из печи и сидр",address:"Кожевенная линия, 30 (Брусницын)",metro:"м. Горный институт",hours:"До 23:00",price:"~900–1 300 ₽",palette:"#523035",accent:"#E07D6A",tags:["клетчатые скатерти","пицца из печи","сидр и крафт"],shortNote:"Пиццерия от AF Brew в лофте Брусницын: тёмно-вишнёвый кирпич, клетчатые скатерти, пицца из печи, сидр и крафт.",insideHint:"Красно-белые скатерти, бетонные колонны, пахнет печью и тестом, можно разделить пиццу пополам и вообще не думать про дресс-код.",vibe:{food:5,drinks:5,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Camorra Isola Grande Кожевенная линия 30 Санкт-Петербург")},{id:"hroniki",name:"«Хроники»",category:"Камерный сканди-бар",address:"ул. Некрасова, 26",metro:"м. Чернышевская / Маяковская",hours:"Вс до 01:00",price:"~1 000–1 600 ₽",palette:"#47413D",accent:"#DFB06E",tags:["белый кафель","настойки","свечи и беседы"],shortNote:"Культовый сканди-бар на Некрасова, 26: белый кафель, тёплый свет над полками с настойками, свечи и тихие разговоры.",insideHint:"В воскресенье вечером тут особенно спокойно: приглушённый свет, свечка на столе и никакой клубной суеты.",vibe:{food:3,drinks:5,indoor:5,lively:2},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Бар Хроники Некрасова 26 Санкт-Петербург")},{id:"mkv",name:"«Музыка Кофе и Вина»",category:"Кофе на песке и винил",address:"Невский пр., 60",metro:"м. Гостиный двор",hours:"До 23:00",price:"~1 000–1 700 ₽",palette:"#453949",accent:"#E2A66E",tags:["кофе на песке","сицилийский зал","живое пианино"],shortNote:"Ретро-салон во дворе на Невском: кофе на песке в турке, вино и винил.",insideHint:"Внутри как в старой гостиной. В углу стоит пианино, а кофе варят в турке на горячем песке.",vibe:{food:3,drinks:4,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Музыка Кофе и Вина Невский 60 Санкт-Петербург")}];function jr(i,t){const e=(i.food??3)-t.vibe.food,n=(i.drinks??3)-t.vibe.drinks,s=(i.indoor??3)-t.vibe.indoor,r=(i.lively??3)-t.vibe.lively,a=99-Math.hypot(e,n,s,r)/8*44;return Math.max(55,Math.min(99,Math.round(a)))}function Vh(i){const t=[];return t.push(i.food>=4?"С хорошим ужином":i.food<=2?"Налегке, без плотной еды":"С лёгкими закусками"),t.push(i.drinks>=4?"Вино / коктейль / сидр":i.drinks<=2?"Кофе, какао или чай":"Напиток по моменту"),t.push(i.indoor<=2?"Прогулка в зимних огоньках":i.indoor>=4?"Сразу в тёплое место":"Чуть пройтись и в тепло"),t.push(i.lively<=2?"Камерно и потише":i.lively>=4?"Живая музыка и энергия":"Спокойный городской фон"),t}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ha="174",Wh=0,dl=1,Xh=2,Nc=1,Fc=2,zn=3,Vn=0,Oe=1,vn=2,Qn=0,Qi=1,fl=2,pl=3,ml=4,$h=5,_i=100,qh=101,Yh=102,Zh=103,Jh=104,jh=200,Kh=201,Qh=202,tu=203,$o=204,qo=205,eu=206,nu=207,iu=208,su=209,ru=210,ou=211,au=212,lu=213,cu=214,Yo=0,Zo=1,Jo=2,ss=3,jo=4,Ko=5,Qo=6,ta=7,Oc=0,hu=1,uu=2,ti=0,du=1,fu=2,pu=3,Bc=4,mu=5,gu=6,xu=7,zc=300,rs=301,os=302,ea=303,na=304,Kr=306,Si=1e3,xe=1001,ia=1002,tn=1003,_u=1004,ir=1005,Sn=1006,ao=1007,Mi=1008,Wn=1009,kc=1010,Hc=1011,Bs=1012,Ga=1013,bi=1014,En=1015,Zs=1016,Va=1017,Wa=1018,as=1020,Gc=35902,Vc=1021,Wc=1022,bn=1023,Xc=1024,$c=1025,ts=1026,ls=1027,Xa=1028,$a=1029,qc=1030,qa=1031,Ya=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,sa=35840,ra=35841,oa=35842,aa=35843,la=36196,ca=37492,ha=37496,ua=37808,da=37809,fa=37810,pa=37811,ma=37812,ga=37813,xa=37814,_a=37815,va=37816,Ma=37817,ya=37818,Sa=37819,ba=37820,wa=37821,zr=36492,Ea=36494,Ta=36495,Yc=36283,Aa=36284,Ca=36285,Ra=36286,vu=3200,Mu=3201,Zc=0,yu=1,kn="",Le="srgb",cs="srgb-linear",Gr="linear",pe="srgb",Ii=7680,gl=519,Su=512,bu=513,wu=514,Jc=515,Eu=516,Tu=517,Au=518,Cu=519,Pa=35044,xl="300 es",Hn=2e3,Vr=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _l=1234567;const Ls=Math.PI/180,zs=180/Math.PI;function An(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Za(i,t){return(i%t+t)%t}function Ru(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ds(i,t,e){return(1-e)*i+e*t}function Iu(i,t,e,n){return Ds(i,t,1-Math.exp(-e*n))}function Lu(i,t=1){return t-Math.abs(Za(i,t*2)-t)}function Du(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Uu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Nu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fu(i,t){return i+Math.random()*(t-i)}function Ou(i){return i*(.5-Math.random())}function Bu(i){i!==void 0&&(_l=i);let t=_l+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zu(i){return i*Ls}function ku(i){return i*zs}function Hu(i){return(i&i-1)===0&&i!==0}function Gu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hs={DEG2RAD:Ls,RAD2DEG:zs,generateUUID:An,clamp:Jt,euclideanModulo:Za,mapLinear:Ru,inverseLerp:Pu,lerp:Ds,damp:Iu,pingpong:Lu,smoothstep:Du,smootherstep:Uu,randInt:Nu,randFloat:Fu,randFloatSpread:Ou,seededRandom:Bu,degToRad:zu,radToDeg:ku,isPowerOfTwo:Hu,ceilPowerOfTwo:Gu,floorPowerOfTwo:Vu,setQuaternionFromProperEuler:Wu,normalize:fe,denormalize:Mn};class H{constructor(t=0,e=0){H.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],C=s[2],A=s[5],T=s[8];return r[0]=o*x+a*M+l*C,r[3]=o*m+a*v+l*A,r[6]=o*p+a*_+l*T,r[1]=c*x+h*M+u*C,r[4]=c*m+h*v+u*A,r[7]=c*p+h*_+u*T,r[2]=d*x+f*M+g*C,r[5]=d*m+f*v+g*A,r[8]=d*p+f*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lo.makeScale(t,e)),this}rotate(t){return this.premultiply(lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lo=new qt;function jc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){const i=Wr("canvas");return i.style.display="block",i}const vl={};function mi(i){i in vl||(vl[i]=!0,console.warn(i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ml=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zu(){const i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Gr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}const ae=Zu();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class Ju{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Wr("canvas")),Li.width=t.width,Li.height=t.height;const n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ju=0;class Ja{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(co(s[o].image)):r.push(co(s[o]))}else r=co(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ju.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ku=0;class Be extends ms{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=xe,s=xe,r=Sn,o=Mi,a=bn,l=Wn,c=Be.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=An(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case xe:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case xe:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=zc;Be.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(f+1)/2,C=(p+1)/2,A=(h+d)/4,T=(u+x)/4,R=(g+m)/4;return v>_&&v>C?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=T/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qu extends ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ja(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Qu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Kc extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class td extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const C=Math.sqrt(v),A=Math.atan2(C,p*M);m=Math.sin(m*A)/C,a=Math.sin(a*A)/C}const _=a*M;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ho=new D,Sl=new Js;class Ai{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),rr.subVectors(this.max,Ms),Di.subVectors(t.a,Ms),Ui.subVectors(t.b,Ms),Ni.subVectors(t.c,Ms),$n.subVectors(Ui,Di),qn.subVectors(Ni,Ui),li.subVectors(Di,Ni);let e=[0,-$n.z,$n.y,0,-qn.z,qn.y,0,-li.z,li.y,$n.z,0,-$n.x,qn.z,0,-qn.x,li.z,0,-li.x,-$n.y,$n.x,0,-qn.y,qn.x,0,-li.y,li.x,0];return!uo(e,Di,Ui,Ni,rr)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,Di,Ui,Ni,rr))?!1:(or.crossVectors($n,qn),e=[or.x,or.y,or.z],uo(e,Di,Ui,Ni,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new D,new D,new D,new D,new D,new D,new D,new D],gn=new D,sr=new Ai,Di=new D,Ui=new D,Ni=new D,$n=new D,qn=new D,li=new D,Ms=new D,rr=new D,or=new D,ci=new D;function uo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ci.fromArray(i,r);const a=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=t.dot(ci),c=e.dot(ci),h=n.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ed=new Ai,ys=new D,fo=new D;class gs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ed.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(fo)),this.expandByPoint(ys.copy(t.center).sub(fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new D,po=new D,ar=new D,Yn=new D,mo=new D,lr=new D,go=new D;class Qc{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){po.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(po);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ar),a=Yn.dot(this.direction),l=-Yn.dot(ar),c=Yn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(po).addScaledVector(ar,d),f}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){mo.subVectors(e,t),lr.subVectors(n,t),go.crossVectors(mo,lr);let o=this.direction.dot(go),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,t);const l=a*this.direction.dot(lr.crossVectors(Yn,lr));if(l<0)return null;const c=a*this.direction.dot(mo.cross(Yn));if(c<0||l+c>o)return null;const h=-a*Yn.dot(go);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nd,t,id)}lookAt(t,e,n){const s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),Zn.crossVectors(n,Ke),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),Zn.crossVectors(n,Ke)),Zn.normalize(),cr.crossVectors(Ke,Zn),s[0]=Zn.x,s[4]=cr.x,s[8]=Ke.x,s[1]=Zn.y,s[5]=cr.y,s[9]=Ke.y,s[2]=Zn.z,s[6]=cr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],C=n[15],A=s[0],T=s[4],R=s[8],S=s[12],y=s[1],L=s[5],k=s[9],U=s[13],N=s[2],V=s[6],W=s[10],Y=s[14],G=s[3],j=s[7],st=s[11],ut=s[15];return r[0]=o*A+a*y+l*N+c*G,r[4]=o*T+a*L+l*V+c*j,r[8]=o*R+a*k+l*W+c*st,r[12]=o*S+a*U+l*Y+c*ut,r[1]=h*A+u*y+d*N+f*G,r[5]=h*T+u*L+d*V+f*j,r[9]=h*R+u*k+d*W+f*st,r[13]=h*S+u*U+d*Y+f*ut,r[2]=g*A+x*y+m*N+p*G,r[6]=g*T+x*L+m*V+p*j,r[10]=g*R+x*k+m*W+p*st,r[14]=g*S+x*U+m*Y+p*ut,r[3]=M*A+v*y+_*N+C*G,r[7]=M*T+v*L+_*V+C*j,r[11]=M*R+v*k+_*W+C*st,r[15]=M*S+v*U+_*Y+C*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,C=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=e*M+n*v+s*_+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return t[0]=M*T,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*T,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*T,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*T,t[4]=v*T,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*T,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*T,t[8]=_*T,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*T,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=C*T,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=l*c,v=l*h,_=l*u,C=n.x,A=n.y,T=n.z;return s[0]=(1-(x+p))*C,s[1]=(f+_)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+v)*T,s[9]=(m-M)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Fi.set(s[0],s[1],s[2]).length();const o=Fi.set(s[4],s[5],s[6]).length(),a=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const c=1/r,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Hn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let g,x;if(a===Hn)g=(o+r)*u,x=-2*u;else if(a===Vr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new D,xn=new he,nd=new D(0,0,0),id=new D(1,1,1),Zn=new D,cr=new D,Ke=new D,bl=new he,wl=new Js;class Pn{constructor(t=0,e=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class th{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sd=0;const El=new D,Oi=new Js,Fn=new he,hr=new D,Ss=new D,rd=new D,od=new Js,Tl=new D(1,0,0),Al=new D(0,1,0),Cl=new D(0,0,1),Rl={type:"added"},ad={type:"removed"},Bi={type:"childadded",child:null},xo={type:"childremoved",child:null};class ve extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new D,e=new Pn,n=new Js,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new qt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ss,hr,this.up):Fn.lookAt(hr,Ss,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ad),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ve.DEFAULT_UP=new D(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new D,On=new D,_o=new D,Bn=new D,zi=new D,ki=new D,Pl=new D,vo=new D,Mo=new D,yo=new D,So=new me,bo=new me,wo=new me;class ln{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),On.subVectors(n,e),_o.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(On),l=_n.dot(_o),c=On.dot(On),h=On.dot(_o),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return So.setScalar(0),bo.setScalar(0),wo.setScalar(0),So.fromBufferAttribute(t,e),bo.fromBufferAttribute(t,n),wo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(So,r.x),o.addScaledVector(bo,r.y),o.addScaledVector(wo,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),On.subVectors(t,e),_n.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),On.subVectors(this.a,this.b),_n.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;zi.subVectors(s,n),ki.subVectors(r,n),vo.subVectors(t,n);const l=zi.dot(vo),c=ki.dot(vo);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,s);const h=zi.dot(Mo),u=ki.dot(Mo);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(zi,o);yo.subVectors(t,r);const f=zi.dot(yo),g=ki.dot(yo);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ki,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Pl.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Pl,a);const p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(zi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Za(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eo(o,r,t+1/3),this.g=Eo(o,r,t),this.b=Eo(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return ae.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Jt(Fe.r*255,0,255))*65536+Math.round(Jt(Fe.g*255,0,255))*256+Math.round(Jt(Fe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Le){ae.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(ur);const n=Ds(Jn.h,ur.h,e),s=Ds(Jn.s,ur.s,e),r=Ds(Jn.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Kt;Kt.NAMES=eh;let ld=0;class Ci extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Qi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=qo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==qo&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ye extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new D,dr=new H;let cd=0;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pa&&(t.usage=this.usage),t}}class nh extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ih extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let hd=0;const sn=new he,To=new ve,Hi=new D,Qe=new Ai,bs=new Ai,Ie=new D;class Pe extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jc(t)?ih:nh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return To.lookAt(t),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(Qe.min,bs.min),Qe.expandByPoint(Ie),Ie.addVectors(Qe.max,bs.max),Qe.expandByPoint(Ie)):(Qe.expandByPoint(bs.min),Qe.expandByPoint(bs.max))}Qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(t,c),Ie.add(Hi)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;const c=new D,h=new D,u=new D,d=new H,f=new H,g=new H,x=new D,m=new D;function p(R,S,y){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(x),a[S].add(x),a[y].add(x),l[R].add(m),l[S].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,S=M.length;R<S;++R){const y=M[R],L=y.start,k=y.count;for(let U=L,N=L+k;U<N;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new D,_=new D,C=new D,A=new D;function T(R){C.fromBufferAttribute(s,R),A.copy(C);const S=a[R];v.copy(S),v.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(A,S);const L=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,S=M.length;R<S;++R){const y=M[R],L=y.start,k=y.count;for(let U=L,N=L+k;U<N;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new qe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new he,hi=new Qc,fr=new gs,Ll=new D,pr=new D,mr=new D,gr=new D,Ao=new D,xr=new D,Dl=new D,_r=new D;class ie extends ve{constructor(t=new Pe,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ao.fromBufferAttribute(u,t),o?xr.addScaledVector(Ao,h):xr.addScaledVector(Ao.sub(e),h))}e.add(xr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),hi.copy(t.ray).recast(t.near),!(fr.containsPoint(hi.origin)===!1&&(hi.intersectSphere(fr,Ll)===null||hi.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Il.copy(r).invert(),hi.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,C=v;_<C;_+=3){const A=a.getX(_),T=a.getX(_+1),R=a.getX(_+2);s=vr(this,p,t,n,c,h,u,A,T,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=vr(this,o,t,n,c,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,C=v;_<C;_+=3){const A=_,T=_+1,R=_+2;s=vr(this,p,t,n,c,h,u,A,T,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=m,v=m+1,_=m+2;s=vr(this,o,t,n,c,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ud(i,t,e,n,s,r,o,a){let l;if(t.side===Oe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vn,a),l===null)return null;_r.copy(a),_r.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:i}}function vr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,pr),i.getVertexPosition(l,mr),i.getVertexPosition(c,gr);const h=ud(i,t,e,n,pr,mr,gr,Dl);if(h){const u=new D;ln.getBarycoord(Dl,pr,mr,gr,u),s&&(h.uv=ln.getInterpolatedAttribute(s,a,l,c,u,new H)),r&&(h.uv1=ln.getInterpolatedAttribute(r,a,l,c,u,new H)),o&&(h.normal=ln.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};ln.getNormal(pr,mr,gr,d.normal),h.face=d,h.barycoord=u}return h}class Xe extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(x,m,p,M,v,_,C,A,T,R,S){const y=_/T,L=C/R,k=_/2,U=C/2,N=A/2,V=T+1,W=R+1;let Y=0,G=0;const j=new D;for(let st=0;st<W;st++){const ut=st*L-U;for(let Lt=0;Lt<V;Lt++){const jt=Lt*y-k;j[x]=jt*M,j[m]=ut*v,j[p]=N,c.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(Lt/T),u.push(1-st/R),Y+=1}}for(let st=0;st<R;st++)for(let ut=0;ut<T;ut++){const Lt=d+ut+V*st,jt=d+ut+V*(st+1),Z=d+(ut+1)+V*(st+1),rt=d+(ut+1)+V*st;l.push(Lt,jt,rt),l.push(jt,Z,rt),G+=6}a.addGroup(f,G,S),f+=G,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=us(i[e]);for(const s in n)t[s]=n[s]}return t}function dd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const fd={clone:us,merge:Ge};var pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rh extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new D,Ul=new H,Nl=new H;class on extends rh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Nl),e.subVectors(Nl,Ul)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gi=-90,Vi=1;class gd extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Gi,Vi,t,e);s.layers=this.layers,this.add(s);const r=new on(Gi,Vi,t,e);r.layers=this.layers,this.add(r);const o=new on(Gi,Vi,t,e);o.layers=this.layers,this.add(o);const a=new on(Gi,Vi,t,e);a.layers=this.layers,this.add(a);const l=new on(Gi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new on(Gi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class oh extends Be{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xd extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xe(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Qn});r.uniforms.tEquirect.value=e;const o=new ie(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Sn),new gd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class _t extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _d={type:"move"};class Co{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ah extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pa,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new D;class Xr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lh extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Wi;const ws=new D,Xi=new D,$i=new D,qi=new H,Es=new H,ch=new he,Mr=new D,Ts=new D,yr=new D,Fl=new H,Ro=new H,Ol=new H;class Md extends ve{constructor(t=new lh){if(super(),this.isSprite=!0,this.type="Sprite",Wi===void 0){Wi=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vd(e,5);Wi.setIndex([0,1,2,0,2,3]),Wi.setAttribute("position",new Xr(n,3,0,!1)),Wi.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=Wi,this.material=t,this.center=new H(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),ch.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-$i.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Sr(Mr.set(-.5,-.5,0),$i,o,Xi,s,r),Sr(Ts.set(.5,-.5,0),$i,o,Xi,s,r),Sr(yr.set(.5,.5,0),$i,o,Xi,s,r),Fl.set(0,0),Ro.set(1,0),Ol.set(1,1);let a=t.ray.intersectTriangle(Mr,Ts,yr,!1,ws);if(a===null&&(Sr(Ts.set(-.5,.5,0),$i,o,Xi,s,r),Ro.set(0,1),a=t.ray.intersectTriangle(Mr,yr,Ts,!1,ws),a===null))return;const l=t.ray.origin.distanceTo(ws);l<t.near||l>t.far||e.push({distance:l,point:ws.clone(),uv:ln.getInterpolation(ws,Mr,Ts,yr,Fl,Ro,Ol,new H),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sr(i,t,e,n,s,r){qi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Es.x=r*qi.x-s*qi.y,Es.y=s*qi.x+r*qi.y):Es.copy(qi),i.copy(t),i.x+=Es.x,i.y+=Es.y,i.applyMatrix4(ch)}class yd extends Be{constructor(t=null,e=1,n=1,s,r,o,a,l,c=tn,h=tn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bl extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Yi=new he,zl=new he,br=[],kl=new Ai,Sd=new he,As=new ie,Cs=new gs;class ks extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),kl.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Cs.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),zl.multiplyMatrices(n,Yi),As.matrixWorld=zl,As.raycast(t,br);for(let o=0,a=br.length;o<a;o++){const l=br[o];l.instanceId=r,l.object=this,e.push(l)}br.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yd(new Float32Array(s*this.count),s,this.count,Xa,En));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Po=new D,bd=new D,wd=new qt;class gi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Po.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(Po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ui=new gs,wr=new D;class ja{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,o=new gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+M).normalize(),n[3].setComponents(l-o,d-h,m-g,_-M).normalize(),n[4].setComponents(l-a,d-u,m-x,_-v).normalize(),e===Hn)n[5].setComponents(l+a,d+u,m+x,_+v).normalize();else if(e===Vr)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){return ui.center.set(0,0,0),ui.radius=.7071067811865476,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(wr.x=s.normal.x>0?t.max.x:t.min.x,wr.y=s.normal.y>0?t.max.y:t.min.y,wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hh extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hl=new he,Ia=new Qc,Er=new gs,Tr=new D;class Ed extends ve{constructor(t=new Pe,e=new hh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(s),Er.radius+=r,t.ray.intersectsSphere(Er)===!1)return;Hl.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(Hl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);Tr.fromBufferAttribute(u,m),Gl(Tr,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Tr.fromBufferAttribute(u,g),Gl(Tr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gl(i,t,e,n,s,r,o){const a=Ia.distanceSqToPoint(i);if(a<e){const l=new D;Ia.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ds extends Be{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uh extends Be{constructor(t,e,n,s,r,o,a,l,c,h=ts){if(h!==ts&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=bi),n===void 0&&h===ls&&(n=as),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ja(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new H:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,l=new he;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ka extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new H){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Td extends Ka{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Ar=new D,Io=new Qa,Lo=new Qa,Do=new Qa;class fs extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ar.subVectors(s[0],s[1]).add(s[0]),c=Ar);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ar.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Io.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Lo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Do.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Io.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Do.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Io.calc(l),Lo.calc(l),Do.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ad(i,t){const e=1-i;return e*e*t}function Cd(i,t){return 2*(1-i)*i*t}function Rd(i,t){return i*i*t}function Us(i,t,e,n){return Ad(i,t)+Cd(i,e)+Rd(i,n)}function Pd(i,t){const e=1-i;return e*e*e*t}function Id(i,t){const e=1-i;return 3*e*e*i*t}function Ld(i,t){return 3*(1-i)*i*i*t}function Dd(i,t){return i*i*i*t}function Ns(i,t,e,n,s){return Pd(i,t)+Id(i,e)+Ld(i,n)+Dd(i,s)}class dh extends Ln{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,s.x,r.x,o.x,a.x),Ns(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ud extends Ln{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,s.x,r.x,o.x,a.x),Ns(t,s.y,r.y,o.y,a.y),Ns(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fh extends Ln{constructor(t=new H,e=new H){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends Ln{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ph extends Ln{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(t,s.x,r.x,o.x),Us(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends Ln{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(t,s.x,r.x,o.x),Us(t,s.y,r.y,o.y),Us(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new H){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Vl(a,l.x,c.x,h.x,u.x),Vl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this}}var $r=Object.freeze({__proto__:null,ArcCurve:Td,CatmullRomCurve3:fs,CubicBezierCurve:dh,CubicBezierCurve3:Ud,EllipseCurve:Ka,LineCurve:fh,LineCurve3:Nd,QuadraticBezierCurve:ph,QuadraticBezierCurve3:mh,SplineCurve:gh});class Fd extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $r[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new $r[s.type]().fromJSON(s))}return this}}class La extends Fd{constructor(t){super(),this.type="Path",this.currentPoint=new H,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fh(this.currentPoint.clone(),new H(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ph(this.currentPoint.clone(),new H(t,e),new H(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new dh(this.currentPoint.clone(),new H(t,e),new H(n,s),new H(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ka(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ve extends Pe{constructor(t=[new H(0,-.5),new H(.5,0),new H(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,d=new H,f=new D,g=new D,x=new D;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=e;M++){const v=n+M*h*s,_=Math.sin(v),C=Math.cos(v);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*C,o.push(u.x,u.y,u.z),d.x=M/e,d.y=A/(t.length-1),a.push(d.x,d.y);const T=l[3*A+0]*_,R=l[3*A+1],S=l[3*A+0]*C;c.push(T,R,S)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const _=v+M*t.length,C=_,A=_+t.length,T=_+t.length+1,R=_+1;r.push(C,A,R),r.push(T,R,A)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.points,t.segments,t.phiStart,t.phiLength)}}class ns extends Ve{constructor(t=1,e=1,n=4,s=8){const r=new La;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new ns(t.radius,t.length,t.capSegments,t.radialSegments)}}class Xn extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new D,h=new H;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class tt extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function M(){const _=new D,C=new D;let A=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const S=[],y=R/r,L=y*(e-t)+t;for(let k=0;k<=s;k++){const U=k/s,N=U*l+a,V=Math.sin(N),W=Math.cos(N);C.x=L*V,C.y=-y*n+m,C.z=L*W,u.push(C.x,C.y,C.z),_.set(V,T,W).normalize(),d.push(_.x,_.y,_.z),f.push(U,1-y),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const y=x[S][R],L=x[S+1][R],k=x[S+1][R+1],U=x[S][R+1];(t>0||S!==0)&&(h.push(y,L,U),A+=3),(e>0||S!==r-1)&&(h.push(L,k,U),A+=3)}c.addGroup(p,A,0),p+=A}function v(_){const C=g,A=new H,T=new D;let R=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=s;k++){const N=k/s*l+a,V=Math.cos(N),W=Math.sin(N);T.x=S*W,T.y=m*y,T.z=S*V,u.push(T.x,T.y,T.z),d.push(0,y,0),A.x=V*.5+.5,A.y=W*.5*y+.5,f.push(A.x,A.y),g++}for(let k=0;k<s;k++){const U=C+k,N=L+k;_===!0?h.push(N,N+1,U):h.push(N+1,N,U),R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yn extends tt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new yn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tl extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new D,_=new D,C=new D;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],_),f(e[A+2],C),l(v,_,C,M)}function l(M,v,_,C){const A=C+1,T=[];for(let R=0;R<=A;R++){T[R]=[];const S=M.clone().lerp(_,R/A),y=v.clone().lerp(_,R/A),L=A-R;for(let k=0;k<=L;k++)k===0&&R===A?T[R][k]=S:T[R][k]=S.clone().lerp(y,k/L)}for(let R=0;R<A;R++)for(let S=0;S<2*(A-R)-1;S++){const y=Math.floor(S/2);S%2===0?(d(T[R][y+1]),d(T[R+1][y]),d(T[R][y])):(d(T[R][y+1]),d(T[R+1][y+1]),d(T[R+1][y]))}}function c(M){const v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=m(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const v=o[M+0],_=o[M+2],C=o[M+4],A=Math.max(v,_,C),T=Math.min(v,_,C);A>.9&&T<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new D,v=new D,_=new D,C=new D,A=new H,T=new H,R=new H;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),C.copy(M).add(v).add(_).divideScalar(3);const L=m(C);x(A,y+0,M,L),x(T,y+2,v,L),x(R,y+4,_,L)}}function x(M,v,_,C){C<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.vertices,t.indices,t.radius,t.details)}}class js extends La{constructor(t){super(t),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new La().fromJSON(s))}return this}}class Od{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=xh(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,d,f,g;if(s&&(o=Gd(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let x=n;x<r;x+=n)d=t[x],f=t[x+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Hs(o,a,n,l,c,g,0),a}}function xh(i,t,e,n,s){let r,o;if(s===Qd(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Wl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Wl(r,i[r],i[r+1],o);return o&&Qr(o,o.next)&&(Vs(o),o=o.next),o}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qr(e,e.next)||Me(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qd(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?zd(i,n,s,r):Bd(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Vs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=kd(Ei(i),t,e),Hs(i,t,e,n,s,r,2)):o===2&&Hd(i,t,e,n,s,r):Hs(Ei(i),t,e,n,s,r,1);break}}}function Bd(i){const t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ji(s,a,r,l,o,c,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Me(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Da(f,g,t,e,n),M=Da(x,m,t,e,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ji(a,h,l,u,c,d,v.x,v.y)&&Me(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ji(a,h,l,u,c,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ji(a,h,l,u,c,d,v.x,v.y)&&Me(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&ji(a,h,l,u,c,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function kd(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Qr(s,r)&&_h(s,n,n.next,r)&&Gs(s,r)&&Gs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vs(n),Vs(n.next),n=i=r),n=n.next}while(n!==i);return Ei(n)}function Hd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jd(o,a)){let l=vh(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Hs(o,t,e,n,s,r,0),Hs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gd(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Zd(c));for(s.sort(Vd),r=0;r<s.length;r++)e=Wd(s[r],e);return e}function Vd(i,t){return i.x-t.x}function Wd(i,t){const e=Xd(i,t);if(!e)return t;const n=vh(e,i);return Ei(n,n.next),Ei(e,e.next)}function Xd(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ji(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Gs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&$d(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function $d(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function qd(i,t,e,n){let s=i;do s.z===0&&(s.z=Da(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yd(s)}function Yd(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Da(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ji(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Jd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jd(i,t)&&(Gs(i,t)&&Gs(t,i)&&Kd(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||Qr(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qr(i,t){return i.x===t.x&&i.y===t.y}function _h(i,t,e,n){const s=Rr(Me(i,t,e)),r=Rr(Me(i,t,n)),o=Rr(Me(e,n,i)),a=Rr(Me(e,n,t));return!!(s!==r&&o!==a||s===0&&Cr(i,e,t)||r===0&&Cr(i,n,t)||o===0&&Cr(e,i,n)||a===0&&Cr(e,t,n))}function Cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Rr(i){return i>0?1:i<0?-1:0}function jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_h(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gs(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Kd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vh(i,t){const e=new Ua(i.i,i.x,i.y),n=new Ua(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wl(i,t,e,n){const s=new Ua(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ua(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ei{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ei.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Xl(t),$l(n,t);let o=t.length;e.forEach(Xl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$l(n,e[l]);const a=Od.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Xl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $l(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ws extends Pe{constructor(t=new js([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:tf;let v,_=!1,C,A,T,R;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,C=p.computeFrenetFrames(h,!1),A=new D,T=new D,R=new D),d||(m=0,f=0,g=0,x=0);const S=a.extractPoints(c);let y=S.shape;const L=S.holes;if(!ei.isClockWise(y)){y=y.reverse();for(let at=0,it=L.length;at<it;at++){const I=L[at];ei.isClockWise(I)&&(L[at]=I.reverse())}}const U=ei.triangulateShape(y,L),N=y;for(let at=0,it=L.length;at<it;at++){const I=L[at];y=y.concat(I)}function V(at,it,I){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(it,I)}const W=y.length,Y=U.length;function G(at,it,I){let Nt,lt,Et;const ft=at.x-it.x,zt=at.y-it.y,yt=I.x-at.x,P=I.y-at.y,b=ft*ft+zt*zt,X=ft*P-zt*yt;if(Math.abs(X)>Number.EPSILON){const K=Math.sqrt(b),nt=Math.sqrt(yt*yt+P*P),Q=it.x-zt/K,Ut=it.y+ft/K,xt=I.x-P/nt,wt=I.y+yt/nt,te=((xt-Q)*P-(wt-Ut)*yt)/(ft*P-zt*yt);Nt=Q+ft*te-at.x,lt=Ut+zt*te-at.y;const dt=Nt*Nt+lt*lt;if(dt<=2)return new H(Nt,lt);Et=Math.sqrt(dt/2)}else{let K=!1;ft>Number.EPSILON?yt>Number.EPSILON&&(K=!0):ft<-Number.EPSILON?yt<-Number.EPSILON&&(K=!0):Math.sign(zt)===Math.sign(P)&&(K=!0),K?(Nt=-zt,lt=ft,Et=Math.sqrt(b)):(Nt=ft,lt=zt,Et=Math.sqrt(b/2))}return new H(Nt/Et,lt/Et)}const j=[];for(let at=0,it=N.length,I=it-1,Nt=at+1;at<it;at++,I++,Nt++)I===it&&(I=0),Nt===it&&(Nt=0),j[at]=G(N[at],N[I],N[Nt]);const st=[];let ut,Lt=j.concat();for(let at=0,it=L.length;at<it;at++){const I=L[at];ut=[];for(let Nt=0,lt=I.length,Et=lt-1,ft=Nt+1;Nt<lt;Nt++,Et++,ft++)Et===lt&&(Et=0),ft===lt&&(ft=0),ut[Nt]=G(I[Nt],I[Et],I[ft]);st.push(ut),Lt=Lt.concat(ut)}for(let at=0;at<m;at++){const it=at/m,I=f*Math.cos(it*Math.PI/2),Nt=g*Math.sin(it*Math.PI/2)+x;for(let lt=0,Et=N.length;lt<Et;lt++){const ft=V(N[lt],j[lt],Nt);ot(ft.x,ft.y,-I)}for(let lt=0,Et=L.length;lt<Et;lt++){const ft=L[lt];ut=st[lt];for(let zt=0,yt=ft.length;zt<yt;zt++){const P=V(ft[zt],ut[zt],Nt);ot(P.x,P.y,-I)}}}const jt=g+x;for(let at=0;at<W;at++){const it=d?V(y[at],Lt[at],jt):y[at];_?(T.copy(C.normals[0]).multiplyScalar(it.x),A.copy(C.binormals[0]).multiplyScalar(it.y),R.copy(v[0]).add(T).add(A),ot(R.x,R.y,R.z)):ot(it.x,it.y,0)}for(let at=1;at<=h;at++)for(let it=0;it<W;it++){const I=d?V(y[it],Lt[it],jt):y[it];_?(T.copy(C.normals[at]).multiplyScalar(I.x),A.copy(C.binormals[at]).multiplyScalar(I.y),R.copy(v[at]).add(T).add(A),ot(R.x,R.y,R.z)):ot(I.x,I.y,u/h*at)}for(let at=m-1;at>=0;at--){const it=at/m,I=f*Math.cos(it*Math.PI/2),Nt=g*Math.sin(it*Math.PI/2)+x;for(let lt=0,Et=N.length;lt<Et;lt++){const ft=V(N[lt],j[lt],Nt);ot(ft.x,ft.y,u+I)}for(let lt=0,Et=L.length;lt<Et;lt++){const ft=L[lt];ut=st[lt];for(let zt=0,yt=ft.length;zt<yt;zt++){const P=V(ft[zt],ut[zt],Nt);_?ot(P.x,P.y+v[h-1].y,v[h-1].x+I):ot(P.x,P.y,u+I)}}}Z(),rt();function Z(){const at=s.length/3;if(d){let it=0,I=W*it;for(let Nt=0;Nt<Y;Nt++){const lt=U[Nt];Dt(lt[2]+I,lt[1]+I,lt[0]+I)}it=h+m*2,I=W*it;for(let Nt=0;Nt<Y;Nt++){const lt=U[Nt];Dt(lt[0]+I,lt[1]+I,lt[2]+I)}}else{for(let it=0;it<Y;it++){const I=U[it];Dt(I[2],I[1],I[0])}for(let it=0;it<Y;it++){const I=U[it];Dt(I[0]+W*h,I[1]+W*h,I[2]+W*h)}}n.addGroup(at,s.length/3-at,0)}function rt(){const at=s.length/3;let it=0;gt(N,it),it+=N.length;for(let I=0,Nt=L.length;I<Nt;I++){const lt=L[I];gt(lt,it),it+=lt.length}n.addGroup(at,s.length/3-at,1)}function gt(at,it){let I=at.length;for(;--I>=0;){const Nt=I;let lt=I-1;lt<0&&(lt=at.length-1);for(let Et=0,ft=h+m*2;Et<ft;Et++){const zt=W*Et,yt=W*(Et+1),P=it+Nt+zt,b=it+lt+zt,X=it+lt+yt,K=it+Nt+yt;Xt(P,b,X,K)}}}function ot(at,it,I){l.push(at),l.push(it),l.push(I)}function Dt(at,it,I){It(at),It(it),It(I);const Nt=s.length/3,lt=M.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);ee(lt[0]),ee(lt[1]),ee(lt[2])}function Xt(at,it,I,Nt){It(at),It(it),It(Nt),It(it),It(I),It(Nt);const lt=s.length/3,Et=M.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);ee(Et[0]),ee(Et[1]),ee(Et[3]),ee(Et[1]),ee(Et[2]),ee(Et[3])}function It(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function ee(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ef(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $r[s.type]().fromJSON(s)),new Ws(n,t.options)}}const tf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new H(r,o),new H(a,l),new H(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new H(o,1-l),new H(c,1-u),new H(d,1-g),new H(x,1-p)]:[new H(a,1-l),new H(h,1-u),new H(f,1-g),new H(m,1-p)]}};function ef(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class to extends tl{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new to(t.radius,t.detail)}}class Ze extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*d-o;for(let v=0;v<c;v++){const _=v*u-r;g.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const v=M+c*p,_=M+c*(p+1),C=M+1+c*(p+1),A=M+1+c*p;f.push(v,_,A),f.push(_,C,A)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.widthSegments,t.heightSegments)}}class el extends Pe{constructor(t=new js([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;ei.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];ei.isClockWise(M)===!0&&(g[m]=M.reverse())}const x=ei.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){const M=x[m],v=M[0]+u,_=M[1]+u,C=M[2]+u;n.push(v,_,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return nf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new el(n,t.curveSegments)}}function nf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ht extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const A=C/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],_=h[p][M],C=h[p+1][M],A=h[p+1][M+1];(p!==0||o>0)&&f.push(v,_,A),(p!==n-1||l<Math.PI)&&f.push(_,C,A)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ae extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ti extends Pe{constructor(t=new mh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new H;let h=new D;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),p()}function m(v){h=t.getPointAt(v/e,h);const _=o.normals[v],C=o.binormals[v];for(let A=0;A<=s;A++){const T=A/s*Math.PI*2,R=Math.sin(T),S=-Math.cos(T);l.x=S*_.x+R*C.x,l.y=S*_.y+R*C.y,l.z=S*_.z+R*C.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){const C=(s+1)*(v-1)+(_-1),A=(s+1)*v+(_-1),T=(s+1)*v+_,R=(s+1)*(v-1)+_;g.push(C,A,R),g.push(A,T,R)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ti(new $r[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class In extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sf extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rf extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class nl extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class of extends nl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Uo=new he,ql=new D,Yl=new D;class Mh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ja,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),Uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zl=new he,Rs=new D,No=new D;class af extends Mh{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new H(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rs),No.copy(n.position),No.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(No),n.updateMatrixWorld(),s.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl)}}class Ks extends nl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new af}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class qr extends rh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class lf extends Mh{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new lf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cf extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function jl(i,t,e,n){const s=hf(n);switch(e){case Vc:return i*t;case Xc:return i*t;case $c:return i*t*2;case Xa:return i*t/s.components*s.byteLength;case $a:return i*t/s.components*s.byteLength;case qc:return i*t*2/s.components*s.byteLength;case qa:return i*t*2/s.components*s.byteLength;case Wc:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Ya:return i*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ra:case aa:return Math.max(i,16)*Math.max(t,8)/4;case sa:case oa:return Math.max(i,8)*Math.max(t,8)/2;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zr:case Ea:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hf(i){switch(i){case Wn:case kc:return{byteLength:1,components:1};case Bs:case Hc:case Zs:return{byteLength:2,components:1};case Va:case Wa:return{byteLength:2,components:4};case bi:case Ga:case En:return{byteLength:4,components:1};case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ha);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function uf(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_f=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Tf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Nf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Of=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$f=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,s0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,y0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,J0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,op=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_p=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ep=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Tp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Lp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Up=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Vp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:xf,aomap_fragment:_f,aomap_pars_fragment:vf,batching_pars_vertex:Mf,batching_vertex:yf,begin_vertex:Sf,beginnormal_vertex:bf,bsdfs:wf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:Uf,common:Nf,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:zf,emissivemap_fragment:kf,emissivemap_pars_fragment:Hf,colorspace_fragment:Gf,colorspace_pars_fragment:Vf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:$f,envmap_pars_vertex:qf,envmap_physical_pars_fragment:s0,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:Jf,fog_fragment:jf,fog_pars_fragment:Kf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:_0,map_pars_fragment:v0,map_particle_fragment:M0,map_particle_pars_fragment:y0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:b0,morphinstance_vertex:w0,morphcolor_vertex:E0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:C0,normal_fragment_begin:R0,normal_fragment_maps:P0,normal_pars_fragment:I0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:k0,premultiplied_alpha_fragment:H0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:j0,skinning_pars_vertex:K0,skinning_vertex:Q0,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:xp,depth_frag:_p,distanceRGBA_vert:vp,distanceRGBA_frag:Mp,equirect_vert:yp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:wp,meshbasic_vert:Ep,meshbasic_frag:Tp,meshlambert_vert:Ap,meshlambert_frag:Cp,meshmatcap_vert:Rp,meshmatcap_frag:Pp,meshnormal_vert:Ip,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Fp,meshtoon_vert:Op,meshtoon_frag:Bp,points_vert:zp,points_frag:kp,shadow_vert:Hp,shadow_frag:Gp,sprite_vert:Vp,sprite_frag:Wp},mt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},wn={basic:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ge([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ge([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ge([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ge([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ge([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ge([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ge([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ge([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ge([mt.common,mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ge([mt.lights,mt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};wn.physical={uniforms:Ge([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Pr={r:0,b:0,g:0},di=new Pn,Xp=new he;function $p(i,t,e,n,s,r,o){const a=new Kt(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const C=g(v);C===null?p(a,l):C&&C.isColor&&(p(C,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===Kr)?(h===void 0&&(h=new ie(new Xe(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:us(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),di.copy(_.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(di)),h.material.toneMapped=ae.getTransfer(C.colorSpace)!==pe,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ie(new Ze(2,2),new ni({name:"BackgroundMaterial",uniforms:us(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(C.colorSpace)!==pe,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Pr,sh(i)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:M}}function qp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,L,k,U,N){let V=!1;const W=u(U,k,L);r!==W&&(r=W,c(r.object)),V=f(y,U,k,N),V&&g(y,U,k,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(y,L,k,U),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,L,k){const U=k.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let V=N[L.id];V===void 0&&(V={},N[L.id]=V);let W=V[U];return W===void 0&&(W=d(l()),V[U]=W),W}function d(y){const L=[],k=[],U=[];for(let N=0;N<e;N++)L[N]=0,k[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,L,k,U){const N=r.attributes,V=L.attributes;let W=0;const Y=k.getAttributes();for(const G in Y)if(Y[G].location>=0){const st=N[G];let ut=V[G];if(ut===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),st===void 0||st.attribute!==ut||ut&&st.data!==ut.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function g(y,L,k,U){const N={},V=L.attributes;let W=0;const Y=k.getAttributes();for(const G in Y)if(Y[G].location>=0){let st=V[G];st===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(st=y.instanceColor));const ut={};ut.attribute=st,st&&st.data&&(ut.data=st.data),N[G]=ut,W++}r.attributes=N,r.attributesNum=W,r.index=U}function x(){const y=r.newAttributes;for(let L=0,k=y.length;L<k;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const k=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;k[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),N[y]!==L&&(i.vertexAttribDivisor(y,L),N[y]=L)}function M(){const y=r.newAttributes,L=r.enabledAttributes;for(let k=0,U=L.length;k<U;k++)L[k]!==y[k]&&(i.disableVertexAttribArray(k),L[k]=0)}function v(y,L,k,U,N,V,W){W===!0?i.vertexAttribIPointer(y,L,k,N,V):i.vertexAttribPointer(y,L,k,U,N,V)}function _(y,L,k,U){x();const N=U.attributes,V=k.getAttributes(),W=L.defaultAttributeValues;for(const Y in V){const G=V[Y];if(G.location>=0){let j=N[Y];if(j===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){const st=j.normalized,ut=j.itemSize,Lt=t.get(j);if(Lt===void 0)continue;const jt=Lt.buffer,Z=Lt.type,rt=Lt.bytesPerElement,gt=Z===i.INT||Z===i.UNSIGNED_INT||j.gpuType===Ga;if(j.isInterleavedBufferAttribute){const ot=j.data,Dt=ot.stride,Xt=j.offset;if(ot.isInstancedInterleavedBuffer){for(let It=0;It<G.locationSize;It++)p(G.location+It,ot.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let It=0;It<G.locationSize;It++)m(G.location+It);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let It=0;It<G.locationSize;It++)v(G.location+It,ut/G.locationSize,Z,st,Dt*rt,(Xt+ut/G.locationSize*It)*rt,gt)}else{if(j.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,j.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let ot=0;ot<G.locationSize;ot++)v(G.location+ot,ut/G.locationSize,Z,st,ut*rt,ut/G.locationSize*ot*rt,gt)}}else if(W!==void 0){const st=W[Y];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}M()}function C(){R();for(const y in n){const L=n[y];for(const k in L){const U=L[k];for(const N in U)h(U[N].object),delete U[N];delete L[k]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const k in L){const U=L[k];for(const N in U)h(U[N].object),delete U[N];delete L[k]}delete n[y.id]}function T(y){for(const L in n){const k=n[L];if(k[y.id]===void 0)continue;const U=k[y.id];for(const N in U)h(U[N].object),delete U[N];delete k[y.id]}}function R(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Yp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==bn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==En&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function Jp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new gi,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,v=M*4;let _=p.clippingState||null;l.value=_,_=h(g,d,v,f);for(let C=0;C!==v;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function jp(i){let t=new WeakMap;function e(o,a){return a===ea?o.mapping=rs:a===na&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ea||a===na)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new xd(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ki=4,Kl=[.125,.215,.35,.446,.526,.582],vi=20,Fo=new qr,Ql=new Kt;let Oo=null,Bo=0,zo=0,ko=!1;const xi=(1+Math.sqrt(5))/2,Zi=1/xi,tc=[new D(-xi,Zi,0),new D(xi,Zi,0),new D(-Zi,0,xi),new D(Zi,0,xi),new D(0,xi,-Zi),new D(0,xi,Zi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Kp=new D;class Na{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Kp}=r;Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oo,Bo,zo),this._renderer.xr.enabled=ko,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Zs,format:bn,colorSpace:cs,depthBuffer:!1},s=ec(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ec(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(r)),this._blurMaterial=tm(r,t,e)}return s}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Fo)}_sceneToCubeUV(t,e,n,s,r){const l=new on(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ql),u.toneMapping=ti,u.autoClear=!1;const g=new Ye({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),x=new ie(new Xe,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Ql),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const _=this._cubeSize;Ir(s,v*_,M>2?_:0,_,_),u.setRenderTarget(s),m&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tc[(s-r-1)%tc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let M=0;for(let T=0;T<vi;++T){const R=T/x,S=Math.exp(-R*R/2);p.push(S),T===0?M+=S:T<m&&(M+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const _=this._sizeLods[s],C=3*_*(s>v-Ki?s-v+Ki:0),A=4*(this._cubeSize-_);Ir(e,C,A,3*_,2*_),l.setRenderTarget(e),l.render(u,Fo)}}function Qp(i){const t=[],e=[],n=[];let s=i;const r=i-Ki+1+Kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ki?l=Kl[o-i+Ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const T=A%3*2/3-1,R=A>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set(S,x*g*A),v.set(d,m*g*A);const y=[A,A,A,A,A,A];_.set(y,p*g*A)}const C=new Pe;C.setAttribute("position",new qe(M,x)),C.setAttribute("uv",new qe(v,m)),C.setAttribute("faceIndex",new qe(_,p)),t.push(C),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ec(i,t,e){const n=new wi(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tm(i,t,e){const n=new Float32Array(vi),s=new D(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function nc(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ic(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function il(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function em(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ea||l===na,h=l===rs||l===os;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Na(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Na(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function nm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&mi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){const C=M[v+0],A=M[v+1],T=M[v+2];d.push(C,A,A,T,T,C)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const C=v+0,A=v+1,T=v+2;d.push(C,A,A,T,T,C)}}else return;const m=new(jc(d)?ih:nh)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){const n=new WeakMap,s=new me;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let C=a.attributes.position.count*_,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const T=new Float32Array(C*A*4*u),R=new Kc(T,C,A,u);R.type=En,R.needsUpdate=!0;const S=_*4;for(let L=0;L<u;L++){const k=p[L],U=M[L],N=v[L],V=C*A*4*L;for(let W=0;W<k.count;W++){const Y=W*S;g===!0&&(s.fromBufferAttribute(k,W),T[V+Y+0]=s.x,T[V+Y+1]=s.y,T[V+Y+2]=s.z,T[V+Y+3]=0),x===!0&&(s.fromBufferAttribute(U,W),T[V+Y+4]=s.x,T[V+Y+5]=s.y,T[V+Y+6]=s.z,T[V+Y+7]=0),m===!0&&(s.fromBufferAttribute(N,W),T[V+Y+8]=s.x,T[V+Y+9]=s.y,T[V+Y+10]=s.z,T[V+Y+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new H(C,A)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function am(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Sh=new Be,sc=new uh(1,1),bh=new Kc,wh=new td,Eh=new oh,rc=[],oc=[],ac=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function xs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=rc[s];if(r===void 0&&(r=new Float32Array(s),rc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eo(i,t){let e=oc[t];e===void 0&&(e=new Int32Array(t),oc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;cc.set(n),i.uniformMatrix2fv(this.addr,!1,cc),Re(e,n)}}function fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;lc.set(n),i.uniformMatrix3fv(this.addr,!1,lc),Re(e,n)}}function pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;ac.set(n),i.uniformMatrix4fv(this.addr,!1,ac),Re(e,n)}}function mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sc.compareFunction=Jc,r=sc):r=Sh,e.setTexture2D(t||r,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wh,s)}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Eh,s)}function Tm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bh,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return Mm;case 36295:return ym;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}function Cm(i,t){i.uniform1fv(this.addr,t)}function Rm(i,t){const e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){const e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Im(i,t){const e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){const e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){const e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){const e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nm(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function km(i,t){i.uniform2uiv(this.addr,t)}function Hm(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Vm(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sh,r[o])}function Wm(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wh,r[o])}function Xm(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Eh,r[o])}function $m(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bh,r[o])}function qm(i){switch(i){case 5126:return Cm;case 35664:return Rm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Hm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return $m}}class Ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qm(e.type)}}class Jm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function hc(i,t){i.seq.push(t),i.map[t.id]=t}function jm(i,t,e){const n=i.name,s=n.length;for(Ho.lastIndex=0;;){const r=Ho.exec(n),o=Ho.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hc(e,c===void 0?new Ym(a,i,t):new Zm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Jm(a),hc(e,u)),e=u}}}class kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function uc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Km=37297;let Qm=0;function tg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const dc=new qt;function eg(i){ae._getMatrix(dc,ae.workingColorSpace,i);const t=`mat3( ${dc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tg(i.getShaderSource(t),o)}else return s}function ng(i,t){const e=eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ig(i,t){let e;switch(t){case du:e="Linear";break;case fu:e="Reinhard";break;case pu:e="Cineon";break;case Bc:e="ACESFilmic";break;case gu:e="AgX";break;case xu:e="Neutral";break;case mu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lr=new D;function sg(){ae.getLuminanceCoefficients(Lr);const i=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function og(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Is(i){return i!==""}function pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(i){return i.replace(lg,hg)}const cg=new Map;function hg(i,t){let e=Zt[t];if(e===void 0){const n=cg.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}const ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(i){return i.replace(ug,dg)}function dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function pg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function gg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case hu:t="ENVMAP_BLENDING_MIX";break;case uu:t="ENVMAP_BLENDING_ADD";break}return t}function xg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _g(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=fg(e),c=pg(e),h=mg(e),u=gg(e),d=xg(e),f=rg(e),g=og(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ti?ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,ng("linearToOutputTexel",e.outputColorSpace),sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=Fa(o),o=pc(o,e),o=mc(o,e),a=Fa(a),a=pc(a,e),a=mc(a,e),o=gc(o),a=gc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+o,_=M+p+a,C=uc(s,s.VERTEX_SHADER,v),A=uc(s,s.FRAGMENT_SHADER,_);s.attachShader(x,C),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(L){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(C).trim(),N=s.getShaderInfoLog(A).trim();let V=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,A);else{const Y=fc(s,C,"vertex"),G=fc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+Y+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||N==="")&&(W=!1);W&&(L.diagnostics={runnable:V,programLog:k,vertexShader:{log:U,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(C),s.deleteShader(A),R=new kr(s,x),S=ag(s,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Km)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=A,this}let vg=0;class Mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yg(t),e.set(t,n)),n}}class yg{constructor(t){this.id=vg++,this.code=t,this.usedTimes=0}}function Sg(i,t,e,n,s,r,o){const a=new th,l=new Mg,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,L,k,U){const N=k.fog,V=U.geometry,W=S.isMeshStandardMaterial?k.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),G=Y&&Y.mapping===Kr?Y.image.height:null,j=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const st=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=st!==void 0?st.length:0;let Lt=0;V.morphAttributes.position!==void 0&&(Lt=1),V.morphAttributes.normal!==void 0&&(Lt=2),V.morphAttributes.color!==void 0&&(Lt=3);let jt,Z,rt,gt;if(j){const de=wn[j];jt=de.vertexShader,Z=de.fragmentShader}else jt=S.vertexShader,Z=S.fragmentShader,l.update(S),rt=l.getVertexShaderID(S),gt=l.getFragmentShaderID(S);const ot=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Xt=U.isInstancedMesh===!0,It=U.isBatchedMesh===!0,ee=!!S.map,at=!!S.matcap,it=!!Y,I=!!S.aoMap,Nt=!!S.lightMap,lt=!!S.bumpMap,Et=!!S.normalMap,ft=!!S.displacementMap,zt=!!S.emissiveMap,yt=!!S.metalnessMap,P=!!S.roughnessMap,b=S.anisotropy>0,X=S.clearcoat>0,K=S.dispersion>0,nt=S.iridescence>0,Q=S.sheen>0,Ut=S.transmission>0,xt=b&&!!S.anisotropyMap,wt=X&&!!S.clearcoatMap,te=X&&!!S.clearcoatNormalMap,dt=X&&!!S.clearcoatRoughnessMap,At=nt&&!!S.iridescenceMap,kt=nt&&!!S.iridescenceThicknessMap,Gt=Q&&!!S.sheenColorMap,Ct=Q&&!!S.sheenRoughnessMap,ne=!!S.specularMap,Yt=!!S.specularColorMap,ge=!!S.specularIntensityMap,F=Ut&&!!S.transmissionMap,vt=Ut&&!!S.thicknessMap,J=!!S.gradientMap,et=!!S.alphaMap,bt=S.alphaTest>0,St=!!S.alphaHash,$t=!!S.extensions;let ye=ti;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(ye=i.toneMapping);const Ue={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:jt,fragmentShader:Z,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:gt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:It,batchingColor:It&&U._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&U.instanceColor!==null,instancingMorph:Xt&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:cs,alphaToCoverage:!!S.alphaToCoverage,map:ee,matcap:at,envMap:it,envMapMode:it&&Y.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Nt,bumpMap:lt,normalMap:Et,displacementMap:d&&ft,emissiveMap:zt,normalMapObjectSpace:Et&&S.normalMapType===yu,normalMapTangentSpace:Et&&S.normalMapType===Zc,metalnessMap:yt,roughnessMap:P,anisotropy:b,anisotropyMap:xt,clearcoat:X,clearcoatMap:wt,clearcoatNormalMap:te,clearcoatRoughnessMap:dt,dispersion:K,iridescence:nt,iridescenceMap:At,iridescenceThicknessMap:kt,sheen:Q,sheenColorMap:Gt,sheenRoughnessMap:Ct,specularMap:ne,specularColorMap:Yt,specularIntensityMap:ge,transmission:Ut,transmissionMap:F,thicknessMap:vt,gradientMap:J,opaque:S.transparent===!1&&S.blending===Qi&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:bt,alphaHash:St,combine:S.combine,mapUv:ee&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:Nt&&x(S.lightMap.channel),bumpMapUv:lt&&x(S.bumpMap.channel),normalMapUv:Et&&x(S.normalMap.channel),displacementMapUv:ft&&x(S.displacementMap.channel),emissiveMapUv:zt&&x(S.emissiveMap.channel),metalnessMapUv:yt&&x(S.metalnessMap.channel),roughnessMapUv:P&&x(S.roughnessMap.channel),anisotropyMapUv:xt&&x(S.anisotropyMap.channel),clearcoatMapUv:wt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&x(S.sheenRoughnessMap.channel),specularMapUv:ne&&x(S.specularMap.channel),specularColorMapUv:Yt&&x(S.specularColorMap.channel),specularIntensityMapUv:ge&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:vt&&x(S.thicknessMap.channel),alphaMapUv:et&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Et||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(ee||et),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:ee&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:zt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vn,flipSided:S.side===Oe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)y.push(L),y.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let L;if(y){const k=wn[y];L=fd.clone(k.uniforms)}else L=S.uniforms;return L}function C(S,y){let L;for(let k=0,U=h.length;k<U;k++){const N=h[k];if(N.cacheKey===y){L=N,++L.usedTimes;break}}return L===void 0&&(L=new _g(i,y,S,r),h.push(L)),L}function A(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:R}}function bg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _c(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||wg),n.length>1&&n.sort(d||_c),s.length>1&&s.sort(d||_c)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Eg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new vc,i.set(n,[o])):s>=r.length?(o=new vc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Kt};break;case"SpotLight":e={position:new D,direction:new D,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cg=0;function Rg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pg(i){const t=new Tg,e=Ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,v=0,_=0,C=0,A=0,T=0;c.sort(Rg);for(let S=0,y=c.length;S<y;S++){const L=c[S],k=L.color,U=L.intensity,N=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*U,u+=k.g*U,d+=k.b*U;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],U);T++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=L.shadow.matrix,M++}n.directional[f]=W,f++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(k).multiplyScalar(U),W.distance=N,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[x]=W;const Y=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,Y.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=Y.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=V,_++}x++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(k).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=W,m++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const Y=L.shadow,G=e.get(L);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=W,g++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(U),W.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==C||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=C,R.numLightProbes=T,n.version=Cg++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const v=c[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Mc(i){const t=new Pg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ig(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Mc(i),t.set(s,[a])):r>=o.length?(a=new Mc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ug(i,t,e){let n=new ja;const s=new H,r=new H,o=new me,a=new sf({depthPacking:Mu}),l=new rf,c={},h=e.maxTextureSize,u={[Vn]:Oe,[Oe]:Vn,[vn]:vn},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Lg,fragmentShader:Dg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ie(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let p=this.type;this.render=function(A,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Qn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const U=p!==zn&&this.type===zn,N=p===zn&&this.type!==zn;for(let V=0,W=A.length;V<W;V++){const Y=A[V],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const j=G.getFrameExtents();if(s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y)),G.map===null||U===!0||N===!0){const ut=this.type!==zn?{minFilter:tn,magFilter:tn}:{};G.map!==null&&G.map.dispose(),G.map=new wi(s.x,s.y,ut),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const st=G.getViewportCount();for(let ut=0;ut<st;ut++){const Lt=G.getViewport(ut);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),k.viewport(o),G.updateMatrices(Y,ut),n=G.getFrustum(),_(T,R,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===zn&&M(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,L)};function M(A,T){const R=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,R,f,x,null)}function v(A,T,R,S){let y=null;const L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)y=L;else if(y=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const k=y.uuid,U=T.uuid;let N=c[k];N===void 0&&(N={},c[k]=N);let V=N[U];V===void 0&&(V=y.clone(),N[U]=V,T.addEventListener("dispose",C)),y=V}if(y.visible=T.visible,y.wireframe=T.wireframe,S===zn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=i.properties.get(y);k.light=R}return y}function _(A,T,R,S,y){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const U=t.update(A),N=A.material;if(Array.isArray(N)){const V=U.groups;for(let W=0,Y=V.length;W<Y;W++){const G=V[W],j=N[G.materialIndex];if(j&&j.visible){const st=v(A,j,S,y);A.onBeforeShadow(i,A,T,R,U,st,G),i.renderBufferDirect(R,null,U,st,A,G),A.onAfterShadow(i,A,T,R,U,st,G)}}}else if(N.visible){const V=v(A,N,S,y);A.onBeforeShadow(i,A,T,R,U,V,null),i.renderBufferDirect(R,null,U,V,A,null),A.onAfterShadow(i,A,T,R,U,V,null)}}const k=A.children;for(let U=0,N=k.length;U<N;U++)_(k[U],T,R,S,y)}function C(A){A.target.removeEventListener("dispose",C);for(const R in c){const S=c[R],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Ng={[Yo]:Zo,[Jo]:Qo,[jo]:ta,[ss]:Ko,[Zo]:Yo,[Qo]:Jo,[ta]:jo,[Ko]:ss};function Fg(i,t){function e(){let F=!1;const vt=new me;let J=null;const et=new me(0,0,0,0);return{setMask:function(bt){J!==bt&&!F&&(i.colorMask(bt,bt,bt,bt),J=bt)},setLocked:function(bt){F=bt},setClear:function(bt,St,$t,ye,Ue){Ue===!0&&(bt*=ye,St*=ye,$t*=ye),vt.set(bt,St,$t,ye),et.equals(vt)===!1&&(i.clearColor(bt,St,$t,ye),et.copy(vt))},reset:function(){F=!1,J=null,et.set(-1,0,0,0)}}}function n(){let F=!1,vt=!1,J=null,et=null,bt=null;return{setReversed:function(St){if(vt!==St){const $t=t.get("EXT_clip_control");vt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const ye=bt;bt=null,this.setClear(ye)}vt=St},getReversed:function(){return vt},setTest:function(St){St?ot(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(St){J!==St&&!F&&(i.depthMask(St),J=St)},setFunc:function(St){if(vt&&(St=Ng[St]),et!==St){switch(St){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Qo:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=St}},setLocked:function(St){F=St},setClear:function(St){bt!==St&&(vt&&(St=1-St),i.clearDepth(St),bt=St)},reset:function(){F=!1,J=null,et=null,bt=null,vt=!1}}}function s(){let F=!1,vt=null,J=null,et=null,bt=null,St=null,$t=null,ye=null,Ue=null;return{setTest:function(de){F||(de?ot(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(de){vt!==de&&!F&&(i.stencilMask(de),vt=de)},setFunc:function(de,pn,Dn){(J!==de||et!==pn||bt!==Dn)&&(i.stencilFunc(de,pn,Dn),J=de,et=pn,bt=Dn)},setOp:function(de,pn,Dn){(St!==de||$t!==pn||ye!==Dn)&&(i.stencilOp(de,pn,Dn),St=de,$t=pn,ye=Dn)},setLocked:function(de){F=de},setClear:function(de){Ue!==de&&(i.clearStencil(de),Ue=de)},reset:function(){F=!1,vt=null,J=null,et=null,bt=null,St=null,$t=null,ye=null,Ue=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,C=null,A=null,T=new Kt(0,0,0),R=0,S=!1,y=null,L=null,k=null,U=null,N=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Y=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Y>=2);let j=null,st={};const ut=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),jt=new me().fromArray(ut),Z=new me().fromArray(Lt);function rt(F,vt,J,et){const bt=new Uint8Array(4),St=i.createTexture();i.bindTexture(F,St),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<J;$t++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(vt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return St}const gt={};gt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(ss),lt(!1),Et(dl),ot(i.CULL_FACE),I(Qn);function ot(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Dt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Xt(F,vt){return u[F]!==vt?(i.bindFramebuffer(F,vt),u[F]=vt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function It(F,vt){let J=f,et=!1;if(F){J=d.get(vt),J===void 0&&(J=[],d.set(vt,J));const bt=F.textures;if(J.length!==bt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let St=0,$t=bt.length;St<$t;St++)J[St]=i.COLOR_ATTACHMENT0+St;J.length=bt.length,et=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,et=!0);et&&i.drawBuffers(J)}function ee(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const at={[_i]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};at[Zh]=i.MIN,at[Jh]=i.MAX;const it={[jh]:i.ZERO,[Kh]:i.ONE,[Qh]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[ru]:i.SRC_ALPHA_SATURATE,[iu]:i.DST_COLOR,[eu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[qo]:i.ONE_MINUS_SRC_ALPHA,[su]:i.ONE_MINUS_DST_COLOR,[nu]:i.ONE_MINUS_DST_ALPHA,[ou]:i.CONSTANT_COLOR,[au]:i.ONE_MINUS_CONSTANT_COLOR,[lu]:i.CONSTANT_ALPHA,[cu]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,vt,J,et,bt,St,$t,ye,Ue,de){if(F===Qn){x===!0&&(Dt(i.BLEND),x=!1);return}if(x===!1&&(ot(i.BLEND),x=!0),F!==$h){if(F!==m||de!==S){if((p!==_i||_!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,_=_i),de)switch(F){case Qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,v=null,C=null,A=null,T.set(0,0,0),R=0,m=F,S=de}return}bt=bt||vt,St=St||J,$t=$t||et,(vt!==p||bt!==_)&&(i.blendEquationSeparate(at[vt],at[bt]),p=vt,_=bt),(J!==M||et!==v||St!==C||$t!==A)&&(i.blendFuncSeparate(it[J],it[et],it[St],it[$t]),M=J,v=et,C=St,A=$t),(ye.equals(T)===!1||Ue!==R)&&(i.blendColor(ye.r,ye.g,ye.b,Ue),T.copy(ye),R=Ue),m=F,S=!1}function Nt(F,vt){F.side===vn?Dt(i.CULL_FACE):ot(i.CULL_FACE);let J=F.side===Oe;vt&&(J=!J),lt(J),F.blending===Qi&&F.transparent===!1?I(Qn):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const et=F.stencilWrite;a.setTest(et),et&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(F){y!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),y=F)}function Et(F){F!==Wh?(ot(i.CULL_FACE),F!==L&&(F===dl?i.cullFace(i.BACK):F===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),L=F}function ft(F){F!==k&&(W&&i.lineWidth(F),k=F)}function zt(F,vt,J){F?(ot(i.POLYGON_OFFSET_FILL),(U!==vt||N!==J)&&(i.polygonOffset(vt,J),U=vt,N=J)):Dt(i.POLYGON_OFFSET_FILL)}function yt(F){F?ot(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function P(F){F===void 0&&(F=i.TEXTURE0+V-1),j!==F&&(i.activeTexture(F),j=F)}function b(F,vt,J){J===void 0&&(j===null?J=i.TEXTURE0+V-1:J=j);let et=st[J];et===void 0&&(et={type:void 0,texture:void 0},st[J]=et),(et.type!==F||et.texture!==vt)&&(j!==J&&(i.activeTexture(J),j=J),i.bindTexture(F,vt||gt[F]),et.type=F,et.texture=vt)}function X(){const F=st[j];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function dt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(F){jt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),jt.copy(F))}function Ct(F){Z.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function ne(F,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let et=J.get(F);et===void 0&&(et=i.getUniformBlockIndex(vt,F.name),J.set(F,et))}function Yt(F,vt){const et=c.get(vt).get(F);l.get(vt)!==et&&(i.uniformBlockBinding(vt,et,F.__bindingPointIndex),l.set(vt,et))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,st={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,C=null,A=null,T=new Kt(0,0,0),R=0,S=!1,y=null,L=null,k=null,U=null,N=null,jt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Dt,bindFramebuffer:Xt,drawBuffers:It,useProgram:ee,setBlending:I,setMaterial:Nt,setFlipSided:lt,setCullFace:Et,setLineWidth:ft,setPolygonOffset:zt,setScissorTest:yt,activeTexture:P,bindTexture:b,unbindTexture:X,compressedTexImage2D:K,compressedTexImage3D:nt,texImage2D:At,texImage3D:kt,updateUBOMapping:ne,uniformBlockBinding:Yt,texStorage2D:te,texStorage3D:dt,texSubImage2D:Q,texSubImage3D:Ut,compressedTexSubImage2D:xt,compressedTexSubImage3D:wt,scissor:Gt,viewport:Ct,reset:ge}}function Og(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new H,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return f?new OffscreenCanvas(P,b):Wr("canvas")}function x(P,b,X){let K=1;const nt=yt(P);if((nt.width>X||nt.height>X)&&(K=X/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(K*nt.width),Ut=Math.floor(K*nt.height);u===void 0&&(u=g(Q,Ut));const xt=b?g(Q,Ut):u;return xt.width=Q,xt.height=Ut,xt.getContext("2d").drawImage(P,0,0,Q,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+Ut+")."),xt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(P,b,X,K,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=b;if(b===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),b===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),b===i.RGBA){const Ut=nt?Gr:ae.getTransfer(K);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=Ut===pe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(P,b){let X;return P?b===null||b===bi||b===as?X=i.DEPTH24_STENCIL8:b===En?X=i.DEPTH32F_STENCIL8:b===Bs&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===bi||b===as?X=i.DEPTH_COMPONENT24:b===En?X=i.DEPTH_COMPONENT32F:b===Bs&&(X=i.DEPTH_COMPONENT16),X}function C(P,b){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function A(P){const b=P.target;b.removeEventListener("dispose",A),R(b),b.isVideoTexture&&h.delete(b)}function T(P){const b=P.target;b.removeEventListener("dispose",T),y(b)}function R(P){const b=n.get(P);if(b.__webglInit===void 0)return;const X=P.source,K=d.get(X);if(K){const nt=K[b.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(P),Object.keys(K).length===0&&d.delete(X)}n.remove(P)}function S(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const X=P.source,K=d.get(X);delete K[b.__cacheKey],o.memory.textures--}function y(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let nt=0;nt<b.__webglFramebuffer[K].length;nt++)i.deleteFramebuffer(b.__webglFramebuffer[K][nt]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=P.textures;for(let K=0,nt=X.length;K<nt;K++){const Q=n.get(X[K]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(X[K])}n.remove(P)}let L=0;function k(){L=0}function U(){const P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function N(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function V(P,b){const X=n.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(X,P,b);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function W(P,b){const X=n.get(P);if(P.version>0&&X.__version!==P.version){Z(X,P,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function Y(P,b){const X=n.get(P);if(P.version>0&&X.__version!==P.version){Z(X,P,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function G(P,b){const X=n.get(P);if(P.version>0&&X.__version!==P.version){rt(X,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}const j={[Si]:i.REPEAT,[xe]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},st={[tn]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},ut={[Su]:i.NEVER,[Cu]:i.ALWAYS,[bu]:i.LESS,[Jc]:i.LEQUAL,[wu]:i.EQUAL,[Au]:i.GEQUAL,[Eu]:i.GREATER,[Tu]:i.NOTEQUAL};function Lt(P,b){if(b.type===En&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===ao||b.magFilter===ir||b.magFilter===Mi||b.minFilter===Sn||b.minFilter===ao||b.minFilter===ir||b.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,j[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,j[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,j[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,st[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,st[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ut[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==ir&&b.minFilter!==Mi||b.type===En&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function jt(P,b){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",A));const K=b.source;let nt=d.get(K);nt===void 0&&(nt={},d.set(K,nt));const Q=N(b);if(Q!==P.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[Q].usedTimes++;const Ut=nt[P.__cacheKey];Ut!==void 0&&(nt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&S(b)),P.__cacheKey=Q,P.__webglTexture=nt[Q].texture}return X}function Z(P,b,X){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);const nt=jt(P,b),Q=b.source;e.bindTexture(K,P.__webglTexture,i.TEXTURE0+X);const Ut=n.get(Q);if(Q.version!==Ut.__version||nt===!0){e.activeTexture(i.TEXTURE0+X);const xt=ae.getPrimaries(ae.workingColorSpace),wt=b.colorSpace===kn?null:ae.getPrimaries(b.colorSpace),te=b.colorSpace===kn||xt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let dt=x(b.image,!1,s.maxTextureSize);dt=zt(b,dt);const At=r.convert(b.format,b.colorSpace),kt=r.convert(b.type);let Gt=v(b.internalFormat,At,kt,b.colorSpace,b.isVideoTexture);Lt(K,b);let Ct;const ne=b.mipmaps,Yt=b.isVideoTexture!==!0,ge=Ut.__version===void 0||nt===!0,F=Q.dataReady,vt=C(b,dt);if(b.isDepthTexture)Gt=_(b.format===ls,b.type),ge&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Gt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,dt.width,dt.height,0,At,kt,null));else if(b.isDataTexture)if(ne.length>0){Yt&&ge&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,ne[0].width,ne[0].height);for(let J=0,et=ne.length;J<et;J++)Ct=ne[J],Yt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,kt,Ct.data):e.texImage2D(i.TEXTURE_2D,J,Gt,Ct.width,Ct.height,0,At,kt,Ct.data);b.generateMipmaps=!1}else Yt?(ge&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,dt.width,dt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,At,kt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,dt.width,dt.height,0,At,kt,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Yt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Gt,ne[0].width,ne[0].height,dt.depth);for(let J=0,et=ne.length;J<et;J++)if(Ct=ne[J],b.format!==bn)if(At!==null)if(Yt){if(F)if(b.layerUpdates.size>0){const bt=jl(Ct.width,Ct.height,b.format,b.type);for(const St of b.layerUpdates){const $t=Ct.data.subarray(St*bt/Ct.data.BYTES_PER_ELEMENT,(St+1)*bt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,St,Ct.width,Ct.height,1,At,$t)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,dt.depth,At,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Gt,Ct.width,Ct.height,dt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,dt.depth,At,kt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Gt,Ct.width,Ct.height,dt.depth,0,At,kt,Ct.data)}else{Yt&&ge&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,ne[0].width,ne[0].height);for(let J=0,et=ne.length;J<et;J++)Ct=ne[J],b.format!==bn?At!==null?Yt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Gt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ct.width,Ct.height,At,kt,Ct.data):e.texImage2D(i.TEXTURE_2D,J,Gt,Ct.width,Ct.height,0,At,kt,Ct.data)}else if(b.isDataArrayTexture)if(Yt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Gt,dt.width,dt.height,dt.depth),F)if(b.layerUpdates.size>0){const J=jl(dt.width,dt.height,b.format,b.type);for(const et of b.layerUpdates){const bt=dt.data.subarray(et*J/dt.data.BYTES_PER_ELEMENT,(et+1)*J/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,dt.width,dt.height,1,At,kt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,At,kt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,dt.width,dt.height,dt.depth,0,At,kt,dt.data);else if(b.isData3DTexture)Yt?(ge&&e.texStorage3D(i.TEXTURE_3D,vt,Gt,dt.width,dt.height,dt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,At,kt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,dt.width,dt.height,dt.depth,0,At,kt,dt.data);else if(b.isFramebufferTexture){if(ge)if(Yt)e.texStorage2D(i.TEXTURE_2D,vt,Gt,dt.width,dt.height);else{let J=dt.width,et=dt.height;for(let bt=0;bt<vt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Gt,J,et,0,At,kt,null),J>>=1,et>>=1}}else if(ne.length>0){if(Yt&&ge){const J=yt(ne[0]);e.texStorage2D(i.TEXTURE_2D,vt,Gt,J.width,J.height)}for(let J=0,et=ne.length;J<et;J++)Ct=ne[J],Yt?F&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,At,kt,Ct):e.texImage2D(i.TEXTURE_2D,J,Gt,At,kt,Ct);b.generateMipmaps=!1}else if(Yt){if(ge){const J=yt(dt);e.texStorage2D(i.TEXTURE_2D,vt,Gt,J.width,J.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,kt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,At,kt,dt);m(b)&&p(K),Ut.__version=Q.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function rt(P,b,X){if(b.image.length!==6)return;const K=jt(P,b),nt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const Q=n.get(nt);if(nt.version!==Q.__version||K===!0){e.activeTexture(i.TEXTURE0+X);const Ut=ae.getPrimaries(ae.workingColorSpace),xt=b.colorSpace===kn?null:ae.getPrimaries(b.colorSpace),wt=b.colorSpace===kn||Ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const te=b.isCompressedTexture||b.image[0].isCompressedTexture,dt=b.image[0]&&b.image[0].isDataTexture,At=[];for(let et=0;et<6;et++)!te&&!dt?At[et]=x(b.image[et],!0,s.maxCubemapSize):At[et]=dt?b.image[et].image:b.image[et],At[et]=zt(b,At[et]);const kt=At[0],Gt=r.convert(b.format,b.colorSpace),Ct=r.convert(b.type),ne=v(b.internalFormat,Gt,Ct,b.colorSpace),Yt=b.isVideoTexture!==!0,ge=Q.__version===void 0||K===!0,F=nt.dataReady;let vt=C(b,kt);Lt(i.TEXTURE_CUBE_MAP,b);let J;if(te){Yt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ne,kt.width,kt.height);for(let et=0;et<6;et++){J=At[et].mipmaps;for(let bt=0;bt<J.length;bt++){const St=J[bt];b.format!==bn?Gt!==null?Yt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,St.width,St.height,Gt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,ne,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,0,0,St.width,St.height,Gt,Ct,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt,ne,St.width,St.height,0,Gt,Ct,St.data)}}}else{if(J=b.mipmaps,Yt&&ge){J.length>0&&vt++;const et=yt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ne,et.width,et.height)}for(let et=0;et<6;et++)if(dt){Yt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,At[et].width,At[et].height,Gt,Ct,At[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,At[et].width,At[et].height,0,Gt,Ct,At[et].data);for(let bt=0;bt<J.length;bt++){const $t=J[bt].image[et].image;Yt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,$t.width,$t.height,Gt,Ct,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,ne,$t.width,$t.height,0,Gt,Ct,$t.data)}}else{Yt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Gt,Ct,At[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,Gt,Ct,At[et]);for(let bt=0;bt<J.length;bt++){const St=J[bt];Yt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,0,0,Gt,Ct,St.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,bt+1,ne,Gt,Ct,St.image[et])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),Q.__version=nt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function gt(P,b,X,K,nt,Q){const Ut=r.convert(X.format,X.colorSpace),xt=r.convert(X.type),wt=v(X.internalFormat,Ut,xt,X.colorSpace),te=n.get(b),dt=n.get(X);if(dt.__renderTarget=b,!te.__hasExternalTextures){const At=Math.max(1,b.width>>Q),kt=Math.max(1,b.height>>Q);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,wt,At,kt,b.depth,0,Ut,xt,null):e.texImage2D(nt,Q,wt,At,kt,0,Ut,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,nt,dt.__webglTexture,0,lt(b)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,nt,dt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(P,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const K=b.depthTexture,nt=K&&K.isDepthTexture?K.type:null,Q=_(b.stencilBuffer,nt),Ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=lt(b);Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,Q,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{const K=b.textures;for(let nt=0;nt<K.length;nt++){const Q=K[nt],Ut=r.convert(Q.format,Q.colorSpace),xt=r.convert(Q.type),wt=v(Q.internalFormat,Ut,xt,Q.colorSpace),te=lt(b);X&&Et(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,wt,b.width,b.height):Et(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),V(b.depthTexture,0);const nt=K.__webglTexture,Q=lt(b);if(b.depthTexture.format===ts)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(b.depthTexture.format===ls)Et(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Xt(P){const b=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const nt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),b.__depthDisposeCallback=nt}b.__boundDepthTexture=K}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,P)}else if(X){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),ot(b.__webglDepthbuffer[K],P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ot(b.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(P,b,X){const K=n.get(P);b!==void 0&&gt(K.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Xt(P)}function ee(P){const b=P.texture,X=n.get(P),K=n.get(b);P.addEventListener("dispose",T);const nt=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Ut=nt.length>1;if(Ut||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[xt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)X.__webglFramebuffer[xt][wt]=i.createFramebuffer()}else X.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)X.__webglFramebuffer[xt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let xt=0,wt=nt.length;xt<wt;xt++){const te=n.get(nt[xt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Et(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xt=0;xt<nt.length;xt++){const wt=nt[xt];X.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[xt]);const te=r.convert(wt.format,wt.colorSpace),dt=r.convert(wt.type),At=v(wt.internalFormat,te,dt,wt.colorSpace,P.isXRRenderTarget===!0),kt=lt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,At,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,X.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)gt(X.__webglFramebuffer[xt][wt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,wt);else gt(X.__webglFramebuffer[xt],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let xt=0,wt=nt.length;xt<wt;xt++){const te=nt[xt],dt=n.get(te);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),Lt(i.TEXTURE_2D,te),gt(X.__webglFramebuffer,P,te,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(te)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,K.__webglTexture),Lt(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)gt(X.__webglFramebuffer[wt],P,b,i.COLOR_ATTACHMENT0,xt,wt);else gt(X.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,xt,0);m(b)&&p(xt),e.unbindTexture()}P.depthBuffer&&Xt(P)}function at(P){const b=P.textures;for(let X=0,K=b.length;X<K;X++){const nt=b[X];if(m(nt)){const Q=M(P),Ut=n.get(nt).__webglTexture;e.bindTexture(Q,Ut),p(Q),e.unbindTexture()}}}const it=[],I=[];function Nt(P){if(P.samples>0){if(Et(P)===!1){const b=P.textures,X=P.width,K=P.height;let nt=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),xt=b.length>1;if(xt)for(let wt=0;wt<b.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let wt=0;wt<b.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[wt]);const te=n.get(b[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,X,K,0,0,X,K,nt,i.NEAREST),l===!0&&(it.length=0,I.length=0,it.push(i.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(it.push(Q),I.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let wt=0;wt<b.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[wt]);const te=n.get(b[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function lt(P){return Math.min(s.maxSamples,P.samples)}function Et(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ft(P){const b=o.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function zt(P,b){const X=P.colorSpace,K=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==cs&&X!==kn&&(ae.getTransfer(X)===pe?(K!==bn||nt!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function yt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=W,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=It,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Et}function Bg(i,t){function e(n,s=kn){let r;const o=ae.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Zs)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===bn)return i.RGBA;if(n===Xc)return i.LUMINANCE;if(n===$c)return i.LUMINANCE_ALPHA;if(n===ts)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Xa)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===qc)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sa||n===ra||n===oa||n===aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===la||n===ca||n===ha)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===la||n===ca)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===Ma||n===ya||n===Sa||n===ba||n===wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ba)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zr||n===Ea||n===Ta)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Aa||n===Ca||n===Ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ni({vertexShader:zg,fragmentShader:kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gg extends ms{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new Hg,m=e.getContextAttributes();let p=null,M=null;const v=[],_=[],C=new H;let A=null;const T=new on;T.viewport=new me;const R=new on;R.viewport=new me;const S=[T,R],y=new cf;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Co,v[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Co,v[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Co,v[Z]=rt),rt.getHandSpace()};function U(Z){const rt=_.indexOf(Z.inputSource);if(rt===-1)return;const gt=v[rt];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,c||o),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",V);for(let Z=0;Z<v.length;Z++){const rt=_[Z];rt!==null&&(_[Z]=null,v[Z].disconnect(rt))}L=null,k=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",N),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,ot=null,Dt=null;m.depth&&(Dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=m.stencil?ls:ts,ot=m.stencil?as:bi);const Xt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new wi(d.textureWidth,d.textureHeight,{format:bn,type:Wn,depthTexture:new uh(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new wi(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function V(Z){for(let rt=0;rt<Z.removed.length;rt++){const gt=Z.removed[rt],ot=_.indexOf(gt);ot>=0&&(_[ot]=null,v[ot].disconnect(gt))}for(let rt=0;rt<Z.added.length;rt++){const gt=Z.added[rt];let ot=_.indexOf(gt);if(ot===-1){for(let Xt=0;Xt<v.length;Xt++)if(Xt>=_.length){_.push(gt),ot=Xt;break}else if(_[Xt]===null){_[Xt]=gt,ot=Xt;break}if(ot===-1)break}const Dt=v[ot];Dt&&Dt.connect(gt)}}const W=new D,Y=new D;function G(Z,rt,gt){W.setFromMatrixPosition(rt.matrixWorld),Y.setFromMatrixPosition(gt.matrixWorld);const ot=W.distanceTo(Y),Dt=rt.projectionMatrix.elements,Xt=gt.projectionMatrix.elements,It=Dt[14]/(Dt[10]-1),ee=Dt[14]/(Dt[10]+1),at=(Dt[9]+1)/Dt[5],it=(Dt[9]-1)/Dt[5],I=(Dt[8]-1)/Dt[0],Nt=(Xt[8]+1)/Xt[0],lt=It*I,Et=It*Nt,ft=ot/(-I+Nt),zt=ft*-I;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(zt),Z.translateZ(ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Dt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const yt=It+ft,P=ee+ft,b=lt-zt,X=Et+(ot-zt),K=at*ee/P*yt,nt=it*ee/P*yt;Z.projectionMatrix.makePerspective(b,X,K,nt,yt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,gt=Z.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),y.near=R.near=T.near=rt,y.far=R.far=T.far=gt,(L!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,k=y.far),T.layers.mask=Z.layers.mask|2,R.layers.mask=Z.layers.mask|4,y.layers.mask=T.layers.mask|R.layers.mask;const ot=Z.parent,Dt=y.cameras;j(y,ot);for(let Xt=0;Xt<Dt.length;Xt++)j(Dt[Xt],ot);Dt.length===2?G(y,T,R):y.projectionMatrix.copy(T.projectionMatrix),st(Z,y,ot)};function st(Z,rt,gt){gt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ut=null;function Lt(Z,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ot=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,ot=!0);for(let It=0;It<gt.length;It++){const ee=gt[It];let at=null;if(f!==null)at=f.getViewport(ee);else{const I=u.getViewSubImage(d,ee);at=I.viewport,It===0&&(t.setRenderTargetTextures(M,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),t.setRenderTarget(M))}let it=S[It];it===void 0&&(it=new on,it.layers.enable(It),it.viewport=new me,S[It]=it),it.matrix.fromArray(ee.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ee.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(at.x,at.y,at.width,at.height),It===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ot===!0&&y.cameras.push(it)}const Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const It=u.getDepthInformation(gt[0]);It&&It.isValid&&It.texture&&x.init(t,It,s.renderState)}}for(let gt=0;gt<v.length;gt++){const ot=_[gt],Dt=v[gt];ot!==null&&Dt!==void 0&&Dt.update(ot,rt,c||o)}ut&&ut(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const jt=new yh;jt.setAnimationLoop(Lt),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}}const fi=new Pn,Vg=new he;function Wg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Oe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Oe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,fi.copy(_),fi.x*=-1,fi.y*=-1,fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(fi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function c(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const C=v.program;n.updateUBOMapping(M,C);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const v=u();M.__bindingPointIndex=v;const _=i.createBuffer(),C=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,T=_.length;A<T;A++){const R=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,y=R.length;S<y;S++){const L=R[S];if(f(L,A,S,C)===!0){const k=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let N=0;for(let V=0;V<U.length;V++){const W=U[V],Y=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,k+N,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,C){const A=M.value,T=v+"_"+_;if(C[T]===void 0)return typeof A=="number"||typeof A=="boolean"?C[T]=A:C[T]=A.clone(),!0;{const R=C[T];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return C[T]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function g(M){const v=M.uniforms;let _=0;const C=16;for(let T=0,R=v.length;T<R;T++){const S=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,L=S.length;y<L;y++){const k=S[y],U=Array.isArray(k.value)?k.value:[k.value];for(let N=0,V=U.length;N<V;N++){const W=U[N],Y=x(W),G=_%C,j=G%Y.boundary,st=G+j;_+=j,st!==0&&C-st<Y.storage&&(_+=C-st),k.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=Y.storage}}}const A=_%C;return A>0&&(_+=C-A),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class $g{constructor(t={}){const{canvas:e=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=ti,this.toneMappingExposure=1;const _=this;let C=!1,A=0,T=0,R=null,S=-1,y=null;const L=new me,k=new me;let U=null;const N=new Kt(0);let V=0,W=e.width,Y=e.height,G=1,j=null,st=null;const ut=new me(0,0,W,Y),Lt=new me(0,0,W,Y);let jt=!1;const Z=new ja;let rt=!1,gt=!1;this.transmissionResolutionScale=1;const ot=new he,Dt=new he,Xt=new D,It=new me,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function it(){return R===null?G:1}let I=n;function Nt(w,B){return e.getContext(w,B)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ha}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",St,!1),I===null){const B="webgl2";if(I=Nt(B,w),I===null)throw Nt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let lt,Et,ft,zt,yt,P,b,X,K,nt,Q,Ut,xt,wt,te,dt,At,kt,Gt,Ct,ne,Yt,ge,F;function vt(){lt=new nm(I),lt.init(),Yt=new Bg(I,lt),Et=new Zp(I,lt,t,Yt),ft=new Fg(I,lt),Et.reverseDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),zt=new rm(I),yt=new bg,P=new Og(I,lt,ft,yt,Et,Yt,zt),b=new jp(_),X=new em(_),K=new uf(I),ge=new qp(I,K),nt=new im(I,K,zt,ge),Q=new am(I,nt,K,zt),Gt=new om(I,Et,P),dt=new Jp(yt),Ut=new Sg(_,b,X,lt,Et,ge,dt),xt=new Wg(_,yt),wt=new Eg,te=new Ig(lt),kt=new $p(_,b,X,ft,Q,f,l),At=new Ug(_,Q,Et),F=new Xg(I,zt,Et,ft),Ct=new Yp(I,lt,zt),ne=new sm(I,lt,zt),zt.programs=Ut.programs,_.capabilities=Et,_.extensions=lt,_.properties=yt,_.renderLists=wt,_.shadowMap=At,_.state=ft,_.info=zt}vt();const J=new Gg(_,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(W,Y,!1))},this.getSize=function(w){return w.set(W,Y)},this.setSize=function(w,B,$=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,Y=B,e.width=Math.floor(w*G),e.height=Math.floor(B*G),$===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(W*G,Y*G).floor()},this.setDrawingBufferSize=function(w,B,$){W=w,Y=B,G=$,e.width=Math.floor(w*$),e.height=Math.floor(B*$),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(ut)},this.setViewport=function(w,B,$,q){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,B,$,q),ft.viewport(L.copy(ut).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Lt)},this.setScissor=function(w,B,$,q){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,B,$,q),ft.scissor(k.copy(Lt).multiplyScalar(G).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(w){ft.setScissorTest(jt=w)},this.setOpaqueSort=function(w){j=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,$=!0){let q=0;if(w){let z=!1;if(R!==null){const ct=R.texture.format;z=ct===Ya||ct===qa||ct===$a}if(z){const ct=R.texture.type,Mt=ct===Wn||ct===bi||ct===Bs||ct===as||ct===Va||ct===Wa,Tt=kt.getClearColor(),Rt=kt.getClearAlpha(),Vt=Tt.r,Wt=Tt.g,Ot=Tt.b;Mt?(g[0]=Vt,g[1]=Wt,g[2]=Ot,g[3]=Rt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Vt,x[1]=Wt,x[2]=Ot,x[3]=Rt,I.clearBufferiv(I.COLOR,0,x))}else q|=I.COLOR_BUFFER_BIT}B&&(q|=I.DEPTH_BUFFER_BIT),$&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),kt.dispose(),wt.dispose(),te.dispose(),yt.dispose(),b.dispose(),X.dispose(),Q.dispose(),ge.dispose(),F.dispose(),Ut.dispose(),J.dispose(),J.removeEventListener("sessionstart",rl),J.removeEventListener("sessionend",ol),oi.stop()};function et(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const w=zt.autoReset,B=At.enabled,$=At.autoUpdate,q=At.needsUpdate,z=At.type;vt(),zt.autoReset=w,At.enabled=B,At.autoUpdate=$,At.needsUpdate=q,At.type=z}function St(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function $t(w){const B=w.target;B.removeEventListener("dispose",$t),ye(B)}function ye(w){Ue(w),yt.remove(w)}function Ue(w){const B=yt.get(w).programs;B!==void 0&&(B.forEach(function($){Ut.releaseProgram($)}),w.isShaderMaterial&&Ut.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,$,q,z,ct){B===null&&(B=ee);const Mt=z.isMesh&&z.matrixWorld.determinant()<0,Tt=Oh(w,B,$,q,z);ft.setMaterial(q,Mt);let Rt=$.index,Vt=1;if(q.wireframe===!0){if(Rt=nt.getWireframeAttribute($),Rt===void 0)return;Vt=2}const Wt=$.drawRange,Ot=$.attributes.position;let se=Wt.start*Vt,le=(Wt.start+Wt.count)*Vt;ct!==null&&(se=Math.max(se,ct.start*Vt),le=Math.min(le,(ct.start+ct.count)*Vt)),Rt!==null?(se=Math.max(se,0),le=Math.min(le,Rt.count)):Ot!=null&&(se=Math.max(se,0),le=Math.min(le,Ot.count));const Ee=le-se;if(Ee<0||Ee===1/0)return;ge.setup(z,q,Tt,$,Rt);let Se,oe=Ct;if(Rt!==null&&(Se=K.get(Rt),oe=ne,oe.setIndex(Se)),z.isMesh)q.wireframe===!0?(ft.setLineWidth(q.wireframeLinewidth*it()),oe.setMode(I.LINES)):oe.setMode(I.TRIANGLES);else if(z.isLine){let Bt=q.linewidth;Bt===void 0&&(Bt=1),ft.setLineWidth(Bt*it()),z.isLineSegments?oe.setMode(I.LINES):z.isLineLoop?oe.setMode(I.LINE_LOOP):oe.setMode(I.LINE_STRIP)}else z.isPoints?oe.setMode(I.POINTS):z.isSprite&&oe.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)mi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Bt=z._multiDrawStarts,De=z._multiDrawCounts,ce=z._multiDrawCount,mn=Rt?K.get(Rt).bytesPerElement:1,Pi=yt.get(q).currentProgram.getUniforms();for(let je=0;je<ce;je++)Pi.setValue(I,"_gl_DrawID",je),oe.render(Bt[je]/mn,De[je])}else if(z.isInstancedMesh)oe.renderInstances(se,Ee,z.count);else if($.isInstancedBufferGeometry){const Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,De=Math.min($.instanceCount,Bt);oe.renderInstances(se,Ee,De)}else oe.render(se,Ee)};function de(w,B,$){w.transparent===!0&&w.side===vn&&w.forceSinglePass===!1?(w.side=Oe,w.needsUpdate=!0,nr(w,B,$),w.side=Vn,w.needsUpdate=!0,nr(w,B,$),w.side=vn):nr(w,B,$)}this.compile=function(w,B,$=null){$===null&&($=w),p=te.get($),p.init(B),v.push(p),$.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==$&&w.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const q=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ct=z.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){const Tt=ct[Mt];de(Tt,$,z),q.add(Tt)}else de(ct,$,z),q.add(ct)}),p=v.pop(),q},this.compileAsync=function(w,B,$=null){const q=this.compile(w,B,$);return new Promise(z=>{function ct(){if(q.forEach(function(Mt){yt.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){z(w);return}setTimeout(ct,10)}lt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let pn=null;function Dn(w){pn&&pn(w)}function rl(){oi.stop()}function ol(){oi.start()}const oi=new yh;oi.setAnimationLoop(Dn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(w){pn=w,J.setAnimationLoop(w),w===null?oi.stop():oi.start()},J.addEventListener("sessionstart",rl),J.addEventListener("sessionend",ol),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,B,R),p=te.get(w,v.length),p.init(B),v.push(p),Dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(Dt),gt=this.localClippingEnabled,rt=dt.init(this.clippingPlanes,gt),m=wt.get(w,M.length),m.init(),M.push(m),J.enabled===!0&&J.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&so(ct,B,-1/0,_.sortObjects)}so(w,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,st),at=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,at&&kt.addToRenderList(m,w),this.info.render.frame++,rt===!0&&dt.beginShadows();const $=p.state.shadowsArray;At.render($,w,B),rt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ct=B.cameras;if(z.length>0)for(let Mt=0,Tt=ct.length;Mt<Tt;Mt++){const Rt=ct[Mt];ll(q,z,w,Rt)}at&&kt.render(w);for(let Mt=0,Tt=ct.length;Mt<Tt;Mt++){const Rt=ct[Mt];al(m,w,Rt,Rt.viewport)}}else z.length>0&&ll(q,z,w,B),at&&kt.render(w),al(m,w,B);R!==null&&T===0&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,B),ge.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],rt===!0&&dt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function so(w,B,$,q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){q&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);const Mt=Q.update(w),Tt=w.material;Tt.visible&&m.push(w,Mt,Tt,$,It.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){const Mt=Q.update(w),Tt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),It.copy(Mt.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(Tt)){const Rt=Mt.groups;for(let Vt=0,Wt=Rt.length;Vt<Wt;Vt++){const Ot=Rt[Vt],se=Tt[Ot.materialIndex];se&&se.visible&&m.push(w,Mt,se,$,It.z,Ot)}}else Tt.visible&&m.push(w,Mt,Tt,$,It.z,null)}}const ct=w.children;for(let Mt=0,Tt=ct.length;Mt<Tt;Mt++)so(ct[Mt],B,$,q)}function al(w,B,$,q){const z=w.opaque,ct=w.transmissive,Mt=w.transparent;p.setupLightsView($),rt===!0&&dt.setGlobalState(_.clippingPlanes,$),q&&ft.viewport(L.copy(q)),z.length>0&&er(z,B,$),ct.length>0&&er(ct,B,$),Mt.length>0&&er(Mt,B,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ll(w,B,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new wi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Zs:Wn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ct=p.state.transmissionRenderTarget[q.id],Mt=q.viewport||L;ct.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);const Tt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(N),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),at&&kt.render($);const Rt=_.toneMapping;_.toneMapping=ti;const Vt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),rt===!0&&dt.setGlobalState(_.clippingPlanes,q),er(w,$,q),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ot=0,se=B.length;Ot<se;Ot++){const le=B[Ot],Ee=le.object,Se=le.geometry,oe=le.material,Bt=le.group;if(oe.side===vn&&Ee.layers.test(q.layers)){const De=oe.side;oe.side=Oe,oe.needsUpdate=!0,cl(Ee,$,q,Se,oe,Bt),oe.side=De,oe.needsUpdate=!0,Wt=!0}}Wt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}_.setRenderTarget(Tt),_.setClearColor(N,V),Vt!==void 0&&(q.viewport=Vt),_.toneMapping=Rt}function er(w,B,$){const q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ct=w.length;z<ct;z++){const Mt=w[z],Tt=Mt.object,Rt=Mt.geometry,Vt=q===null?Mt.material:q,Wt=Mt.group;Tt.layers.test($.layers)&&cl(Tt,B,$,Rt,Vt,Wt)}}function cl(w,B,$,q,z,ct){w.onBeforeRender(_,B,$,q,z,ct),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(_,B,$,q,w,ct),z.transparent===!0&&z.side===vn&&z.forceSinglePass===!1?(z.side=Oe,z.needsUpdate=!0,_.renderBufferDirect($,B,q,z,w,ct),z.side=Vn,z.needsUpdate=!0,_.renderBufferDirect($,B,q,z,w,ct),z.side=vn):_.renderBufferDirect($,B,q,z,w,ct),w.onAfterRender(_,B,$,q,z,ct)}function nr(w,B,$){B.isScene!==!0&&(B=ee);const q=yt.get(w),z=p.state.lights,ct=p.state.shadowsArray,Mt=z.state.version,Tt=Ut.getParameters(w,z.state,ct,B,$),Rt=Ut.getProgramCacheKey(Tt);let Vt=q.programs;q.environment=w.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(w.isMeshStandardMaterial?X:b).get(w.envMap||q.environment),q.envMapRotation=q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Vt===void 0&&(w.addEventListener("dispose",$t),Vt=new Map,q.programs=Vt);let Wt=Vt.get(Rt);if(Wt!==void 0){if(q.currentProgram===Wt&&q.lightsStateVersion===Mt)return ul(w,Tt),Wt}else Tt.uniforms=Ut.getUniforms(w),w.onBeforeCompile(Tt,_),Wt=Ut.acquireProgram(Tt,Rt),Vt.set(Rt,Wt),q.uniforms=Tt.uniforms;const Ot=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),ul(w,Tt),q.needsLights=zh(w),q.lightsStateVersion=Mt,q.needsLights&&(Ot.ambientLightColor.value=z.state.ambient,Ot.lightProbe.value=z.state.probe,Ot.directionalLights.value=z.state.directional,Ot.directionalLightShadows.value=z.state.directionalShadow,Ot.spotLights.value=z.state.spot,Ot.spotLightShadows.value=z.state.spotShadow,Ot.rectAreaLights.value=z.state.rectArea,Ot.ltc_1.value=z.state.rectAreaLTC1,Ot.ltc_2.value=z.state.rectAreaLTC2,Ot.pointLights.value=z.state.point,Ot.pointLightShadows.value=z.state.pointShadow,Ot.hemisphereLights.value=z.state.hemi,Ot.directionalShadowMap.value=z.state.directionalShadowMap,Ot.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ot.spotShadowMap.value=z.state.spotShadowMap,Ot.spotLightMatrix.value=z.state.spotLightMatrix,Ot.spotLightMap.value=z.state.spotLightMap,Ot.pointShadowMap.value=z.state.pointShadowMap,Ot.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Wt,q.uniformsList=null,Wt}function hl(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=kr.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function ul(w,B){const $=yt.get(w);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Oh(w,B,$,q,z){B.isScene!==!0&&(B=ee),P.resetTextureUnits();const ct=B.fog,Mt=q.isMeshStandardMaterial?B.environment:null,Tt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:cs,Rt=(q.isMeshStandardMaterial?X:b).get(q.envMap||Mt),Vt=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Wt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!$.morphAttributes.position,se=!!$.morphAttributes.normal,le=!!$.morphAttributes.color;let Ee=ti;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const Se=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,oe=Se!==void 0?Se.length:0,Bt=yt.get(q),De=p.state.lights;if(rt===!0&&(gt===!0||w!==y)){const ke=w===y&&q.id===S;dt.setState(q,w,ke)}let ce=!1;q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==De.state.version||Bt.outputColorSpace!==Tt||z.isBatchedMesh&&Bt.batching===!1||!z.isBatchedMesh&&Bt.batching===!0||z.isBatchedMesh&&Bt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Bt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Bt.instancing===!1||!z.isInstancedMesh&&Bt.instancing===!0||z.isSkinnedMesh&&Bt.skinning===!1||!z.isSkinnedMesh&&Bt.skinning===!0||z.isInstancedMesh&&Bt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Bt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Bt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Bt.instancingMorph===!1&&z.morphTexture!==null||Bt.envMap!==Rt||q.fog===!0&&Bt.fog!==ct||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==dt.numPlanes||Bt.numIntersection!==dt.numIntersection)||Bt.vertexAlphas!==Vt||Bt.vertexTangents!==Wt||Bt.morphTargets!==Ot||Bt.morphNormals!==se||Bt.morphColors!==le||Bt.toneMapping!==Ee||Bt.morphTargetsCount!==oe)&&(ce=!0):(ce=!0,Bt.__version=q.version);let mn=Bt.currentProgram;ce===!0&&(mn=nr(q,B,z));let Pi=!1,je=!1,vs=!1;const _e=mn.getUniforms(),en=Bt.uniforms;if(ft.useProgram(mn.program)&&(Pi=!0,je=!0,vs=!0),q.id!==S&&(S=q.id,je=!0),Pi||y!==w){ft.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),qu(ot),Yu(ot),_e.setValue(I,"projectionMatrix",ot)):_e.setValue(I,"projectionMatrix",w.projectionMatrix),_e.setValue(I,"viewMatrix",w.matrixWorldInverse);const $e=_e.map.cameraPosition;$e!==void 0&&$e.setValue(I,Xt.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&_e.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_e.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,je=!0,vs=!0)}if(z.isSkinnedMesh){_e.setOptional(I,z,"bindMatrix"),_e.setOptional(I,z,"bindMatrixInverse");const ke=z.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),_e.setValue(I,"boneTexture",ke.boneTexture,P))}z.isBatchedMesh&&(_e.setOptional(I,z,"batchingTexture"),_e.setValue(I,"batchingTexture",z._matricesTexture,P),_e.setOptional(I,z,"batchingIdTexture"),_e.setValue(I,"batchingIdTexture",z._indirectTexture,P),_e.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&_e.setValue(I,"batchingColorTexture",z._colorsTexture,P));const nn=$.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&Gt.update(z,$,mn),(je||Bt.receiveShadow!==z.receiveShadow)&&(Bt.receiveShadow=z.receiveShadow,_e.setValue(I,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(en.envMap.value=Rt,en.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(en.envMapIntensity.value=B.environmentIntensity),je&&(_e.setValue(I,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&Bh(en,vs),ct&&q.fog===!0&&xt.refreshFogUniforms(en,ct),xt.refreshMaterialUniforms(en,q,G,Y,p.state.transmissionRenderTarget[w.id]),kr.upload(I,hl(Bt),en,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(kr.upload(I,hl(Bt),en,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_e.setValue(I,"center",z.center),_e.setValue(I,"modelViewMatrix",z.modelViewMatrix),_e.setValue(I,"normalMatrix",z.normalMatrix),_e.setValue(I,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const ke=q.uniformsGroups;for(let $e=0,ro=ke.length;$e<ro;$e++){const ai=ke[$e];F.update(ai,mn),F.bind(ai,mn)}}return mn}function Bh(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function zh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,$){yt.get(w.texture).__webglTexture=B,yt.get(w.depthTexture).__webglTexture=$;const q=yt.get(w);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=$===void 0,q.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const $=yt.get(w);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0};const kh=I.createFramebuffer();this.setRenderTarget=function(w,B=0,$=0){R=w,A=B,T=$;let q=!0,z=null,ct=!1,Mt=!1;if(w){const Rt=yt.get(w);if(Rt.__useDefaultFramebuffer!==void 0)ft.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Rt.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(Rt.__hasExternalTextures)P.rebindTextures(w,yt.get(w.texture).__webglTexture,yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ot=w.depthTexture;if(Rt.__boundDepthTexture!==Ot){if(Ot!==null&&yt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const Vt=w.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);const Wt=yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Wt[B])?z=Wt[B][$]:z=Wt[B],ct=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?z=yt.get(w).__webglMultisampledFramebuffer:Array.isArray(Wt)?z=Wt[$]:z=Wt,L.copy(w.viewport),k.copy(w.scissor),U=w.scissorTest}else L.copy(ut).multiplyScalar(G).floor(),k.copy(Lt).multiplyScalar(G).floor(),U=jt;if($!==0&&(z=kh),ft.bindFramebuffer(I.FRAMEBUFFER,z)&&q&&ft.drawBuffers(w,z),ft.viewport(L),ft.scissor(k),ft.setScissorTest(U),ct){const Rt=yt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,$)}else if(Mt){const Rt=yt.get(w.texture),Vt=B;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.__webglTexture,$,Vt)}else if(w!==null&&$!==0){const Rt=yt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rt.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(w,B,$,q,z,ct,Mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){ft.bindFramebuffer(I.FRAMEBUFFER,Tt);try{const Rt=w.texture,Vt=Rt.format,Wt=Rt.type;if(!Et.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-q&&$>=0&&$<=w.height-z&&I.readPixels(B,$,q,z,Yt.convert(Vt),Yt.convert(Wt),ct)}finally{const Rt=R!==null?yt.get(R).__webglFramebuffer:null;ft.bindFramebuffer(I.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,B,$,q,z,ct,Mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Tt=Tt[Mt]),Tt){const Rt=w.texture,Vt=Rt.format,Wt=Rt.type;if(!Et.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-q&&$>=0&&$<=w.height-z){ft.bindFramebuffer(I.FRAMEBUFFER,Tt);const Ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.bufferData(I.PIXEL_PACK_BUFFER,ct.byteLength,I.STREAM_READ),I.readPixels(B,$,q,z,Yt.convert(Vt),Yt.convert(Wt),0);const se=R!==null?yt.get(R).__webglFramebuffer:null;ft.bindFramebuffer(I.FRAMEBUFFER,se);const le=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $u(I,le,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ct),I.deleteBuffer(Ot),I.deleteSync(le),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,$=0){w.isTexture!==!0&&(mi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const q=Math.pow(2,-$),z=Math.floor(w.image.width*q),ct=Math.floor(w.image.height*q),Mt=B!==null?B.x:0,Tt=B!==null?B.y:0;P.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,$,0,0,Mt,Tt,z,ct),ft.unbindTexture()};const Hh=I.createFramebuffer(),Gh=I.createFramebuffer();this.copyTextureToTexture=function(w,B,$=null,q=null,z=0,ct=null){w.isTexture!==!0&&(mi("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1],B=arguments[2],ct=arguments[3]||0,$=null),ct===null&&(z!==0?(mi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=z,z=0):ct=0);let Mt,Tt,Rt,Vt,Wt,Ot,se,le,Ee;const Se=w.isCompressedTexture?w.mipmaps[ct]:w.image;if($!==null)Mt=$.max.x-$.min.x,Tt=$.max.y-$.min.y,Rt=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,Wt=$.min.y,Ot=$.isBox3?$.min.z:0;else{const nn=Math.pow(2,-z);Mt=Math.floor(Se.width*nn),Tt=Math.floor(Se.height*nn),w.isDataArrayTexture?Rt=Se.depth:w.isData3DTexture?Rt=Math.floor(Se.depth*nn):Rt=1,Vt=0,Wt=0,Ot=0}q!==null?(se=q.x,le=q.y,Ee=q.z):(se=0,le=0,Ee=0);const oe=Yt.convert(B.format),Bt=Yt.convert(B.type);let De;B.isData3DTexture?(P.setTexture3D(B,0),De=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),De=I.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),De=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const ce=I.getParameter(I.UNPACK_ROW_LENGTH),mn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Pi=I.getParameter(I.UNPACK_SKIP_PIXELS),je=I.getParameter(I.UNPACK_SKIP_ROWS),vs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Se.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Se.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ot);const _e=w.isDataArrayTexture||w.isData3DTexture,en=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const nn=yt.get(w),ke=yt.get(B),$e=yt.get(nn.__renderTarget),ro=yt.get(ke.__renderTarget);ft.bindFramebuffer(I.READ_FRAMEBUFFER,$e.__webglFramebuffer),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,ro.__webglFramebuffer);for(let ai=0;ai<Rt;ai++)_e&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(w).__webglTexture,z,Ot+ai),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(B).__webglTexture,ct,Ee+ai)),I.blitFramebuffer(Vt,Wt,Mt,Tt,se,le,Mt,Tt,I.DEPTH_BUFFER_BIT,I.NEAREST);ft.bindFramebuffer(I.READ_FRAMEBUFFER,null),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||yt.has(w)){const nn=yt.get(w),ke=yt.get(B);ft.bindFramebuffer(I.READ_FRAMEBUFFER,Hh),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gh);for(let $e=0;$e<Rt;$e++)_e?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,z,Ot+$e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,z),en?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ke.__webglTexture,ct,Ee+$e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,ct),z!==0?I.blitFramebuffer(Vt,Wt,Mt,Tt,se,le,Mt,Tt,I.COLOR_BUFFER_BIT,I.NEAREST):en?I.copyTexSubImage3D(De,ct,se,le,Ee+$e,Vt,Wt,Mt,Tt):I.copyTexSubImage2D(De,ct,se,le,Vt,Wt,Mt,Tt);ft.bindFramebuffer(I.READ_FRAMEBUFFER,null),ft.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else en?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(De,ct,se,le,Ee,Mt,Tt,Rt,oe,Bt,Se.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(De,ct,se,le,Ee,Mt,Tt,Rt,oe,Se.data):I.texSubImage3D(De,ct,se,le,Ee,Mt,Tt,Rt,oe,Bt,Se):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ct,se,le,Mt,Tt,oe,Bt,Se.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ct,se,le,Se.width,Se.height,oe,Se.data):I.texSubImage2D(I.TEXTURE_2D,ct,se,le,Mt,Tt,oe,Bt,Se);I.pixelStorei(I.UNPACK_ROW_LENGTH,ce),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pi),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,vs),ct===0&&B.generateMipmaps&&I.generateMipmap(De),ft.unbindTexture()},this.copyTextureToTexture3D=function(w,B,$=null,q=null,z=0){return w.isTexture!==!0&&(mi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,q=arguments[1]||null,w=arguments[2],B=arguments[3],z=arguments[4]||0),mi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,$,q,z)},this.initRenderTarget=function(w){yt.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,ft.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class qg extends ah{constructor(){super();const t=new Xe;t.deleteAttribute("uv");const e=new In({side:Oe}),n=new In,s=new Ks(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ie(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new ie(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new ie(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new ie(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new ie(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new ie(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new ie(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new ie(t,Ji(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new ie(t,Ji(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new ie(t,Ji(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new ie(t,Ji(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new ie(t,Ji(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new ie(t,Ji(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ji(i){const t=new Ye;return t.color.setScalar(i),t}const Ps=new D;function rn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ps.copy(t),Ps[n]=0,Ps.normalize();const c=.5*o/(o+a),h=1-Ps.angleTo(i)/l;return Math.sign(Ps[e])===1?h*c:a/(o+a)+c+c*(1-h)}class Yg extends Xe{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new D,l=new D,c=new D(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new D,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=rn(g,l,"z","y",r,n),d[p+1]=1-rn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-rn(g,l,"z","y",r,n),d[p+1]=1-rn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-rn(g,l,"x","z",r,t),d[p+1]=rn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-rn(g,l,"x","z",r,t),d[p+1]=1-rn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-rn(g,l,"x","y",r,t),d[p+1]=1-rn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=rn(g,l,"x","y",r,t),d[p+1]=1-rn(g,l,"y","x",r,e);break}}}const Pt=new Map;function be(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function we(i,t=!0){const e=new ds(i);return e.colorSpace=t?Le:kn,e.anisotropy=4,e.needsUpdate=!0,e}function Cn(i){const t=i.replace("#",""),e=parseInt(t,16);return[e>>16&255,e>>8&255,e&255]}function Th(i="circle"){const t=`shadow:v2:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=be(256,256);if(i==="rect"){const r=n.createRadialGradient(128,128,38,128,128,126);r.addColorStop(0,"rgba(38, 22, 36, 0.42)"),r.addColorStop(.55,"rgba(38, 22, 36, 0.2)"),r.addColorStop(1,"rgba(38, 22, 36, 0)"),n.fillStyle=r,n.beginPath(),n.roundRect(12,12,232,232,48),n.fill()}else{const r=n.createRadialGradient(128,128,10,128,128,122);r.addColorStop(0,"rgba(38, 22, 36, 0.46)"),r.addColorStop(.45,"rgba(38, 22, 36, 0.24)"),r.addColorStop(1,"rgba(38, 22, 36, 0)"),n.fillStyle=r,n.fillRect(0,0,256,256)}const s=we(e,!1);return Pt.set(t,s),s}function si(i,t,e,n=17,s=3200){let r=n;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let a=0;a<s;a++){const l=o()*t,c=o()*e,h=.6+o()*1.4;i.fillStyle=o()>.5?"rgba(255, 255, 255, 0.022)":"rgba(42, 24, 38, 0.024)",i.fillRect(l,c,h,h)}}function Ri(i,t,e,{cornerHex:n="#52302c",floorHex:s="#482824",cornerSide:r="left",warmSpots:o=[]}={}){const[a,l,c]=Cn(n),h=r==="right"?i.createLinearGradient(t,0,t*.56,0):i.createLinearGradient(0,0,t*.44,0);h.addColorStop(0,`rgba(${a},${l},${c},0.52)`),h.addColorStop(.22,`rgba(${a},${l},${c},0.31)`),h.addColorStop(.55,`rgba(${a},${l},${c},0.1)`),h.addColorStop(1,`rgba(${a},${l},${c},0)`),i.fillStyle=h,i.fillRect(0,0,t,e);const[u,d,f]=Cn(s),g=i.createLinearGradient(0,e,0,e*.56);g.addColorStop(0,`rgba(${u},${d},${f},0.4)`),g.addColorStop(.25,`rgba(${u},${d},${f},0.18)`),g.addColorStop(.6,`rgba(${u},${d},${f},0.05)`),g.addColorStop(1,`rgba(${u},${d},${f},0)`),i.fillStyle=g,i.fillRect(0,0,t,e);const x=i.createLinearGradient(0,0,0,26);x.addColorStop(0,"rgba(255, 244, 232, 0.08)"),x.addColorStop(1,"rgba(255, 244, 232, 0)"),i.fillStyle=x,i.fillRect(0,0,t,26);for(const m of o){const p=m.u*t,M=(1-m.v)*e,v=(m.r??.28)*t,[_,C,A]=Cn(m.color??"#ffcf88"),T=m.alpha??.36,R=i.createRadialGradient(p,M,4,p,M,v);R.addColorStop(0,`rgba(${_},${C},${A},${T})`),R.addColorStop(.45,`rgba(${_},${C},${A},${T*.42})`),R.addColorStop(1,`rgba(${_},${C},${A},0)`),i.fillStyle=R,i.fillRect(0,0,t,e)}}function yc({baseHex:i="#dfb6bf",cornerHex:t="#8d5d6b",floorHex:e="#865865",cornerSide:n="left",warmSpots:s=[]}={}){const r=s.map(d=>`${d.u},${d.v},${d.r},${d.color},${d.alpha??.36}`).join("|"),o=`wallAO:${i}:${t}:${e}:${n}:${r}`;if(Pt.has(o))return Pt.get(o);const a=512,l=512,[c,h]=be(a,l);h.fillStyle=i,h.fillRect(0,0,a,l),si(h,a,l,101,3400),Ri(h,a,l,{cornerHex:t,floorHex:e,cornerSide:n,warmSpots:s});const u=we(c,!0);return u.wrapS=xe,u.wrapT=xe,Pt.set(o,u),u}function Xs({brickHex:i="#9a523c",mortarHex:t="#52342c",cornerHex:e="#3a1f1c",cornerSide:n="left",warmSpots:s=[]}={}){const r=s.map(_=>`${_.u},${_.v},${_.r},${_.color},${_.alpha??.4}`).join("|"),o=`brickWall:${i}:${t}:${e}:${n}:${r}`;if(Pt.has(o))return Pt.get(o);const a=512,l=512,[c,h]=be(a,l);h.fillStyle=t,h.fillRect(0,0,a,l);const[u,d,f]=Cn(i),g=16,x=l/g,m=64;let p=421;const M=()=>(p=p*1664525+1013904223>>>0,p/4294967296);for(let _=0;_<g;_++){const C=_%2*(m/2);for(let A=-m;A<a+m;A+=m){const T=(M()-.5)*32,R=Math.max(0,Math.min(255,Math.round(u+T))),S=Math.max(0,Math.min(255,Math.round(d+T*.72))),y=Math.max(0,Math.min(255,Math.round(f+T*.6)));h.fillStyle=`rgb(${R},${S},${y})`,h.beginPath(),h.roundRect(A+C+2.5,_*x+2.5,m-5,x-5,3),h.fill()}}si(h,a,l,513,3e3),Ri(h,a,l,{cornerHex:e,floorHex:e,cornerSide:n,warmSpots:s});const v=we(c,!0);return v.wrapS=xe,v.wrapT=xe,Pt.set(o,v),v}function Zg({upperHex:i="#6c6864",tileHex:t="#e9e3d8",groutHex:e="#c5bdb0",splitV:n=.62,cornerHex:s="#3a3430",warmSpots:r=[]}={}){const o=r.map(m=>`${m.u},${m.v},${m.r},${m.color},${m.alpha??.36}`).join("|"),a=`subwayWall:${i}:${t}:${e}:${n}:${s}:${o}`;if(Pt.has(a))return Pt.get(a);const l=512,c=512,[h,u]=be(l,c),d=Math.round((1-n)*c);u.fillStyle=i,u.fillRect(0,0,l,d),u.fillStyle=e,u.fillRect(0,d,l,c-d);const f=22,g=46;for(let m=d+3,p=0;m<c;m+=f,p++){const M=p%2*(g/2);for(let v=-g;v<l+g;v+=g)u.fillStyle=t,u.beginPath(),u.roundRect(v+M+1.5,m+1.5,g-3,f-3,2),u.fill()}u.fillStyle="#d6cfc3",u.fillRect(0,d-4,l,6),si(u,l,c,619,2200),Ri(u,l,c,{cornerHex:s,floorHex:s,cornerSide:"left",warmSpots:r});const x=we(h,!0);return x.wrapS=xe,x.wrapT=xe,Pt.set(a,x),x}function Jg({woodHex:i="#9c6b3b",seamHex:t="#613e1e",cornerHex:e="#3a2210",warmSpots:n=[]}={}){const s=n.map(d=>`${d.u},${d.v},${d.r},${d.color},${d.alpha??.42}`).join("|"),r=`woodWall:${i}:${t}:${e}:${s}`;if(Pt.has(r))return Pt.get(r);const o=512,a=512,[l,c]=be(o,a);c.fillStyle=i,c.fillRect(0,0,o,a);const h=128;for(let d=0;d<o;d+=h)c.fillStyle=d/h%2===0?"rgba(255,220,168,0.05)":"rgba(42,20,6,0.06)",c.fillRect(d,0,h,a),c.fillStyle=t,c.fillRect(d,0,3,a),c.fillStyle="rgba(218, 174, 112, 0.28)",c.fillRect(d+3,0,2,a);c.fillStyle=t,c.fillRect(0,0,o,72),si(c,o,a,733,2400),Ri(c,o,a,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:n});const u=we(l,!0);return u.wrapS=xe,u.wrapT=xe,Pt.set(r,u),u}function $s({baseHex:i="#8c7e6a",mottleHex:t="#6b5e4d",cornerHex:e="#3a3128",warmSpots:n=[]}={}){const s=n.map(m=>`${m.u},${m.v},${m.r},${m.color},${m.alpha??.35}`).join("|"),r=`concreteWall:${i}:${t}:${e}:${s}`;if(Pt.has(r))return Pt.get(r);const o=512,a=512,[l,c]=be(o,a);c.fillStyle=i,c.fillRect(0,0,o,a);const[h,u,d]=Cn(t);let f=881;const g=()=>(f=f*1664525+1013904223>>>0,f/4294967296);for(let m=0;m<65;m++){const p=g()*o,M=g()*a,v=34+g()*88,_=c.createRadialGradient(p,M,4,p,M,v);_.addColorStop(0,`rgba(${h},${u},${d},0.22)`),_.addColorStop(1,`rgba(${h},${u},${d},0)`),c.fillStyle=_,c.fillRect(p-v,M-v,v*2,v*2)}si(c,o,a,887,3800),Ri(c,o,a,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:n});const x=we(l,!0);return x.wrapS=xe,x.wrapT=xe,Pt.set(r,x),x}function jg({upperHex:i="#9c7852",lowerHex:t="#2a3347",trimHex:e="#75563b",splitV:n=.42,cornerHex:s="#241c24",warmSpots:r=[]}={}){const o=r.map(g=>`${g.u},${g.v},${g.r},${g.color},${g.alpha??.36}`).join("|"),a=`wainscot:${i}:${t}:${e}:${n}:${s}:${o}`;if(Pt.has(a))return Pt.get(a);const l=512,c=512,[h,u]=be(l,c),d=Math.round((1-n)*c);u.fillStyle=i,u.fillRect(0,0,l,d),u.fillStyle=t,u.fillRect(0,d,l,c-d);for(let g=24;g<l-24;g+=96)u.strokeStyle="rgba(255, 224, 186, 0.08)",u.lineWidth=3,u.strokeRect(g,d+24,72,c-d-46);u.fillStyle=e,u.fillRect(0,d-12,l,18),si(u,l,c,941,2400),Ri(u,l,c,{cornerHex:s,floorHex:s,cornerSide:"left",warmSpots:r});const f=we(h,!0);return f.wrapS=xe,f.wrapT=xe,Pt.set(a,f),f}function Kg({baseHex:i="#34313c",inkHex:t="#ede8e0",cornerHex:e="#1a1820",flipTextX:n=!0,warmSpots:s=[]}={}){const r=s.map(d=>`${d.u},${d.v},${d.r},${d.color},${d.alpha??.35}`).join("|"),o=`kanji:${i}:${t}:${e}:${n}:${r}`;if(Pt.has(o))return Pt.get(o);const a=512,l=512,[c,h]=be(a,l);h.fillStyle=i,h.fillRect(0,0,a,l),si(h,a,l,991,3200),h.save(),h.translate(a*.56,0),n&&h.scale(-1,1),h.strokeStyle=t,h.fillStyle=t,h.globalAlpha=.88,h.font="bold 126px serif",h.textAlign="center",h.fillText("ぎる",0,l*.44),h.font="bold 34px sans-serif",h.globalAlpha=.48,h.fillText("SLURP · RAMEN",0,l*.56),h.restore(),Ri(h,a,l,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:s});const u=we(c,!0);return u.wrapS=xe,u.wrapT=xe,Pt.set(o,u),u}function Qg({lightHex:i="#e6dac8",darkHex:t="#38343a",cornerHex:e="#2a2222"}={}){const n=`checker:${i}:${t}:${e}`;if(Pt.has(n))return Pt.get(n);const s=512,r=512,[o,a]=be(s,r);a.fillStyle=i,a.fillRect(0,0,s,r);const l=48;a.save(),a.translate(s/2,r/2),a.rotate(Math.PI/4);for(let x=-12;x<=12;x++)for(let m=-12;m<=12;m++)(x+m)%2===0&&(a.fillStyle=t,a.fillRect(x*l,m*l,l-1,l-1));a.restore();const[c,h,u]=Cn(e),d=a.createLinearGradient(0,0,s*.36,0);d.addColorStop(0,`rgba(${c},${h},${u},0.46)`),d.addColorStop(.4,`rgba(${c},${h},${u},0.16)`),d.addColorStop(1,`rgba(${c},${h},${u},0)`),a.fillStyle=d,a.fillRect(0,0,s,r);const f=a.createLinearGradient(0,0,0,r*.36);f.addColorStop(0,`rgba(${c},${h},${u},0.46)`),f.addColorStop(.4,`rgba(${c},${h},${u},0.16)`),f.addColorStop(1,`rgba(${c},${h},${u},0)`),a.fillStyle=f,a.fillRect(0,0,s,r);const g=we(o,!0);return g.wrapS=xe,g.wrapT=xe,Pt.set(n,g),g}function Sc(i="#c9453c",t="#f7efe4"){const e=`gingham:${i}:${t}`;if(Pt.has(e))return Pt.get(e);const[n,s]=be(128,128),[r,o,a]=Cn(i);s.fillStyle=t,s.fillRect(0,0,128,128),s.fillStyle=`rgba(${r},${o},${a},0.48)`;for(let c=0;c<128;c+=32)s.fillRect(c,0,16,128),s.fillRect(0,c,128,16);const l=we(n,!0);return l.wrapS=l.wrapT=Si,l.repeat.set(3.5,3.5),Pt.set(e,l),l}function tx(){const i="zebraPly";if(Pt.has(i))return Pt.get(i);const[t,e]=be(256,256);e.fillStyle="#e8dfd1",e.fillRect(0,0,256,256),e.strokeStyle="#252624",e.lineWidth=7;for(let s=-20;s<280;s+=22){e.beginPath();for(let r=0;r<=256;r+=16){const o=s+Math.sin(r*.045+s*.08)*14;r===0?e.moveTo(o,r):e.lineTo(o,r)}e.stroke()}const n=we(t,!0);return n.wrapS=n.wrapT=Si,n.repeat.set(1.5,2.5),Pt.set(i,n),n}function ex(i="ТОМ ЯМ • SANUK & SABAI • CHANG • "){const t=`led:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=be(1024,128);n.fillStyle="#181a18",n.fillRect(0,0,1024,128),n.fillStyle="#fff8ea",n.font="bold 54px monospace",n.textBaseline="middle",n.fillText(i+i,16,66),n.fillStyle="rgba(24, 26, 24, 0.35)";for(let r=0;r<1024;r+=8)n.fillRect(r,0,2,128);for(let r=0;r<128;r+=8)n.fillRect(0,r,1024,2);const s=we(e,!0);return s.wrapS=Si,s.wrapT=xe,Pt.set(t,s),s}function nx({baseHex:i="#e6c8d0",cornerHex:t="#8d5d6b"}={}){const e=`floorAO:${i}:${t}`;if(Pt.has(e))return Pt.get(e);const n=512,s=512,[r,o]=be(n,s);o.fillStyle=i,o.fillRect(0,0,n,s),si(o,n,s,307,3600);const[a,l,c]=Cn(t),h=o.createLinearGradient(0,0,n*.38,0);h.addColorStop(0,`rgba(${a},${l},${c},0.34)`),h.addColorStop(.28,`rgba(${a},${l},${c},0.16)`),h.addColorStop(.65,`rgba(${a},${l},${c},0.04)`),h.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=h,o.fillRect(0,0,n,s);const u=o.createLinearGradient(0,0,0,s*.38);u.addColorStop(0,`rgba(${a},${l},${c},0.34)`),u.addColorStop(.28,`rgba(${a},${l},${c},0.16)`),u.addColorStop(.65,`rgba(${a},${l},${c},0.04)`),u.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=u,o.fillRect(0,0,n,s);const d=o.createRadialGradient(24,24,6,24,24,225);d.addColorStop(0,`rgba(${a},${l},${c},0.28)`),d.addColorStop(.45,`rgba(${a},${l},${c},0.1)`),d.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=d,o.fillRect(0,0,n,s);const f=we(r,!0);return f.wrapS=xe,f.wrapT=xe,Pt.set(e,f),f}function ix({skinHex:i="#f5d2be",eyeHex:t="#2c2023",blushHex:e="#eb9aa0"}={}){const n=`face:${i}:${t}:${e}`;if(Pt.has(n))return Pt.get(n);const s=512,r=256,[o,a]=be(s,r);a.fillStyle=i,a.fillRect(0,0,s,r);const l=s*.25,c=r*.5,[h,u,d]=Cn(e);for(const g of[-33,33]){const x=a.createRadialGradient(l+g,c+12,1,l+g,c+12,15);x.addColorStop(0,`rgba(${h},${u},${d},0.5)`),x.addColorStop(.6,`rgba(${h},${u},${d},0.17)`),x.addColorStop(1,`rgba(${h},${u},${d},0)`),a.fillStyle=x,a.fillRect(l+g-18,c-6,36,36)}a.fillStyle=t;for(const g of[-21,21])a.beginPath(),a.ellipse(l+g,c+2,4.2,5.8,0,0,Math.PI*2),a.fill(),a.fillStyle="rgba(255,255,255,0.88)",a.beginPath(),a.arc(l+g-1.2,c-.2,1.4,0,Math.PI*2),a.fill(),a.fillStyle=t;a.strokeStyle="rgba(84, 56, 52, 0.56)",a.lineWidth=2.2,a.lineCap="round";for(const g of[-1,1])a.beginPath(),a.arc(l+g*21,c-8,6.8,Math.PI*1.18,Math.PI*1.82),a.stroke();a.strokeStyle="rgba(136, 70, 68, 0.72)",a.lineWidth=2.2,a.beginPath(),a.arc(l,c+11.5,7.2,.18*Math.PI,.82*Math.PI),a.stroke();const f=we(o,!0);return Pt.set(n,f),f}function sx(){const i="cornerAO";if(Pt.has(i))return Pt.get(i);const[t,e]=be(64,128),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(45, 28, 42, 0.24)"),n.addColorStop(.35,"rgba(45, 28, 42, 0.09)"),n.addColorStop(1,"rgba(45, 28, 42, 0)"),e.fillStyle=n,e.fillRect(0,0,64,128);const s=we(t,!1);return Pt.set(i,s),s}function rx(i="#ffd89a"){const t=`glow:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=be(256,256),[s,r,o]=Cn(i),a=n.createRadialGradient(128,128,6,128,128,124);a.addColorStop(0,`rgba(${s},${r},${o},0.62)`),a.addColorStop(.42,`rgba(${s},${r},${o},0.25)`),a.addColorStop(1,`rgba(${s},${r},${o},0)`),n.fillStyle=a,n.fillRect(0,0,256,256);const l=we(e,!0);return Pt.set(t,l),l}function ox(i="#e6c57a",t="#f5e4bc",e="#edd299"){const n=`rug:${i}:${t}:${e}`;if(Pt.has(n))return Pt.get(n);const[s,r]=be(512,512);r.fillStyle=i,r.fillRect(0,0,512,512);const o=[{r:248,col:i},{r:215,col:t},{r:162,col:e},{r:102,col:t},{r:55,col:i}];for(const l of o)r.beginPath(),r.arc(256,256,l.r,0,Math.PI*2),r.fillStyle=l.col,r.fill();r.strokeStyle="rgba(255, 255, 255, 0.32)",r.lineWidth=3,r.setLineDash([8,8]);for(const l of[232,186,132])r.beginPath(),r.arc(256,256,l,0,Math.PI*2),r.stroke();r.setLineDash([]);const a=we(s,!0);return Pt.set(n,a),a}function Ah(i="#edd5b5",t="#dfc19c"){const e=`wood:${i}:${t}`;if(Pt.has(e))return Pt.get(e);const[n,s]=be(512,512);s.fillStyle=i,s.fillRect(0,0,512,512);const r=64;s.strokeStyle=t,s.lineWidth=2;for(let a=0;a<512;a+=r)s.fillStyle=a/r%2===0?"rgba(255,255,255,0.06)":"rgba(90,55,30,0.03)",s.fillRect(0,a,512,r),s.beginPath(),s.moveTo(0,a),s.lineTo(512,a),s.stroke(),s.strokeStyle="rgba(130, 92, 60, 0.08)",s.beginPath(),s.moveTo(0,a+22),s.bezierCurveTo(150,a+14,340,a+32,512,a+20),s.stroke(),s.strokeStyle=t;const o=we(n,!0);return o.wrapS=o.wrapT=Si,o.repeat.set(1.5,1.5),Pt.set(e,o),o}function Yr(i="spb_street"){const t=`vista:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=be(256,320),s=n.createLinearGradient(0,0,0,320);i==="stained_glass"?(s.addColorStop(0,"#729bb2"),s.addColorStop(.6,"#b7d4d9"),s.addColorStop(1,"#dcebe6")):i==="gulf_ice"?(s.addColorStop(0,"#30486d"),s.addColorStop(.58,"#6688b5"),s.addColorStop(1,"#b8d1eb")):(s.addColorStop(0,"#1f2844"),s.addColorStop(.55,"#424e73"),s.addColorStop(1,"#8c7a94")),n.fillStyle=s,n.fillRect(0,0,256,320),n.fillStyle="rgba(255, 232, 184, 0.92)",n.beginPath(),n.arc(185,58,20,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.75)";for(const[o,a,l]of[[38,42,2],[75,28,1.5],[115,62,2.2],[52,88,1.4],[140,36,1.8],[220,92,1.5]])n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill();if(i==="dome_roofs"){n.fillStyle="#2d324c",n.beginPath(),n.arc(88,228,42,Math.PI,0),n.lineTo(130,320),n.lineTo(46,320),n.fill(),n.fillRect(85,168,6,20),n.fillStyle="#3d3f5a",n.fillRect(168,155,24,165),n.fillRect(0,232,256,88),n.fillStyle="#e8ecf6",n.fillRect(0,230,256,7),n.fillRect(166,152,28,5),n.fillStyle="#ffcf7a";for(const[o,a]of[[24,252],[68,258],[138,252],[212,260]])n.fillRect(o,a,14,18)}else if(i==="stained_glass"){n.fillStyle="rgba(72, 128, 102, 0.55)";for(const[o,a,l]of[[50,240,48],[130,255,58],[210,235,44]])n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}else{n.fillStyle="#474f72",n.fillRect(10,175,110,145),n.fillRect(136,155,112,165),n.fillStyle="#eef3fc",n.fillRect(8,172,114,7),n.fillRect(134,152,116,7),n.fillStyle="#ffda8e";for(const[o,a]of[[30,198],[72,198],[30,242],[156,182],[198,182],[198,228]])n.beginPath(),n.roundRect(o,a,20,28,3),n.fill()}const r=we(e,!0);return Pt.set(t,r),r}function ax(i="starry_spb"){const t=`art:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=be(256,320);if(i==="botanical"){n.fillStyle="#f7efe3",n.fillRect(0,0,256,320),n.fillStyle="#e7cbbd",n.beginPath(),n.arc(128,145,76,0,Math.PI*2),n.fill(),n.fillStyle="#4f7f64";for(const[r,o,a,l,c]of[[128,155,26,68,0],[92,180,20,52,-.5],[164,178,20,52,.5]])n.save(),n.translate(r,o),n.rotate(c),n.beginPath(),n.ellipse(0,0,a,l,0,0,Math.PI*2),n.fill(),n.restore();n.fillStyle="#d47c5d",n.fillRect(88,232,80,54)}else if(i==="coffee_print")n.fillStyle="#f6ece0",n.fillRect(0,0,256,320),n.fillStyle="#d98a6c",n.beginPath(),n.arc(128,130,68,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.roundRect(76,136,104,82,[10,10,44,44]),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=10,n.beginPath(),n.arc(182,172,18,-Math.PI/2,Math.PI/2),n.stroke(),n.fillStyle="#4a3d39",n.font="bold 26px sans-serif",n.textAlign="center",n.fillText("SPB · 18:00",128,274);else if(i==="vinyl_cover")n.fillStyle="#eed7de",n.fillRect(0,0,256,320),n.fillStyle="#e07a5f",n.beginPath(),n.arc(128,148,86,0,Math.PI*2),n.fill(),n.fillStyle="#2d3142",n.beginPath(),n.arc(128,148,56,0,Math.PI*2),n.fill(),n.fillStyle="#f4d35e",n.beginPath(),n.arc(128,148,18,0,Math.PI*2),n.fill();else if(i==="ramen_poster")n.fillStyle="#f5e7dc",n.fillRect(0,0,256,320),n.fillStyle="#ee6c6c",n.beginPath(),n.arc(128,128,64,0,Math.PI*2),n.fill(),n.fillStyle="#334257",n.beginPath(),n.arc(128,175,76,0,Math.PI),n.fill(),n.strokeStyle="#334257",n.lineWidth=8,n.beginPath(),n.moveTo(155,86),n.lineTo(205,165),n.moveTo(175,82),n.lineTo(220,165),n.stroke();else if(i==="pizza_print"){n.fillStyle="#f8eedf",n.fillRect(0,0,256,320),n.fillStyle="#e3b05d",n.beginPath(),n.moveTo(128,56),n.lineTo(212,248),n.lineTo(44,248),n.closePath(),n.fill(),n.fillStyle="#d45a44";for(const[r,o]of[[128,145],[104,200],[150,208]])n.beginPath(),n.arc(r,o,16,0,Math.PI*2),n.fill()}else if(i==="jazz_sax")n.fillStyle="#f1dce3",n.fillRect(0,0,256,320),n.fillStyle="#9c4a66",n.fillRect(28,28,200,264),n.fillStyle="#f6c86e",n.beginPath(),n.arc(128,130,52,0,Math.PI*2),n.fill(),n.fillStyle="#3f2a35",n.fillRect(92,160,72,110);else if(i==="la_dolce_vita")n.fillStyle="#f2e4ce",n.fillRect(0,0,256,320),n.fillStyle="#b93f32",n.fillRect(18,22,220,208),n.fillStyle="#f5cb78",n.beginPath(),n.arc(128,128,62,0,Math.PI*2),n.fill(),n.fillStyle="#252126",n.beginPath(),n.arc(128,122,34,0,Math.PI*2),n.fill(),n.font="bold 24px serif",n.textAlign="center",n.fillText("LA DOLCE VITA",128,272);else if(i==="ramen_brush")n.fillStyle="#2a2832",n.fillRect(0,0,256,320),n.strokeStyle="#f4efe6",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(64,92),n.lineTo(192,92),n.moveTo(128,60),n.lineTo(116,224),n.moveTo(74,156),n.lineTo(186,148),n.stroke(),n.fillStyle="#e56e5c",n.fillRect(168,218,42,42);else{const r=n.createLinearGradient(0,0,0,320);r.addColorStop(0,"#3a5b88"),r.addColorStop(.65,"#729ac6"),r.addColorStop(1,"#4c7b5c"),n.fillStyle=r,n.fillRect(0,0,256,320),n.fillStyle="#f7e58b",n.beginPath(),n.arc(185,78,26,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(240, 246, 255, 0.72)",n.lineWidth=10,n.beginPath(),n.arc(92,118,34,.2,Math.PI*1.45),n.stroke(),n.fillStyle="#5a8f6a",n.beginPath(),n.moveTo(0,250),n.quadraticCurveTo(90,195,256,240),n.lineTo(256,320),n.lineTo(0,320),n.fill()}const s=we(e,!0);return Pt.set(t,s),s}function lx(i="latte"){const t=`food:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=be(256,256);if(i==="latte")n.fillStyle="#a8744e",n.fillRect(0,0,256,256),n.fillStyle="#fff5ea",n.beginPath(),n.arc(105,112,34,0,Math.PI*2),n.arc(151,112,34,0,Math.PI*2),n.moveTo(73,125),n.lineTo(128,192),n.lineTo(183,125),n.fill();else if(i==="tomyum"){n.fillStyle="#e55f38",n.fillRect(0,0,256,256),n.strokeStyle="rgba(255, 232, 206, 0.75)",n.lineWidth=14,n.beginPath(),n.arc(128,128,58,.4,4.2),n.stroke(),n.strokeStyle="#ff9d7a",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.arc(108,118,28,.3,3.8),n.stroke(),n.fillStyle="#7bbd5c",n.beginPath(),n.arc(165,152,24,0,Math.PI),n.fill(),n.fillStyle="#3c8c4c";for(const[r,o]of[[86,165],[148,86],[134,132]])n.beginPath(),n.arc(r,o,8,0,Math.PI*2),n.fill()}else if(i==="ramen"){n.fillStyle="#e6b268",n.fillRect(0,0,256,256),n.strokeStyle="#f8dea0",n.lineWidth=10;for(let r=0;r<4;r++)n.beginPath(),n.arc(128,145,34+r*14,.2,Math.PI-.2),n.stroke();n.fillStyle="#fff9f0",n.beginPath(),n.ellipse(90,96,28,36,-.3,0,Math.PI*2),n.fill(),n.fillStyle="#ff9933",n.beginPath(),n.arc(92,100,14,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(164,112,22,0,Math.PI*2),n.fill(),n.strokeStyle="#f07f9c",n.lineWidth=5,n.beginPath(),n.arc(164,112,10,0,Math.PI*1.7),n.stroke(),n.fillStyle="#2d4034",n.fillRect(142,48,44,34)}else if(i==="pizza"){n.fillStyle="#e8be7d",n.fillRect(0,0,256,256),n.fillStyle="#de6349",n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.fill(),n.fillStyle="#fff4d8";for(const[r,o]of[[92,92],[164,96],[128,132],[88,164],[162,164]])n.beginPath(),n.arc(r,o,22,0,Math.PI*2),n.fill();n.fillStyle="#c43e33";for(const[r,o]of[[126,78],[80,128],[174,130],[126,178],[104,114],[150,150]])n.beginPath(),n.arc(r,o,14,0,Math.PI*2),n.fill();n.fillStyle="#538a57";for(const[r,o]of[[128,128],[108,165],[148,92]])n.beginPath(),n.ellipse(r,o,10,5,.4,0,Math.PI*2),n.fill()}else n.fillStyle="#d9985b",n.fillRect(0,0,256,256),n.strokeStyle="#9c5a2d",n.lineWidth=14,n.beginPath(),n.arc(128,128,66,0,Math.PI*2),n.stroke(),n.strokeStyle="#fff4e4",n.lineWidth=12,n.beginPath(),n.arc(128,128,36,0,Math.PI*1.6),n.stroke();const s=we(e,!0);return Pt.set(t,s),s}function Kn(i){return typeof i=="string"?i.startsWith("#")?i:`#${i}`:`#${Number(i).toString(16).padStart(6,"0")}`}function qs(i,t,e=.35){const n=f=>{const g=parseInt(Kn(f).slice(1),16);return[g>>16&255,g>>8&255,g&255]},[s,r,o]=n(i),[a,l,c]=n(t),h=Math.round(s+(a-s)*e),u=Math.round(r+(l-r)*e),d=Math.round(o+(c-o)*e);return`#${((1<<24)+(h<<16)+(u<<8)+d).toString(16).slice(1)}`}function Dr(i,t,e,n,s){const r=i.attributes.position,o=new Float32Array(r.count*2);for(let a=0;a<r.count;a++){const l=Math.max(0,Math.min(1,(r.getX(a)-t)/e)),c=Math.max(0,Math.min(1,(r.getY(a)-n)/s));o[a*2]=l,o[a*2+1]=c}i.setAttribute("uv",new qe(o,2))}function O(i,t={}){return new In({color:i,roughness:t.roughness??.68,metalness:t.metalness??.03,...t})}function Tn(i=14413567,t={}){return new In({color:i,roughness:t.roughness??.14,metalness:t.metalness??.12,transparent:!0,opacity:t.opacity??.34,...t})}function Qt(i,t=1.35,e={}){return new In({color:i,emissive:i,emissiveIntensity:t,roughness:.35,metalness:.04,...e})}function ht(i,t,e,n=.08,s=3){return new Yg(i,t,e,s,Math.min(n,i*.46,t*.46,e*.46))}function E(i,t,{pos:e=[0,0,0],rot:n=[0,0,0],scale:s=[1,1,1],cast:r=!0,receive:o=!0}={}){const a=new ie(i,t);return a.position.set(...e),a.rotation.set(...n),a.scale.set(...s),a.castShadow=r,a.receiveShadow=o,a}function ue(i,t=1,e=1,n=.004,s="circle",r=.72){const o=new Ye({map:Th(s),transparent:!0,opacity:r,depthWrite:!1}),a=new ie(new Ze(t,e),o);return a.rotation.x=-Math.PI/2,a.position.y=n,a.renderOrder=1,i.add(a),a}function Ch(i,t,e,n=1.5,s="#ffd89a",r=.78){const o=new Ye({map:rx(s),transparent:!0,opacity:r,depthWrite:!1}),a=new ie(new Ze(n,n),o);return a.position.set(...t),a.rotation.y=e,i.add(a),a}function cx(i,t,e={}){i.background=new Kt(t);const n=new of(e.skyColor??16772054,e.groundColor??5453884,e.hemiIntensity??.48);i.add(n);const s=new Jl(e.keyColor??16771276,e.keyIntensity??1.6);s.position.set(...e.keyPos??[-1.4,8.6,7.8]),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=2,s.shadow.camera.far=24,s.shadow.camera.left=-4.4,s.shadow.camera.right=4.4,s.shadow.camera.top=4.4,s.shadow.camera.bottom=-4.4,s.shadow.bias=-4e-4,s.shadow.normalBias=.015,s.shadow.radius=5,i.add(s);const r=new Jl(e.rimColor??14465186,e.rimIntensity??.28);r.position.set(5.4,4.2,-3.6),i.add(r);const o=new Ks(e.warmColor??16758888,e.warmIntensity??1.75,10,1.45);return o.position.set(...e.warmPos??[.65,1.85,-.85]),i.add(o),{hemi:n,key:s,rim:r,warm:o}}function bc(i,t){const e=new js,n=i/2,s=Math.min(t,n*.8);return e.moveTo(-n+s,-n),e.lineTo(n-s,-n),e.quadraticCurveTo(n,-n,n,-n+s),e.lineTo(n,n-s),e.quadraticCurveTo(n,n,n-s,n),e.lineTo(-n+s,n),e.quadraticCurveTo(-n,n,-n,n-s),e.lineTo(-n,-n+s),e.quadraticCurveTo(-n,-n,-n+s,-n),e}function hx(i,t,e=.82){const n=new js,s=i/2,r=Math.min(e,i*.4,t*.48);return n.moveTo(-s,0),n.lineTo(s,0),n.lineTo(s,t-r),n.quadraticCurveTo(s,t,s-r,t),n.lineTo(-s,t),n.closePath(),n}function cn(i,{floorColor:t=15124688,floorMap:e=null,woodFloorHex:n=null,woodLineHex:s=null,leftWallColor:r=14067378,rightWallColor:o=14727104,leftWallMap:a=null,rightWallMap:l=null,seamColor:c=null,cornerAOColor:h=null,trimColor:u=null,wallHeight:d=3.1,size:f=4.7,outdoor:g=!1,leftWarmSpots:x=[],rightWarmSpots:m=[]}={}){const p=new _t,M=f/2,v=Kn(h??qs(o,"#3b1e20",.45));ue(p,f+1.85,f+1.85,-.45,"rect",.65);const _=.08,C=bc(f,.56),A=new Ws(C,{depth:.24,bevelEnabled:!0,bevelThickness:_,bevelSize:_,bevelSegments:6,curveSegments:20});Dr(A,-M-_,f+_*2,-M-_,f+_*2);const T=e||nx({baseHex:Kn(t),cornerHex:v}),R=O(16777215,{map:T,roughness:g?.68:.78}),S=E(A,R,{pos:[0,-.32,0],rot:[-Math.PI/2,0,0],cast:!0,receive:!0});if(p.add(S),n){const y=bc(f-.14,.48),L=new el(y,16);Dr(L,-M+.07,f-.14,-M+.07,f-.14);const k=O(16777215,{map:Ah(n,s||"#d4b795"),roughness:.72}),U=new ie(L,k);U.rotation.x=-Math.PI/2,U.position.y=.002,U.receiveShadow=!0,p.add(U)}if(!g){const k=hx(f,d,.82),U={depth:.26,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:5,curveSegments:20},N=-M+.04,V=ot=>{const Dt=new Ws(k,U),Xt=Dt.attributes.position;for(let It=0;It<Xt.count;It++){if(Xt.getX(It)>-M+.06)continue;const ee=Xt.getZ(It);Xt.setX(It,N+(ot?.26-ee:ee))}return Dt.computeVertexNormals(),Dt},W=V(!0);Dr(W,-M-.06,f+.06*2,0,d+.06);const Y=a||yc({baseHex:Kn(r),cornerHex:v,floorHex:v,cornerSide:"left",warmSpots:x}),G=E(W,O(16777215,{map:Y,roughness:.8}),{pos:[N+.26,-.02,0],rot:[0,-Math.PI/2,0]}),j=V(!1);Dr(j,-M-.06,f+.06*2,0,d+.06);const st=l||yc({baseHex:Kn(o),cornerHex:v,floorHex:v,cornerSide:"left",warmSpots:m}),ut=E(j,O(16777215,{map:st,roughness:.8}),{pos:[0,-.02,N],rot:[0,0,0]}),Lt=c?Kn(c):qs(Kn(r),v,.44),jt=E(new tt(.15,.15,d+.02,18),O(Lt,{roughness:.8}),{pos:[-M+.26+.03,d/2-.01,-M+.26+.03]});p.add(G,ut,jt);const Z=new Ye({map:sx(),transparent:!0,opacity:.72,depthWrite:!1}),rt=new ie(new Ze(f-.65,.34),Z);rt.rotation.order="YXZ",rt.rotation.set(-Math.PI/2,Math.PI/2,0),rt.position.set(-M+.26+.24,.004,.12);const gt=new ie(new Ze(f-.65,.34),Z);if(gt.rotation.set(-Math.PI/2,0,0),gt.position.set(.12,.004,-M+.26+.24),p.add(rt,gt),u){const ot=O(u,{roughness:.65});p.add(E(ht(.055,.11,f-.36,.024),ot,{pos:[-M+.26+.08,.055,.08],cast:!1}),E(ht(f-.36,.11,.055,.024),ot,{pos:[.08,.055,-M+.26+.08],cast:!1}))}}return i.add(p),{root:p}}function Qs(i=[0,0,0],t=1.25,e=["#e6c57a","#f6e7c3","#edd299"]){const n=new _t;n.position.set(...i),ue(n,t*2.15,t*2.15,.003,"circle",.55);const s=O(e[0],{roughness:.88}),r=O(16777215,{map:ox(e[0],e[1],e[2]||e[0]),roughness:.9}),o=new ie(new tt(t,t*1.01,.042,42),[s,r,s]);return o.position.y=.022,o.receiveShadow=!0,n.add(o),n}function ze(i=[0,0,0],t=0,e=15244456,n=14267529){const s=new _t;s.position.set(...i),s.rotation.y=t,ue(s,.76,.76,.004,"circle",.72);const r=O(e,{roughness:.84}),o=O(n,{roughness:.54});s.add(E(ht(.48,.115,.48,.055,4),r,{pos:[0,.34,0]})),s.add(E(ht(.49,.38,.115,.055,4),r,{pos:[0,.55,-.195]}),E(ht(.36,.24,.075,.036,3),O(qs(e,"#ffffff",.18),{roughness:.88}),{pos:[0,.51,-.135],rot:[-.08,0,0]}),E(ht(.105,.23,.42,.05,4),r,{pos:[-.215,.46,-.02]}),E(ht(.105,.23,.42,.05,4),r,{pos:[.215,.46,-.02]}));const a=new tt(.028,.018,.34,12);for(const[l,c,h,u]of[[-.16,-.16,-.1,.1],[.16,-.16,-.1,-.1],[-.16,.16,.1,.1],[.16,.16,.1,-.1]])s.add(E(a,o,{pos:[l,.16,c],rot:[h,0,u]}));return s}function yi(i=[0,0,0],t=15244200,e=14465423){const n=new _t;n.position.set(...i),ue(n,.54,.54,.004,"circle",.68);const s=O(e,{roughness:.55}),r=[new H(0,0),new H(.19,0),new H(.21,.032),new H(.19,.068),new H(0,.072)];n.add(E(new Ve(r,28),O(t,{roughness:.76}),{pos:[0,.305,0]}));const o=new tt(.025,.016,.34,12);for(let a=0;a<3;a++){const l=a/3*Math.PI*2;n.add(E(o,s,{pos:[Math.cos(l)*.11,.16,Math.sin(l)*.11],rot:[Math.sin(l)*.14,0,-Math.cos(l)*.14]}))}return n}function ri(i=[0,0,0],{radius:t=.52,height:e=.56,topColor:n=16049098,legColor:s=14069892,woodTex:r=!0}={}){const o=new _t;o.position.set(...i),ue(o,t*2.25,t*2.25,.004,"circle",.76);const a=r?O(n,{map:Ah("#f4e2c7","#e5cba8"),roughness:.56}):O(n,{roughness:.52}),l=[new H(0,0),new H(t*.94,0),new H(t,.028),new H(t*.96,.064),new H(0,.064)],c=E(new Ve(l,36),a,{pos:[0,e-.032,0]});o.add(c);const h=O(s,{roughness:.48}),u=[new H(0,0),new H(.25,0),new H(.24,.025),new H(.085,.055),new H(.048,e*.52),new H(.085,e-.03),new H(0,e-.03)];return o.add(E(new Ve(u,28),h,{pos:[0,0,0]})),o}function Zr(i=[0,2.45,0],{shadeColor:t=16042116,glowColor:e=16771258,cordLen:n=.6}={}){const s=new _t;s.position.set(...i);const r=new _t;r.position.set(...i),r.position.y+=n+.18,s.position.set(0,-n-.18,0),r.add(s),r.userData.animate=a=>{r.rotation.z=.115*Math.sin(2.3*a+i[2])+.03*Math.sin(3.4*a)};const o=[new H(0,.19),new H(.045,.185),new H(.11,.135),new H(.205,0),new H(.185,0),new H(.095,.12),new H(0,.165)];return s.add(E(new tt(.012,.012,n,8),O(7234156),{pos:[0,.18+n/2,0],cast:!1}),E(new Ve(o,28),O(t,{roughness:.42,side:vn}),{pos:[0,-.02,0]}),E(new Ht(.066,14,12),Qt(e,1.85),{pos:[0,-.01,0],cast:!1})),r}function Jr(i=[0,1.6,-2],t=0,e=.65,n=.82,s=10252888,r="starry_spb"){const o=new _t;o.position.set(...i),o.rotation.y=t;const a=new ie(new Ze(e+.14,n+.14),new Ye({map:Th("rect"),transparent:!0,opacity:.4,depthWrite:!1}));a.position.set(.01,-.02,.005),o.add(a),o.add(E(ht(e,n,.055,.025),O(s,{roughness:.55}),{pos:[0,0,.03]}));const l=new In({map:ax(r),roughness:.62,metalness:.02});return o.add(E(new Ze(e-.1,n-.1),l,{pos:[0,0,.062],cast:!1})),o}function Rh(i,t,e,n){const s=t.map.image,r=document.createElement("canvas");r.width=128,r.height=160;const o=r.getContext("2d"),a=new ds(r);a.colorSpace=Le,a.generateMipmaps=!1,a.minFilter=Sn,t.map=t.emissiveMap=a;const l=8+n[0]+n[2];let c=-1;i.userData.animate=(h,u)=>{const d=h+l,f=Math.floor(d*15);if(f!==c){if(c=f,o.drawImage(s,0,0,128,160),e==="spb_street"){const g=d*69%390-115;o.fillStyle="#b44937",o.fillRect(g,123,108,32),o.fillStyle="#ffdfa1";for(let x=0;x<7;x++)o.fillRect(g+4+x*15,126,11,14);o.fillRect(g,144,108,2)}else if(e==="dome_roofs")for(let g=0;g<6;g++){const x=(d*.28+g/6)%1;o.fillStyle="rgba(209,211,239,"+.48*(1-x)+")",o.beginPath(),o.arc(90-52*x+Math.sin(7*x)*4,76-67*x,3+11*x,0,Math.PI*2),o.fill()}if(u){o.fillStyle="rgba(255,255,255,0.85)";for(let g=0;g<31;g++){const x=(g*47+9*d+6*Math.sin(g+d*2))%128,m=(g*61+d*(31+g%5*7))%160;o.beginPath(),o.arc(x,m,1+g%3*.6,0,Math.PI*2),o.fill()}}a.needsUpdate=!0}}}function Ys({pos:i=[-2.05,1.55,.3],rotY:t=0,width:e=1.4,height:n=1.45,frameColor:s=16050146,vistaTheme:r="spb_street",arched:o=!1}={}){const a=new _t;a.position.set(...i),a.rotation.y=t;const l=O(s,{roughness:.58}),c=new In({map:Yr(r),emissive:16777215,emissiveMap:Yr(r),emissiveIntensity:.42,roughness:.25});return Rh(a,c,r,i),a.add(E(ht(.12,n,e,.05),l,{pos:[0,0,0]})),a.add(E(ht(.24,.075,e+.14,.03),l,{pos:[.06,-n/2,0]})),a.add(E(new Xe(.03,n-.18,e-.18),c,{pos:[.052,0,0],cast:!1})),o&&a.add(E(new tt(e/2,e/2,.12,26),l,{pos:[0,n/2,0],rot:[0,0,Math.PI/2]}),E(new tt((e-.18)/2,(e-.18)/2,.03,24),c,{pos:[.052,n/2,0],rot:[0,0,Math.PI/2],cast:!1})),a.add(E(ht(.05,n-.12,.04,.015),l,{pos:[.06,0,0],cast:!1}),E(ht(.05,.04,e-.12,.015),l,{pos:[.06,.12,0],cast:!1})),a.add(E(new tt(.065,.048,.09,12),O(15047812),{pos:[.1,-n/2+.08,e*.25]}),E(new Ht(.058,10,10),O(6921074),{pos:[.1,-n/2+.14,e*.25],scale:[1,1.3,1]})),a}function ux(i=[0,0,0],{potColor:t=15246482,leafColor:e=6067302,scale:n=1}={}){const s=new _t;s.position.set(...i),s.scale.setScalar(n),ue(s,.64,.64,.004,"circle",.68);const r=O(t,{roughness:.66}),o=[new H(0,0),new H(.135,0),new H(.165,.12),new H(.195,.28),new H(.21,.34),new H(.185,.34),new H(.168,.29),new H(0,.29)];s.add(E(new Ve(o,28),r,{pos:[0,0,0]}),E(new tt(.17,.17,.03,18),O(6572606),{pos:[0,.31,0],cast:!1}));const a=new tt(.016,.012,.28,8);for(let d=0;d<12;d++){const f=d/12*Math.PI*2;s.add(E(a,r,{pos:[Math.cos(f)*.172,.16,Math.sin(f)*.172],rot:[Math.sin(f)*.14,0,-Math.cos(f)*.14],cast:!1}))}const l=O(qs(e,"#3f6e49",.22),{roughness:.6}),c=O(e,{roughness:.56}),h=O(qs(e,"#a7d68d",.28),{roughness:.54}),u=new ns(.044,.22,5,10);for(let d=0;d<9;d++){const f=d/9*Math.PI*2+d%2*.14,g=.44+d%3*.13,x=.16+d%3*.07,m=new fs([new D(Math.cos(f)*.03,.31,Math.sin(f)*.03),new D(Math.cos(f)*(x*.55),.31+g*.68,Math.sin(f)*(x*.55)),new D(Math.cos(f)*x,.31+g,Math.sin(f)*x)]);s.add(E(new Ti(m,12,.013,6,!1),l,{cast:!0}));const p=m.getPoint(.86);s.add(E(u,d%3===0?h:c,{pos:[p.x+Math.cos(f)*.04,p.y+.05,p.z+Math.sin(f)*.04],rot:[Math.sin(f)*.65,-f,-Math.cos(f)*.65],scale:[1.35,1,.26]}))}return s}function Ph(i=[0,.78,-1.5],t=16049116){const e=new _t;e.position.set(...i);const n=O(t,{roughness:.42,metalness:.1}),s=O(14476011,{roughness:.22,metalness:.72}),r=O(9329730,{roughness:.55}),o=[new H(0,0),new H(.03,0),new H(.042,.072),new H(.034,.072),new H(.025,.012),new H(0,.012)],a=new Ve(o,16);return e.add(E(ht(.56,.36,.36,.06,4),n,{pos:[0,.18,0]}),E(ht(.52,.022,.32,.01),s,{pos:[0,.37,0]}),E(new tt(.034,.034,.02,16),s,{pos:[0,.28,.185],rot:[Math.PI/2,0,0]}),E(ht(.48,.052,.17,.02),s,{pos:[0,.026,.185]}),E(new tt(.044,.044,.06,14),s,{pos:[-.12,.21,.2]}),E(new tt(.014,.012,.11,8),r,{pos:[-.12,.18,.27],rot:[Math.PI/2+.12,0,0]}),E(new tt(.044,.044,.06,14),s,{pos:[.12,.21,.2]}),E(new tt(.014,.012,.11,8),r,{pos:[.12,.18,.27],rot:[Math.PI/2+.12,0,0]}),E(new tt(.008,.008,.13,8),s,{pos:[.22,.18,.18],rot:[.2,0,-.25]}),E(new tt(.038,.046,.082,14),s,{pos:[.2,.09,.21]}),E(a,O(16777215),{pos:[-.15,.38,-.02]}),E(a,O(16107704),{pos:[-.03,.38,-.02]}),E(a,O(16777215),{pos:[-.09,.45,-.02]})),e}function Hr(i=[0,0,0],t=6,e=[13923947,7113912,14857059,7052922,11043514]){const n=new _t;n.position.set(...i);for(let s=0;s<t;s++){const r=.22+s%3*.035;n.add(E(ht(.055,r,.18,.012),O(e[s%e.length],{roughness:.65}),{pos:[s*.062,r/2,0],rot:s===t-1?[0,0,.16]:[0,0,0]}))}return n}function We(i=[0,.6,0],t="latte",e=.14){const n=new _t;n.position.set(...i);const s=O(16775924,{roughness:.34}),r=new In({map:lx(t),roughness:.35});if(t==="pizza")n.add(E(new tt(e+.04,e+.03,.022,24),O(13608315),{pos:[0,.011,0]}),E(new tt(e,e,.018,24),r,{pos:[0,.025,0],cast:!1}));else if(t==="buns"){const o=[new H(0,0),new H(e*.72,0),new H(e*1.15,.026),new H(e*1.05,.032),new H(e*.65,.012),new H(0,.012)];n.add(E(new Ve(o,24),s,{pos:[0,0,0]}),E(new tt(e*.78,e*.72,.045,22),r,{pos:[0,.035,0]}))}else if(t==="latte"||t==="coffee"||t==="tea"||t==="wine"){const o=[new H(0,0),new H(e*.72,0),new H(e*1.24,.026),new H(e*1.16,.032),new H(e*.68,.012),new H(0,.012)],a=[new H(0,.012),new H(e*.56,.012),new H(e*.78,.048),new H(e*.88,.1),new H(e*.79,.1),new H(e*.66,.03),new H(0,.03)];n.add(E(new Ve(o,26),s,{pos:[0,0,0]}),E(new Ve(a,26),s,{pos:[0,0,0]}),E(new Ae(e*.28,.012,8,16),s,{pos:[e*.88,.062,0],cast:!1}),E(new Xn(e*.78,22),r,{pos:[0,.095,0],rot:[-Math.PI/2,0,0],cast:!1}))}else{const o=[new H(0,0),new H(e*.58,0),new H(e*.94,.045),new H(e*1.02,.092),new H(e*.92,.092),new H(e*.52,.018),new H(0,.018)];n.add(E(new Ve(o,24),s,{pos:[0,0,0]}),E(new Xn(e*.9,22),r,{pos:[0,.088,0],rot:[-Math.PI/2,0,0],cast:!1}))}return n}function Je({sweaterColor:i=14910566,collarColor:t=16248808,pantsColor:e=4541022,shoeColor:n=16117994,hairColor:s=2827050,beardColor:r=null,skinColor:o=16109496,scarfColor:a=null,beanieColor:l=null,apronColor:c=null,glasses:h=!1,hairStyle:u="wavy",pose:d="seated",cupColor:f=null}={}){const g=new _t,x=O(i,{roughness:.78}),m=O(e,{roughness:.78}),p=O(n,{roughness:.52}),M=O(o,{roughness:.56}),v=O(s,{roughness:.7});ue(g,.54,.54,.005,"circle",.5);const _=new _t;g.add(_);const C=d==="seated"?.34:.4,A=[new H(0,0),new H(.165,0),new H(.172,.06),new H(.155,.16),new H(.125,.25),new H(.082,.295),new H(0,.3)];_.add(E(new Ve(A,24),x,{pos:[0,C,0],scale:[1.05,1,.9]}),E(new Ae(.086,.032,12,20),O(t,{roughness:.8}),{pos:[0,C+.295,0],rot:[Math.PI/2,0,0]})),c&&_.add(E(ht(.24,.28,.045,.022),O(c,{roughness:.82}),{pos:[0,C+.11,.142]}));const T=new ns(.056,.15,6,14),R=new ns(.05,.16,6,14),S=ht(.095,.062,.145,.03),y=[];if(d==="seated")for(const j of[-.075,.075])_.add(E(T,m,{pos:[j,.33,.11],rot:[Math.PI/2-.08,0,0]}),E(R,m,{pos:[j,.17,.22]}),E(S,p,{pos:[j,.045,.25]}));else{const j=new ns(.056,.24,6,14);for(const st of[-.075,.075]){const ut=new _t;ut.position.set(st,.38,0),y.push(ut),_.add(ut),ut.add(E(j,m,{pos:[0,-.16,0]}),E(S,p,{pos:[0,-.335,.03]})),d==="skating"&&ut.add(E(new Xe(.022,.032,.18),O(15068920,{metalness:.72,roughness:.2}),{pos:[0,-.364,.03]}))}}const L=new Ht(.044,14,12),k=new _t;k.position.set(-.145,C+.23,.01);const U=new fs([new D(.01,0,0),new D(-.045,-.09,.035),new D(-.02,-.17,.11)]);k.add(E(new Ti(U,14,.044,10,!1),x),E(L,M,{pos:[-.02,-.175,.12]}));const N=new _t;N.position.set(.145,C+.23,.01);const V=new fs([new D(-.01,0,0),new D(.048,-.085,.05),new D(.02,-.155,.145)]);N.add(E(new Ti(V,14,.044,10,!1),x),E(L,M,{pos:[.02,-.16,.155]}));const W=f?E(new tt(.055,.042,.098,16),O(f,{roughness:.34}),{pos:[.02,-.196,.199]}):null;if(W&&N.add(W),_.add(k,N),a){const j=O(a,{roughness:.86});_.add(E(new Ae(.115,.046,12,22),j,{pos:[0,C+.32,0],rot:[Math.PI/2,0,0]}),E(ht(.075,.18,.04,.02),j,{pos:[.05,C+.21,.13],rot:[0,0,-.16]}))}const Y=new _t;Y.position.set(0,C+.455,0),_.add(Y);const G=new In({map:ix({skinHex:Kn(o),blushHex:"#eb9aa0"}),roughness:.56,metalness:.02});if(Y.add(E(new Ht(.168,28,22),G,{pos:[0,0,0],scale:[1,1.02,.96]})),r!=null){const j=new Ze(1,1,64,16),{position:st,uv:ut}=j.attributes;for(let Lt=0;Lt<st.count;Lt++){const jt=(ut.getX(Lt)-.25)*Math.PI*2,Z=Math.cos(jt),rt=1-ut.getY(Lt),gt=.14+.23*Z**2+1.12*Math.max(0,-Z)**2,ot=gt+(Math.PI/2-gt)*rt,Dt=hs.smoothstep(rt,0,.13),Xt=(.164+.015*Dt)*Math.cos(ot);st.setXYZ(Lt,Xt*Math.sin(jt),-(.167+.018*Dt)*Math.sin(ot),Xt*Z*.96+.016*rt)}j.computeVertexNormals(),Y.add(E(j,O(r,{roughness:.86})))}if(Y.add(E(new Ht(.032,12,10),M,{pos:[-.16,-.01,0],scale:[.65,1,.8]}),E(new Ht(.032,12,10),M,{pos:[.16,-.01,0],scale:[.65,1,.8]}),E(new Ht(.019,10,10),M,{pos:[0,-.018,.161],scale:[1.1,.9,.7]})),l){Y.add(E(new Ht(.174,24,12,0,Math.PI*2,1.12,.87),v,{pos:[0,.012,-.015],rot:[-.53,0,0]}));const j=O(l,{roughness:.88});Y.add(E(new Ht(.175,22,16,0,Math.PI*2,0,Math.PI*.56),j,{pos:[0,.028,-.01],rot:[-.18,0,0]}),E(new Ae(.158,.034,12,24),j,{pos:[0,.064,-.01],rot:[Math.PI/2-.18,0,0]}),E(new Ht(.054,14,12),j,{pos:[0,.205,-.04]}))}else Y.add(E(new Ht(.178,24,18,0,Math.PI*2,0,Math.PI*.63),v,{pos:[0,.018,-.022],rot:[-.28,0,0]})),u==="wavy"?Y.add(E(new Ht(.072,14,12),v,{pos:[-.052,.125,.095],scale:[1.12,.72,.85]}),E(new Ht(.074,14,12),v,{pos:[.038,.134,.09],scale:[1.16,.74,.85]}),E(new Ht(.056,12,10),v,{pos:[.104,.098,.065],scale:[.9,.85,.85]})):Y.add(E(new Ht(.076,14,12),v,{pos:[-.062,.12,.088],scale:[1.22,.65,.82]}),E(new Ht(.068,14,12),v,{pos:[.066,.12,.088],scale:[1.12,.65,.82]}));if(h){const j=O(3815234,{roughness:.28,metalness:.52}),st=new Ae(.032,.0045,8,22);Y.add(E(st,j,{pos:[-.043,-.004,.163],rot:[0,-.22,0],cast:!1}),E(st,j,{pos:[.043,-.004,.163],rot:[0,.22,0],cast:!1}),E(new Xe(.024,.005,.005),j,{pos:[0,-.002,.167],cast:!1}))}return{root:g,bodyGroup:_,headGroup:Y,rightArmGroup:N,leftArm:k,legs:y,cup:W}}function Oa(i,t){const e=Math.sin(t*3.5);i.legs.forEach((n,s)=>{const r=s?1:-1,o=Math.max(0,r*e);n.rotation.set(.42*o,r*.18,r*.39*o)}),i.leftArm.rotation.x=-.65+e*.52,i.rightArmGroup.rotation.x=-.65-e*.52,i.headGroup.rotation.z=e*.15}function hn({antonPos:i=[-.56,0,.25],antonRotY:t=1.42,dimaPos:e=[.56,0,.25],dimaRotY:n=-1.42,pose:s="seated",outdoor:r=!1,cupColor:o=16777215}={}){const a=new _t,l=Je({sweaterColor:14912109,collarColor:16314344,pantsColor:4541020,hairColor:2761256,hairStyle:"wavy",scarfColor:r?15912842:null,beanieColor:r?14253412:null,glasses:!1,pose:s,cupColor:o});l.root.position.set(...i),l.root.rotation.y=t;const c=Je({sweaterColor:7768258,collarColor:16119290,pantsColor:4146262,hairColor:15717010,beardColor:12868389,hairStyle:"parted",scarfColor:r?13293812:null,beanieColor:r?6781365:null,glasses:!0,pose:s,cupColor:o});c.root.position.set(...e),c.root.rotation.y=n,a.add(l.root,c.root);const h=(i[0]+e[0])*.5,u=(i[2]+e[2])*.5,d=(h*17+u*29+12)%10;function f(x,m,p){const M=m%10,v=(U,N)=>1-hs.smoothstep(Math.abs(M-U),0,N),_=v(1.1,1.1)+.8*v(2.65,.85),C=v(6.5,1.35),A=x.cup?v(4.32,1.05):0,T=v(8.75,1.12),{headGroup:R,leftArm:S,rightArmGroup:y,cup:L}=x;R.rotation.set(.1*A+C*(.09+.16*Math.sin(m*7))-.13*_,p*(.48*T+.13*Math.sin(m*2.6))+.18*A,p*(.13*C-.1*_)),S.rotation.set(-.46-1.1*_,-.44*_,-.18*_);const k=1.06+.4*A+.13*C;y.rotation.set(-k,-.54*A,0,"YXZ"),L&&(L.rotation.x=k-.36*A)}function g(x){if(s==="skating"){Oa(l,x),Oa(c,x+.55);return}f(l,x+d,1),f(c,x+d+5,-1)}return{group:a,anton:l,dima:c,midPos:new D(h,1.18,u),update:g}}function ps(i,t=16768150){const e=new _t,n=[],s=O(5393238,{roughness:.78}),r=new fs(i.map(c=>new D(...c)));e.add(new ie(new Ti(r,24,.012,6,!1),s));const o=9,a=new Ht(.044,10,10);for(let c=1;c<o;c++){const h=r.getPoint(c/o),u=Qt(t,1.5),d=E(a,u,{pos:[h.x,h.y-.032,h.z],cast:!1,receive:!1});e.add(d),n.push({mat:u,phase:c*.85})}function l(c){for(const h of n)h.mat.emissiveIntensity=1.15+Math.sin(c*2.5+h.phase)*.42}return{group:e,update:l}}let Ur=null;function Ih(){if(Ur)return Ur;const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.72)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ur=new ds(i),Ur}function un({count:i=95,xRange:t=[-3.6,3.6],yRange:e=[.05,4.2],zRange:n=[-3.6,3.6],outsideRoomOnly:s=!1,roomHalf:r=2.38}={}){const o=new Float32Array(i*3),a=new Float32Array(i),l=new Float32Array(i),c=f=>{const g=f%3;if(g===0)return[-r-.2-Math.random()*1.4,e[0]+Math.random()*(e[1]-e[0]),n[0]+Math.random()*(n[1]-n[0])];if(g===1)return[t[0]+Math.random()*(t[1]-t[0]),e[0]+Math.random()*(e[1]-e[0]),-r-.2-Math.random()*1.4];const x=Math.random()<.5?2.55+Math.random()*1.1:t[0]+Math.random()*(t[1]-t[0]),m=x>2.5?n[0]+Math.random()*(n[1]-n[0]):2.55+Math.random()*1.1;return[x,e[0]+Math.random()*(e[1]-e[0]),m]};for(let f=0;f<i;f++){const[g,x,m]=s?c(f):[t[0]+Math.random()*(t[1]-t[0]),e[0]+Math.random()*(e[1]-e[0]),n[0]+Math.random()*(n[1]-n[0])];o[f*3]=g,o[f*3+1]=x,o[f*3+2]=m,a[f]=.4+Math.random()*.45,l[f]=Math.random()*Math.PI*2}const h=new Pe;h.setAttribute("position",new qe(o,3));const u=new Ed(h,new hh({color:16777215,size:2.8,sizeAttenuation:!1,map:Ih(),transparent:!0,opacity:.85,depthWrite:!1}));function d(f,g){if(!u.visible)return;const x=h.attributes.position,m=x.array,p=Math.min(g,.08);for(let M=0;M<i;M++){const v=M*3;m[v+1]-=a[M]*p,m[v]+=Math.sin(f*1.4+l[M])*.15*p,m[v+1]<e[0]&&(m[v+1]=e[1])}x.needsUpdate=!0}return{group:u,update:d}}function ii(i=[0,.72,0],t=6){const e=new _t;e.position.set(...i);const n=[];for(let r=0;r<t;r++){const o=new lh({map:Ih(),color:16774372,depthWrite:!1,transparent:!0}),a=new Md(o);e.add(a),n.push({mesh:a,mat:o,offset:r/t,wobble:r*1.7})}function s(r){for(const o of n){const a=(r*.45+o.offset)%1;o.mesh.position.set(Math.sin(r*2.1+o.wobble)*.055,a*.78,Math.cos(r*1.8+o.wobble)*.045),o.mesh.scale.set(.1+a*.26,.18+a*.32,1),o.mat.opacity=Math.sin(a*Math.PI)*.37}}return{group:e,update:s}}function dx(i=[0,.75,0]){const t=new _t;t.position.set(...i),t.add(E(ht(.46,.07,.36,.025),O(14463108),{pos:[0,0,0]}));const e=new _t;return e.position.set(-.04,.045,0),e.add(E(new tt(.14,.14,.015,24),O(3290174,{roughness:.32}),{cast:!1}),E(new tt(.045,.045,.018,16),O(15039076),{cast:!1})),e.add(E(new Xn(.12,20,0,.42),O(6841208),{pos:[0,.008,0],rot:[-Math.PI/2,0,0],cast:!1})),t.add(e),t.add(E(new Xe(.14,.015,.018),O(14212584,{metalness:.55}),{pos:[.15,.05,-.06],rot:[0,.45,0]})),{group:t,disc:e}}function fx(i){const t=new _t;i.add(t);const e=[],n=new to(.072,0),s=[16744115,16751990,10194175,16765286];function r(a){for(let l=0;l<9;l++){const c=Qt(s[l%s.length],1.2,{transparent:!0,opacity:.95}),h=new ie(n,c),u=l/9*Math.PI*2+Math.random()*.4;h.position.copy(a),t.add(h),e.push({mesh:h,mat:c,vx:Math.cos(u)*(.32+Math.random()*.32),vy:.85+Math.random()*.65,vz:Math.sin(u)*(.32+Math.random()*.32),age:0,life:1.15+Math.random()*.35})}}function o(a){const l=Math.min(a,.08);for(let c=e.length-1;c>=0;c--){const h=e[c];h.age+=l;const u=h.age/h.life;if(u>=1){t.remove(h.mesh),h.mat.dispose(),e.splice(c,1);continue}h.mesh.position.x+=h.vx*l,h.mesh.position.y+=h.vy*l,h.mesh.position.z+=h.vz*l,h.mesh.rotation.y+=l*3.2,h.mesh.rotation.x+=l*2.1,h.mesh.scale.setScalar(1-u*.65),h.mat.opacity=1-u}}return{trigger:r,update:o}}function px(i){const t=new _t;t.scale.setScalar(.001),t.visible=!1,i.add(t);let e=0,n=0;function s(o){n=o}function r(o){const a=n-e;Math.abs(a)>.002?e+=a*Math.min(1,o*8.5):e=n,e<=.01?(t.visible=!1,t.scale.setScalar(.001)):(t.visible=!0,t.scale.setScalar(e))}return{detailGroup:t,setTarget:s,update:r}}const mx=Math.acos(1/Math.sqrt(3));function Go({pos:i=[0,1.56,-1.96],rotY:t=0,radius:e=.54,frameColor:n=3877930,vistaTheme:s="dome_roofs"}={}){const r=new _t;r.position.set(...i),r.rotation.y=t;const o=O(n,{roughness:.55}),a=new In({map:Yr(s),emissive:16777215,emissiveMap:Yr(s),emissiveIntensity:.55,roughness:.25});return Rh(r,a,s,i),r.add(E(new Ae(e,.068,16,36),o,{pos:[0,0,.04]}),E(new tt(e-.04,e-.04,.08,32,1,!0),o,{pos:[0,0,.02],rot:[Math.PI/2,0,0]}),E(new Xn(e-.045,32),a,{pos:[0,0,.026],cast:!1})),r}function gx(i=[0,1.56,-1.95],t=0){const e=new _t;e.position.set(...i),e.rotation.y=t;const n=O(14332525,{metalness:.45,roughness:.35}),s=O(16770749,{emissive:16764797,emissiveIntensity:.92,roughness:.42,side:vn});return Ch(e,[0,.04,.008],0,1.15,"#ffcf86",.8),e.add(E(new tt(.055,.055,.025,16),n,{pos:[0,-.02,.014],rot:[Math.PI/2,0,0]}),E(new tt(.015,.015,.09,10),n,{pos:[0,-.02,.055],rot:[Math.PI/2,0,0]}),E(ht(.24,.022,.022,.01),n,{pos:[0,-.02,.095]}),E(new tt(.042,.075,.125,18),s,{pos:[-.11,.06,.095]}),E(new tt(.042,.075,.125,18),s,{pos:[.11,.06,.095]})),e}function wc(i=[0,2.45,0],t=.45){const e=new _t;e.position.set(...i);const n=O(4997690,{roughness:.4,metalness:.35}),s=Qt(16770749,1.15,{roughness:.42});e.add(E(new tt(.015,.015,t,8),n,{pos:[0,.2+t/2,0],cast:!1}),E(new tt(.12,.285,.03,8),n,{pos:[0,.22,0],cast:!1}),E(new Ae(.285,.014,8,8),n,{pos:[0,.205,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}),E(new tt(.28,.28,.13,8),s,{pos:[0,.14,0]}),E(new tt(.285,.425,.024,8),n,{pos:[0,.072,0],cast:!1}),E(new tt(.42,.42,.14,8),s,{pos:[0,0,0]}),E(new Ae(.42,.015,8,8),n,{pos:[0,.07,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}),E(new Ae(.42,.015,8,8),n,{pos:[0,-.07,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}));for(let r=0;r<8;r++){const o=r*Math.PI/4,a=Math.sin(o),l=Math.cos(o);e.add(E(new Xe(.018,.135,.018),n,{pos:[.282*a,.14,.282*l],rot:[0,o,0],cast:!1}),E(new Xe(.02,.145,.02),n,{pos:[.422*a,0,.422*l],rot:[0,o,0],cast:!1}))}return e}function Fs(i=[0,2.2,0],t=.16,e=16770208){const n=new _t;n.position.set(...i);const s=Qt(e,1.45),r=new to(t,0);return n.add(E(r,s,{scale:[1.55,.34,.34],cast:!1}),E(r,s,{scale:[.34,1.55,.34],cast:!1}),E(r,s,{scale:[.34,.34,1.55],cast:!1})),n}function Ba(i=[0,2.35,0],t=1.15,e=0){const n=new _t;n.position.set(...i),n.rotation.y=e;const s=O(2631211,{roughness:.42,metalness:.35}),r=O(5393488);return n.add(E(new tt(.008,.008,.5,6),r,{pos:[-t*.36,.25,0],cast:!1}),E(new tt(.008,.008,.5,6),r,{pos:[t*.36,.25,0],cast:!1}),E(ht(t,.055,.072,.018),s,{pos:[0,0,0]}),E(new Xe(t-.04,.016,.048),Qt(16771258,1.75),{pos:[0,-.028,0],cast:!1})),n}const Vo={overview:{azimuth:Math.PI/4,polar:mx,radius:14,halfH:4.08,zoom:1,target:[.05,1.28,.05]},inside:{azimuth:Math.PI/4+.06,polar:1.06,radius:14,halfH:4.08,zoom:1.72,target:[.04,.96,.08]},table:{azimuth:Math.PI/4-.12,polar:1.13,radius:14,halfH:4.08,zoom:2.3,target:[.16,.72,.28]}},xx={cactus:[14920304,.21,.26],lavender:[15655099,.16,.37],tulips:[3312777,.17,.41],snake:[14852149,.19,.34],lemon:[12672569,.2,.3],daisies:[5538475,.14,.42]};function _s(i,t){const e=new _t;e.position.set(...i);const[n,s,r]=xx[t],o=t==="daisies"||t==="tulips",a=o?[[0,0],[.72,0],[1,.22],[1.08,.46],[.96,.6],[.56,.82],[.56,.94],[.64,1],[0,1]]:[[0,0],[.74,0],[.96,.84],[1,.86],[1,1],[0,1]];e.add(E(new Ve(a.map(([u,d])=>new H(u*s,d*r)),24),O(n))),e.add(E(new tt(s*(o?.48:.89),s*.45,.01,24),O(5321510),{pos:[0,r,0]})),ue(e,s*3,s*3);const l=[];function c(u,d,f,g,x,m,p,M=0,v=0){const _=new ve;_.position.set(u,d,f),_.rotation.set(0,v,M,"YXZ"),_.scale.set(g,x,m),_.updateMatrix(),l.push([_.matrix,p])}if(t==="cactus"){for(const[u,d,f]of[[0,.45,0],[-.15,.63,.74],[.113,.712,-.48],[-.22,.86,-.1]]){c(u,d,-u,.118,.203,.062,5674087,f,.785);for(let g=-1;g<=1;g++)c(u+.044-g*.063*Math.sin(f)*.707,d+g*.063*Math.cos(f),.044-u+g*.063*Math.sin(f)*.707,.012,.014,.012,16111240)}for(let u=-1;u<=1;u++)c(-.22+u*.035,1.07,.22,.036,.058,.035,16733569,-u*.7)}else if(t==="lemon"){c(0,.58,0,.043,.39,.043,7948587),c(0,.96,0,.29,.31,.29,4486202);for(let u=0;u<14;u++){const d=u*2.4,f=.76+u*.032,g=.23-Math.abs(f-.96)*.45,x=g*Math.cos(d),m=g*Math.sin(d);c(x,f,m,.15,.17,.15,u%2?6590265:3764545),u%3!==1&&c(x*1.6,f-.046,m*1.6,.062,.082,.062,16762150,.4)}}else{const u={snake:12,lavender:15,daisies:5,tulips:7}[t];for(let d=0;d<u;d++){const f=d*2.4,g=Math.sqrt(d/u),x=(t==="snake"?.94:.72)-.22*g+.07*Math.sin(d*4),m=g*(t==="snake"?.35:.57),p=Math.cos(f)*Math.sin(m)*x,M=-Math.sin(f)*Math.sin(m)*x,v=r+Math.cos(m)*x,_=t==="snake",C=_?.062:.012;if(c(p/2,(r+v)/2,M/2,C,x*.51,_?.033:C,d%2?5605189:3434315,-m,f),_){c(p/2+.028*Math.cos(f),(r+v)/2,M/2-.028*Math.sin(f),.04,x*.48,.023,12634201,-m,f);continue}if(c(p*.72,(r+v)/2,M*.72,.036,.15,.047,6591809,-m-.36,f),t==="lavender")c(p,v,M,.042,.125,.042,d%2?9986504:12554994,-m,f);else if(t==="tulips")for(let A=0;A<3;A++)c(p+.046*Math.cos(A*2.1),v,M+.046*Math.sin(A*2.1),.061,.12,.061,[16736335,16755572,16204919][d%3],-m*.5,f);else{for(let A=0;A<8;A++){const T=.068*Math.cos(A*Math.PI/4),R=.068*Math.sin(A*Math.PI/4);c(p+T-R*.48,v+R,M-T-R*.48,.044,.048,.044,16774620)}c(p+.024,v+.024,M+.024,.06,.06,.06,16757024)}}}const h=new ks(new Ht(1,12,8),O(16777215),l.length);return l.forEach(([u,d],f)=>{h.setMatrixAt(f,u),h.setColorAt(f,new Kt(d))}),h.castShadow=h.receiveShadow=!0,e.add(h),e}function dn(i,t={}){const e=new ah,n=cx(e,i,t),{detailGroup:s,setTarget:r,update:o}=px(e),a=fx(e);return{scene:e,lights:n,detailGroup:s,setTarget:r,updateDetail:o,hearts:a}}function fn({scene:i,couple:t,snow:e,hearts:n,updateDetail:s,setTarget:r,extraUpdates:o=[],cameraPresets:a={}}){const l=[];return i.traverse(c=>{c.userData.animate&&l.push(c.userData.animate)}),{scene:i,snow:e,cameraPresets:{overview:{...Vo.overview,...a.overview},inside:{...Vo.inside,...a.inside},table:{...Vo.table,target:[t.midPos.x,t.midPos.y-.36,t.midPos.z],...a.table}},setDetailFactor(c){r(c)},setSnowVisible(c){e.group.visible=c},triggerTap(){n.trigger(t.midPos)},update(c,h){for(const u of l)u(c,e.group.visible);t.update(c),e.update(c,h),n.update(h),s(h);for(const u of o)u(c,h)}}}function tr(i,t,e,n=0){const s=i.root.position.x;i.root.userData.animate=r=>{const o=r*e+n,a=hs.smoothstep(Math.sin(o),-.84,.84),l=Math.abs(Math.sin(o))<.84?Math.cos(o)*Math.sin(9*o):0;i.root.position.x=s+t*a,i.root.rotation.y=Math.sign(t)*Math.cos(o)*.85,i.headGroup.rotation.x=.32*Math.sin(o)**6,i.legs[0].rotation.x=l*.36,i.legs[1].rotation.x=-l*.36,i.leftArm.rotation.x=-.6-.85*Math.sin(o)**6}}function _x(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=dn("#5C3B3A",{warmColor:16757608,warmIntensity:1.85,warmPos:[.1,1.75,-1.2]}),o=Xs({brickHex:"#8d4838",mortarHex:"#462822",cornerHex:"#281412",warmSpots:[{u:.52,v:.45,r:.34,color:"#ffbd74",alpha:.34}]}),a=Xs({brickHex:"#9c523e",mortarHex:"#4d2c25",cornerHex:"#281412",warmSpots:[{u:.5,v:.52,r:.42,color:"#ffd088",alpha:.52}]});cn(i,{floorColor:7097413,woodFloorHex:"#7d5642",woodLineHex:"#59392a",leftWallMap:o,rightWallMap:a,seamColor:4924961,cornerAOColor:"#281412",trimColor:3876643}),i.add(Qs([.22,0,.58],1.22,["#9e5b42","#e8ccb0","#c7885a"])),i.add(Go({pos:[-.82,1.58,-1.96],rotY:0,radius:.48,frameColor:2891806,vistaTheme:"dome_roofs"}),Go({pos:[.82,1.58,-1.96],rotY:0,radius:.48,frameColor:2891806,vistaTheme:"dome_roofs"}),gx([0,1.6,-1.95],0)),i.add(Go({pos:[-1.96,1.58,.52],rotY:Math.PI/2,radius:.44,frameColor:2891806,vistaTheme:"dome_roofs"}));const l=new _t;l.position.set(-1.46,0,-1.42),ue(l,.96,.92,.004,"circle",.78);const c=O(3814459,{roughness:.56,metalness:.25}),h=O(7227960,{roughness:.82});l.add(E(ht(.8,.07,.74,.03),O(8155243,{roughness:.8}),{pos:[0,.035,0]}),E(ht(.54,.74,.48,.09),c,{pos:[0,.44,0]}),E(new tt(.1,.1,.05,16),O(14332525,{metalness:.45}),{pos:[0,.83,0]}),E(new tt(.074,.074,.92,14),c,{pos:[0,1.3,0]}),E(new Ht(.08,12,12),c,{pos:[0,1.76,0]}),E(new tt(.074,.074,.54,14),c,{pos:[-.26,1.76,0],rot:[0,0,Math.PI/2]}),E(new tt(.05,.05,.32,10),h,{pos:[-.14,.12,.5],rot:[0,0,Math.PI/2]}),E(new tt(.05,.05,.32,10),h,{pos:[-.14,.12,.62],rot:[0,0,Math.PI/2]}));const u=Qt(16748103,2.25);l.add(E(ht(.28,.2,.06,.04),u,{pos:[.05,.42,.23],cast:!1}));const d=new Ks(16746811,.7,1.95);d.position.set(.1,.54,.55),d.userData.animate=U=>{d.intensity=.74+.23*Math.sin(U*4.3)+.14*Math.sin(U*9.7)},l.add(d),i.add(l);const f=Fs([0,-.78,0],.19,16767379),g=new _t;g.position.set(-.55,3.03,-1.15),g.add(f,E(new tt(.009,.009,.78,6),O(9987649),{pos:[0,-.39,0],cast:!1})),g.userData.animate=U=>{g.rotation.z=.24*Math.sin(U*2.2),f.rotation.y=U*1.15},i.add(g);const x=new _t;x.position.set(-1.35,0,1.56),x.rotation.y=.78,ue(x,.58,.58,.004,"circle",.6);const m=O(7689796);x.add(E(new tt(.022,.016,.9,10),m,{pos:[0,.44,.13],rot:[-.24,0,0]}),E(new tt(.022,.016,.9,10),m,{pos:[-.12,.44,-.09],rot:[.2,0,-.22]}),E(new tt(.022,.016,.9,10),m,{pos:[.12,.44,-.09],rot:[.2,0,.22]}),E(new tt(.075,.05,.76,16),O(14332002,{roughness:.3,metalness:.55}),{pos:[0,.95,0],rot:[0,0,Math.PI/2-.36]})),i.add(x);const p=new _t;p.position.set(.32,0,-1.28),ue(p,3,.86,.004,"rect",.72),p.add(E(ht(2.92,.72,.58,.05),O(4534311,{roughness:.72}),{pos:[0,.36,0]}),E(ht(3,.065,.66,.028),O(9199685,{roughness:.56}),{pos:[0,.74,0]})),i.add(p),i.add(Ph([-.05,.775,-1.26],2959661));const M=new _t;M.position.set(1.42,.775,-1.26);const v=O(16052200,{roughness:.42});M.add(E(new tt(.035,.08,.18,14),v,{pos:[0,.09,0]}),E(ht(.22,.02,.03,.01),v,{pos:[0,.17,0]}),E(new tt(.016,.016,.1,8),v,{pos:[-.09,.22,0]}),E(new tt(.016,.016,.12,8),v,{pos:[0,.24,0]}),E(new tt(.016,.016,.1,8),v,{pos:[.09,.22,0]}),E(new Ht(.018,8,8),Qt(16765562,2.2),{pos:[-.09,.28,0],cast:!1}),E(new Ht(.018,8,8),Qt(16765562,2.2),{pos:[0,.31,0],cast:!1}),E(new Ht(.018,8,8),Qt(16765562,2.2),{pos:[.09,.28,0],cast:!1})),i.add(M),i.add(Hr([-1.06,.775,-1.25],5));const _=Je({sweaterColor:5204056,apronColor:14668742,pose:"standing",cupColor:14084838});_.root.position.set(.55,0,-1.76),tr(_,.64,1.02),i.add(_.root);const C=ii([-.03,1.22,-1.2],5);i.add(C.group),i.add(ri([.22,0,.58],{radius:.48,height:.54,topColor:14267276,legColor:7227960})),i.add(We([.04,.57,.58],"latte",.115),We([.4,.57,.58],"latte",.115),We([.22,.57,.76],"buns",.105)),i.add(ze([-.44,0,.58],Math.PI/2-.08,12082776,7227960),ze([.88,0,.58],-Math.PI/2+.08,5927065,7227960),yi([.22,0,1.38],13204328,7227960));const A=hn({antonPos:[-.41,0,.58],antonRotY:1.48,dimaPos:[.85,0,.58],dimaRotY:-1.48,cupColor:16246484});i.add(A.group),i.add(ux([1.76,0,1.56],{potColor:12742752,leafColor:5211225,scale:1.04}));const T=Ba([-.72,2.52,.36],1.1,.12),R=Ba([.85,2.52,.36],1.1,-.12),S=new _t;S.position.set(1.08,2.55,.62);const y=E(new Ht(.14,18,16),Qt(16107668,.65),{pos:[0,0,0]}),L=E(new Ae(.23,.024,10,24),O(16245716),{pos:[0,0,0],rot:[1.2,.3,0]});S.add(y,L),e.add(T,R,S);const k=un({outsideRoomOnly:!0,count:95});return i.add(k.group),fn({scene:i,couple:A,snow:k,hearts:r,updateDetail:s,setTarget:n,extraUpdates:[U=>{C.update(U),t.warm.intensity=1.75+Math.sin(U*7)*.22,u.emissiveIntensity=1.9+Math.sin(U*6.5)*.35,_.rightArmGroup.rotation.x=Math.sin(U*2.2)*.28,L.rotation.z=U*.45}]})}function Ft(i,t,e,n,s=.02){const r=E(ht(...e,s),t.isMaterial?t:O(t),{pos:n});return i.add(r),r}function vx(){const{scene:i,setTarget:t,updateDetail:e,hearts:n}=dn("#354359",{skyColor:12571890,groundColor:2503236,warmColor:16754288,warmIntensity:1.65,warmPos:[.4,1.5,-.8]});cn(i,{floorColor:4543339,outdoor:!0});const s=[],r=[],o=new D(0,1,0),a=new ve;function l(U,N,V,W,Y=V){const G=new D(...U),j=new D(...N);a.position.lerpVectors(G,j,.5),a.scale.set(V,G.distanceTo(j),Y),a.quaternion.setFromUnitVectors(o,j.sub(G).normalize()),a.updateMatrix(),s.push([a.matrix.clone(),W])}function c(U,N,V,W=.024){r.push([new he().makeScale(W,W,W).setPosition(U,N,V),16764801])}function h(U,N,V){const W=new ks(N,V,U.length);U.forEach(([Y,G],j)=>{W.setMatrixAt(j,Y),W.setColorAt(j,new Kt(G))}),W.receiveShadow=W.castShadow=!V.isMeshBasicMaterial,i.add(W)}const u=document.createElement("canvas");u.width=u.height=512;const d=u.getContext("2d"),f=d.createLinearGradient(0,0,350,512);f.addColorStop(0,"#83a3c6"),f.addColorStop(.52,"#d7e8f4"),f.addColorStop(1,"#93b7d0"),d.fillStyle=f,d.fillRect(0,0,512,512),d.strokeStyle="rgba(255,255,255,0.32)";for(let U=0;U<130;U++)d.beginPath(),d.arc(U*79%512,U*47%512,35+U%85,U*2.7,U*2.7+1.65),d.stroke();d.fillStyle="rgba(200,88,123,0.46)",d.font="44px serif";for(const[U,N]of[[85,240],[310,91],[384,340],[152,427],[241,182],[172,105]])d.fillText("♥",U,N);const g=new ds(u);g.colorSpace=Le,Ft(i,9678791,[3.46,.048,3.55],[.45,.024,.38]),i.add(E(new Ze(3.43,3.52),O(16777215,{map:g,roughness:.31}),{pos:[.45,.05,.38],rot:[-Math.PI/2,0,0],cast:!1})),Ft(i,2376284,[.95,.05,4.35],[-1.77,.02,0]);for(let U=0;U<28;U++){const N=-2.16+U*.37%.73,V=-2+U*.145;l([N,.049,V],[N+.12,.049,V],.009,U%3?5470866:15316366,.014)}for(const U of[-1.47,1.08]){for(const N of[-1,1])l([-2.03+N*.115,.05,U],[-2.03+N*.034,1.18,U],.045,10857401);for(let N=-3;N<=3;N++)N&&l([-2,1.13,U],[-2,.42,U+N*.22],.011,11976400)}l([-2.03,.4,-2.14],[-2.03,.4,2.1],.15,9540770,.065);for(let U=0;U<16;U++)c(-1.96,.455,-2.04+.269*U,.015);const x=11359278,m=14188611;function p(U,N,V,W){for(let Y=0;Y<4;Y++){const G=.085+Y*.062;l([U,G,N],[V,G,W],.045,Y%2?m:x,.043)}for(let Y=0;Y<=8;Y++){const G=U+(V-U)*Y/8,j=N+(W-N)*Y/8;l([G,.04,j],[G,.31,j],.048,x)}}p(-1.27,-1.34,-1.27,2.12),p(2.16,-1.34,2.16,2.12),p(-1.27,2.12,2.16,2.12);const M=.4;Ft(i,x,[1.78,.12,.64],[M,1.04,-1.69]);for(const U of[-1,1]){for(let N=0;N<8;N++){const V=(8-N)*.127;Ft(i,N%2?x:m,[.124,V,.62],[M+U*(.95+N*.122),V/2,-1.69],.009)}for(const N of[-2,-1.38]){const V=M+U*.86;l([V,.04,N],[V,1.54,N],.072,x);for(let W=0;W<7;W++){const Y=1.09+W*.074;l([V,Y,N],[V+U*1.01,Y-1.024,N],.044,m,.048)}}}for(const U of[-2,-1.38]){for(let N=0;N<7;N++)l([-.49,1.09+N*.074,U],[1.29,1.09+N*.074,U],.046,m);l([M,1.05,U],[M,1.56,U],.046,x)}const v=document.createElement("canvas");v.width=512,v.height=84;const _=v.getContext("2d");_.fillStyle="#542423",_.fillRect(0,0,512,84),_.fillStyle="#fff3dd",_.shadowColor="#ff5573",_.shadowBlur=14,_.font="bold 59px sans-serif",_.textAlign="center",_.fillText("КАТОК У МОРЯ",256,64);const C=new ds(v);C.colorSpace=Le,i.add(E(new Ze(1.52,.25),new Ye({map:C}),{pos:[M,1.31,-1.335],cast:!1}));for(let U=0;U<13;U++)c(-.41+U*.135,.966,-1.39);function A(U,N,V,W){for(let G=0;G<10;G++){const j=G*Math.PI/5,st=(G+1)*Math.PI/5;for(let ut=0;ut<4;ut++){const Lt=.09+ut*.068;l([U+V*Math.cos(j),Lt,N+V*Math.sin(j)],[U+V*Math.cos(st),Lt,N+V*Math.sin(st)],.042,ut%2?m:x)}}i.add(E(new tt(V*.94,V*.94,.07,10),O(15003127),{pos:[U,.265,N]}));for(let G=0;G<3;G++){const j=U+(G-1)*V*.48,st=N+G%2*.06,ut=W*(G===1?1:.82);l([j,.29,st],[j+(G-1)*.09,ut,st],.032,5849404);for(let Lt=0;Lt<8;Lt++){const jt=Lt*2.4+G,Z=ut*(.43+Lt*.063),rt=j+(G-1)*.09*(Z-.29)/(ut-.29),gt=Math.cos(jt)*V*.85,ot=Math.sin(jt)*V*.85;l([rt,Z,st],[rt+gt,Z+.27,st+ot],.018,5849404),l([rt+gt*.6,Z+.162,st+ot*.6],[rt+gt*.58,Z+.34,st+ot*.58],.01,5849404),Lt%2===0&&c(rt+gt,Z+.27,st+ot)}}}A(-.87,-.83,.285,2.35),A(.5,.41,.173,1.62);for(const[U,N]of[[-1.27,1.57],[2.16,-1.1],[-1.27,-1.1]])l([U,.04,N],[U,2.07,N],.034,5587002);const T=ps([[-1.27,2.04,-1.1],[.35,1.81,-1.1],[2.16,2.04,-1.1]],16762484),R=ps([[-1.27,2.04,1.57],[.35,1.74,.29],[2.16,2.04,-1.1]],16768158);i.add(T.group,R.group),h(s,new Xe(1,1,1),O(16777215)),h(r,new Ht(1,8,6),new Ye);const S=hn({antonPos:[-.3,.05,0],dimaPos:[.3,.05,0],antonRotY:.22,dimaRotY:-.22,pose:"skating",outdoor:!0,cupColor:null});i.add(S.group);const y=Je({sweaterColor:14847654,scarfColor:16248804,beanieColor:7768248,pose:"skating"});i.add(y.root);const L=(U,N,V)=>{const W=.5+.91*Math.cos(N)+.055*Math.sin(2*N),Y=.41+.93*Math.sin(N)+.03*Math.cos(2*N),G=-.91*Math.sin(N)+.11*Math.cos(2*N),j=.93*Math.cos(N)-.06*Math.sin(2*N),st=V?.16*Math.sin(3*N):0,ut=V?.25*Math.sin(N)**3:0;U.position.set(W+st,V?.05:0,Y-ut),U.rotation.y=Math.atan2(G+(V?.48*Math.cos(3*N):0),j-(V?.75*Math.sin(N)**2*Math.cos(N):0))},k=un({count:120,xRange:[-2.4,2.4],yRange:[.08,3.4],zRange:[-2.4,2.4]});return i.add(k.group),fn({scene:i,couple:S,snow:k,hearts:n,updateDetail:e,setTarget:t,extraUpdates:[U=>{T.update(U),R.update(U+1.2);const N=U*.68+.17*Math.sin(U*1.36);L(S.group,N,!1),S.midPos.set(S.group.position.x,1.18,S.group.position.z),Oa(y,U+1.4),L(y.root,N+Math.PI+.28*Math.cos(N),!0)}]})}function Mx(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=dn("#593534",{warmColor:16752724,warmIntensity:1.9,warmPos:[.15,1.35,.45]});cn(i,{floorColor:4931396,outdoor:!0}),i.add(E(new tt(1.88,1.94,.04,36),O(14081256,{roughness:.9}),{pos:[.1,.02,.2]}));const o=O(16777215,{map:Xs({brickHex:"#9c4c3a",mortarHex:"#522c26",cornerHex:"#2f1916"}),roughness:.82}),a=Qt(16765562,1.55),l=O(6122365,{roughness:.55}),c=O(15397114,{roughness:.88});for(let R=0;R<5;R++){const S=new _t,y=(R-2)*.24;S.position.set(-1.68+R*.86,0,-1.78+Math.abs(R-2)*.22),S.rotation.y=y,S.add(E(ht(.86,1.92,.34,.06),o,{pos:[0,.96,0]}),E(ht(.94,.24,.46,.04),l,{pos:[0,2.02,-.02],rot:[.22,0,0]}),E(ht(.96,.06,.46,.02),c,{pos:[0,2.15,-.02],rot:[.22,0,0]}),E(ht(.32,.52,.05,.03),a,{pos:[0,.62,.165],cast:!1}),E(ht(.32,.46,.05,.03),a,{pos:[0,1.38,.165],cast:!1})),i.add(S)}for(const[R,S,y]of[[-1.12,-1.18,.38],[1.22,-1.1,-.38]]){const L=new _t;L.position.set(R,0,S),L.rotation.y=y,ue(L,.78,.56,.004,"rect",.5),L.add(E(ht(.68,.56,.42,.04),O(8936514),{pos:[0,.28,0]}),E(ht(.56,.26,.04,.02),Qt(16769178,1.45),{pos:[0,.68,.16],cast:!1}),E(ht(.76,.1,.52,.03),c,{pos:[0,.92,0],rot:[.16,0,0]})),i.add(L)}const h=new _t;h.position.set(.08,.04,-.22),ue(h,1.35,1.35,.004,"circle",.6),h.add(E(new tt(.64,.66,.06,26),c,{pos:[0,.03,0]}),E(new Ae(.62,.025,8,28),O(2895928),{pos:[0,.14,0],rot:[Math.PI/2,0,0]}),E(new yn(.54,1.05,18),O(3828301),{pos:[0,.68,0]}),E(new yn(.4,.85,18),O(4881758),{pos:[0,1.22,0]}),E(new yn(.24,.6,16),O(5934446),{pos:[0,1.65,0]}),Fs([0,2.02,0],.14,16770206));const u=new ks(new Ht(.037,8,6),new Ye,48),d=new ve,f=new Kt;for(let R=0;R<u.count;R++){const S=Math.floor(R/16),y=R*Math.PI/8,L=[.49,.37,.225][S];d.position.set(L*Math.cos(y),[.29,.9,1.43][S]+.025*Math.cos(y*4),L*Math.sin(y)),d.updateMatrix(),u.setMatrixAt(R,d.matrix)}u.userData.animate=R=>{for(let S=0;S<u.count;S++){const y=.55+.45*Math.sin(S*Math.PI/4-3*R+Math.floor(S/16));u.setColorAt(S,f.setRGB(.45+y,.13+.85*y,.03+.4*y))}u.instanceColor.needsUpdate=!0},h.add(u),i.add(h);const g=[];for(let R=0;R<5;R++){const S=-1.6+R*.82,y=ps([[.08,1.85,-.22],[(S+.08)*.5,1.72,-.95],[S,1.98,-1.68]],16766338);i.add(y.group),g.push(y)}const x=new _t;x.position.set(.15,.04,1.08),ue(x,1,1,.006,"circle",.65),x.add(E(new Ae(.36,.095,14,24),O(7169644,{roughness:.84}),{pos:[0,.1,0],rot:[Math.PI/2,0,0]}),E(new tt(.3,.3,.06,18),Qt(16739125,1.45),{pos:[0,.07,0],cast:!1}));const m=E(new yn(.14,.38,12),Qt(16751426,2.2),{pos:[0,.28,0],cast:!1}),p=E(new yn(.1,.28,12),Qt(16769139,2.4),{pos:[.05,.24,-.04],cast:!1});x.add(m,p),i.add(x);const M=new ks(new Ht(.019,6,4),Qt(16758350,2),14),v=new ve;M.frustumCulled=!1,x.add(M),x.userData.animate=R=>{for(let S=0;S<M.count;S++){const y=(R*(.55+.08*(S%4))+S/M.count)%1;v.position.set(.1*Math.sin(7*y+S)+.26*y*y,.34+y,.1*Math.cos(S)),v.scale.setScalar(1-y),v.updateMatrix(),M.setMatrixAt(S,v.matrix)}M.instanceMatrix.needsUpdate=!0};const _=hn({antonPos:[-.46,.04,1.25],antonRotY:.82,dimaPos:[.76,.04,1.25],dimaRotY:-.82,pose:"standing",outdoor:!0,cupColor:13194581});i.add(_.group);const C=new _t;C.position.set(1.42,0,1.45),C.rotation.y=-.58;const A=O(2961462);C.add(E(new tt(.03,.03,1.55,8),A,{pos:[-.46,.78,0]}),E(new tt(.03,.03,1.55,8),A,{pos:[.46,.78,0]}),E(ht(1.06,.34,.05,.02),A,{pos:[0,1.52,0]}),E(new Ae(.15,.018,8,22),Qt(16771248,1.85),{pos:[0,1.52,.03],cast:!1}),Fs([-1.25,2.08,-.45],.13,16770208),Fs([1.35,2.04,-.4],.13,16770208)),e.add(C);const T=un({count:115,xRange:[-2.4,2.4],yRange:[.08,3.4],zRange:[-2.4,2.4]});return i.add(T.group),fn({scene:i,couple:_,snow:T,hearts:r,updateDetail:s,setTarget:n,extraUpdates:[R=>{for(const S of g)S.update(R);t.warm.intensity=1.9+Math.sin(R*8.5)*.3,m.scale.set(1+Math.sin(R*9)*.12,1+Math.cos(R*11)*.18,1),p.scale.set(1+Math.cos(R*10)*.14,1+Math.sin(R*12)*.2,1)}]})}function yx(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#5B4738",{warmColor:16762498,warmIntensity:1.8,warmPos:[.55,1.75,-.95]}),r=$s({baseHex:"#8d7d67",mottleHex:"#6a5d4b",cornerHex:"#35281c",warmSpots:[{u:.48,v:.45,r:.34,color:"#ffe0a2",alpha:.28}]}),o=Jg({woodHex:"#9a6838",seamHex:"#59371a",cornerHex:"#352212",warmSpots:[{u:.26,v:.62,r:.26,color:"#ffdf9a",alpha:.45},{u:.72,v:.62,r:.26,color:"#ffdf9a",alpha:.45}]});cn(i,{floorColor:8088930,leftWallMap:r,rightWallMap:o,seamColor:5652012,cornerAOColor:"#34241a",trimColor:4535595});for(const g of[-.62,1.02])i.add(Ys({pos:[-1.96,1.54,g],rotY:0,width:1.08,height:1.44,frameColor:2500138,vistaTheme:"spb_street"}),E(ht(.14,.54,.96,.02),O(11379864,{roughness:.7}),{pos:[-1.88,.34,g]}));for(const g of[-1.05,.28])i.add(E(new Ht(.12,16,14),Qt(16773590,1.9),{pos:[g,1.78,-1.91],cast:!1}));const a=new _t;a.position.set(-.68,0,-1.68),ue(a,1.95,.68,.004,"rect",.62),a.add(E(ht(1.88,.36,.56,.04),O(8936498),{pos:[0,.18,0]}),E(ht(1.84,.12,.52,.04),O(6253398,{roughness:.88}),{pos:[0,.41,.02]}),E(ht(1.84,.38,.12,.04),O(6253398,{roughness:.88}),{pos:[0,.62,-.2]})),i.add(a),ue(i,1.52,.78,.004,"rect",.65),i.add(E(ht(1.42,.74,.6,.06),O(9198642,{roughness:.62}),{pos:[1.32,.37,-1.36]}),E(ht(1.38,.05,.24,.02),O(10185534),{pos:[1.32,1.56,-1.88]}),E(ht(1.38,.05,.24,.02),O(10185534),{pos:[1.32,1.94,-1.88]}),Ph([1,.74,-1.34],3091762),Ba([1.32,1.72,-1.42],1.18,0));for(let g=0;g<4;g++)i.add(E(new tt(.036,.038,.19,10),Tn(13932116,{opacity:.75}),{pos:[.85+g*.28,1.68,-1.88]}));const l=Je({sweaterColor:4541766,apronColor:15458516,pose:"standing"});l.root.position.set(1.12,0,-1.82),tr(l,.58,.97,2),i.add(l.root);const c=ii([1.02,1.18,-1.28],5);i.add(c.group);const h=new _t;h.position.set(.25,0,.56),ue(h,1.28,1.28,.004,"circle",.72);const u=O(14668738,{roughness:.52});h.add(E(new tt(.54,.52,.06,32),u,{pos:[0,.55,0]})),h.add(E(new tt(.21,.22,.52,24),u,{pos:[0,.26,0]}));for(let g=0;g<12;g++){const x=g/12*Math.PI*2;h.add(E(new tt(.025,.025,.5,8),u,{pos:[Math.cos(x)*.21,.26,Math.sin(x)*.21]}))}h.add(E(new tt(.055,.048,.14,14),Tn(16777215,{opacity:.45}),{pos:[0,.65,0]}),E(new Ht(.085,10,10),O(15247514),{pos:[-.03,.78,.02],scale:[1,.8,1]}),E(new Ht(.075,10,10),O(7246956),{pos:[.04,.77,-.02],scale:[1,.85,1]})),i.add(h),i.add(We([.04,.58,.56],"latte",.11),E(new tt(.05,.022,.15,14),Tn(11024461,{opacity:.85}),{pos:[.46,.66,.56]})),i.add(ze([-.46,0,.56],Math.PI/2,13212770,2499624),ze([.96,0,.56],-Math.PI/2,13212770,2499624));const d=hn({antonPos:[-.43,0,.56],dimaPos:[.93,0,.56],cupColor:16050394});i.add(d.group),i.add(Zr([.25,2.38,.56],{shadeColor:15261392,glowColor:16770218}),_s([1.76,0,1.54],"cactus")),t.add(E(new Ht(.16,20,14,0,Math.PI*2,0,Math.PI*.52),Tn(14477034,{opacity:.42}),{pos:[1.56,.74,-1.28]}),Jr([-1.98,1.98,.2],Math.PI/2,.44,.56,3880240,"coffee_print"));const f=un({outsideRoomOnly:!0,count:85});return i.add(f.group),fn({scene:i,couple:d,snow:f,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[g=>{c.update(g),l.rightArmGroup.rotation.x=Math.sin(g*2.4)*.32}]})}function Lh(i,t){const[e,n]=i.children;e.visible=!1;const s=E(new tt(.045,.047,1,12),e.material),r=E(new tt(.038,.045,1,12),e.material),o=E(new Ht(.045,12,10),e.material);i.add(s,r,o);const a=new D(0,1,0),l=new D,c=new D,h=new D;function u(f,g,x){h.subVectors(x,g),f.scale.y=h.length(),f.position.lerpVectors(g,x,.5),f.quaternion.setFromUnitVectors(a,h.normalize())}const d=n.position.clone();return(f,g=1)=>{n.position.lerpVectors(d,f,g),h.copy(n.position).normalize(),c.set(t*.48,-1,-.2),c.addScaledVector(h,-c.dot(h)).normalize(),o.position.copy(n.position).multiplyScalar(.5).addScaledVector(c,Math.sqrt(Math.max(0,.18**2-n.position.lengthSq()/4))),u(s,l,o.position),u(r,o.position,n.position)}}function Sx(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#4B3B3A",{warmColor:16763524,warmIntensity:1.8});cn(i,{floorMap:Qg({lightHex:"#dfd3c1",darkHex:"#35323a",cornerHex:"#22181a"}),leftWallColor:9209213,rightWallColor:10590607,seamColor:6445652,cornerAOColor:"#2c2220",trimColor:3552312,leftWarmSpots:[{u:.5,v:.65,r:.4,color:"#ffd996",alpha:.32}],rightWarmSpots:[{u:.45,v:.65,r:.4,color:"#ffd996",alpha:.36}]});const r=O(2961976,{roughness:.68}),o=[13198426,6062250,14657878,6196589,10187176,15456702];function a(S,y,L=1.65){const k=new _t;k.position.set(...S),k.rotation.y=y,ue(k,L+.25,.55,.004,"rect",.6),k.add(E(ht(L,2.38,.3,.05),r,{pos:[0,1.19,0]}));for(let U=0;U<4;U++){const N=.16+U*.51;Ft(k,r,[1.65,.043,.23],[0,N,.21]),k.add(Hr([-.09,N+.022,.2],12,o)),U!==1&&k.add(Hr([-.71,N+.022,.2],9,o))}i.add(k)}a([-1.82,0,-.25],Math.PI/2,1.68),i.add(E(ht(.55,.09,2.25,.03),r,{pos:[-1.72,1.68,-.4]}),E(ht(.045,2.05,.045,.015),r,{pos:[-1.42,.96,-.95],rot:[0,0,-.22]}),E(ht(.045,2.05,.045,.015),r,{pos:[-1.42,.96,-.65],rot:[0,0,-.22]}));const l=new _t;l.position.set(-.78,0,-1.68),ue(l,1.25,.65,.004,"rect",.65);const c=O(9122866),h=O(15382368,{metalness:.32});Ft(l,c,[1.22,2.36,.09],[0,1.18,-.21]),Ft(l,7815465,[.8,1.75,.04],[0,.88,-.14]),Ft(l,Qt(16765580,.84),[.62,1.28,.025],[0,1.06,-.108]),Ft(l,h,[.78,.06,.45],[0,.035,.055]),Ft(l,h,[.75,.04,.05],[0,.69,-.05]),Ft(l,c,[1.25,.57,.52],[0,2.06,0]),Ft(l,h,[.88,.08,.04],[0,1.84,.27]);const u=Ft(l,Qt(16763766,1),[.24,.12,.04],[0,2.07,.27]),d=S=>hs.smoothstep(Math.sin(1.16*S),-.46,.52);u.userData.animate=S=>{u.material.emissiveIntensity=.1+2*d(S)};for(const S of[-1,1]){Ft(l,c,[.245,1.8,.48],[S*.495,.9,0]),Ft(l,h,[.035,1.76,.04],[S*.39,.88,.256]);const y=Ft(l,5514545,[.37,1.72,.048],[S*.187,.91,.185]);for(const L of[-.14,0,.14])Ft(y,h,[.019,1.66,.018],[L,0,.026]);y.userData.animate=L=>{y.position.x=S*(.187+.18*d(L)),y.scale.x=1-.9*d(L)}}i.add(l),i.add(Ys({pos:[.85,1.54,-1.96],rotY:-Math.PI/2,width:1.75,height:1.42,frameColor:3552828,vistaTheme:"spb_street"}));const f=new _t;f.position.set(1.08,0,-.95),ue(f,1.65,.78,.004,"rect",.65),f.add(E(ht(1.52,.72,.56,.14),O(3100002,{roughness:.52}),{pos:[0,.36,0]}),E(ht(1.58,.06,.62,.03),O(12356700,{roughness:.56}),{pos:[0,.74,0]}),Hr([-.48,.77,.08],6,o)),i.add(f),i.add(We([1.48,.77,-.92],"buns",.12),E(new Ht(.16,18,12,0,Math.PI*2,0,Math.PI*.5),Tn(16777215,{opacity:.36}),{pos:[1.48,.77,-.92]}));const g=Je({sweaterColor:4549462,apronColor:16050392,pose:"standing"});g.root.position.set(1.22,0,-1.48),i.add(g.root),i.add(wc([-.72,2.58,.64],.35),wc([1.38,2.58,-.4],.35)),i.add(ri([.2,0,.72],{radius:.48,height:.54,topColor:14268562,legColor:6046260})),i.add(We([.04,.57,.72],"latte",.11)),i.add(ze([-.46,0,.72],Math.PI/2,5140576,3879986),ze([.86,0,.72],-Math.PI/2,11031886,3879986));const x=hn({antonPos:[-.43,0,.72],dimaPos:[.83,0,.72],cupColor:16181980});i.add(x.group);const m=Je({sweaterColor:11956836,pose:"standing"});m.root.position.set(-1.19,0,.18);const p=new _t;m.bodyGroup.add(p);const M=O(1663572),v=O(16772549);Ft(p,M,[.046,.214,.018],[0,0,0],.008);const _=[-1,1].map(S=>{const y=new _t;y.position.x=S*.021,p.add(y),Ft(y,M,[.147,.214,.01],[S*.0735,0,0],.004),Ft(y,v,[.14,.202,.014],[S*.07,0,-.011],.004);const L=S<0?m.leftArm:m.rightArmGroup;return{side:S,cover:y,arm:L,pose:Lh(L,S)}}),C=new _t;p.add(C),Ft(C,v,[.15,.193,.003],[.075,0,0],.001);const A=new D,T=hs.smoothstep;p.userData.animate=S=>{const y=S%10,L=Math.min(y,10-y),k=T(L,.2,1.05),U=T(L,1.1,2.05),N=T(L,2.04,3.25),V=T(L,2.85,3.8),W=T(y,4.38,5.42),Y=T(L,1.16,2.03);m.root.position.x=-1.19+.115*Y,m.legs.forEach((j,st)=>{const ut=T(L,1.16+st*.43,1.6+st*.43);j.rotation.x=(ut-Y)*.33,j.position.y=.38+.032*Math.sin(Math.PI*ut)}),m.root.rotation.y=-Math.PI/2+1.85*N,m.headGroup.rotation.x=.12+.39*N,m.headGroup.rotation.y=.08*Math.sin(S*2.5)*N,p.position.set(0,.799-.22*T(L,1.96,2.86)+.016*T(L,1.1,1.4),.439-.081*U-.086*T(L,2.55,3.18)),p.rotation.x=.93*V;const G=Math.PI/2-1.31*V;C.visible=V>.98,C.position.z=-.022,C.rotation.y=G+W*(Math.PI-2*G);for(const{side:j,cover:st,arm:ut,pose:Lt}of _)st.rotation.y=j*G,A.set(j*.122,-.066,.032).applyQuaternion(st.quaternion).add(st.position).applyQuaternion(p.quaternion).add(p.position).sub(ut.position),Lt(A,k)},i.add(m.root),t.add(E(ht(.26,.04,.19,.012),O(16116184),{pos:[.22,.6,.7],rot:[0,.25,0]}),E(ht(.22,.036,.16,.012),O(3890296),{pos:[.29,.59,.56],rot:[0,-.3,0]}),_s([1.72,0,1.56],"lavender"));const R=un({outsideRoomOnly:!0,count:85});return i.add(R.group),fn({scene:i,couple:x,snow:R,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[S=>{g.headGroup.rotation.y=Math.sin(S*1.2)*.2}]})}function bx(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#5F453B",{warmColor:16764024,warmIntensity:1.8,warmPos:[0,1.85,.15]}),r=Xs({brickHex:"#9c5242",mortarHex:"#5a3832",cornerHex:"#2f1c18",warmSpots:[{u:.45,v:.5,r:.35,color:"#ffcf88",alpha:.3}]});cn(i,{floorColor:6445652,leftWallMap:r,rightWallColor:12759194,seamColor:7362634,cornerAOColor:"#362720",trimColor:4538686,wallHeight:3.1});const o=Qt(16769436,1.25);for(const C of[-1.05,.12,1.25])i.add(E(ht(.06,.68,.46,.025),o,{pos:[-1.96,.96,C],cast:!1}),E(ht(.06,.62,.46,.025),o,{pos:[-1.96,2.02,C],cast:!1}));for(const C of[-1.1,.15,1.35])i.add(E(ht(.46,.72,.06,.025),o,{pos:[C,.65,-1.96],cast:!1}),E(ht(.46,.64,.06,.025),o,{pos:[C,2.02,-1.96],cast:!1}));const a=O(3290168,{roughness:.55,metalness:.35}),l=O(9069638);i.add(E(ht(3.45,.08,.66,.02),l,{pos:[.35,1.38,-1.66]}),E(ht(3.45,.04,.04,.01),a,{pos:[.35,1.72,-1.35]}));for(let C=-1.25;C<=1.95;C+=.35)i.add(E(new tt(.02,.02,.35,8),a,{pos:[C,1.56,-1.35]}));for(const C of[-1.2,.35,1.9])i.add(E(new tt(.036,.036,1.38,10),a,{pos:[C,.69,-1.36]}));const c=new _t;i.add(c),c.userData.animate=C=>c.children.forEach((A,T)=>{A.rotation.x=Math.PI+.72*Math.sin(C*3.6-T*.65)});const h=[13917002,15252818,5669542,6066024,15044710];for(let C=0;C<8;C++)c.add(E(new yn(.085,.22,3),O(h[C%h.length]),{pos:[-.85+C*.36,1.62,-1.32],rot:[Math.PI,0,0]}));const u=new _t;u.position.set(-1.35,0,-1.25),u.add(E(new tt(.05,.05,1.55,10),a,{pos:[0,.78,0]}));for(let C=0;C<8;C++){const A=C*.65;u.add(E(ht(.36,.045,.16,.015),l,{pos:[Math.cos(A)*.2,.16+C*.17,Math.sin(A)*.2],rot:[0,-A,0]}))}i.add(u);const d=new _t;d.position.set(-1.12,0,.85),ue(d,1.4,1.4,.004,"circle",.5),d.add(E(new tt(.035,.04,1.72,10),O(8149056),{pos:[0,.86,0]}),E(new yn(.88,.34,14),O(14075048,{roughness:.78}),{pos:[0,1.72,0],rot:[.06,0,-.08]})),i.add(d),i.add(E(ht(.88,.42,.46,.04),l,{pos:[-.95,.21,.65]}));const f=ps([[-1.94,2.48,-.5],[0,2.15,-.8],[1.94,2.48,-1.6]],16766340),g=ps([[-1.94,2.45,1.1],[.1,2.12,.35],[1.9,2.45,-.25]],16766340),x=E(new Ht(.14,18,14),O(14410474,{roughness:.14,metalness:.88}),{pos:[-.55,2.22,-.45]}),m=new ks(new Xn(.05,10),new Ye({color:16768417,transparent:!0,opacity:.56,depthWrite:!1}),16),p=new ve;m.frustumCulled=!1,m.userData.animate=C=>{for(let A=0;A<m.count;A++){const T=1.35*C+A*2.4;p.position.set(.23+Math.cos(T)*1.66,1.77+.87*Math.sin(T+A),-1.94),p.scale.set(1.45,.65,1),p.rotation.z=T,p.updateMatrix(),m.setMatrixAt(A,p.matrix)}m.instanceMatrix.needsUpdate=!0},i.add(m),i.add(f.group,g.group,x,Fs([.55,2.28,-.45],.13,16770208));const M=hn({antonPos:[-.15,0,.55],antonRotY:.72,dimaPos:[.68,0,.68],dimaRotY:-.72,pose:"standing",outdoor:!0,cupColor:16770244});i.add(M.group);const v=Je({sweaterColor:8282002,scarfColor:15911033,beanieColor:13923934,pose:"standing"});i.add(v.root),t.add(We([-.95,.42,.65],"latte",.1));const _=un({count:105,xRange:[-2.1,2.1],yRange:[.08,3.3],zRange:[-2.1,2.1]});return i.add(_.group),fn({scene:i,couple:M,snow:_,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[(C,A)=>{f.update(C),g.update(C+1.4),x.rotation.y+=A*.9,v.root.position.set(.3+Math.sin(C*.45)*.65,0,-.45+Math.cos(C*.45)*.3),v.root.rotation.y=Math.atan2(.65*Math.cos(C*.45),-.3*Math.sin(C*.45));const T=.31*Math.sin(C*5);v.legs[0].rotation.x=v.rightArmGroup.rotation.x=T,v.legs[1].rotation.x=v.leftArm.rotation.x=-T}]})}function wx(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#3B4D45",{warmColor:16765586,warmIntensity:1.75}),r=$s({baseHex:"#baae9c",mottleHex:"#948878",cornerHex:"#3c4038",warmSpots:[{u:.45,v:.55,r:.38,color:"#ffe0aa",alpha:.28}]}),o=$s({baseHex:"#c8bcac",mottleHex:"#a39787",cornerHex:"#3c4038",warmSpots:[{u:.65,v:.55,r:.38,color:"#ffe0aa",alpha:.34}]});cn(i,{floorColor:9275006,leftWallMap:r,rightWallMap:o,seamColor:7498594,cornerAOColor:"#353a34",trimColor:3885120}),i.add(Qs([.28,0,.55],1.18,["#4e7865","#e4d8c8","#7ba692"])),i.add(Ys({pos:[-1.96,1.48,-.42],rotY:0,width:1.05,height:1.38,frameColor:2500910,vistaTheme:"stained_glass",arched:!0}),Ys({pos:[-1.96,1.48,.98],rotY:0,width:1.05,height:1.38,frameColor:2500910,vistaTheme:"stained_glass",arched:!0}),Zr([-1.36,2.25,-.42],{shadeColor:15722976,glowColor:16770218,cordLen:.45}),Zr([-1.36,2.25,.98],{shadeColor:15722976,glowColor:16770218,cordLen:.45})),ue(i,1.75,.85,.004,"rect",.55),i.add(E(ht(.75,1.95,.14,.04),O(4862262,{roughness:.85}),{pos:[1.45,.98,-1.92]}),E(ht(.95,.68,.58,.06),O(8217938),{pos:[.45,.34,-1.55]})),i.add(E(ht(.66,1.81,.03,.01),Qt(16759144,.52),{pos:[1.45,.94,-1.83]}));for(const f of[-1,1]){const g=new _t;g.position.set(1.45+f*.34,1.86,-1.79);for(let x=0;x<5;x++)g.add(E(ht(.085,1.73,.068,.03),O(x%2?9649464:12080712),{pos:[-f*(x+.5)*.066,-.86,0]}));g.userData.animate=x=>{const m=(1+Math.sin(1.7*x+f*.24))/2;g.rotation.x=-.16*m,g.scale.x=.96-.47*m},i.add(g)}const a=[15235996,15902822,16113008,10194656,14179670];for(let f=0;f<4;f++){const g=.05+f*.25;i.add(E(new tt(.095,.075,.19,14),O(4875864),{pos:[g,.78,-1.52]}));for(let x=0;x<2;x++)i.add(E(new Ht(.065,10,10),O(a[(f+x)%a.length]),{pos:[g+(x-.5)*.04,.94+x*.03,-1.52]}))}Ft(i,3691339,[.65,.51,.92],[-1.48,.255,-1.31],.07),Ft(i,14926496,[.7,.055,.98],[-1.48,.537,-1.31]);for(let f=0;f<3;f++)i.add(E(new tt(.166,.166,.068,24),O(f===1?11827269:14790247),{pos:[-1.37,.6+f*.071,-1.22]}));const l=Je({sweaterColor:16051940,apronColor:4547413,pose:"standing"});l.root.position.set(-.84,0,-1.34),l.root.rotation.y=-1.34,l.leftArm.rotation.x=-1.12,i.add(l.root);const c=ii([-1.37,.79,-1.22],6);i.add(c.group),i.add(E(ht(1.55,.84,.24,.05),O(5385001,{roughness:.68}),{pos:[.28,.42,-.22]})),i.add(ri([.28,0,.58],{radius:.48,topColor:15130322,legColor:3880242,woodTex:!1})),i.add(E(new tt(.052,.052,.23,14),O(12863042),{pos:[.28,.69,.52]}),E(new tt(.042,.052,.055,12),O(14661736),{pos:[.28,.83,.52]}),E(new tt(.13,.13,.075,16),O(13608552),{pos:[.15,.61,.68]})),i.add(ze([-.38,0,.58],Math.PI/2,14054472,3879986),ze([.94,0,.58],-Math.PI/2,14054472,3879986));const h=hn({antonPos:[-.35,0,.58],dimaPos:[.91,0,.58],cupColor:16050392});i.add(h.group),i.add(_s([1.72,0,1.48],"tulips"));const u=new _t;u.position.set(.35,2.52,-.05),u.add(E(new Ae(.85,.032,10,36),Qt(16774368,1.5),{rot:[Math.PI/2,0,0],scale:[1.35,.72,1]})),t.add(u);const d=un({outsideRoomOnly:!0,count:90});return i.add(d.group),fn({scene:i,couple:h,snow:d,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[f=>{c.update(f),l.rightArmGroup.rotation.x=-1.12+Math.sin(f*2.8)*.23,l.headGroup.rotation.y=Math.sin(f*1.6)*.36}]})}function za(i,t,e,n,s,r,o){Ft(i,o,[s,.055,.25],[t,e,n]);const a=[3764323,11818044,15189378,5792375];for(let l=0;l<r;l++){const c=t+(l-(r-1)/2)*(s-.12)/r,h=.16+l%3*.038,u=O(a[l%a.length]);i.add(E(new tt(.046,.054,h,12),u,{pos:[c,e+.028+h/2,n]}),E(new tt(.021,.024,.078,10),u,{pos:[c,e+h+.062,n]})),Ft(i,16772030,[.066,.075,.012],[c,e+.11,n+.047],.004)}}function Ex(){const i=document.createElement("canvas");i.width=768,i.height=320;const t=i.getContext("2d");t.fillStyle="#f7ebcc",t.fillRect(0,0,768,320),t.fillStyle="#dd7541",t.beginPath(),t.arc(538,90,49,0,Math.PI*2),t.fill(),["#cdcab2","#a5b1a0","#68877b","#365a55"].forEach((n,s)=>{t.fillStyle=n,t.beginPath(),t.moveTo(0,320);for(let r=0;r<=768;r+=3){const o=105+50*s+48*Math.sin(.014*r+s*2)+16*Math.cos(r*.044+s)+4*Math.sin(r*.29);t.lineTo(r,o)}t.lineTo(768,320),t.fill()});const e=new ds(i);return e.colorSpace=Le,O(16777215,{map:e})}function Tx(){const{scene:i,setTarget:t,updateDetail:e,hearts:n}=dn("#474B3C",{warmColor:16765572,warmIntensity:1.75}),s=$s({baseHex:"#b8b6ad",mottleHex:"#8d8c83",cornerHex:"#424438",warmSpots:[{u:.5,v:.65,r:.42,color:"#ffeaac",alpha:.25}]});cn(i,{floorColor:8289908,leftWallMap:s,rightWallMap:s,seamColor:6447704,cornerAOColor:"#3a3d32",trimColor:4935234});const r=O(16777215,{map:tx(),roughness:.65}),o=new _t;o.position.set(-1.58,0,-1.48),o.add(E(ht(.32,2.38,.32,.02),r,{pos:[-.22,1.19,0]}),E(new tt(.18,.18,.46,16),O(9210500),{pos:[.16,.23,.14]}),E(new tt(.14,.16,1.18,18),O(10467389,{roughness:.32}),{pos:[.16,1.05,.14]})),i.add(o);const a=O(12026449);Ft(i,a,[.08,1.32,2.58],[-1.93,1.74,.36]);const l=E(new Ze(2.47,1.21),Ex(),{pos:[-1.884,1.74,.36],rot:[0,Math.PI/2,0]});i.add(l),Ft(i,8541747,[.5,.34,2.54],[-1.69,.17,.36]),Ft(i,15055991,[.51,.11,2.54],[-1.69,.395,.36],.05);for(let M=0;M<9;M++)Ft(i,13736021,[.15,.49,.27],[-1.88,.69,-.76+M*.28],.05);Ft(i,Qt(16766102,.95),[.12,.035,2.57],[-1.81,2.44,.36]),Ft(i,4678732,[2.2,.51,.46],[.55,.255,-.86],.045),Ft(i,15123607,[2.3,.067,.57],[.55,.54,-.86]);for(let M=0;M<18;M++)Ft(i,10332510,[.052,.44,.04],[-.47+M*.12,.27,-.62]);za(i,.56,1.38,-1.83,2.33,10,a),za(i,.56,1.98,-1.83,2.33,8,a),Ft(i,Qt(16768915,1.15),[2.29,.034,.055],[.56,1.93,-1.75]);for(const M of[-.66,1.79])Ft(i,r,[.12,2.42,.18],[M,1.21,-1.84]);for(const M of[-.24,1.31])i.add(We([M,.58,-.84],"buns",.145)),i.add(E(new Ht(.185,20,10,0,Math.PI*2,0,Math.PI/2),Tn(16773071,{opacity:.24}),{pos:[M,.59,-.84]}));const c=Je({sweaterColor:3883068,apronColor:14670024,pose:"standing"});c.root.position.set(.04,0,-1.51),tr(c,1.05,.86),i.add(c.root,_s([1.93,0,-.7],"snake")),i.add(yi([-.76,0,1.24],7961706,5262145),yi([-.04,0,-.16],7961706,5262145));const h=new _t;h.position.set(-.62,0,.42),ue(h,1.25,1.25,.004,"circle",.6),h.add(E(new tt(.56,.54,.08,32),O(13620340,{roughness:.24}),{pos:[0,.54,0]}),E(new tt(.18,.22,.52,20),O(10131600),{pos:[0,.26,0]}),E(new tt(.18,.16,.14,18),O(12434354),{pos:[0,.64,0]}),E(new tt(.022,.03,.92,8),O(7230530),{pos:[0,1.1,0]}));for(let M=0;M<6;M++){const v=M/6*Math.PI*2;h.add(E(new Ht(.14,12,10),O(4617288),{pos:[Math.cos(v)*.14,1.32+M%2*.16,Math.sin(v)*.14],scale:[1.2,.4,.8]}))}i.add(h);const u=ex("ТОМ ЯМ • SANUK & SABAI • CHANG • "),d=new _t;d.position.set(-.62,2.26,.42),d.add(E(new tt(.72,.72,.21,42,1,!0),new Ye({map:u,side:Vn}),{cast:!1}),E(new tt(.712,.712,.21,42,1,!0),new Ye({color:1709852,side:Oe}),{cast:!1}),E(new Ae(.7,.022,8,36),Qt(16772280,1.9),{pos:[0,-.07,0],rot:[Math.PI/2,0,0],cast:!1}));for(const M of[-.63,.63])Ft(d,4341042,[.014,.72,.014],[M,.46,.33]);i.add(d);const f=new Ks(16750922,.7,2.35);d.add(f),d.userData.animate=M=>{f.position.set(.65*Math.sin(M*1.13),-.22,.65*Math.cos(M*1.13))};for(const M of[-.9,1.24])Ft(i,5197122,[.065,.12,.54],[M,2.72,-1.73]);i.add(ri([.92,0,.85],{radius:.48,topColor:14071954,legColor:7362626})),i.add(We([.75,.59,.85],"tomyum",.135),We([1.09,.59,.85],"tomyum",.135),E(new tt(.042,.036,.11,14),Tn(9065164,{opacity:.88}),{pos:[.92,.63,1.02]}));const g=ii([.75,.72,.85],4),x=ii([1.09,.72,.85],4);i.add(g.group,x.group),i.add(ze([.28,0,.85],Math.PI/2,12101784,3882042),ze([1.56,0,.85],-Math.PI/2,12101784,3882042));const m=hn({antonPos:[.31,0,.85],dimaPos:[1.53,0,.85],cupColor:16771281});i.add(m.group),i.add(E(new tt(.11,.11,3.7,16),O(12107976,{metalness:.55,roughness:.35}),{pos:[-.15,2.72,-1.35],rot:[0,0,Math.PI/2]}));const p=un({outsideRoomOnly:!0,count:85});return i.add(p.group),fn({scene:i,couple:m,snow:p,hearts:n,updateDetail:e,setTarget:t,extraUpdates:[(M,v)=>{g.update(M),x.update(M+.5),u.offset.x=M*.18%1}]})}function Ax(){const{scene:i,setTarget:t,updateDetail:e,hearts:n}=dn("#3A3646",{warmColor:16752776,warmIntensity:1.75,warmPos:[.4,1.85,-1.2]}),s=Kg({baseHex:"#2c2934",inkHex:"#f0ece4",cornerHex:"#15131a",warmSpots:[{u:.5,v:.48,r:.36,color:"#ff9c82",alpha:.25}]}),r=$s({baseHex:"#5b5864",mottleHex:"#43404c",cornerHex:"#1d1b24",warmSpots:[{u:.52,v:.62,r:.38,color:"#ff9c82",alpha:.48}]});cn(i,{floorColor:6051940,leftWallMap:s,rightWallMap:r,seamColor:3091510,cornerAOColor:"#1a1820",trimColor:2499628}),i.add(Qs([.25,0,.62],1.15,["#4c485a","#c9c2ce","#7c768e"])),Ch(i,[.45,1.92,-1.96],0,1.65,"#ff8f7a",.68);const o=Qt(16742536,2.15),a=Qt(16764792,1.9);for(let x=0;x<3;x++){const m=new fs(Array.from({length:9},(M,v)=>new D(.29+x*.16+.033*Math.sin(v*.8),2.17+v*.048,-1.92))),p=E(new Ti(m,16,.021,6,!1),new Ye({color:16760212}),{cast:!1});p.userData.animate=M=>{const v=.5+.5*Math.sin(M*3.4-1.65*x);p.material.color.setRGB(.32+v,.04+.65*v,.06+.56*v)},i.add(p)}i.add(E(new Ht(.34,24,16,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o,{pos:[.45,2.04,-1.91],scale:[1,.85,.2],cast:!1}),E(ht(.76,.05,.04,.02),a,{pos:[.45,2.07,-1.9],cast:!1}),Jr([1.65,1.85,-1.98],0,.48,.64,2499628,"ramen_brush"));const l=O(2696755),c=O(12883044);Ft(i,5788768,[2.84,.54,.53],[.18,.27,-.87],.045),Ft(i,c,[2.94,.07,.61],[.18,.575,-.87]),Ft(i,Qt(16755812,.85),[2.72,.028,.04],[.18,.51,-.587]);for(let x=0;x<14;x++)Ft(i,7620147,[.08,.42,.045],[-1.12+x*.2,.23,-.588]);za(i,.39,1.18,-1.83,2.56,10,l),Ft(i,l,[.09,.09,2.76],[-1.47,2.78,.28]);for(const x of[-.91,1.32])Ft(i,l,[.53,.065,.065],[-1.73,2.78,x]);for(let x=0;x<3;x++){const m=new _t;m.position.set(-1.47,2.76,-.75+x*1.01),Ft(m,l,[.021,.34,.021],[0,-.17,0]),m.add(E(new Ht(.17,18,12),Qt(x===1?16768924:15812904,.95),{pos:[0,-.55,0],scale:[1,1.48,1]}));for(const p of[-.31,-.79])m.add(E(new tt(.092,.092,.056,12),l,{pos:[0,p,0]}));m.userData.animate=p=>{m.rotation.x=Math.sin(2.4*p+x)*.12},i.add(m)}for(const x of[-.9,1.26]){for(let m=0;m<4;m++)i.add(E(new tt(.133,.084,.068,18),O(m%2?16244157:3361634),{pos:[x,.645+m*.046,-.89]}));i.add(yi([x,0,-.27],11747634,2367785))}const h=Je({sweaterColor:3027260,apronColor:15459544,pose:"standing"});h.root.position.set(.53,0,-1.52),tr(h,-.84,1.14),i.add(h.root),i.add(E(new tt(.18,.16,.18,24),O(8884378,{metalness:.36}),{pos:[.08,.7,-.93]}));for(const x of[-1,1])Ft(i,l,[.1,.044,.055],[.08+x*.2,.75,-.93]);const u=ii([.08,.79,-.93],6);i.add(u.group),i.add(ri([.25,0,.62],{radius:.5,topColor:12883044,legColor:3881284})),i.add(We([.04,.59,.62],"ramen",.145),We([.46,.59,.62],"ramen",.145));const d=ii([.25,.72,.62],5);i.add(d.group),i.add(yi([-.42,0,.62],4539472,2894642),yi([.92,0,.62],12084842,2894642));const f=hn({antonPos:[-.42,0,.62],dimaPos:[.92,0,.62],cupColor:3816520});i.add(f.group);for(const x of[.04,.46]){i.add(E(new Ht(.04,12,8),O(16773070),{pos:[x+.067,.682,.57],scale:[1,.43,1.25]}),E(new Ht(.022,10,8),O(16752422),{pos:[x+.067,.698,.57],scale:[1,.5,1]}));for(const m of[-.018,.018])Ft(i,c,[.014,.014,.37],[x+m,.689,.62],.005).rotation.y=.32}const g=un({outsideRoomOnly:!0,count:90});return i.add(g.group),fn({scene:i,couple:f,snow:g,hearts:n,updateDetail:e,setTarget:t,extraUpdates:[x=>{u.update(x),d.update(x+.7),o.emissiveIntensity=1.9+Math.sin(x*3.1)*.35,h.rightArmGroup.rotation.x=-1.08+Math.sin(x*2.7)*.24}]})}function Cx(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=dn("#523035",{warmColor:16751964,warmIntensity:1.85,warmPos:[-.85,1.45,-.85]}),o=Xs({brickHex:"#5c2d34",mortarHex:"#2f161a",cornerHex:"#220f12",warmSpots:[{u:.62,v:.55,r:.38,color:"#ffbd78",alpha:.38}]});cn(i,{floorColor:8155496,leftWallMap:o,rightWallMap:o,seamColor:3873824,cornerAOColor:"#220f12",trimColor:4533288});const a=O(8156524,{roughness:.88}),l=new _t;l.position.set(-.62,0,-.45),ue(l,.65,.65,.004,"rect",.6),l.add(E(ht(.36,2.65,.36,.03),a,{pos:[0,1.32,0]}));for(let T=-1;T<=1;T++)l.add(E(new Ht(.025,8,8),O(16052200),{pos:[T*.085,1.28,.19]}));i.add(l),i.add(E(ht(1.44,.24,.28,.02),a,{pos:[-1.28,2.52,-.45]}),E(ht(.26,.24,1.62,.02),a,{pos:[-.62,2.52,-1.2]}));const c=O(16777215,{map:Sc("#4e7c58","#f4ede2")});Ft(i,4271398,[1.84,.46,.46],[-.56,.23,-1.23]),Ft(i,12024143,[1.9,.055,.51],[-.56,.4875,-1.23]),Ft(i,c,[1.7,.36,.025],[-.56,.25,-.99]),Ft(i,c,[.8,.26,.06],[-1.12,1.68,-1.91]);const h=O(13909302);for(let T=0;T<3;T++)for(let R=0;R<3-T;R++){const S=-1.26+.13*R+.065*T;i.add(E(new tt(.055,.055,.135,14),h,{pos:[S,.583+.136*T,-1.25]}))}const u=new _t;u.position.set(1.33,0,-1.42),u.rotation.y=.36,ue(u,1.15,1.15,.004,"circle",.68),Ft(u,6897977,[1.02,.55,.84],[0,.275,0],.06),Ft(u,3744029,[1.06,.065,.94],[0,.58,.02]);const d=new js;d.moveTo(-.49,0),d.lineTo(-.49,.12),d.absarc(0,.12,.49,Math.PI,0,!0),d.lineTo(.49,0),d.lineTo(.35,0),d.lineTo(.35,.12),d.absarc(0,.12,.35,0,Math.PI,!1),d.lineTo(-.35,0),d.closePath(),u.add(E(new Ws(d,{depth:.72,bevelSize:.014,bevelThickness:.014,bevelSegments:3,curveSegments:20}),O(11885113),{pos:[0,.61,-.33]}),E(new tt(.085,.105,.76,16),O(4471096),{pos:[0,1.56,-.1]})),Ft(u,2168342,[.76,.38,.07],[0,.805,-.3]),u.add(E(new Xn(.37,32,0,Math.PI),O(2168342),{pos:[0,.73,-.255]})),Ft(u,4663073,[.56,.075,.19],[0,.65,.135]);const f=new Ks(16741671,.6,1.35);f.position.set(0,.79,.22),u.add(f);for(let T=0;T<5;T++){const R=E(new yn(.068,.21,12),Qt(T%2?16757293:16733208,1.75),{cast:!1});R.geometry.translate(0,.105,0),R.position.set((T-2)*.097,.68,.11+T%2*.064),R.userData.animate=S=>{R.scale.y=(1-.09*Math.abs(T-2))*(1+.32*Math.sin(S*6+T*2)+.2*Math.sin(S*11+T)),R.rotation.z=.17*Math.cos(S*5+T)},u.add(R)}i.add(u);const g=new _t;g.position.set(.28,1.52,-1.98),g.add(E(ht(1.18,.64,.05,.02),O(13935702,{roughness:.32,metalness:.55}),{pos:[0,0,0]}),E(ht(1.06,.52,.03,.01),O(13349522,{roughness:.14,metalness:.72}),{pos:[0,0,.015],cast:!1})),i.add(g);const x=Je({sweaterColor:2895412,apronColor:16050392,pose:"standing"});x.root.position.set(-.06,0,-1.72),i.add(x.root);const m=E(new tt(.143,.15,.022,32),O(16768412),{pos:[-.06,.526,-1.38]}),p=new _t;p.add(E(new tt(.042,.042,.29,20),O(13469259),{rot:[0,0,Math.PI/2]}),E(new tt(.016,.016,.46,12),O(6765091),{rot:[0,0,Math.PI/2]})),i.add(p,m);const M=[x.leftArm,x.rightArmGroup].map((T,R)=>{const S=R?1:-1;return{pose:Lh(T,S),target:new D(S*.04,-.045,0)}});p.userData.animate=T=>{const R=(1-Math.cos(3.55*T))/2,S=.278+.101*R;p.position.set(-.06,.579,-1.72+S),p.rotation.x=S/.042,m.scale.z=.78+.14*R,x.headGroup.rotation.x=.35+.12*R,x.headGroup.rotation.y=Math.sin(T*1.1)*.23;for(const{pose:y,target:L}of M)L.z=S-.01,y(L)};const v=O(16777215,{map:Sc("#c8443a","#f7efe4"),roughness:.8});i.add(ri([.28,0,.78],{radius:.52,topColor:12750695,legColor:3879472})),i.add(E(new tt(.55,.58,.16,28),v,{pos:[.28,.51,.78]})),i.add(We([.28,.6,.78],"pizza",.24)),i.add(E(new tt(.24,.22,.62,18),O(10185538,{roughness:.68}),{pos:[.35,.31,-.28]}),E(new Ae(.23,.015,8,20),O(3815484),{pos:[.35,.48,-.28],rot:[Math.PI/2,0,0]}),E(new Ae(.23,.015,8,20),O(3815484),{pos:[.35,.14,-.28],rot:[Math.PI/2,0,0]})),i.add(ze([-.42,0,.78],Math.PI/2,9259070,3879472),ze([.98,0,.78],-Math.PI/2,5401436,3879472));const _=hn({antonPos:[-.39,0,.78],dimaPos:[.95,0,.78],cupColor:16037462});i.add(_.group);const C=ps([[-1.9,2.35,1.1],[.1,2.15,.3],[1.9,2.35,-1.3]],16766340);e.add(C.group,_s([1.93,0,.62],"lemon"));const A=un({outsideRoomOnly:!0,count:90});return i.add(A.group),fn({scene:i,couple:_,snow:A,hearts:r,updateDetail:s,setTarget:n,extraUpdates:[T=>{C.update(T),t.warm.intensity=1.85+Math.sin(T*7.8)*.28,f.intensity=.68+.18*Math.sin(T*7)+.12*Math.sin(T*12)}]})}function Rx(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=dn("#47413D",{warmColor:16762998,warmIntensity:1.85,warmPos:[.35,1.55,-1]}),o=Zg({upperHex:"#635f5b",tileHex:"#e7e0d4",groutHex:"#bfb6a8",splitV:.68,cornerHex:"#332f2b",warmSpots:[{u:.48,v:.54,r:.44,color:"#ffcf7d",alpha:.45}]});cn(i,{floorColor:7565162,leftWallMap:o,rightWallMap:o,seamColor:12367272,cornerAOColor:"#36312c",trimColor:3881013}),i.add(Qs([.2,0,.56],1.15,["#6b7562","#ddd4c4","#9aa48e"])),i.add(Ys({pos:[-1.96,1.5,.65],width:1.25,height:1.4,frameColor:2894638,vistaTheme:"spb_street"})),ue(i,2.75,.62,.004,"rect",.65).position.set(.22,.004,-1.04);const a=O(12094296,{roughness:.58});i.add(E(ht(2.65,.68,.42,.04),O(5917755,{roughness:.55,metalness:.28}),{pos:[.22,.34,-1.04]}),E(ht(2.75,.08,.49,.03),O(10910802,{roughness:.52}),{pos:[.22,.71,-1.04]}),E(ht(2.26,.42,.02,.005),Qt(16765050,.72),{pos:[.22,1.38,-1.96],cast:!1}));for(const v of[1.14,1.4,1.66])i.add(E(ht(2.38,.032,.2,.01),a,{pos:[.22,v,-1.87]}));for(const v of[-.95,-.36,.22,.8,1.39])i.add(E(ht(.032,.54,.2,.01),a,{pos:[v,1.4,-1.87]}));const l=[13929284,6063462,13198418,15252838,8033907,12079690];[-.78,-.53,-.2,.06,.38,.64,.96,1.22].forEach((v,_)=>{i.add(E(new tt(.04,.042,.21,10),Qt(l[_%l.length],.55),{pos:[v,1.26,-1.84]}))}),[-.65,-.07,.51].forEach((v,_)=>{i.add(E(new tt(.038,.04,.19,10),Qt(l[(_+2)%l.length],.55),{pos:[v,1.51,-1.84]}))});const h=O(16052200,{roughness:.55});i.add(E(ht(.12,.045,.12,.01),a,{pos:[1.12,1.44,-1.84]}),E(new tt(.048,.07,.085,12),h,{pos:[1.12,1.5,-1.84]}),E(new Ht(.052,12,10),h,{pos:[1.12,1.57,-1.84]}));for(let v=0;v<4;v++)i.add(yi([-.68+v*.58,0,-.54],2763054,2236452));const u=Je({sweaterColor:3883068,apronColor:15459544,pose:"standing"});u.root.position.set(.28,0,-1.72),tr(u,.85,.91),u.root.name="Hroniki bartender";const d=E(new tt(.053,.04,.21,14),O(14476526,{metalness:.4,roughness:.25}),{pos:[.018,-.185,.18]});u.rightArmGroup.add(d),i.add(u.root);const f=new _t;f.position.set(1.52,0,.62),ue(f,.68,.68,.004,"circle",.6);const g=O(2236966,{roughness:.35,metalness:.4});f.add(E(new tt(.32,.32,.05,22),O(11962456),{pos:[0,.72,0]}),E(new Ae(.26,.015,8,22),g,{pos:[0,.02,0],rot:[Math.PI/2,0,0]}));for(let v=0;v<10;v++){const _=v/10*Math.PI*2;f.add(E(new tt(.01,.01,.7,6),g,{pos:[Math.cos(_)*.25,.35,Math.sin(_)*.25]}))}i.add(f),i.add(ri([.12,0,.65],{radius:.48,topColor:11962456,legColor:2763052}));const x=E(new Ht(.042,12,10),Qt(16763228,2.5),{pos:[.12,.72,.65],cast:!1});i.add(E(new tt(.028,.028,.11,10),O(16775660),{pos:[.12,.63,.65]}),x),i.add(E(new tt(.036,.016,.11,12),Tn(15907420,{opacity:.82}),{pos:[-.04,.62,.78]}),E(new tt(.036,.016,.11,12),Tn(15907420,{opacity:.82}),{pos:[.28,.62,.54]})),i.add(ze([-.52,0,.65],Math.PI/2,2763054,2236452),ze([.76,0,.65],-Math.PI/2,2763054,2236452));const m=hn({antonPos:[-.49,0,.65],dimaPos:[.73,0,.65],cupColor:14256980});i.add(m.group);const p=new _t;p.position.set(.25,2.54,-.85),p.add(E(ht(2.6,.035,.04,.01),g,{pos:[0,0,0]}));for(let v=-1;v<=1;v+=.5)p.add(E(new tt(.032,.038,.09,10),g,{pos:[v,-.05,.02],rot:[.35,0,0]}),E(new Ht(.024,8,8),Qt(16770208,1.8),{pos:[v,-.09,.04],cast:!1}));e.add(p,We([-.04,.59,.54],"buns",.1));const M=un({outsideRoomOnly:!0,count:85});return i.add(M.group),fn({scene:i,couple:m,snow:M,hearts:r,updateDetail:s,setTarget:n,extraUpdates:[v=>{t.warm.intensity=1.8+Math.sin(v*7.5)*.25,x.scale.setScalar(.9+Math.sin(v*10)*.16);const _=hs.smoothstep(Math.abs(Math.sin(v*.91)),.45,.88);u.rightArmGroup.rotation.x=-1.23-_*(.42+Math.sin(v*15)*.29),d.rotation.x=1.23+_*.76}]})}function Px(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#453949",{warmColor:16762496,warmIntensity:1.8}),r=jg({upperHex:"#96704c",lowerHex:"#232c3e",trimHex:"#6c4d35",splitV:.42,cornerHex:"#201822",warmSpots:[{u:.5,v:.65,r:.38,color:"#ffd898",alpha:.36}]});cn(i,{floorColor:7628380,woodFloorHex:"#8d6c54",woodLineHex:"#664a38",leftWallMap:r,rightWallMap:r,seamColor:4537154,cornerAOColor:"#221a22",trimColor:2501948}),i.add(Qs([.3,0,.56],1.2,["#944e64","#e8d8ce","#bd7a8e"])),i.add(Jr([-1.98,1.86,.52],Math.PI/2,.5,.66,6177074,"la_dolce_vita"),Jr([.12,1.92,-1.98],0,.48,.62,6177074,"jazz_sax"),E(ht(.28,2.35,.14,.03),O(14662744,{roughness:.6}),{pos:[1.62,1.18,-1.92]}),E(ht(.82,.51,.12,.035),O(3423048),{pos:[.87,1.68,-1.88]}));for(const g of[.68,1.06]){const x=new _t;x.position.set(g,1.72,-1.79),x.add(E(new tt(.167,.167,.036,28),O(14273967),{rot:[Math.PI/2,0,0]}));for(let m=0;m<3;m++){const p=m*Math.PI*2/3;x.add(E(new Xn(.043,12),O(2695466),{pos:[.096*Math.cos(p),.096*Math.sin(p),.02],cast:!1}))}x.userData.animate=m=>{x.rotation.z=-2.3*m},i.add(x)}i.add(E(ht(.56,.34,.05,.02),O(4928808),{pos:[-.92,1.88,-1.96]}),E(new tt(.015,.055,.36,12),O(14858338,{metalness:.55}),{pos:[-.92,1.88,-1.92],rot:[0,0,Math.PI/2-.15]})),ue(i,1.65,.82,.004,"rect",.62),i.add(E(ht(1.52,.72,.6,.06),O(5387312),{pos:[.92,.36,-1.48]}),E(ht(.64,.1,.4,.03),O(14465150),{pos:[.82,.76,-1.48]}),E(new yn(.058,.12,12),O(13930056,{metalness:.5}),{pos:[.76,.86,-1.48]}));const o=ii([.76,.94,-1.48],5);i.add(o.group);const a=new _t;a.position.set(-1.32,0,-1.48),a.rotation.y=Math.PI/5,ue(a,1.2,.72,.004,"rect",.6),a.add(E(ht(1.02,1.08,.45,.06),O(4927538),{pos:[0,.54,0]}),E(ht(.92,.06,.22,.02),O(16117476),{pos:[0,.565,.22]})),i.add(a);const l=Je({sweaterColor:9260130,pose:"seated"});l.root.position.set(0,0,.54),l.root.rotation.y=Math.PI,a.add(l.root);const c=new _t;c.position.z=l.root.position.z;const h=O(4927538);c.add(E(ht(.56,.08,.31,.035),O(12351560),{pos:[0,.24,0]}),E(ht(.52,.045,.28,.012),h,{pos:[0,.18,0]}));for(const g of[-.22,.22])for(const x of[-.1,.1])c.add(E(ht(.048,.17,.048,.009),h,{pos:[g,.085,x]}));ue(c,.66,.4,.004,"rect",.55),a.add(c),i.add(ri([.3,0,.56],{radius:.48,topColor:10251851,legColor:3877930})),i.add(We([.14,.59,.56],"latte",.11),E(new tt(.05,.022,.15,14),Tn(11024461,{opacity:.85}),{pos:[.46,.66,.56]})),i.add(ze([-.36,0,.56],Math.PI/2,9260130,3877930),ze([.96,0,.56],-Math.PI/2,12745320,3877930));const u=hn({antonPos:[-.33,0,.56],dimaPos:[.93,0,.56],cupColor:14261094});i.add(u.group);const d=dx([1.35,.76,-1.48]);i.add(d.group),t.add(_s([1.72,0,1.48],"daisies"),Zr([.3,2.38,.56],{shadeColor:12742778,glowColor:16766354}));const f=un({outsideRoomOnly:!0,count:85});return i.add(f.group),fn({scene:i,couple:u,snow:f,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[(g,x)=>{o.update(g),d.disc.rotation.y=g*3.5,l.headGroup.rotation.x=.15+Math.sin(g*4)*.14,l.leftArm.rotation.z=.38*Math.sin(g*2.4),l.rightArmGroup.rotation.z=.35*Math.cos(g*3.2),l.headGroup.rotation.z=Math.sin(g*2)*.08,l.leftArm.rotation.x=-1.15+Math.sin(g*4)*.05,l.rightArmGroup.rotation.x=-1.02-Math.sin(g*4)*.05}]})}const Ix={solaris:_x,sevkabel:vx,newholland:Mx,coffee22:yx,podpisnye:Sx,berthold:bx,tigerlily:wx,chang:Tx,slurp:Ax,camorra:Cx,hroniki:Rx,mkv:Px};function Lx(i){const t=Ix[i];if(!t)throw new Error(`Unknown room id: ${i}`);return t()}class Dx{constructor(){this.renderer=null,this.envTex=null,this.heroCanvas=null,this.rooms=new Map,this.cardCanvases=new Map,this.visibleIds=new Set,this.observer=null,this.modalRoomId=null,this.modalMount=null,this.defaultHalfH=4.08,this.modalHalfH=4.08,this.modalCamera=new qr(-this.defaultHalfH*1.33,this.defaultHalfH*1.33,this.defaultHalfH,-this.defaultHalfH,.1,60),this.modalSpherical={azimuth:Math.PI/4,polar:.9553,radius:14},this.modalTargetSpherical={azimuth:Math.PI/4,polar:.9553,radius:14},this.modalTargetZoom=1.72,this.modalLook=new D(.04,1.32,.04),this.modalTargetLook=new D(.04,1.32,.04),this.modalCleanupDrag=null,this.resultCanvas=null,this.resultRoomId=null,this.gridCamera=new qr(-this.defaultHalfH*4/3,this.defaultHalfH*4/3,this.defaultHalfH,-this.defaultHalfH,.1,60),this.offscreenW=680,this.offscreenH=510,this.rafId=null,this.lastTime=performance.now(),this.elapsed=0,this.lastGridDraw=0,this.snowEnabled=!0,this.ensureObserver()}ensureRenderer(){if(this.renderer)return this.renderer;const t=new $g({alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});t.shadowMap.enabled=!0,t.shadowMap.type=Fc,t.toneMapping=Bc,t.toneMappingExposure=.96,t.outputColorSpace=Le,t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),t.setSize(this.offscreenW,this.offscreenH,!1);const e=new Na(t);return this.envTex=e.fromScene(new qg,.04).texture,e.dispose(),this.renderer=t,t}ensureObserver(){typeof IntersectionObserver>"u"||(this.observer=new IntersectionObserver(t=>{for(const e of t){const n=e.target.dataset.roomId;n&&(e.isIntersecting?this.visibleIds.add(n):this.visibleIds.delete(n))}},{rootMargin:"160px 0px"}))}getOrBuildRoom(t){if(!this.rooms.has(t)){this.ensureRenderer();const e=Lx(t);this.envTex&&(e.scene.environment=this.envTex,e.scene.environmentIntensity=.24),e.setSnowVisible(this.snowEnabled),this.rooms.set(t,e)}return this.rooms.get(t)}start(){if(this.rafId)return;this.lastTime=performance.now();const t=e=>{this.rafId=requestAnimationFrame(t);const n=Math.min((e-this.lastTime)/1e3,.08);this.lastTime=e,this.elapsed+=n,this.renderFrame(e,n)};this.rafId=requestAnimationFrame(t)}setHeroCanvas(t){this.heroCanvas=t,t&&(this.ensureRenderer(),this.getOrBuildRoom("solaris").setDetailFactor(0)),this.start()}clearGallery(){if(this.observer)for(const t of this.cardCanvases.values())this.observer.unobserve(t);this.cardCanvases.clear(),this.visibleIds.clear()}registerCardCanvas(t,e){this.getOrBuildRoom(t),e.dataset.roomId=t,this.cardCanvases.set(t,e),this.visibleIds.add(t),this.observer&&this.observer.observe(e),this.start()}setResultCanvas(t,e){this.resultCanvas=t,this.resultRoomId=e,t&&e&&this.getOrBuildRoom(e),this.start()}setSnowVisible(t){this.snowEnabled=t;for(const e of this.rooms.values())e.setSnowVisible(t)}openModal(t,e){const n=this.ensureRenderer();this.modalRoomId=t,this.modalMount=e;const s=this.getOrBuildRoom(t);s.setDetailFactor(1);const r=s.cameraPresets.overview,o=s.cameraPresets.inside;this.modalSpherical={azimuth:r.azimuth,polar:r.polar,radius:r.radius??14},this.modalTargetSpherical={azimuth:o.azimuth,polar:o.polar,radius:o.radius??14},this.modalHalfH=o.halfH??this.defaultHalfH,this.modalCamera.zoom=r.zoom??1,this.modalTargetZoom=o.zoom??1.72,this.modalLook.set(...r.target),this.modalTargetLook.set(...o.target),e.innerHTML="";const a=n.domElement;a.style.width="100%",a.style.height="100%",a.style.display="block",e.appendChild(a),this.resizeModal(),this.attachDrag(e,s),this.start()}setModalPreset(t){if(!this.modalRoomId)return;const e=this.getOrBuildRoom(this.modalRoomId),n=e.cameraPresets[t]||e.cameraPresets.inside;this.modalTargetSpherical={azimuth:n.azimuth,polar:n.polar,radius:n.radius??14},this.modalTargetZoom=n.zoom??1.72,this.modalTargetLook.set(...n.target)}updateOrthoAspect(t,e,n){t.left=-e*n,t.right=e*n,t.top=e,t.bottom=-e,t.updateProjectionMatrix()}resizeModal(){if(!this.renderer||!this.modalMount)return;const t=Math.max(240,this.modalMount.clientWidth||520),e=Math.max(220,this.modalMount.clientHeight||420);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e,!1),this.updateOrthoAspect(this.modalCamera,this.modalHalfH||this.defaultHalfH,t/e)}attachDrag(t,e){this.modalCleanupDrag&&this.modalCleanupDrag();let n=!1,s=0,r=0,o=0;const a=u=>{var d;n=!0,s=u.clientX,r=u.clientY,o=0,(d=t.setPointerCapture)==null||d.call(t,u.pointerId)},l=u=>{if(!n)return;const d=u.clientX-s,f=u.clientY-r;s=u.clientX,r=u.clientY,o+=Math.hypot(d,f),this.modalTargetSpherical.azimuth=Math.max(-.25,Math.min(Math.PI/2+.25,this.modalTargetSpherical.azimuth-d*.0085)),this.modalTargetSpherical.polar=Math.max(.52,Math.min(1.32,this.modalTargetSpherical.polar-f*.0065))},c=u=>{var d;n&&(n=!1,(d=t.releasePointerCapture)==null||d.call(t,u.pointerId),o<7&&e.triggerTap())},h=u=>{u.preventDefault(),this.modalTargetZoom=Math.max(.85,Math.min(3.2,this.modalTargetZoom-u.deltaY*.0022))};t.addEventListener("pointerdown",a),window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c),t.addEventListener("wheel",h,{passive:!1}),this.modalCleanupDrag=()=>{t.removeEventListener("pointerdown",a),window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),t.removeEventListener("wheel",h)}}closeModal(){this.modalCleanupDrag&&(this.modalCleanupDrag(),this.modalCleanupDrag=null),this.modalRoomId&&this.rooms.has(this.modalRoomId)&&this.rooms.get(this.modalRoomId).setDetailFactor(0),this.renderer&&this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement),this.modalRoomId=null,this.modalMount=null,this.renderer&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(this.offscreenW,this.offscreenH,!1))}blitToCanvas(t){const e=this.renderer.domElement,n=Math.min(window.devicePixelRatio||1,2),s=Math.max(160,Math.round(t.clientWidth*n)),r=Math.max(120,Math.round(t.clientHeight*n));(t.width!==s||t.height!==r)&&(t.width=s,t.height=r);const o=t.getContext("2d");o&&(o.clearRect(0,0,t.width,t.height),o.drawImage(e,0,0,t.width,t.height))}positionCameraFromSpherical(t,e,n){const s=Math.sin(e.polar);t.position.set(n.x+e.radius*s*Math.sin(e.azimuth),n.y+e.radius*Math.cos(e.polar),n.z+e.radius*s*Math.cos(e.azimuth)),t.lookAt(n)}renderFrame(t,e){var a;const n=this.ensureRenderer();if(this.modalRoomId&&this.modalMount){this.resizeModal();const l=this.getOrBuildRoom(this.modalRoomId);l.update(this.elapsed,e);const c=Math.min(1,e*7.5);this.modalSpherical.azimuth+=(this.modalTargetSpherical.azimuth-this.modalSpherical.azimuth)*c,this.modalSpherical.polar+=(this.modalTargetSpherical.polar-this.modalSpherical.polar)*c,this.modalSpherical.radius+=(this.modalTargetSpherical.radius-this.modalSpherical.radius)*c,this.modalLook.lerp(this.modalTargetLook,c),Math.abs(this.modalCamera.zoom-this.modalTargetZoom)>.002&&(this.modalCamera.zoom+=(this.modalTargetZoom-this.modalCamera.zoom)*c,this.modalCamera.updateProjectionMatrix()),this.positionCameraFromSpherical(this.modalCamera,this.modalSpherical,this.modalLook),n.setClearColor(1577748,1),n.render(l.scene,this.modalCamera);return}if(t-this.lastGridDraw<30)return;const s=Math.max(e,.032);this.lastGridDraw=t;const r=(a=this.heroCanvas)==null?void 0:a.isConnected,o=r?this.heroCanvas:this.resultCanvas;if(o!=null&&o.isConnected&&(r||this.resultRoomId)){const l=o.clientWidth/Math.max(1,o.clientHeight),c=480,h=Math.max(1,Math.round(c*l));(n.domElement.width!==h||n.domElement.height!==c)&&(n.setPixelRatio(1),n.setSize(h,c,!1));const u=this.getOrBuildRoom(r?"solaris":this.resultRoomId);u.setDetailFactor(r?0:.8),u.update(this.elapsed,s);const d=u.cameraPresets.inside,f=d.azimuth+Math.sin(this.elapsed*.4)*.07;this.gridCamera.zoom=r?2.1:(d.zoom??1.72)*.84,this.updateOrthoAspect(this.gridCamera,d.halfH??this.defaultHalfH,l),this.positionCameraFromSpherical(this.gridCamera,{azimuth:f,polar:d.polar-.05,radius:d.radius??14},new D(...d.target)),n.setClearColor(1577748,1),n.render(u.scene,this.gridCamera),this.blitToCanvas(o);return}if(this.cardCanvases.size>0){(n.domElement.width!==this.offscreenW||n.domElement.height!==this.offscreenH)&&(n.setPixelRatio(1),n.setSize(this.offscreenW,this.offscreenH,!1)),n.setClearColor(1577748,1);for(const[l,c]of this.cardCanvases.entries()){if(!c.isConnected||!this.visibleIds.has(l))continue;const h=this.getOrBuildRoom(l);h.update(this.elapsed,s);const u=h.cameraPresets.overview,d=c.clientWidth&&c.clientHeight?c.clientWidth/c.clientHeight:4/3;this.gridCamera.zoom=u.zoom??1,this.updateOrthoAspect(this.gridCamera,u.halfH??this.defaultHalfH,d);const f=u.azimuth+Math.sin(this.elapsed*.35+l.length)*.032;this.positionCameraFromSpherical(this.gridCamera,{azimuth:f,polar:u.polar,radius:u.radius??14},new D(...u.target)),n.render(h.scene,this.gridCamera),this.blitToCanvas(c)}}}}const an=new Dx,Dh="sunday_1800_dima_v1",Ec="antitranq";function Ux(i){const t=JSON.stringify(i),e=new TextEncoder().encode(t);let n="";for(const s of e)n+=String.fromCharCode(s);return btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Nx(i){try{let t=i.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4;)t+="=";const e=atob(t),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);const s=JSON.parse(new TextDecoder().decode(n));return!s||!Array.isArray(s.s)||typeof s.r!="object"?null:s}catch{return null}}function Fx(){try{const i=localStorage.getItem(Dh);return i?JSON.parse(i)||{}:{}}catch{return{}}}function no(i){try{localStorage.setItem(Dh,JSON.stringify({sliders:i.sliders,ratings:i.ratings,visited:i.visited,comment:i.comment}))}catch{}}const pi=Fx(),Ox=new URLSearchParams(window.location.search),Tc=Ox.get("res"),Ac=Tc?Nx(Tc):null;var Ic,Lc,Dc,Uc;const pt={screen:Ac?"shared":"hero",calibIndex:0,sliders:{food:((Ic=pi.sliders)==null?void 0:Ic.food)??3,drinks:((Lc=pi.sliders)==null?void 0:Lc.drinks)??3,indoor:((Dc=pi.sliders)==null?void 0:Dc.indoor)??3,lively:((Uc=pi.sliders)==null?void 0:Uc.lively)??3},filter:"match",ratings:pi.ratings||{},visited:pi.visited||{},comment:pi.comment||"",activeModalId:null,modalPreset:"inside",snowOn:!0,sharedPayload:Ac},io=document.getElementById("app"),Wo=document.getElementById("toast");let Cc=null;function Bx(i){Wo.textContent=i,Wo.classList.add("is-visible"),clearTimeout(Cc),Cc=setTimeout(()=>Wo.classList.remove("is-visible"),2500)}function Rc(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function sl(i){if(!i)return;const t=i.querySelector(".glass-sheen");let e=null;const n=matchMedia("(prefers-reduced-motion: reduce)");let s=null;const r=(a,l,c=7.5)=>{if(n.matches)return;e||(e=i.getBoundingClientRect());const h=Math.max(0,Math.min(1,(a-e.left)/Math.max(1,e.width))),u=Math.max(0,Math.min(1,(l-e.top)/Math.max(1,e.height))),d=(.5-u)*c*2,f=(h-.5)*c*2;i.classList.remove("is-resting"),i.style.transform=`rotateX(${d.toFixed(2)}deg) rotateY(${f.toFixed(2)}deg)`,t&&(t.style.setProperty("--mx",`${(h*100).toFixed(1)}%`),t.style.setProperty("--my",`${(u*100).toFixed(1)}%`))},o=()=>{e=null,s=null,i.classList.remove("is-touching"),i.classList.add("is-resting"),i.style.transform="rotateX(0deg) rotateY(0deg)"};i.addEventListener("pointerdown",a=>{!a.isPrimary||a.pointerType==="mouse"||n.matches||a.target.closest("input, textarea, select, summary")||(s=a.pointerId,e=i.getBoundingClientRect(),i.classList.add("is-touching"),r(a.clientX,a.clientY,4))}),i.addEventListener("pointermove",a=>{a.pointerType==="mouse"?r(a.clientX,a.clientY):a.pointerId===s&&r(a.clientX,a.clientY,4)});for(const a of["pointerup","pointercancel","pointerleave"])i.addEventListener(a,l=>{(l.pointerId===s||a==="pointerleave"&&l.pointerType==="mouse")&&o()})}function zx(){const i=document.getElementById("snow-bg-canvas");if(!i)return;const t=i.getContext("2d");let e=0,n=0;const s=()=>{const l=Math.min(window.devicePixelRatio||1,1.5);e=window.innerWidth,n=window.innerHeight,i.width=Math.round(e*l),i.height=Math.round(n*l),t.setTransform(l,0,0,l,0,0)};s(),window.addEventListener("resize",s);const r=Array.from({length:52},()=>({x:Math.random()*e,y:Math.random()*n,r:1.4+Math.random()*2.6,vy:16+Math.random()*24,phase:Math.random()*Math.PI*2,alpha:.25+Math.random()*.45}));let o=performance.now();const a=l=>{requestAnimationFrame(a);const c=Math.min((l-o)/1e3,.06);o=l,t.clearRect(0,0,e,n);for(const h of r)h.y+=h.vy*c,h.x+=Math.sin(l*.001+h.phase)*10*c,h.y>n+8&&(h.y=-8,h.x=Math.random()*e),t.beginPath(),t.arc(h.x,h.y,h.r,0,Math.PI*2),t.fillStyle=`rgba(255, 240, 224, ${h.alpha*.72})`,t.fill()};requestAnimationFrame(a)}function Uh(i=pt.sliders,t=pt.ratings,e=pt.filter){const n=Os.map(s=>({...s,match:jr(i,s)}));return e==="rated"?n.filter(s=>t[s.id]!=null).sort((s,r)=>(t[r.id]||0)-(t[s.id]||0)||r.match-s.match):e==="all"?n:[...n].sort((s,r)=>r.match-s.match)}function kx(i=pt.ratings,t=pt.sliders){return Os.map(e=>({...e,rating:i[e.id]??0,match:jr(t,e)})).filter(e=>e.rating>0).sort((e,n)=>n.rating-e.rating||n.match-e.match).slice(0,3)}function Xo(i=pt.ratings,t=pt.sliders,e=pt.visited,n=pt.comment){const s={v:1,s:[t.food,t.drinks,t.indoor,t.lively],r:i,vis:Object.keys(e).filter(o=>e[o]),c:n.trim()};return`${window.location.origin+window.location.pathname}?res=${Ux(s)}`}function Rn(){an.clearGallery(),an.setHeroCanvas(null),an.setResultCanvas(null,null),pt.screen==="hero"?Hx():pt.screen==="calib"?Gx():pt.screen==="gallery"?Vx():pt.screen==="result"?Pc(!1):pt.screen==="shared"&&Pc(!0),window.scrollTo({top:0,behavior:"instant"})}function Hx(){var e;const i=Object.keys(pt.ratings).length;io.innerHTML=`
    <main class="screen">
      <h1 class="hero-kicker">Дима × Антон</h1>
      <div class="tilt-stage hero-stage">
        <section class="glass-card" id="hero-card">
          <div class="glass-sheen"></div>
          <div class="hero-visual">
            <canvas id="hero-3d-canvas"></canvas>
            <div class="hero-chip-row">
              <span class="mono-pill">СПБ · ВС 20 ДЕК · 18:00</span>
            </div>
          </div>
          <div class="hero-body">
            <h2 class="hero-title">Подбор локации <em>для свидания</em></h2>
            <p class="hero-copy">
              Собрал тут персонального мини-консьержа.
              Ответь на 4 вопроса про твой вайб на вечер.
            </p>
            <div class="hero-promise">
              Оцени места от «не очень» до «да, хочу!».
            </div>
            <button class="btn btn-primary" id="start-btn">Начать подбор →</button>
            ${i>0?`<button class="btn btn-glass" id="resume-btn" style="width:100%;margin-top:10px;">Вернуться к комнатам (${i} из 12 оценено)</button>`:""}
          </div>
        </section>
      </div>
    </main>
  `,sl(document.getElementById("hero-card"));const t=document.getElementById("hero-3d-canvas");an.setHeroCanvas(t),document.getElementById("start-btn").addEventListener("click",()=>{pt.screen="calib",pt.calibIndex=0,Rn()}),(e=document.getElementById("resume-btn"))==null||e.addEventListener("click",()=>{pt.screen="gallery",Rn()})}function Gx(){const i=oo[pt.calibIndex],t=pt.sliders[i.id],e=pt.calibIndex===oo.length-1;io.innerHTML=`
    <main class="screen">
      <div class="tilt-stage">
        <section class="glass-card calib-card" id="calib-card">
          <div class="glass-sheen"></div>
          <div class="calib-top">
            <span class="mono-pill">${i.stepLabel}</span>
            <div class="progress-dots">
              ${oo.map((a,l)=>`<span class="progress-dot ${l<pt.calibIndex?"is-done":""} ${l===pt.calibIndex?"is-active":""}"></span>`).join("")}
            </div>
          </div>

          <h2 class="calib-question">${i.title}</h2>

          <div class="slider-wrap">
            <input
              type="range"
              min="1"
              max="5"
              step="1"
              value="${t}"
              class="range-input"
              id="calib-range"
              aria-label="${i.title}"
            />
            <div class="slider-ends">
              <span>${i.leftLabel}</span>
              <span style="text-align:right">${i.rightLabel}</span>
            </div>
            <div class="stops-row">
              ${i.stops.map(a=>`
                  <button type="button" class="stop-pill ${a.value===t?"is-active":""}" data-stop="${a.value}">
                    ${a.label}
                  </button>`).join("")}
            </div>
          </div>

          <div class="calib-reaction" id="calib-reaction">${i.reactions[t]}</div>

          <div class="calib-actions">
            <button type="button" class="btn btn-glass" id="calib-back">←</button>
            <button type="button" class="btn btn-primary" id="calib-next">
              ${e?"Показать 12 комнат →":"Дальше →"}
            </button>
          </div>
        </section>
      </div>
    </main>
  `,sl(document.getElementById("calib-card"));const n=document.getElementById("calib-range"),s=document.getElementById("calib-reaction"),r=Array.from(document.querySelectorAll(".stop-pill")),o=a=>{const l=Math.max(1,Math.min(5,Number(a)));pt.sliders[i.id]=l,no(pt),n.value=String(l),s.textContent=i.reactions[l];for(const c of r)c.classList.toggle("is-active",Number(c.dataset.stop)===l)};n.addEventListener("input",a=>o(a.target.value));for(const a of r)a.addEventListener("click",()=>o(a.dataset.stop));document.getElementById("calib-back").addEventListener("click",()=>{pt.calibIndex===0?pt.screen="hero":pt.calibIndex-=1,Rn()}),document.getElementById("calib-next").addEventListener("click",()=>{e?pt.screen="gallery":pt.calibIndex+=1,Rn()})}function Nh(i,t){return is.map(e=>`
      <button
        type="button"
        class="rate-btn ${t===e.value?"is-selected":""}"
        data-rate-venue="${i}"
        data-rate-val="${e.value}"
        aria-pressed="${t===e.value?"true":"false"}"
      >
        <span class="rate-emoji">${e.emoji}</span>
        <span class="rate-text">${e.label}</span>
      </button>`).join("")}function Vx(){const i=Uh(),t=Object.keys(pt.ratings).length;io.innerHTML=`
    <div class="screen screen-top">
      <header class="topbar">
        <div class="topbar-brand">
          <span class="topbar-title">Дима × Антон</span>
          <span class="mono-pill">Вс 18:00</span>
        </div>
        <div class="topbar-controls">
          <div class="filter-group" role="tablist">
            <button type="button" class="filter-btn ${pt.filter==="match"?"is-active":""}" data-filter="match">По совпадению</button>
            <button type="button" class="filter-btn ${pt.filter==="all"?"is-active":""}" data-filter="all">Все 12</button>
            <button type="button" class="filter-btn ${pt.filter==="rated"?"is-active":""}" data-filter="rated">Оценённые (<span id="rated-count-tab">${t}</span>)</button>
          </div>
          <span class="mono-pill" id="rated-counter">Оценено: ${t} / 12</span>
          <button type="button" class="btn btn-primary btn-sm btn-pill" id="go-result-btn" style="width:auto;" ${t===0?"disabled":""}>
            К итогам →
          </button>
        </div>
      </header>

      <section class="gallery-intro">
        <div>
          <h2 class="gallery-heading">12 мест в формате 3D-комнат</h2>
          <p class="gallery-sub">Нажми на любую комнату, чтобы зайти внутрь и покрутить её, и поставь оценки от «не очень» до «да, хочу!».</p>
        </div>
        <button type="button" class="btn btn-glass btn-sm" id="edit-calib-btn">Поменять 4 вопроса</button>
      </section>

      <section class="rooms-grid" id="rooms-grid">
        ${i.length===0?`<div class="glass-card" style="padding:24px;grid-column:1/-1;max-width:none;text-align:center;">
                 Пока нет оценённых комнат. Переключись на «По совпадению» и оцени хотя бы пару вариантов.
               </div>`:i.map(e=>{var r;const n=pt.ratings[e.id],s=(r=is.find(o=>o.value===n))==null?void 0:r.label;return`
                  <article class="room-card ${n?"is-rated":""}" data-card-id="${e.id}">
                    <button type="button" class="room-stage-btn" style="--room-bg:${e.palette}" data-open-room="${e.id}">
                      <canvas class="room-canvas" id="room-canvas-${e.id}"></canvas>
                      <span class="room-match-badge">${e.match}% мэтч</span>
                      <span class="room-zoom-pill">Зайти внутрь 🔍</span>
                    </button>
                    <div class="room-meta">
                      <div class="room-head">
                        <h3 class="room-name">${e.name}</h3>
                        <span class="room-cat">${e.category}</span>
                      </div>
                      <div class="room-subline">
                        <span>${e.metro}</span>
                        <span>·</span>
                        <span>${e.price}</span>
                        <span>·</span>
                        <span>${e.hours}</span>
                      </div>
                      <p class="room-desc">${e.shortNote}</p>
                    </div>
                    <div class="rating-box">
                      <div class="rating-header">
                        <span>Как тебе формат?</span>
                        <strong id="rate-status-${e.id}">${s?`${n} / 5 · ${s}`:"Не оценено"}</strong>
                      </div>
                      <div class="rating-scale" data-scale-for="${e.id}">
                        ${Nh(e.id,n)}
                      </div>
                    </div>
                  </article>`}).join("")}
      </section>
    </div>
  `;for(const e of i){const n=document.getElementById(`room-canvas-${e.id}`);n&&an.registerCardCanvas(e.id,n)}document.querySelectorAll("[data-filter]").forEach(e=>{e.addEventListener("click",()=>{pt.filter=e.dataset.filter,Rn()})}),document.getElementById("edit-calib-btn").addEventListener("click",()=>{pt.screen="calib",pt.calibIndex=0,Rn()}),document.getElementById("go-result-btn").addEventListener("click",()=>{pt.screen="result",Rn()}),document.querySelectorAll("[data-open-room]").forEach(e=>{e.addEventListener("click",()=>ka(e.dataset.openRoom))}),document.getElementById("rooms-grid").addEventListener("click",e=>{const n=e.target.closest("[data-rate-venue]");if(!n)return;const s=n.dataset.rateVenue,r=Number(n.dataset.rateVal);Fh(s,r)})}function Fh(i,t){var c;pt.ratings[i]=t,no(pt);const e=((c=is.find(h=>h.value===t))==null?void 0:c.label)??"",n=Object.keys(pt.ratings).length,s=document.querySelector(`[data-card-id="${i}"]`);if(s){s.classList.add("is-rated");const h=document.getElementById(`rate-status-${i}`);h&&(h.textContent=`${t} / 5 · ${e}`),s.querySelectorAll(".rate-btn").forEach(u=>{const d=Number(u.dataset.rateVal)===t;u.classList.toggle("is-selected",d),u.setAttribute("aria-pressed",d?"true":"false")})}const r=document.getElementById("modal-rating-scale");if(r&&pt.activeModalId===i){const h=document.getElementById("modal-rate-status");h&&(h.textContent=`${t} / 5 · ${e}`),r.querySelectorAll(".rate-btn").forEach(u=>{const d=Number(u.dataset.rateVal)===t;u.classList.toggle("is-selected",d),u.setAttribute("aria-pressed",d?"true":"false")})}const o=document.getElementById("rated-counter");o&&(o.textContent=`Оценено: ${n} / 12`);const a=document.getElementById("rated-count-tab");a&&(a.textContent=String(n));const l=document.getElementById("go-result-btn");l&&(l.disabled=n===0)}function ka(i){var d;const t=Uh(pt.sliders,pt.ratings,pt.filter==="rated"?"match":pt.filter),e=t.find(f=>f.id===i)||Os.find(f=>f.id===i);if(!e)return;pt.activeModalId=e.id,pt.modalPreset="inside";const n=document.getElementById("room-modal");n&&n.remove();const s=jr(pt.sliders,e),r=pt.ratings[e.id],o=(d=is.find(f=>f.value===r))==null?void 0:d.label,a=!!pt.visited[e.id],l=document.createElement("div");l.id="room-modal",l.className="modal-backdrop",l.innerHTML=`
    <div class="modal-panel" role="dialog" aria-modal="true" aria-label="${e.name}">
      <div class="modal-stage-col" style="--room-bg:${e.palette}">
        <div id="modal-3d-mount"></div>
        <div class="modal-hud-top">
          <span class="mono-pill">${s}% совпадение</span>
          <button type="button" class="modal-close" id="modal-close-btn" aria-label="Закрыть">✕</button>
        </div>
        <div class="modal-hud-bottom">
          <div class="hud-chip-group">
            <button type="button" class="hud-btn is-active" data-preset="inside">Внутри</button>
            <button type="button" class="hud-btn" data-preset="table">За столиком</button>
            <button type="button" class="hud-btn" data-preset="overview">Снаружи</button>
          </div>
          <button type="button" class="hud-btn ${pt.snowOn?"is-active":""}" id="modal-snow-btn">❄️ Снег</button>
        </div>
      </div>

      <div class="modal-info-col">
        <div>
          <span class="mono-pill" style="margin-bottom:8px;">${e.category}</span>
          <h2 class="modal-title">${e.name}</h2>
        </div>

        <div class="modal-tags">
          ${e.tags.map(f=>`<span class="tag-chip">${f}</span>`).join("")}
        </div>

        <div class="modal-facts">
          <div><strong>Адрес:</strong> ${e.address} (${e.metro})</div>
          <div><strong>Воскресенье:</strong> ${e.hours} · <strong>Чек:</strong> ${e.price}</div>
          <div><a href="${e.mapUrl}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:500;">Открыть на Яндекс Картах ↗</a></div>
        </div>

        <p class="modal-inside-note">${e.insideHint}</p>

        <div class="modal-visited-row">
          <button type="button" class="visited-toggle ${a?"is-on":""}" id="modal-visited-btn">
            ${a?"✓ Уже был здесь":"+ Я уже был здесь"}
          </button>
          <span style="font-size:11.5px;color:var(--muted);">Крути комнату или тапни внутрь</span>
        </div>

        <div class="rating-box">
          <div class="rating-header">
            <span>Твоя оценка места</span>
            <strong id="modal-rate-status">${o?`${r} / 5 · ${o}`:"Выбери от 1 до 5"}</strong>
          </div>
          <div class="rating-scale" id="modal-rating-scale">
            ${Nh(e.id,r)}
          </div>
        </div>

        <div class="modal-footer-nav">
          <button type="button" class="btn btn-glass btn-sm" id="modal-prev-btn">← Пред.</button>
          <button type="button" class="btn btn-primary btn-sm" id="modal-next-btn" style="width:auto;">Следующая комната →</button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(l),an.openModal(e.id,document.getElementById("modal-3d-mount"));const c=()=>{an.closeModal(),pt.activeModalId=null,l.remove(),window.removeEventListener("keydown",h)},h=f=>{f.key==="Escape"&&c()};window.addEventListener("keydown",h),l.addEventListener("click",f=>{f.target===l&&c()}),document.getElementById("modal-close-btn").addEventListener("click",c),l.querySelectorAll("[data-preset]").forEach(f=>{f.addEventListener("click",()=>{pt.modalPreset=f.dataset.preset,an.setModalPreset(f.dataset.preset),l.querySelectorAll("[data-preset]").forEach(g=>g.classList.toggle("is-active",g===f))})}),document.getElementById("modal-snow-btn").addEventListener("click",f=>{pt.snowOn=!pt.snowOn,an.setSnowVisible(pt.snowOn),f.currentTarget.classList.toggle("is-active",pt.snowOn)}),document.getElementById("modal-visited-btn").addEventListener("click",f=>{pt.visited[e.id]=!pt.visited[e.id],no(pt);const g=!!pt.visited[e.id];f.currentTarget.classList.toggle("is-on",g),f.currentTarget.textContent=g?"✓ Уже был здесь":"+ Я уже был здесь"}),document.getElementById("modal-rating-scale").addEventListener("click",f=>{const g=f.target.closest("[data-rate-venue]");g&&Fh(e.id,Number(g.dataset.rateVal))});const u=t.findIndex(f=>f.id===e.id);document.getElementById("modal-prev-btn").addEventListener("click",()=>{const f=t[(u-1+t.length)%t.length];an.closeModal(),ka(f.id)}),document.getElementById("modal-next-btn").addEventListener("click",()=>{const f=t[(u+1)%t.length];an.closeModal(),ka(f.id)})}function Pc(i){const t=i?{food:pt.sharedPayload.s[0]??3,drinks:pt.sharedPayload.s[1]??3,indoor:pt.sharedPayload.s[2]??3,lively:pt.sharedPayload.s[3]??3}:pt.sliders,e=i?pt.sharedPayload.r:pt.ratings,n=i?Object.fromEntries((pt.sharedPayload.vis||[]).map(x=>[x,!0])):pt.visited,s=i?pt.sharedPayload.c||"":pt.comment,r=kx(e,t),o=r[0]||Os[0],a=Vh(t),l=Os.map(x=>({...x,rating:e[x.id]??0,match:jr(t,x)})).filter(x=>x.rating>0).sort((x,m)=>m.rating-x.rating||m.match-x.match),c=Xo(e,t,n,s),h=["Прошёл подбор места на воскресенье, 18:00:",...r.map((x,m)=>`${m+1}. ${x.name} · ${x.rating}/5`),s?`Комментарий: ${s}`:null,`Полные ответы: ${c}`].filter(Boolean),u=`https://t.me/${Ec}?text=${encodeURIComponent(h.join(`
`))}`;io.innerHTML=`
    <main class="screen screen-top" style="padding-top:24px;">
      <div class="tilt-stage">
        <section class="glass-card result-card" id="result-card">
          <div class="glass-sheen"></div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
            <span class="mono-pill">${i?"АНКЕТА КЛИЕНТА · ДИМА":"ШОРТЛИСТ ГОТОВ"}</span>
            <span class="mono-pill">ВС 20 ДЕК · 18:00</span>
          </div>

          <h2 class="hero-title" style="margin-bottom:8px;">
            ${i?`Выбор Димы: <em>${o.name}</em>`:"Твой топ на <em>воскресенье</em>"}
          </h2>
          <p class="hero-copy" style="margin-bottom:14px;">
            ${i?"Вот полная раскладка по настроению и оценкам всех комнат.":"Можешь отправить результат сразу в Telegram или скопировать ссылку со всеми оценками."}
          </p>

          <div class="result-preview-stage" style="--room-bg:${o.palette}">
            <canvas id="result-3d-canvas"></canvas>
            <span class="room-match-badge">Лидер · ${o.rating}/5</span>
          </div>

          <div class="modal-tags" style="margin-bottom:10px;">
            ${a.map(x=>`<span class="tag-chip">${x}</span>`).join("")}
          </div>

          <div class="top3-list">
            ${r.map((x,m)=>{const p=is.find(v=>v.value===x.rating),M=n[x.id]?" · уже был":"";return`
                <div class="top3-item">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span class="top3-rank">${m+1}</span>
                    <div>
                      <div style="font-weight:600;font-size:15px;">${x.name}</div>
                      <div style="font-size:12px;color:var(--muted);">${x.metro} · ${x.price}${M}</div>
                    </div>
                  </div>
                  <span class="mono-pill">${(p==null?void 0:p.emoji)??""} ${x.rating}/5</span>
                </div>`}).join("")}
          </div>

          ${i?`${s?`<div class="hero-promise" style="margin-bottom:14px;"><strong>Комментарий:</strong> ${Rc(s)}</div>`:""}
                <details open style="margin-bottom:18px;">
                  <summary style="cursor:pointer;font-weight:600;font-size:13.5px;">Все оценённые места (${l.length})</summary>
                  <div class="all-ratings-grid">
                    ${l.map(x=>{const m=is.find(p=>p.value===x.rating);return`<div class="all-rating-row">
                          <span>${x.name}${n[x.id]?" (уже был)":""}</span>
                          <span class="mono-pill">${(m==null?void 0:m.emoji)??""} ${x.rating}/5</span>
                        </div>`}).join("")}
                  </div>
                </details>
                <div class="result-actions">
                  <button type="button" class="btn btn-primary" id="retake-from-shared">Открыть комнаты и пройти заново</button>
                </div>`:`<label style="display:block;font-size:12.5px;font-weight:500;margin-bottom:6px;color:var(--ink-2);">
                  Комментарий Антону (необязательно)
                </label>
                <textarea class="comment-input" id="result-comment" placeholder="Например: хочу именно на Петроградку, или без сладкого...">${Rc(s)}</textarea>
                <div class="result-actions">
                  <a class="btn btn-primary" id="tg-share-btn" href="${u}" target="_blank" rel="noopener">
                    Отправить результат Антону в Telegram ↗
                  </a>
                  <button type="button" class="btn btn-glass" id="copy-link-btn">Скопировать ссылку с ответами</button>
                  <button type="button" class="btn btn-glass btn-sm" id="back-to-rooms">← Вернуться к комнатам</button>
                </div>`}
        </section>
      </div>
    </main>
  `,sl(document.getElementById("result-card"));const d=document.getElementById("result-3d-canvas");if(an.setResultCanvas(d,o.id),i){document.getElementById("retake-from-shared").addEventListener("click",()=>{window.history.replaceState({},"",window.location.pathname),pt.sharedPayload=null,pt.screen="hero",Rn()});return}const f=document.getElementById("result-comment"),g=document.getElementById("tg-share-btn");f.addEventListener("input",()=>{pt.comment=f.value,no(pt);const x=Xo(),m=["Прошёл подбор места на воскресенье, 18:00:",...r.map((p,M)=>`${M+1}. ${p.name} · ${p.rating}/5`),pt.comment.trim()?`Комментарий: ${pt.comment.trim()}`:null,`Полные ответы: ${x}`].filter(Boolean);g.href=`https://t.me/${Ec}?text=${encodeURIComponent(m.join(`
`))}`}),document.getElementById("copy-link-btn").addEventListener("click",async()=>{const x=Xo();try{await navigator.clipboard.writeText(x),Bx("Ссылка с ответами скопирована")}catch{window.prompt("Скопируй ссылку:",x)}}),document.getElementById("back-to-rooms").addEventListener("click",()=>{pt.screen="gallery",Rn()})}zx();Rn();
