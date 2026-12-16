(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Or=[{id:"food",stepLabel:"01 / 04 · Аппетит",title:"Насколько хочется поесть в воскресенье к 18:00?",leftLabel:"Просто кофе и болтать",rightLabel:"Вкусно и плотно поесть",stops:[{value:1,label:"Только напитки"},{value:2,label:"Кофе + булочка"},{value:3,label:"Небольшие закуски"},{value:4,label:"Нормальный ужин"},{value:5,label:"Плотно поесть"}],reactions:{1:"Ок, идём по кофейной и барной программе без тяжёлых тарелок.",2:"Лёгкий режим: кофе, выпечка и максимум внимания к разговору.",3:"Золотая середина, чтобы можно было и поболтать, и что-то поклевать.",4:"К шести часам как раз проснётся ужин, подберём уютные бистро.",5:"Понял запрос: горячий рамен, том ям или пицца из печи на первом плане."}},{id:"drinks",stepLabel:"02 / 04 · Градус",title:"Что по напиткам на этот вечер?",leftLabel:"Кофе, какао, без алко",rightLabel:"Вино, коктейль или сидр",stops:[{value:1,label:"Строго без алко"},{value:2,label:"Скорее кофе/чай"},{value:3,label:"По настроению"},{value:4,label:"Бокал вина/сидра"},{value:5,label:"Давай в бар!"}],reactions:{1:"Безалкогольный маршрут: спешелти, какао, пряные чаи и десерты.",2:"Упор на вкусный кофе, а дальше уже как пойдёт вечер.",3:"Подойдут места, где есть и отличный кофе, и хороший бокал к вечеру.",4:"Бокал вина или крафтового сидра в непафосном месте звучит отлично.",5:"Поднимаем бары и места с настойками в верхнюю часть списка."}},{id:"indoor",stepLabel:"03 / 04 · Декабрьский фактор",title:"Прогулка по зимнему Питеру или сразу в тепло?",leftLabel:"Погулять в огоньках и у воды",rightLabel:"Сразу в уютное тепло",stops:[{value:1,label:"Хочу погулять"},{value:2,label:"Чуть пройтись и греться"},{value:3,label:"50 на 50"},{value:4,label:"Быстрее в тепло"},{value:5,label:"Сразу под крышу"}],reactions:{1:"Каток у залива, гирлянды, уличные очаги и горячий стаканчик в руках.",2:"Немного зимней открытки снаружи и тёплый корнер неподалёку.",3:"И дворик в огоньках, и тёплый зал в паре шагов.",4:"Минимальный забег от метро и сразу под уютный мягкий свет.",5:"В декабре это максимально здравый выбор: греемся с первой минуты."}},{id:"lively",stepLabel:"04 / 04 · Децибелы",title:"Какая атмосфера вокруг тебе ближе?",leftLabel:"Камерно и тихо",rightLabel:"Поживее: музыка, винил, люди",stops:[{value:1,label:"Тишина и камерность"},{value:2,label:"Спокойно"},{value:3,label:"Умеренный гул"},{value:4,label:"Живо и музыкально"},{value:5,label:"Движ и энергия"}],reactions:{1:"Укромный столик, свечи или крыша, где слышно каждое слово.",2:"Спокойный фон без толп, можно нормально поговорить.",3:"Живое городское место, но без необходимости перекрикивать музыку.",4:"Винил, живой фон или классный шум открытой кухни.",5:"Ставим повыше живые пространства с музыкой и вечерней суетой."}}],qi=[{value:1,emoji:"😬",label:"Не очень"},{value:2,emoji:"🫤",label:"Ну такое"},{value:3,emoji:"🙂",label:"Можно"},{value:4,emoji:"✨",label:"Класс"},{value:5,emoji:"❤️‍🔥",label:"Да, хочу!"}],xs=[{id:"solaris",name:"Solaris Lab",category:"Кофейня под куполом",address:"Курляндская ул., 49",metro:"м. Нарвская",hours:"Вс 13:00–23:00",price:"~600–900 ₽",palette:"#5C3B3A",accent:"#E3A46F",tags:["круглые окна","старый кирпич","8-й этаж"],shortNote:"Кофейня на 8-м этаже старой солодовни. Из круглых окон-иллюминаторов открывается невероятно красивый вид на город и заснеженные крыши Питера.",insideHint:"Путь сюда сам по себе мини-квест через заводскую башню, а наверху тепло и тихо. Горит печка, а из окон открывается невероятно красивый вид на город.",vibe:{food:2,drinks:1,indoor:5,lively:2},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Solaris Lab Курляндская 49 Санкт-Петербург")},{id:"sevkabel",name:"Севкабель Порт",category:"Пространство у залива",address:"Кожевенная линия, 40Б",metro:"м. Горный институт",hours:"До 23:00",price:"~800–1 500 ₽",palette:"#354359",accent:"#E59B6B",tags:["каток у моря","деревянный мост","вид на ЗСД"],shortNote:"Каток у зимнего залива, гирлянды, ветер с моря и куча тёплых кафе и фудкортов в Цехе, чтобы согреться.",insideHint:"Если не замёрзнем на набережной, можно залипнуть у катка и потом уйти греться в Цех.",vibe:{food:3,drinks:3,indoor:1,lively:5},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Севкабель Порт Кожевенная линия 40Б Санкт-Петербург")},{id:"newholland",name:"Новая Голландия и «Бутылка»",category:"Остров и бистро",address:"наб. Адмиралтейского канала, 2",metro:"м. Адмиралтейская",hours:"Вс до 23:00",price:"~1 000–1 800 ₽",palette:"#593534",accent:"#F0B76E",tags:["круглая Бутылка","уличные очаги","ёлка и звёзды"],shortNote:"Остров в огоньках, уличные очаги во дворе круглой «Бутылки», глинтвейн и расслабленные бистро внутри.",insideHint:"Очень новогодняя картинка: походить у очагов во дворе, а потом занять столик внутри «Бутылки».",vibe:{food:4,drinks:3,indoor:2,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Новая Голландия Санкт-Петербург")},{id:"coffee22",name:"Coffee 22 / 22 Bistro",category:"Кофе, винил и вино",address:"Казанская ул., 22",metro:"м. Садовая / Невский",hours:"Вс 10:00–23:00",price:"~1 000–1 600 ₽",palette:"#5B4738",accent:"#D9A76E",tags:["деревянные панели","свечи и вино","уютные окна"],shortNote:"Камерное бистро на Казанской: тёплое дерево, старая штукатурка, мягкий свет ламп, кофе и бокал вина без капли пафоса.",insideHint:"Редкое место в центре, где кофе вечером плавно превращается в винил и бокал без лишнего официоза.",vibe:{food:3,drinks:4,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Coffee 22 Казанская 22 Санкт-Петербург")},{id:"podpisnye",name:"«Подписные издания» + «Джо»",category:"Книжный и кофейня",address:"Литейный пр., 57",metro:"м. Маяковская / Чернышевская",hours:"10:00–22:00",price:"~500–900 ₽",palette:"#4B3B3A",accent:"#E0A168",tags:["два этажа книг","ар-деко люстры","булочки"],shortNote:"Два этажа деревянных стеллажей, тёплые лампы, выбор странных книг друг другу и кофе с фирменными булочками.",insideHint:"Идеально, если хочется побродить вдоль полок, поспорить про обложки и осесть с кофе на балконе.",vibe:{food:2,drinks:1,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Подписные издания Литейный 57 Санкт-Петербург")},{id:"berthold",name:"Бертгольд Центр",category:"Двор-колодец и бары",address:"Гражданская ул., 13–15",metro:"м. Садовая / Сенная",hours:"До 00:00",price:"~700–1 300 ₽",palette:"#5F453B",accent:"#E8B86D",tags:["винтовая лестница","двор-колодец","гирлянды"],shortNote:"Питерский двор-колодец в гирляндах, винтовые лестницы, смотровая, маленькие кофейни и бары.",insideHint:"Настоящая петербургская шкатулка: зашёл с улицы в арку, а там гирлянды, лестницы и выбор маленьких мест.",vibe:{food:2,drinks:3,indoor:2,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Бертгольд Центр Гражданская 13 Санкт-Петербург")},{id:"tigerlily",name:"Tiger Lily",category:"Секретное азиатское бистро",address:"Итальянская ул., 19 (внутри «Пассажа»)",metro:"м. Невский / Гостиный двор",hours:"До 23:00",price:"~1 200–1 600 ₽",palette:"#3B4D45",accent:"#E09266",tags:["арочные окна","вход через цветы","чай в термосах"],shortNote:"Тайный вход через цветочную лавку, огромные окна-витражи, много зелени, дим-самы и чай в ретро-термосах.",insideHint:"Заходишь как будто в обычный цветочный магазин, а за дверью высокий светлый зал и вкусная Азия.",vibe:{food:5,drinks:3,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Tiger Lily Итальянская 19 Санкт-Петербург")},{id:"chang",name:"Chang",category:"Тайская кухня и том ям",address:"Большая Конюшенная ул., 9",metro:"м. Невский / Адмиралтейская",hours:"До 23:00",price:"~1 500–1 800 ₽",palette:"#474B3C",accent:"#D8C768",tags:["эталонный том ям","неоновое кольцо","без официоза"],shortNote:"Тайское бистро на Большой Конюшенной: знаменитый том ям, бегущая строка под потолком и расслабленный вечерний ритм.",insideHint:"Если за окном слякоть и минус, миска обжигающего том яма под старинными потолками решает всё.",vibe:{food:5,drinks:3,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Chang Большая Конюшенная 9 Санкт-Петербург")},{id:"slurp",name:"Slurp Ramen Bar",category:"Рамен-бар на Петроградке",address:"Большой пр. П.С., 65",metro:"м. Петроградская",hours:"До 23:00",price:"~800–1 100 ₽",palette:"#3A3646",accent:"#E88A7E",tags:["горячий рамен","каллиграфия","ноль пафоса"],shortNote:"Горячий наваристый рамен, бетон, неон, хип-хоп из колонок и ноль официоза: идеально для декабрьского вечера.",insideHint:"Максимально честный рамен-бар на Петроградке: сели, согрелись бульоном и пошли гулять дальше.",vibe:{food:5,drinks:2,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Slurp Ramen Bar Большой проспект ПС 65 Санкт-Петербург")},{id:"camorra",name:"Camorra Isola Grande",category:"Пицца из печи и сидр",address:"Кожевенная линия, 30 (Брусницын)",metro:"м. Горный институт",hours:"До 23:00",price:"~900–1 300 ₽",palette:"#523035",accent:"#E07D6A",tags:["клетчатые скатерти","пицца из печи","сидр и крафт"],shortNote:"Пиццерия от AF Brew в лофте Брусницын: тёмно-вишнёвый кирпич, клетчатые скатерти, пицца из печи, сидр и крафт.",insideHint:"Красно-белые скатерти, бетонные колонны, пахнет печью и тестом, можно разделить пиццу пополам и вообще не думать про дресс-код.",vibe:{food:5,drinks:5,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Camorra Isola Grande Кожевенная линия 30 Санкт-Петербург")},{id:"hroniki",name:"«Хроники»",category:"Камерный сканди-бар",address:"ул. Некрасова, 26",metro:"м. Чернышевская / Маяковская",hours:"Вс до 01:00",price:"~1 000–1 600 ₽",palette:"#47413D",accent:"#DFB06E",tags:["белый кафель","настойки","свечи и беседы"],shortNote:"Культовый сканди-бар на Некрасова, 26: белый кафель, тёплый свет над полками с настойками, свечи и тихие разговоры.",insideHint:"В воскресенье вечером тут особенно спокойно: приглушённый свет, свечка на столе и никакой клубной суеты.",vibe:{food:3,drinks:5,indoor:5,lively:2},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Бар Хроники Некрасова 26 Санкт-Петербург")},{id:"mkv",name:"«Музыка Кофе и Вина»",category:"Кофе на песке и винил",address:"Невский пр., 60",metro:"м. Гостиный двор",hours:"До 23:00",price:"~1 000–1 700 ₽",palette:"#453949",accent:"#E2A66E",tags:["кофе на песке","сицилийский зал","живое пианино"],shortNote:"Ретро-салон во дворе на Невском: кофе на песке в турке, вино, винил и живая тёплая музыка.",insideHint:"Камерная смесь винтажной гостиной, кофе в турке на горячем песке и ненавязчивого музыкального фона.",vibe:{food:3,drinks:4,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Музыка Кофе и Вина Невский 60 Санкт-Петербург")}];function Tr(i,t){const e=(i.food??3)-t.vibe.food,n=(i.drinks??3)-t.vibe.drinks,s=(i.indoor??3)-t.vibe.indoor,r=(i.lively??3)-t.vibe.lively,a=99-Math.hypot(e,n,s,r)/8*44;return Math.max(55,Math.min(99,Math.round(a)))}function dd(i){const t=[];return t.push(i.food>=4?"С хорошим ужином":i.food<=2?"Налегке, без плотной еды":"С лёгкими закусками"),t.push(i.drinks>=4?"Вино / коктейль / сидр":i.drinks<=2?"Кофе, какао или чай":"Напиток по моменту"),t.push(i.indoor<=2?"Прогулка в зимних огоньках":i.indoor>=4?"Сразу в тёплое место":"Чуть пройтись и в тепло"),t.push(i.lively<=2?"Камерно и потише":i.lively>=4?"Живая музыка и энергия":"Спокойный городской фон"),t}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ma="174",ud=0,Ha=1,hd=2,rc=1,oc=2,Dn=3,zn=0,Ue=1,pn=2,Yn=0,Vi=1,ka=2,Ga=3,Va=4,fd=5,pi=100,pd=101,md=102,gd=103,_d=104,xd=200,vd=201,Md=202,yd=203,So=204,bo=205,Sd=206,bd=207,Ed=208,wd=209,Td=210,Ad=211,Cd=212,Rd=213,Pd=214,Eo=0,wo=1,To=2,Yi=3,Ao=4,Co=5,Ro=6,Po=7,ac=0,Id=1,Ld=2,Zn=0,Dd=1,Ud=2,Nd=3,lc=4,Fd=5,Od=6,Bd=7,cc=300,Zi=301,Ji=302,Io=303,Lo=304,Ar=306,xi=1e3,pe=1001,Do=1002,_n=1003,zd=1004,Os=1005,yn=1006,Br=1007,gi=1008,Hn=1009,dc=1010,uc=1011,vs=1012,ga=1013,vi=1014,Nn=1015,Is=1016,_a=1017,xa=1018,Ki=1020,hc=35902,fc=1021,pc=1022,gn=1023,mc=1024,gc=1025,Wi=1026,ji=1027,_c=1028,va=1029,xc=1030,Ma=1031,ya=1033,ur=33776,hr=33777,fr=33778,pr=33779,Uo=35840,No=35841,Fo=35842,Oo=35843,Bo=36196,zo=37492,Ho=37496,ko=37808,Go=37809,Vo=37810,Wo=37811,Xo=37812,$o=37813,qo=37814,Yo=37815,Zo=37816,Jo=37817,Ko=37818,jo=37819,Qo=37820,ta=37821,mr=36492,ea=36494,na=36495,vc=36283,ia=36284,sa=36285,ra=36286,Hd=3200,kd=3201,Mc=0,Gd=1,Un="",Ge="srgb",Qi="srgb-linear",_r="linear",ue="srgb",wi=7680,Wa=519,Vd=512,Wd=513,Xd=514,yc=515,$d=516,qd=517,Yd=518,Zd=519,Xa=35044,$a="300 es",Fn=2e3,xr=2001;class is{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qa=1234567;const ps=Math.PI/180,Ms=180/Math.PI;function Si(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Sa(i,t){return(i%t+t)%t}function Jd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kd(i,t,e){return i!==t?(e-i)/(t-i):0}function ms(i,t,e){return(1-e)*i+e*t}function jd(i,t,e,n){return ms(i,t,1-Math.exp(-e*n))}function Qd(i,t=1){return t-Math.abs(Sa(i,t*2)-t)}function tu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function eu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function nu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function iu(i,t){return i+Math.random()*(t-i)}function su(i){return i*(.5-Math.random())}function ru(i){i!==void 0&&(qa=i);let t=qa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ou(i){return i*ps}function au(i){return i*Ms}function lu(i){return(i&i-1)===0&&i!==0}function cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),d=o((t+n)/2),u=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*d,l*u,l*h,a*c);break;case"YZY":i.set(l*h,a*d,l*u,a*c);break;case"ZXZ":i.set(l*u,l*h,a*d,a*c);break;case"XZX":i.set(a*d,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*d,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hu={DEG2RAD:ps,RAD2DEG:Ms,generateUUID:Si,clamp:Yt,euclideanModulo:Sa,mapLinear:Jd,inverseLerp:Kd,lerp:ms,damp:jd,pingpong:Qd,smoothstep:tu,smootherstep:eu,randInt:nu,randFloat:iu,randFloatSpread:su,seededRandom:ru,degToRad:ou,radToDeg:au,isPowerOfTwo:lu,ceilPowerOfTwo:cu,floorPowerOfTwo:du,setQuaternionFromProperEuler:uu,normalize:Oe,denormalize:Hi};class B{constructor(t=0,e=0){B.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,s,r,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],v=s[4],x=s[7],P=s[2],C=s[5],R=s[8];return r[0]=o*_+a*M+l*P,r[3]=o*m+a*v+l*C,r[6]=o*p+a*x+l*R,r[1]=c*_+d*M+u*P,r[4]=c*m+d*v+u*C,r[7]=c*p+d*x+u*R,r[2]=h*_+f*M+g*P,r[5]=h*m+f*v+g*C,r[8]=h*p+f*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=d*o-a*c,h=a*l-d*r,f=c*r-o*l,g=e*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-d*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(d*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(zr.makeScale(t,e)),this}rotate(t){return this.premultiply(zr.makeRotation(-t)),this}translate(t,e){return this.premultiply(zr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Wt;function Sc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fu(){const i=vr("canvas");return i.style.display="block",i}const Ya={};function ui(i){i in Ya||(Ya[i]=!0,console.warn(i))}function pu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Za=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ja=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _u(){const i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?_r:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:Za,fromXYZ:Ja,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Za,fromXYZ:Ja,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}const oe=_u();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ti;class xu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ti===void 0&&(Ti=vr("canvas")),Ti.width=t.width,Ti.height=t.height;const n=Ti.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ti}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let vu=0;class ba{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hr(s[o].image)):r.push(Hr(s[o]))}else r=Hr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Hr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mu=0;class He extends is{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=pe,s=pe,r=yn,o=gi,a=gn,l=Hn,c=He.DEFAULT_ANISOTROPY,d=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Si(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case pe:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case pe:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=cc;He.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(f+1)/2,P=(p+1)/2,C=(d+h)/4,R=(u+_)/4,D=(g+m)/4;return v>x&&v>P?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=C/n,r=R/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=C/s,r=D/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(h-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yu extends is{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ba(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends yu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bc extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=pe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Su extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=pe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ls{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3];const h=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==h||c!==f||d!==g){let m=1-a;const p=l*h+c*f+d*g+u*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const P=Math.sqrt(v),C=Math.atan2(P,p*M);m=Math.sin(m*C)/P,a=Math.sin(a*C)/P}const x=a*M;if(l=l*m+h*x,c=c*m+f*x,d=d*m+g*x,u=u*m+_*x,m===1-a){const P=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=P,c*=P,d*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+d*u+l*f-c*h,t[e+1]=l*g+d*h+c*u-a*f,t[e+2]=c*g+d*f+a*h-l*u,t[e+3]=d*g-a*u-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),u=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-e)*d)/c,h=Math.sin(e*d)/c;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ka.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ka.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*d,this.y=n+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kr.copy(this).projectOnVector(t),this.sub(kr)}reflect(t){return this.sub(kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kr=new L,Ka=new Ls;class Ds{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,un):un.fromBufferAttribute(r,o),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),zs.subVectors(this.max,as),Ai.subVectors(t.a,as),Ci.subVectors(t.b,as),Ri.subVectors(t.c,as),kn.subVectors(Ci,Ai),Gn.subVectors(Ri,Ci),si.subVectors(Ai,Ri);let e=[0,-kn.z,kn.y,0,-Gn.z,Gn.y,0,-si.z,si.y,kn.z,0,-kn.x,Gn.z,0,-Gn.x,si.z,0,-si.x,-kn.y,kn.x,0,-Gn.y,Gn.x,0,-si.y,si.x,0];return!Gr(e,Ai,Ci,Ri,zs)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,Ai,Ci,Ri,zs))?!1:(Hs.crossVectors(kn,Gn),e=[Hs.x,Hs.y,Hs.z],Gr(e,Ai,Ci,Ri,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Cn=[new L,new L,new L,new L,new L,new L,new L,new L],un=new L,Bs=new Ds,Ai=new L,Ci=new L,Ri=new L,kn=new L,Gn=new L,si=new L,as=new L,zs=new L,Hs=new L,ri=new L;function Gr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ri.fromArray(i,r);const a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),d=n.dot(ri);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const bu=new Ds,ls=new L,Vr=new L;class Cr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):bu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);const e=ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(Vr)),this.expandByPoint(ls.copy(t.center).sub(Vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new L,Wr=new L,ks=new L,Vn=new L,Xr=new L,Gs=new L,$r=new L;class Ec{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wr.copy(t).add(e).multiplyScalar(.5),ks.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Wr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ks),a=Vn.dot(this.direction),l=-Vn.dot(ks),c=Vn.lengthSq(),d=Math.abs(1-o*o);let u,h,f,g;if(d>0)if(u=o*l-a,h=o*a-l,g=r*d,u>=0)if(h>=-g)if(h<=g){const _=1/d;u*=_,h*=_,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wr).addScaledVector(ks,h),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){Xr.subVectors(e,t),Gs.subVectors(n,t),$r.crossVectors(Xr,Gs);let o=this.direction.dot($r),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(Gs.crossVectors(Vn,Gs));if(l<0)return null;const c=a*this.direction.dot(Xr.cross(Vn));if(c<0||l+c>o)return null;const d=-a*Vn.dot($r);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,r,o,a,l,c,d,u,h,f,g,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,u,h,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,d,u,h,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),o=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=o*d,f=o*u,g=a*d,_=a*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*d,f=l*u,g=c*d,_=c*u;e[0]=h+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*d,e[9]=-a,e[2]=f*a-g,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*d,f=l*u,g=c*d,_=c*u;e[0]=h-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*d,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*d,f=o*u,g=a*d,_=a*u;e[0]=l*d,e[4]=g*c-f,e[8]=h*c+_,e[1]=l*u,e[5]=_*c+h,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-h*u,e[8]=g*u+f,e[1]=u,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*u+g,e[10]=h-_*u}else if(t.order==="XZY"){const h=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+_,e[5]=o*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eu,t,wu)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Wn.crossVectors(n,qe),Wn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Wn.crossVectors(n,qe)),Wn.normalize(),Vs.crossVectors(qe,Wn),s[0]=Wn.x,s[4]=Vs.x,s[8]=qe.x,s[1]=Wn.y,s[5]=Vs.y,s[9]=qe.y,s[2]=Wn.z,s[6]=Vs.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],v=n[7],x=n[11],P=n[15],C=s[0],R=s[4],D=s[8],w=s[12],y=s[1],I=s[5],V=s[9],z=s[13],Y=s[2],q=s[6],X=s[10],$=s[14],G=s[3],at=s[7],ft=s[11],yt=s[15];return r[0]=o*C+a*y+l*Y+c*G,r[4]=o*R+a*I+l*q+c*at,r[8]=o*D+a*V+l*X+c*ft,r[12]=o*w+a*z+l*$+c*yt,r[1]=d*C+u*y+h*Y+f*G,r[5]=d*R+u*I+h*q+f*at,r[9]=d*D+u*V+h*X+f*ft,r[13]=d*w+u*z+h*$+f*yt,r[2]=g*C+_*y+m*Y+p*G,r[6]=g*R+_*I+m*q+p*at,r[10]=g*D+_*V+m*X+p*ft,r[14]=g*w+_*z+m*$+p*yt,r[3]=M*C+v*y+x*Y+P*G,r[7]=M*R+v*I+x*q+P*at,r[11]=M*D+v*V+x*X+P*ft,r[15]=M*w+v*z+x*$+P*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*h+n*c*h+s*a*f-n*l*f)+_*(+e*l*f-e*c*h+r*o*h-s*o*f+s*c*d-r*l*d)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*d-n*c*d)+p*(-s*a*d-e*l*u+e*a*h+s*o*u-n*o*h+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*c-_*h*c+_*l*f-a*m*f-u*l*p+a*h*p,v=g*h*c-d*m*c-g*l*f+o*m*f+d*l*p-o*h*p,x=d*_*c-g*u*c+g*a*f-o*_*f-d*a*p+o*u*p,P=g*u*l-d*_*l-g*a*h+o*_*h+d*a*m-o*u*m,C=e*M+n*v+s*x+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=M*R,t[1]=(_*h*r-u*m*r-_*s*f+n*m*f+u*s*p-n*h*p)*R,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(u*l*r-a*h*r-u*s*c+n*h*c+a*s*f-n*l*f)*R,t[4]=v*R,t[5]=(d*m*r-g*h*r+g*s*f-e*m*f-d*s*p+e*h*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*h*r-d*l*r+d*s*c-e*h*c-o*s*f+e*l*f)*R,t[8]=x*R,t[9]=(g*u*r-d*_*r-g*n*f+e*_*f+d*n*p-e*u*p)*R,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*R,t[11]=(d*a*r-o*u*r-d*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=P*R,t[13]=(d*_*s-g*u*s+g*n*h-e*_*h-d*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-d*a*s+d*n*l-e*u*l-o*n*h+e*a*h)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,u=a+a,h=r*c,f=r*d,g=r*u,_=o*d,m=o*u,p=a*u,M=l*c,v=l*d,x=l*u,P=n.x,C=n.y,R=n.z;return s[0]=(1-(_+p))*P,s[1]=(f+x)*P,s[2]=(g-v)*P,s[3]=0,s[4]=(f-x)*C,s[5]=(1-(h+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+v)*R,s[9]=(m-M)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Pi.set(s[0],s[1],s[2]).length();const o=Pi.set(s[4],s[5],s[6]).length(),a=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);const c=1/r,d=1/o,u=1/a;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=d,hn.elements[5]*=d,hn.elements[6]*=d,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Fn){const l=this.elements,c=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s);let f,g;if(a===Fn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===xr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fn){const l=this.elements,c=1/(e-t),d=1/(n-s),u=1/(o-r),h=(e+t)*c,f=(n+s)*d;let g,_;if(a===Fn)g=(o+r)*u,_=-2*u;else if(a===xr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Pi=new L,hn=new me,Eu=new L(0,0,0),wu=new L(1,1,1),Wn=new L,Vs=new L,qe=new L,ja=new me,Qa=new Ls;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ja.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ja,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qa.setFromEuler(this),this.setFromQuaternion(Qa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class wc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tu=0;const tl=new L,Ii=new Ls,Pn=new me,Ws=new L,cs=new L,Au=new L,Cu=new Ls,el=new L(1,0,0),nl=new L(0,1,0),il=new L(0,0,1),sl={type:"added"},Ru={type:"removed"},Li={type:"childadded",child:null},qr={type:"childremoved",child:null};class Ce extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new L,e=new En,n=new Ls,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Wt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(el,t)}rotateY(t){return this.rotateOnAxis(nl,t)}rotateZ(t){return this.rotateOnAxis(il,t)}translateOnAxis(t,e){return tl.copy(t).applyQuaternion(this.quaternion),this.position.add(tl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(el,t)}translateY(t){return this.translateOnAxis(nl,t)}translateZ(t){return this.translateOnAxis(il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(cs,Ws,this.up):Pn.lookAt(Ws,cs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Ii.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sl),Li.child=t,this.dispatchEvent(Li),Li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ru),qr.child=t,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sl),Li.child=t,this.dispatchEvent(Li),Li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,Au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Cu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),u=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new L(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new L,In=new L,Yr=new L,Ln=new L,Di=new L,Ui=new L,rl=new L,Zr=new L,Jr=new L,Kr=new L,jr=new he,Qr=new he,to=new he;class mn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),In.subVectors(n,e),Yr.subVectors(t,e);const o=fn.dot(fn),a=fn.dot(In),l=fn.dot(Yr),c=In.dot(In),d=In.dot(Yr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(c*l-a*d)*h,g=(o*d-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return jr.setScalar(0),Qr.setScalar(0),to.setScalar(0),jr.fromBufferAttribute(t,e),Qr.fromBufferAttribute(t,n),to.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jr,r.x),o.addScaledVector(Qr,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),In.subVectors(t,e),fn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),fn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Di.subVectors(s,n),Ui.subVectors(r,n),Zr.subVectors(t,n);const l=Di.dot(Zr),c=Ui.dot(Zr);if(l<=0&&c<=0)return e.copy(n);Jr.subVectors(t,s);const d=Di.dot(Jr),u=Ui.dot(Jr);if(d>=0&&u<=d)return e.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Di,o);Kr.subVectors(t,r);const f=Di.dot(Kr),g=Ui.dot(Kr);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ui,a);const m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return rl.subVectors(r,s),a=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(rl,a);const p=1/(m+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(Di,o).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Sa(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=eo(o,r,t+1/3),this.g=eo(o,r,t),this.b=eo(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return oe.fromWorkingColorSpace(De.copy(this),t),Math.round(Yt(De.r*255,0,255))*65536+Math.round(Yt(De.g*255,0,255))*256+Math.round(Yt(De.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(De.copy(this),e);const n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Ge){oe.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,s=De.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Xs);const n=ms(Xn.h,Xs.h,e),s=ms(Xn.s,Xs.s,e),r=ms(Xn.l,Xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new ee;ee.NAMES=Tc;let Pu=0;class ss extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Vi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=bo,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==So&&(n.blendSrc=this.blendSrc),this.blendDst!==bo&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wn extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new L,$s=new B;let Iu=0;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xa,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$s.fromBufferAttribute(this,e),$s.applyMatrix3(t),this.setXY(e,$s.x,$s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xa&&(t.usage=this.usage),t}}class Ac extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cc extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Lu=0;const Ke=new me,no=new Ce,Ni=new L,Ye=new Ds,ds=new Ds,Ae=new L;class Re extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sc(t)?Cc:Ac)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return no.lookAt(t),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(Ye.min,ds.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,ds.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(ds.min),Ye.expandByPoint(ds.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Ae.fromBufferAttribute(a,c),l&&(Ni.fromBufferAttribute(t,c),Ae.add(Ni)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new L,l[D]=new L;const c=new L,d=new L,u=new L,h=new B,f=new B,g=new B,_=new L,m=new L;function p(D,w,y){c.fromBufferAttribute(n,D),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),h.fromBufferAttribute(r,D),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),d.sub(c),u.sub(c),f.sub(h),g.sub(h);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(I),a[D].add(_),a[w].add(_),a[y].add(_),l[D].add(m),l[w].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,w=M.length;D<w;++D){const y=M[D],I=y.start,V=y.count;for(let z=I,Y=I+V;z<Y;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const v=new L,x=new L,P=new L,C=new L;function R(D){P.fromBufferAttribute(s,D),C.copy(P);const w=a[D];v.copy(w),v.sub(P.multiplyScalar(P.dot(w))).normalize(),x.crossVectors(C,w);const I=x.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,I)}for(let D=0,w=M.length;D<w;++D){const y=M[D],I=y.start,V=y.count;for(let z=I,Y=I+V;z<Y;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,d=new L,u=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let p=0;p<d;p++)h[g++]=c[f++]}return new en(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ol=new me,oi=new Ec,qs=new Cr,al=new L,Ys=new L,Zs=new L,Js=new L,io=new L,Ks=new L,ll=new L,js=new L;class te extends Ce{constructor(t=new Re,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ks.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],u=r[l];d!==0&&(io.fromBufferAttribute(u,t),o?Ks.addScaledVector(io,d):Ks.addScaledVector(io.sub(e),d))}e.add(Ks)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(qs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(qs,al)===null||oi.origin.distanceToSquared(al)>(t.far-t.near)**2))&&(ol.copy(r).invert(),oi.copy(t.ray).applyMatrix4(ol),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,P=v;x<P;x+=3){const C=a.getX(x),R=a.getX(x+1),D=a.getX(x+2);s=Qs(this,p,t,n,c,d,u,C,R,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Qs(this,o,t,n,c,d,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,P=v;x<P;x+=3){const C=x,R=x+1,D=x+2;s=Qs(this,p,t,n,c,d,u,C,R,D),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,v=m+1,x=m+2;s=Qs(this,o,t,n,c,d,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Du(i,t,e,n,s,r,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zn,a),l===null)return null;js.copy(a),js.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(js);return c<e.near||c>e.far?null:{distance:c,point:js.clone(),object:i}}function Qs(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Ys),i.getVertexPosition(l,Zs),i.getVertexPosition(c,Js);const d=Du(i,t,e,n,Ys,Zs,Js,ll);if(d){const u=new L;mn.getBarycoord(ll,Ys,Zs,Js,u),s&&(d.uv=mn.getInterpolatedAttribute(s,a,l,c,u,new B)),r&&(d.uv1=mn.getInterpolatedAttribute(r,a,l,c,u,new B)),o&&(d.normal=mn.getInterpolatedAttribute(o,a,l,c,u,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new L,materialIndex:0};mn.getNormal(Ys,Zs,Js,h.normal),d.face=h,d.barycoord=u}return d}class We extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(u,2));function g(_,m,p,M,v,x,P,C,R,D,w){const y=x/R,I=P/D,V=x/2,z=P/2,Y=C/2,q=R+1,X=D+1;let $=0,G=0;const at=new L;for(let ft=0;ft<X;ft++){const yt=ft*I-z;for(let Ot=0;Ot<q;Ot++){const Zt=Ot*y-V;at[_]=Zt*M,at[m]=yt*v,at[p]=Y,c.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[p]=C>0?1:-1,d.push(at.x,at.y,at.z),u.push(Ot/R),u.push(1-ft/D),$+=1}}for(let ft=0;ft<D;ft++)for(let yt=0;yt<R;yt++){const Ot=h+yt+q*ft,Zt=h+yt+q*(ft+1),J=h+(yt+1)+q*(ft+1),ct=h+(yt+1)+q*ft;l.push(Ot,Zt,ct),l.push(Zt,J,ct),G+=6}a.addGroup(f,G,w),f+=G,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ts(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=ts(i[e]);for(const s in n)t[s]=n[s]}return t}function Uu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Nu={clone:ts,merge:Be};var Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=Ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=Uu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pc extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new L,cl=new B,dl=new B;class Qe extends Pc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,cl,dl),e.subVectors(dl,cl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Fi=-90,Oi=1;class Bu extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qe(Fi,Oi,t,e);s.layers=this.layers,this.add(s);const r=new Qe(Fi,Oi,t,e);r.layers=this.layers,this.add(r);const o=new Qe(Fi,Oi,t,e);o.layers=this.layers,this.add(o);const a=new Qe(Fi,Oi,t,e);a.layers=this.layers,this.add(a);const l=new Qe(Fi,Oi,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Fi,Oi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ic extends He{constructor(t,e,n,s,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Zi,super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class zu extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ic(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Yn});r.uniforms.tEquirect.value=e;const o=new te(s,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=yn),new Bu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Rt extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hu={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hu)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Lc extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ro=new L,ku=new L,Gu=new Wt;class hi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ro.subVectors(n,e).cross(ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Gu.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Cr,tr=new L;class Ea{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],u=s[6],h=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],M=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,h-c,m-f,x-p).normalize(),n[1].setComponents(l+r,h+c,m+f,x+p).normalize(),n[2].setComponents(l+o,h+d,m+g,x+M).normalize(),n[3].setComponents(l-o,h-d,m-g,x-M).normalize(),n[4].setComponents(l-a,h-u,m-_,x-v).normalize(),e===Fn)n[5].setComponents(l+a,h+u,m+_,x+v).normalize();else if(e===xr)n[5].setComponents(a,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(tr.x=s.normal.x>0?t.max.x:t.min.x,tr.y=s.normal.y>0?t.max.y:t.min.y,tr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dc extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ul=new me,oa=new Ec,er=new Cr,nr=new L;class Vu extends Ce{constructor(t=new Re,e=new Dc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(s),er.radius+=r,t.ray.intersectsSphere(er)===!1)return;ul.copy(s).invert(),oa.copy(t.ray).applyMatrix4(ul);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,_=f;g<_;g++){const m=c.getX(g);nr.fromBufferAttribute(u,m),hl(nr,m,l,s,t,e,this)}}else{const h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,_=f;g<_;g++)nr.fromBufferAttribute(u,g),hl(nr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function hl(i,t,e,n,s,r,o){const a=oa.distanceSqToPoint(i);if(a<e){const l=new L;oa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Uc extends He{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nc extends He{constructor(t,e,n,s,r,o,a,l,c,d=Wi){if(d!==Wi&&d!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Wi&&(n=vi),n===void 0&&d===ji&&(n=Ki),super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ba(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],h=n[s+1]-d,f=(o-d)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new B:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,l=new me;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Yt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class wa extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new B){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wu extends wa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ta(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,u){let h=(o-r)/c-(a-r)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,f*=d,s(o,a,h,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ir=new L,oo=new Ta,ao=new Ta,lo=new Ta;class ys extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(ir.subVectors(s[0],s[1]).add(s[0]),c=ir);const u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(ir.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ir),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),oo.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,_,m),ao.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,_,m),lo.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(oo.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),ao.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),lo.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(oo.calc(l),ao.calc(l),lo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Xu(i,t){const e=1-i;return e*e*t}function $u(i,t){return 2*(1-i)*i*t}function qu(i,t){return i*i*t}function gs(i,t,e,n){return Xu(i,t)+$u(i,e)+qu(i,n)}function Yu(i,t){const e=1-i;return e*e*e*t}function Zu(i,t){const e=1-i;return 3*e*e*i*t}function Ju(i,t){return 3*(1-i)*i*i*t}function Ku(i,t){return i*i*i*t}function _s(i,t,e,n,s){return Yu(i,t)+Zu(i,e)+Ju(i,n)+Ku(i,s)}class Fc extends Tn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_s(t,s.x,r.x,o.x,a.x),_s(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ju extends Tn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_s(t,s.x,r.x,o.x,a.x),_s(t,s.y,r.y,o.y,a.y),_s(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Oc extends Tn{constructor(t=new B,e=new B){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends Tn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bc extends Tn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(gs(t,s.x,r.x,o.x),gs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zc extends Tn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(gs(t,s.x,r.x,o.x),gs(t,s.y,r.y,o.y),gs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hc extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new B){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(fl(a,l.x,c.x,d.x,u.x),fl(a,l.y,c.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this}}var Mr=Object.freeze({__proto__:null,ArcCurve:Wu,CatmullRomCurve3:ys,CubicBezierCurve:Fc,CubicBezierCurve3:ju,EllipseCurve:wa,LineCurve:Oc,LineCurve3:Qu,QuadraticBezierCurve:Bc,QuadraticBezierCurve3:zc,SplineCurve:Hc});class th extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Mr[s.type]().fromJSON(s))}return this}}class aa extends th{constructor(t){super(),this.type="Path",this.currentPoint=new B,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Oc(this.currentPoint.clone(),new B(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Bc(this.currentPoint.clone(),new B(t,e),new B(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Fc(this.currentPoint.clone(),new B(t,e),new B(n,s),new B(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Hc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new wa(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ze extends Re{constructor(t=[new B(0,-.5),new B(.5,0),new B(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Yt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/e,u=new L,h=new B,f=new L,g=new L,_=new L;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){const v=n+M*d*s,x=Math.sin(v),P=Math.cos(v);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*x,u.y=t[C].y,u.z=t[C].x*P,o.push(u.x,u.y,u.z),h.x=M/e,h.y=C/(t.length-1),a.push(h.x,h.y);const R=l[3*C+0]*x,D=l[3*C+1],w=l[3*C+0]*P;c.push(R,D,w)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const x=v+M*t.length,P=x,C=x+t.length,R=x+t.length+1,D=x+1;r.push(P,C,D),r.push(R,D,C)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.points,t.segments,t.phiStart,t.phiLength)}}class $i extends ze{constructor(t=1,e=1,n=4,s=8){const r=new aa;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new $i(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ss extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,d=new B;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/t+1)/2,d.y=(o[h+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class et extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function M(){const x=new L,P=new L;let C=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const w=[],y=D/r,I=y*(e-t)+t;for(let V=0;V<=s;V++){const z=V/s,Y=z*l+a,q=Math.sin(Y),X=Math.cos(Y);P.x=I*q,P.y=-y*n+m,P.z=I*X,u.push(P.x,P.y,P.z),x.set(q,R,X).normalize(),h.push(x.x,x.y,x.z),f.push(z,1-y),w.push(g++)}_.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){const y=_[w][D],I=_[w+1][D],V=_[w+1][D+1],z=_[w][D+1];(t>0||w!==0)&&(d.push(y,I,z),C+=3),(e>0||w!==r-1)&&(d.push(I,V,z),C+=3)}c.addGroup(p,C,0),p+=C}function v(x){const P=g,C=new B,R=new L;let D=0;const w=x===!0?t:e,y=x===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*y,0),h.push(0,y,0),f.push(.5,.5),g++;const I=g;for(let V=0;V<=s;V++){const Y=V/s*l+a,q=Math.cos(Y),X=Math.sin(Y);R.x=w*X,R.y=m*y,R.z=w*q,u.push(R.x,R.y,R.z),h.push(0,y,0),C.x=q*.5+.5,C.y=X*.5*y+.5,f.push(C.x,C.y),g++}for(let V=0;V<s;V++){const z=P+V,Y=I+V;x===!0?d.push(Y,Y+1,z):d.push(Y+1,Y,z),D+=3}c.addGroup(p,D,x===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new et(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mn extends et{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Mn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Aa extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new L,x=new L,P=new L;for(let C=0;C<e.length;C+=3)f(e[C+0],v),f(e[C+1],x),f(e[C+2],P),l(v,x,P,M)}function l(M,v,x,P){const C=P+1,R=[];for(let D=0;D<=C;D++){R[D]=[];const w=M.clone().lerp(x,D/C),y=v.clone().lerp(x,D/C),I=C-D;for(let V=0;V<=I;V++)V===0&&D===C?R[D][V]=w:R[D][V]=w.clone().lerp(y,V/I)}for(let D=0;D<C;D++)for(let w=0;w<2*(C-D)-1;w++){const y=Math.floor(w/2);w%2===0?(h(R[D][y+1]),h(R[D+1][y]),h(R[D][y])):(h(R[D][y+1]),h(R[D+1][y+1]),h(R[D+1][y]))}}function c(M){const v=new L;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function d(){const M=new L;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const x=m(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;o.push(x,1-P)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const v=o[M+0],x=o[M+2],P=o[M+4],C=Math.max(v,x,P),R=Math.min(v,x,P);C>.9&&R<.1&&(v<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,v){const x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const M=new L,v=new L,x=new L,P=new L,C=new B,R=new B,D=new B;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),C.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),D.set(o[y+4],o[y+5]),P.copy(M).add(v).add(x).divideScalar(3);const I=m(P);_(C,y+0,M,I),_(R,y+2,v,I),_(D,y+4,x,I)}}function _(M,v,x,P){P<0&&M.x===1&&(o[v]=M.x-1),x.x===0&&x.z===0&&(o[v]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.vertices,t.indices,t.radius,t.details)}}class Rr extends aa{constructor(t){super(t),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}}class eh{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=kc(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,d,u,h,f,g;if(s&&(o=oh(t,e,o,n)),t.length>80*n){l=d=t[0],c=u=t[1];for(let _=n;_<r;_+=n)h=t[_],f=t[_+1],h<l&&(l=h),f<c&&(c=f),h>d&&(d=h),f>u&&(u=f);g=Math.max(d-l,u-c),g=g!==0?32767/g:0}return bs(o,a,n,l,c,g,0),a}}function kc(i,t,e,n,s){let r,o;if(s===_h(i,t,e,n)>0)for(r=t;r<e;r+=n)o=pl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=pl(r,i[r],i[r+1],o);return o&&Pr(o,o.next)&&(ws(o),o=o.next),o}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||_e(e.prev,e,e.next)===0)){if(ws(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&uh(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?ih(i,n,s,r):nh(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ws(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sh(yi(i),t,e),bs(i,t,e,n,s,r,2)):o===2&&rh(i,t,e,n,s,r):bs(yi(i),t,e,n,s,r,1);break}}}function nh(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,d=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&ki(s,a,r,l,o,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ih(i,t,e,n){const s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,d=s.y,u=r.y,h=o.y,f=a<l?a<c?a:c:l<c?l:c,g=d<u?d<h?d:h:u<h?u:h,_=a>l?a>c?a:c:l>c?l:c,m=d>u?d>h?d:h:u>h?u:h,p=la(f,g,t,e,n),M=la(_,m,t,e,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ki(a,d,l,u,c,h,v.x,v.y)&&_e(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ki(a,d,l,u,c,h,x.x,x.y)&&_e(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ki(a,d,l,u,c,h,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ki(a,d,l,u,c,h,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function sh(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Pr(s,r)&&Gc(s,n,n.next,r)&&Es(s,r)&&Es(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ws(n),ws(n.next),n=i=r),n=n.next}while(n!==i);return yi(n)}function rh(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ph(o,a)){let l=Vc(o,a);o=yi(o,o.next),l=yi(l,l.next),bs(o,t,e,n,s,r,0),bs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function oh(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=kc(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(fh(c));for(s.sort(ah),r=0;r<s.length;r++)e=lh(s[r],e);return e}function ah(i,t){return i.x-t.x}function lh(i,t){const e=ch(i,t);if(!e)return t;const n=Vc(e,i);return yi(n,n.next),yi(e,e.next)}function ch(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let d=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ki(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Es(e,i)&&(u<d||u===d&&(e.x>s.x||e.x===s.x&&dh(s,e)))&&(s=e,d=u)),e=e.next;while(e!==a);return s}function dh(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function uh(i,t,e,n){let s=i;do s.z===0&&(s.z=la(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hh(s)}function hh(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function la(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fh(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ki(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ph(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mh(i,t)&&(Es(i,t)&&Es(t,i)&&gh(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Pr(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function Gc(i,t,e,n){const s=rr(_e(i,t,e)),r=rr(_e(i,t,n)),o=rr(_e(e,n,i)),a=rr(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&sr(i,e,t)||r===0&&sr(i,n,t)||o===0&&sr(e,i,n)||a===0&&sr(e,t,n))}function sr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function rr(i){return i>0?1:i<0?-1:0}function mh(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Es(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function gh(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vc(i,t){const e=new ca(i.i,i.x,i.y),n=new ca(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pl(i,t,e,n){const s=new ca(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ca(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _h(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Jn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Jn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ml(t),gl(n,t);let o=t.length;e.forEach(ml);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,gl(n,e[l]);const a=eh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ml(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class yr extends Re{constructor(t=new Rr([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:xh;let v,x=!1,P,C,R,D;p&&(v=p.getSpacedPoints(d),x=!0,h=!1,P=p.computeFrenetFrames(d,!1),C=new L,R=new L,D=new L),h||(m=0,f=0,g=0,_=0);const w=a.extractPoints(c);let y=w.shape;const I=w.holes;if(!Jn.isClockWise(y)){y=y.reverse();for(let st=0,nt=I.length;st<nt;st++){const A=I[st];Jn.isClockWise(A)&&(I[st]=A.reverse())}}const z=Jn.triangulateShape(y,I),Y=y;for(let st=0,nt=I.length;st<nt;st++){const A=I[st];y=y.concat(A)}function q(st,nt,A){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(nt,A)}const X=y.length,$=z.length;function G(st,nt,A){let It,rt,St;const ut=st.x-nt.x,Bt=st.y-nt.y,xt=A.x-st.x,T=A.y-st.y,S=ut*ut+Bt*Bt,H=ut*T-Bt*xt;if(Math.abs(H)>Number.EPSILON){const j=Math.sqrt(S),it=Math.sqrt(xt*xt+T*T),Q=nt.x-Bt/j,Dt=nt.y+ut/j,mt=A.x-T/it,Et=A.y+xt/it,Kt=((mt-Q)*T-(Et-Dt)*xt)/(ut*T-Bt*xt);It=Q+ut*Kt-st.x,rt=Dt+Bt*Kt-st.y;const lt=It*It+rt*rt;if(lt<=2)return new B(It,rt);St=Math.sqrt(lt/2)}else{let j=!1;ut>Number.EPSILON?xt>Number.EPSILON&&(j=!0):ut<-Number.EPSILON?xt<-Number.EPSILON&&(j=!0):Math.sign(Bt)===Math.sign(T)&&(j=!0),j?(It=-Bt,rt=ut,St=Math.sqrt(S)):(It=ut,rt=Bt,St=Math.sqrt(S/2))}return new B(It/St,rt/St)}const at=[];for(let st=0,nt=Y.length,A=nt-1,It=st+1;st<nt;st++,A++,It++)A===nt&&(A=0),It===nt&&(It=0),at[st]=G(Y[st],Y[A],Y[It]);const ft=[];let yt,Ot=at.concat();for(let st=0,nt=I.length;st<nt;st++){const A=I[st];yt=[];for(let It=0,rt=A.length,St=rt-1,ut=It+1;It<rt;It++,St++,ut++)St===rt&&(St=0),ut===rt&&(ut=0),yt[It]=G(A[It],A[St],A[ut]);ft.push(yt),Ot=Ot.concat(yt)}for(let st=0;st<m;st++){const nt=st/m,A=f*Math.cos(nt*Math.PI/2),It=g*Math.sin(nt*Math.PI/2)+_;for(let rt=0,St=Y.length;rt<St;rt++){const ut=q(Y[rt],at[rt],It);dt(ut.x,ut.y,-A)}for(let rt=0,St=I.length;rt<St;rt++){const ut=I[rt];yt=ft[rt];for(let Bt=0,xt=ut.length;Bt<xt;Bt++){const T=q(ut[Bt],yt[Bt],It);dt(T.x,T.y,-A)}}}const Zt=g+_;for(let st=0;st<X;st++){const nt=h?q(y[st],Ot[st],Zt):y[st];x?(R.copy(P.normals[0]).multiplyScalar(nt.x),C.copy(P.binormals[0]).multiplyScalar(nt.y),D.copy(v[0]).add(R).add(C),dt(D.x,D.y,D.z)):dt(nt.x,nt.y,0)}for(let st=1;st<=d;st++)for(let nt=0;nt<X;nt++){const A=h?q(y[nt],Ot[nt],Zt):y[nt];x?(R.copy(P.normals[st]).multiplyScalar(A.x),C.copy(P.binormals[st]).multiplyScalar(A.y),D.copy(v[st]).add(R).add(C),dt(D.x,D.y,D.z)):dt(A.x,A.y,u/d*st)}for(let st=m-1;st>=0;st--){const nt=st/m,A=f*Math.cos(nt*Math.PI/2),It=g*Math.sin(nt*Math.PI/2)+_;for(let rt=0,St=Y.length;rt<St;rt++){const ut=q(Y[rt],at[rt],It);dt(ut.x,ut.y,u+A)}for(let rt=0,St=I.length;rt<St;rt++){const ut=I[rt];yt=ft[rt];for(let Bt=0,xt=ut.length;Bt<xt;Bt++){const T=q(ut[Bt],yt[Bt],It);x?dt(T.x,T.y+v[d-1].y,v[d-1].x+A):dt(T.x,T.y,u+A)}}}J(),ct();function J(){const st=s.length/3;if(h){let nt=0,A=X*nt;for(let It=0;It<$;It++){const rt=z[It];Ut(rt[2]+A,rt[1]+A,rt[0]+A)}nt=d+m*2,A=X*nt;for(let It=0;It<$;It++){const rt=z[It];Ut(rt[0]+A,rt[1]+A,rt[2]+A)}}else{for(let nt=0;nt<$;nt++){const A=z[nt];Ut(A[2],A[1],A[0])}for(let nt=0;nt<$;nt++){const A=z[nt];Ut(A[0]+X*d,A[1]+X*d,A[2]+X*d)}}n.addGroup(st,s.length/3-st,0)}function ct(){const st=s.length/3;let nt=0;bt(Y,nt),nt+=Y.length;for(let A=0,It=I.length;A<It;A++){const rt=I[A];bt(rt,nt),nt+=rt.length}n.addGroup(st,s.length/3-st,1)}function bt(st,nt){let A=st.length;for(;--A>=0;){const It=A;let rt=A-1;rt<0&&(rt=st.length-1);for(let St=0,ut=d+m*2;St<ut;St++){const Bt=X*St,xt=X*(St+1),T=nt+It+Bt,S=nt+rt+Bt,H=nt+rt+xt,j=nt+It+xt;jt(T,S,H,j)}}}function dt(st,nt,A){l.push(st),l.push(nt),l.push(A)}function Ut(st,nt,A){Lt(st),Lt(nt),Lt(A);const It=s.length/3,rt=M.generateTopUV(n,s,It-3,It-2,It-1);Jt(rt[0]),Jt(rt[1]),Jt(rt[2])}function jt(st,nt,A,It){Lt(st),Lt(nt),Lt(It),Lt(nt),Lt(A),Lt(It);const rt=s.length/3,St=M.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Jt(St[0]),Jt(St[1]),Jt(St[3]),Jt(St[1]),Jt(St[2]),Jt(St[3])}function Lt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Jt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vh(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mr[s.type]().fromJSON(s)),new yr(n,t.options)}}const xh={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new B(r,o),new B(a,l),new B(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],u=t[n*3+2],h=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new B(o,1-l),new B(c,1-u),new B(h,1-g),new B(_,1-p)]:[new B(a,1-l),new B(d,1-u),new B(f,1-g),new B(m,1-p)]}};function vh(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ir extends Aa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ir(t.radius,t.detail)}}class nn extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,u=t/a,h=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const M=p*h-o;for(let v=0;v<c;v++){const x=v*u-r;g.push(x,-M,0),_.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const v=M+c*p,x=M+c*(p+1),P=M+1+c*(p+1),C=M+1+c*p;f.push(v,x,C),f.push(x,P,C)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ca extends Re{constructor(t=new Rr([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function c(d){const u=s.length/3,h=d.extractPoints(e);let f=h.shape;const g=h.holes;Jn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Jn.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=Jn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],v=M[0]+u,x=M[1]+u,P=M[2]+u;n.push(v,x,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Mh(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Ca(n,t.curveSegments)}}function Mh(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class qt extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],u=new L,h=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const C=P/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(C+x,1-v),M.push(c++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=d[p][M+1],x=d[p][M],P=d[p+1][M],C=d[p+1][M+1];(p!==0||o>0)&&f.push(v,x,C),(p!==n-1||l<Math.PI)&&f.push(x,P,C)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ee extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],d=new L,u=new L,h=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class es extends Re{constructor(t=new zc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new B;let d=new L;const u=[],h=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),p()}function m(v){d=t.getPointAt(v/e,d);const x=o.normals[v],P=o.binormals[v];for(let C=0;C<=s;C++){const R=C/s*Math.PI*2,D=Math.sin(R),w=-Math.cos(R);l.x=w*x.x+D*P.x,l.y=w*x.y+D*P.y,l.z=w*x.z+D*P.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){const P=(s+1)*(v-1)+(x-1),C=(s+1)*v+(x-1),R=(s+1)*v+x,D=(s+1)*(v-1)+x;g.push(P,C,D),g.push(C,R,D)}}function M(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new es(new Mr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class xn extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yh extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sh extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ra extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class bh extends Ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const co=new me,_l=new L,xl=new L;class Wc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ea,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_l.setFromMatrixPosition(t.matrixWorld),e.position.copy(_l),xl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xl),e.updateMatrixWorld(),co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const vl=new me,us=new L,uo=new L;class Eh extends Wc{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new B(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),us.setFromMatrixPosition(t.matrixWorld),n.position.copy(us),uo.copy(n.position),uo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(uo),n.updateMatrixWorld(),s.makeTranslation(-us.x,-us.y,-us.z),vl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vl)}}class Xc extends Ra{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sr extends Pc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wh extends Wc{constructor(){super(new Sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ml extends Ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new wh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Th extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function yl(i,t,e,n){const s=Ah(n);switch(e){case fc:return i*t;case mc:return i*t;case gc:return i*t*2;case _c:return i*t/s.components*s.byteLength;case va:return i*t/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case Ma:return i*t*2/s.components*s.byteLength;case pc:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case ya:return i*t*4/s.components*s.byteLength;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:case Oo:return Math.max(i,16)*Math.max(t,8)/4;case Uo:case Fo:return Math.max(i,8)*Math.max(t,8)/2;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ta:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mr:case ea:case na:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vc:case ia:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sa:case ra:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ah(i){switch(i){case Hn:case dc:return{byteLength:1,components:1};case vs:case uc:case Is:return{byteLength:2,components:1};case _a:case xa:return{byteLength:2,components:4};case vi:case ga:case Nn:return{byteLength:4,components:1};case hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ma);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $c(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ch(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ph=`#ifdef USE_ALPHAHASH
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
#endif`,Ih=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nh=`#ifdef USE_AOMAP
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
#endif`,Fh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Oh=`#ifdef USE_BATCHING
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
#endif`,Bh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gh=`#ifdef USE_IRIDESCENCE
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
#endif`,Vh=`#ifdef USE_BUMPMAP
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
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jh=`#define PI 3.141592653589793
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
} // validated`,Qh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tf=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,of="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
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
}`,xf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Af=`PhysicalMaterial material;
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
#endif`,Cf=`struct PhysicalMaterial {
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
}`,Rf=`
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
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
#endif`,Qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,E0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,G0=`uniform vec3 diffuse;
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
}`,V0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,q0=`#define MATCAP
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,j0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,tp=`#define STANDARD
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
}`,ep=`#define TOON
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
}`,np=`#define TOON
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
}`,ip=`uniform float size;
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,op=`uniform vec3 color;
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
}`,ap=`uniform float rotation;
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
}`,lp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Rh,alphahash_pars_fragment:Ph,alphamap_fragment:Ih,alphamap_pars_fragment:Lh,alphatest_fragment:Dh,alphatest_pars_fragment:Uh,aomap_fragment:Nh,aomap_pars_fragment:Fh,batching_pars_vertex:Oh,batching_vertex:Bh,begin_vertex:zh,beginnormal_vertex:Hh,bsdfs:kh,iridescence_fragment:Gh,bumpmap_pars_fragment:Vh,clipping_planes_fragment:Wh,clipping_planes_pars_fragment:Xh,clipping_planes_pars_vertex:$h,clipping_planes_vertex:qh,color_fragment:Yh,color_pars_fragment:Zh,color_pars_vertex:Jh,color_vertex:Kh,common:jh,cube_uv_reflection_fragment:Qh,defaultnormal_vertex:tf,displacementmap_pars_vertex:ef,displacementmap_vertex:nf,emissivemap_fragment:sf,emissivemap_pars_fragment:rf,colorspace_fragment:of,colorspace_pars_fragment:af,envmap_fragment:lf,envmap_common_pars_fragment:cf,envmap_pars_fragment:df,envmap_pars_vertex:uf,envmap_physical_pars_fragment:Sf,envmap_vertex:hf,fog_vertex:ff,fog_pars_vertex:pf,fog_fragment:mf,fog_pars_fragment:gf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:xf,lights_lambert_fragment:vf,lights_lambert_pars_fragment:Mf,lights_pars_begin:yf,lights_toon_fragment:bf,lights_toon_pars_fragment:Ef,lights_phong_fragment:wf,lights_phong_pars_fragment:Tf,lights_physical_fragment:Af,lights_physical_pars_fragment:Cf,lights_fragment_begin:Rf,lights_fragment_maps:Pf,lights_fragment_end:If,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Uf,logdepthbuf_vertex:Nf,map_fragment:Ff,map_pars_fragment:Of,map_particle_fragment:Bf,map_particle_pars_fragment:zf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:kf,morphinstance_vertex:Gf,morphcolor_vertex:Vf,morphnormal_vertex:Wf,morphtarget_pars_vertex:Xf,morphtarget_vertex:$f,normal_fragment_begin:qf,normal_fragment_maps:Yf,normal_pars_fragment:Zf,normal_pars_vertex:Jf,normal_vertex:Kf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:Qf,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:o0,dithering_fragment:a0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:h0,shadowmap_vertex:f0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:_0,skinnormal_vertex:x0,specularmap_fragment:v0,specularmap_pars_fragment:M0,tonemapping_fragment:y0,tonemapping_pars_fragment:S0,transmission_fragment:b0,transmission_pars_fragment:E0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:C0,background_vert:R0,background_frag:P0,backgroundCube_vert:I0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:U0,depth_vert:N0,depth_frag:F0,distanceRGBA_vert:O0,distanceRGBA_frag:B0,equirect_vert:z0,equirect_frag:H0,linedashed_vert:k0,linedashed_frag:G0,meshbasic_vert:V0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:$0,meshmatcap_vert:q0,meshmatcap_frag:Y0,meshnormal_vert:Z0,meshnormal_frag:J0,meshphong_vert:K0,meshphong_frag:j0,meshphysical_vert:Q0,meshphysical_frag:tp,meshtoon_vert:ep,meshtoon_frag:np,points_vert:ip,points_frag:sp,shadow_vert:rp,shadow_frag:op,sprite_vert:ap,sprite_frag:lp},pt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},vn={basic:{uniforms:Be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Be([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Be([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Be([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Be([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Be([pt.points,pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Be([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Be([pt.common,pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Be([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Be([pt.sprite,pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Be([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Be([pt.lights,pt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};vn.physical={uniforms:Be([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const or={r:0,b:0,g:0},li=new En,cp=new me;function dp(i,t,e,n,s,r,o){const a=new ee(0);let l=r===!0?0:1,c,d,u=null,h=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const P=g(v);P===null?p(a,l):P&&P.isColor&&(p(P,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const P=g(x);P&&(P.isCubeTexture||P.mapping===Ar)?(d===void 0&&(d=new te(new We(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:ts(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),li.copy(x.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(cp.makeRotationFromEuler(li)),d.material.toneMapped=oe.getTransfer(P.colorSpace)!==ue,(u!==P||h!==P.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=P,h=P.version,f=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new te(new nn(2,2),new Kn({name:"BackgroundMaterial",uniforms:ts(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=oe.getTransfer(P.colorSpace)!==ue,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||h!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,h=P.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(or,Rc(i)),n.buffers.color.setClear(or.r,or.g,or.b,x,o)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:_,addToRenderList:m,dispose:M}}function up(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(y,I,V,z,Y){let q=!1;const X=u(z,V,I);r!==X&&(r=X,c(r.object)),q=f(y,z,V,Y),q&&g(y,z,V,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(y,I,V,z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function u(y,I,V){const z=V.wireframe===!0;let Y=n[y.id];Y===void 0&&(Y={},n[y.id]=Y);let q=Y[I.id];q===void 0&&(q={},Y[I.id]=q);let X=q[z];return X===void 0&&(X=h(l()),q[z]=X),X}function h(y){const I=[],V=[],z=[];for(let Y=0;Y<e;Y++)I[Y]=0,V[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,I,V,z){const Y=r.attributes,q=I.attributes;let X=0;const $=V.getAttributes();for(const G in $)if($[G].location>=0){const ft=Y[G];let yt=q[G];if(yt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),ft===void 0||ft.attribute!==yt||yt&&ft.data!==yt.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function g(y,I,V,z){const Y={},q=I.attributes;let X=0;const $=V.getAttributes();for(const G in $)if($[G].location>=0){let ft=q[G];ft===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor));const yt={};yt.attribute=ft,ft&&ft.data&&(yt.data=ft.data),Y[G]=yt,X++}r.attributes=Y,r.attributesNum=X,r.index=z}function _(){const y=r.newAttributes;for(let I=0,V=y.length;I<V;I++)y[I]=0}function m(y){p(y,0)}function p(y,I){const V=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;V[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),Y[y]!==I&&(i.vertexAttribDivisor(y,I),Y[y]=I)}function M(){const y=r.newAttributes,I=r.enabledAttributes;for(let V=0,z=I.length;V<z;V++)I[V]!==y[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function v(y,I,V,z,Y,q,X){X===!0?i.vertexAttribIPointer(y,I,V,Y,q):i.vertexAttribPointer(y,I,V,z,Y,q)}function x(y,I,V,z){_();const Y=z.attributes,q=V.getAttributes(),X=I.defaultAttributeValues;for(const $ in q){const G=q[$];if(G.location>=0){let at=Y[$];if(at===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){const ft=at.normalized,yt=at.itemSize,Ot=t.get(at);if(Ot===void 0)continue;const Zt=Ot.buffer,J=Ot.type,ct=Ot.bytesPerElement,bt=J===i.INT||J===i.UNSIGNED_INT||at.gpuType===ga;if(at.isInterleavedBufferAttribute){const dt=at.data,Ut=dt.stride,jt=at.offset;if(dt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<G.locationSize;Lt++)p(G.location+Lt,dt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)m(G.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Lt=0;Lt<G.locationSize;Lt++)v(G.location+Lt,yt/G.locationSize,J,ft,Ut*ct,(jt+yt/G.locationSize*Lt)*ct,bt)}else{if(at.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)p(G.location+dt,at.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let dt=0;dt<G.locationSize;dt++)m(G.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let dt=0;dt<G.locationSize;dt++)v(G.location+dt,yt/G.locationSize,J,ft,yt*ct,yt/G.locationSize*dt*ct,bt)}}else if(X!==void 0){const ft=X[$];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(G.location,ft);break;case 3:i.vertexAttrib3fv(G.location,ft);break;case 4:i.vertexAttrib4fv(G.location,ft);break;default:i.vertexAttrib1fv(G.location,ft)}}}}M()}function P(){D();for(const y in n){const I=n[y];for(const V in I){const z=I[V];for(const Y in z)d(z[Y].object),delete z[Y];delete I[V]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const V in I){const z=I[V];for(const Y in z)d(z[Y].object),delete z[Y];delete I[V]}delete n[y.id]}function R(y){for(const I in n){const V=n[I];if(V[y.id]===void 0)continue;const z=V[y.id];for(const Y in z)d(z[Y].object),delete z[Y];delete V[y.id]}}function D(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function hp(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),e.update(d,n,u))}function a(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function l(c,d,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_]*h[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==gn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const D=R===Is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:P,maxSamples:C}}function pp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new hi,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{const M=r?0:n,v=M*4;let x=p.clippingState||null;l.value=x,x=d(g,h,v,f);for(let P=0;P!==v;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function mp(i){let t=new WeakMap;function e(o,a){return a===Io?o.mapping=Zi:a===Lo&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Io||a===Lo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new zu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Gi=4,Sl=[.125,.215,.35,.446,.526,.582],mi=20,ho=new Sr,bl=new ee;let fo=null,po=0,mo=0,go=!1;const fi=(1+Math.sqrt(5))/2,Bi=1/fi,El=[new L(-fi,Bi,0),new L(fi,Bi,0),new L(-Bi,0,fi),new L(Bi,0,fi),new L(0,fi,-Bi),new L(0,fi,Bi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],gp=new L;class da{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=gp}=r;fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fo,po,mo),this._renderer.xr.enabled=go,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===Ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fo=this._renderer.getRenderTarget(),po=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Is,format:gn,colorSpace:Qi,depthBuffer:!1},s=wl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_p(r)),this._blurMaterial=xp(r,t,e)}return s}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,ho)}_sceneToCubeUV(t,e,n,s,r){const l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(bl),u.toneMapping=Zn,u.autoClear=!1;const g=new wn({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),_=new te(new We,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(bl),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));const x=this._cubeSize;ar(s,v*x,M>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Zi||t.mapping===Ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Al()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ho)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=El[(s-r-1)%El.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new te(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*mi-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):mi;m>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);const p=[];let M=0;for(let R=0;R<mi;++R){const D=R/_,w=Math.exp(-D*D/2);p.push(w),R===0?M+=w:R<m&&(M+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;const x=this._sizeLods[s],P=3*x*(s>v-Gi?s-v+Gi:0),C=4*(this._cubeSize-x);ar(e,P,C,3*x,2*x),l.setRenderTarget(e),l.render(u,ho)}}function _p(i){const t=[],e=[],n=[];let s=i;const r=i-Gi+1+Sl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Gi?l=Sl[o-i+Gi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let C=0;C<f;C++){const R=C%3*2/3-1,D=C>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];M.set(w,_*g*C),v.set(h,m*g*C);const y=[C,C,C,C,C,C];x.set(y,p*g*C)}const P=new Re;P.setAttribute("position",new en(M,_)),P.setAttribute("uv",new en(v,m)),P.setAttribute("faceIndex",new en(x,p)),t.push(P),s>Gi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wl(i,t,e){const n=new Mi(i,t,e);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xp(i,t,e){const n=new Float32Array(mi),s=new L(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Tl(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pa(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Al(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Pa(){return`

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
	`}function vp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Io||l===Lo,d=l===Zi||l===Ji;if(c||d){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new da(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new da(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Mp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ui("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yp(i,t,e,n){const s={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(u){const h=u.attributes;for(const f in h)t.update(h[f],i.ARRAY_BUFFER)}function c(u){const h=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){const P=M[v+0],C=M[v+1],R=M[v+2];h.push(P,C,C,R,R,P)}}else if(g!==void 0){const M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){const P=v+0,C=v+1,R=v+2;h.push(P,C,C,R,R,P)}}else return;const m=new(Sc(h)?Cc:Ac)(h,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function d(u){const h=r.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function Sp(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),e.update(f,n,g))}function d(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(h,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function bp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ep(i,t,e){const n=new WeakMap,s=new he;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let y=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let P=a.attributes.position.count*x,C=1;P>t.maxTextureSize&&(C=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*C*4*u),D=new bc(R,P,C,u);D.type=Nn,D.needsUpdate=!0;const w=x*4;for(let I=0;I<u;I++){const V=p[I],z=M[I],Y=v[I],q=P*C*4*I;for(let X=0;X<V.count;X++){const $=X*w;g===!0&&(s.fromBufferAttribute(V,X),R[q+$+0]=s.x,R[q+$+1]=s.y,R[q+$+2]=s.z,R[q+$+3]=0),_===!0&&(s.fromBufferAttribute(z,X),R[q+$+4]=s.x,R[q+$+5]=s.y,R[q+$+6]=s.z,R[q+$+7]=0),m===!0&&(s.fromBufferAttribute(Y,X),R[q+$+8]=s.x,R[q+$+9]=s.y,R[q+$+10]=s.z,R[q+$+11]=Y.itemSize===4?s.w:1)}}h={count:u,texture:D,size:new B(P,C)},n.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function wp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,u=t.get(l,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const qc=new He,Cl=new Nc(1,1),Yc=new bc,Zc=new Su,Jc=new Ic,Rl=[],Pl=[],Il=new Float32Array(16),Ll=new Float32Array(9),Dl=new Float32Array(4);function rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Rl[s];if(r===void 0&&(r=new Float32Array(s),Rl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lr(i,t){let e=Pl[t];e===void 0&&(e=new Int32Array(t),Pl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function Pp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Dl.set(n),i.uniformMatrix2fv(this.addr,!1,Dl),Te(e,n)}}function Ip(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Ll.set(n),i.uniformMatrix3fv(this.addr,!1,Ll),Te(e,n)}}function Lp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Il.set(n),i.uniformMatrix4fv(this.addr,!1,Il),Te(e,n)}}function Dp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function Np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function Fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function Op(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function Hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function kp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cl.compareFunction=yc,r=Cl):r=qc,e.setTexture2D(t||r,s)}function Gp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zc,s)}function Vp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jc,s)}function Wp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yc,s)}function Xp(i){switch(i){case 5126:return Tp;case 35664:return Ap;case 35665:return Cp;case 35666:return Rp;case 35674:return Pp;case 35675:return Ip;case 35676:return Lp;case 5124:case 35670:return Dp;case 35667:case 35671:return Up;case 35668:case 35672:return Np;case 35669:case 35673:return Fp;case 5125:return Op;case 36294:return Bp;case 36295:return zp;case 36296:return Hp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return Gp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Wp}}function $p(i,t){i.uniform1fv(this.addr,t)}function qp(i,t){const e=rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Yp(i,t){const e=rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Zp(i,t){const e=rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Jp(i,t){const e=rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kp(i,t){const e=rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jp(i,t){const e=rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qp(i,t){i.uniform1iv(this.addr,t)}function tm(i,t){i.uniform2iv(this.addr,t)}function em(i,t){i.uniform3iv(this.addr,t)}function nm(i,t){i.uniform4iv(this.addr,t)}function im(i,t){i.uniform1uiv(this.addr,t)}function sm(i,t){i.uniform2uiv(this.addr,t)}function rm(i,t){i.uniform3uiv(this.addr,t)}function om(i,t){i.uniform4uiv(this.addr,t)}function am(i,t,e){const n=this.cache,s=t.length,r=Lr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||qc,r[o])}function lm(i,t,e){const n=this.cache,s=t.length,r=Lr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Zc,r[o])}function cm(i,t,e){const n=this.cache,s=t.length,r=Lr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Jc,r[o])}function dm(i,t,e){const n=this.cache,s=t.length,r=Lr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Yc,r[o])}function um(i){switch(i){case 5126:return $p;case 35664:return qp;case 35665:return Yp;case 35666:return Zp;case 35674:return Jp;case 35675:return Kp;case 35676:return jp;case 5124:case 35670:return Qp;case 35667:case 35671:return tm;case 35668:case 35672:return em;case 35669:case 35673:return nm;case 5125:return im;case 36294:return sm;case 36295:return rm;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return dm}}class hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xp(e.type)}}class fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=um(e.type)}}class pm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function Ul(i,t){i.seq.push(t),i.map[t.id]=t}function mm(i,t,e){const n=i.name,s=n.length;for(_o.lastIndex=0;;){const r=_o.exec(n),o=_o.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ul(e,c===void 0?new hm(a,i,t):new fm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new pm(a),Ul(e,u)),e=u}}}class gr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Nl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const gm=37297;let _m=0;function xm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Fl=new Wt;function vm(i){oe._getMatrix(Fl,oe.workingColorSpace,i);const t=`mat3( ${Fl.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case _r:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ol(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+xm(i.getShaderSource(t),o)}else return s}function Mm(i,t){const e=vm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ym(i,t){let e;switch(t){case Dd:e="Linear";break;case Ud:e="Reinhard";break;case Nd:e="Cineon";break;case lc:e="ACESFilmic";break;case Od:e="AgX";break;case Bd:e="Neutral";break;case Fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const lr=new L;function Sm(){oe.getLuminanceCoefficients(lr);const i=lr.x.toFixed(4),t=lr.y.toFixed(4),e=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function Em(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fs(i){return i!==""}function Bl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(i){return i.replace(Tm,Cm)}const Am=new Map;function Cm(i,t){let e=$t[t];if(e===void 0){const n=Am.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ua(e)}const Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(i){return i.replace(Rm,Pm)}function Pm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Im(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===oc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function Lm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:t="ENVMAP_TYPE_CUBE";break;case Ar:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:t="ENVMAP_MODE_REFRACTION";break}return t}function Um(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ac:t="ENVMAP_BLENDING_MULTIPLY";break;case Id:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function Nm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Fm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Im(e),c=Lm(e),d=Dm(e),u=Um(e),h=Nm(e),f=bm(e),g=Em(r),_=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Zn?ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Mm("linearToOutputTexel",e.outputColorSpace),Sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=ua(o),o=Bl(o,e),o=zl(o,e),a=ua(a),a=Bl(a,e),a=zl(a,e),o=Hl(o),a=Hl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===$a?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$a?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+o,x=M+p+a,P=Nl(s,s.VERTEX_SHADER,v),C=Nl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,P),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(P).trim(),Y=s.getShaderInfoLog(C).trim();let q=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,C);else{const $=Ol(s,P,"vertex"),G=Ol(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+$+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||Y==="")&&(X=!1);X&&(I.diagnostics={runnable:q,programLog:V,vertexShader:{log:z,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(P),s.deleteShader(C),D=new gr(s,_),w=wm(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,gm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_m++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=C,this}let Om=0;class Bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new zm(t),e.set(t,n)),n}}class zm{constructor(t){this.id=Om++,this.code=t,this.usedTimes=0}}function Hm(i,t,e,n,s,r,o){const a=new wc,l=new Bm,c=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,I,V,z){const Y=V.fog,q=z.geometry,X=w.isMeshStandardMaterial?V.environment:null,$=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),G=$&&$.mapping===Ar?$.image.height:null,at=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,yt=ft!==void 0?ft.length:0;let Ot=0;q.morphAttributes.position!==void 0&&(Ot=1),q.morphAttributes.normal!==void 0&&(Ot=2),q.morphAttributes.color!==void 0&&(Ot=3);let Zt,J,ct,bt;if(at){const de=vn[at];Zt=de.vertexShader,J=de.fragmentShader}else Zt=w.vertexShader,J=w.fragmentShader,l.update(w),ct=l.getVertexShaderID(w),bt=l.getFragmentShaderID(w);const dt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),jt=z.isInstancedMesh===!0,Lt=z.isBatchedMesh===!0,Jt=!!w.map,st=!!w.matcap,nt=!!$,A=!!w.aoMap,It=!!w.lightMap,rt=!!w.bumpMap,St=!!w.normalMap,ut=!!w.displacementMap,Bt=!!w.emissiveMap,xt=!!w.metalnessMap,T=!!w.roughnessMap,S=w.anisotropy>0,H=w.clearcoat>0,j=w.dispersion>0,it=w.iridescence>0,Q=w.sheen>0,Dt=w.transmission>0,mt=S&&!!w.anisotropyMap,Et=H&&!!w.clearcoatMap,Kt=H&&!!w.clearcoatNormalMap,lt=H&&!!w.clearcoatRoughnessMap,Tt=it&&!!w.iridescenceMap,zt=it&&!!w.iridescenceThicknessMap,Ht=Q&&!!w.sheenColorMap,At=Q&&!!w.sheenRoughnessMap,Qt=!!w.specularMap,Xt=!!w.specularColorMap,fe=!!w.specularIntensityMap,U=Dt&&!!w.transmissionMap,gt=Dt&&!!w.thicknessMap,Z=!!w.gradientMap,tt=!!w.alphaMap,Mt=w.alphaTest>0,vt=!!w.alphaHash,Vt=!!w.extensions;let xe=Zn;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Ie={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:Zt,fragmentShader:J,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:bt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&z._colorsTexture!==null,instancing:jt,instancingColor:jt&&z.instanceColor!==null,instancingMorph:jt&&z.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Qi,alphaToCoverage:!!w.alphaToCoverage,map:Jt,matcap:st,envMap:nt,envMapMode:nt&&$.mapping,envMapCubeUVHeight:G,aoMap:A,lightMap:It,bumpMap:rt,normalMap:St,displacementMap:h&&ut,emissiveMap:Bt,normalMapObjectSpace:St&&w.normalMapType===Gd,normalMapTangentSpace:St&&w.normalMapType===Mc,metalnessMap:xt,roughnessMap:T,anisotropy:S,anisotropyMap:mt,clearcoat:H,clearcoatMap:Et,clearcoatNormalMap:Kt,clearcoatRoughnessMap:lt,dispersion:j,iridescence:it,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:Q,sheenColorMap:Ht,sheenRoughnessMap:At,specularMap:Qt,specularColorMap:Xt,specularIntensityMap:fe,transmission:Dt,transmissionMap:U,thicknessMap:gt,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Vi&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:Mt,alphaHash:vt,combine:w.combine,mapUv:Jt&&_(w.map.channel),aoMapUv:A&&_(w.aoMap.channel),lightMapUv:It&&_(w.lightMap.channel),bumpMapUv:rt&&_(w.bumpMap.channel),normalMapUv:St&&_(w.normalMap.channel),displacementMapUv:ut&&_(w.displacementMap.channel),emissiveMapUv:Bt&&_(w.emissiveMap.channel),metalnessMapUv:xt&&_(w.metalnessMap.channel),roughnessMapUv:T&&_(w.roughnessMap.channel),anisotropyMapUv:mt&&_(w.anisotropyMap.channel),clearcoatMapUv:Et&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(w.sheenRoughnessMap.channel),specularMapUv:Qt&&_(w.specularMap.channel),specularColorMapUv:Xt&&_(w.specularColorMap.channel),specularIntensityMapUv:fe&&_(w.specularIntensityMap.channel),transmissionMapUv:U&&_(w.transmissionMap.channel),thicknessMapUv:gt&&_(w.thicknessMap.channel),alphaMapUv:tt&&_(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(St||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(Jt||tt),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ot,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Jt&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:Bt&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===pn,flipSided:w.side===Ue,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)y.push(I),y.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(M(y,w),v(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const y=g[w.type];let I;if(y){const V=vn[y];I=Nu.clone(V.uniforms)}else I=w.uniforms;return I}function P(w,y){let I;for(let V=0,z=d.length;V<z;V++){const Y=d[V];if(Y.cacheKey===y){I=Y,++I.usedTimes;break}}return I===void 0&&(I=new Fm(i,y,w,r),d.push(I)),I}function C(w){if(--w.usedTimes===0){const y=d.indexOf(w);d[y]=d[d.length-1],d.pop(),w.destroy()}}function R(w){l.remove(w)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:C,releaseShaderCache:R,programs:d,dispose:D}}function km(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Gl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,h,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,h,f,g,_,m){const p=o(u,h,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,h,f,g,_,m){const p=o(u,h,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,h){e.length>1&&e.sort(u||Gm),n.length>1&&n.sort(h||Gl),s.length>1&&s.sort(h||Gl)}function d(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function Vm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Vl,i.set(n,[o])):s>=r.length?(o=new Vl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ee};break;case"SpotLight":e={position:new L,direction:new L,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Xm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let $m=0;function qm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ym(i){const t=new Wm,e=Xm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new me,o=new me;function a(c){let d=0,u=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,v=0,x=0,P=0,C=0,R=0;c.sort(qm);for(let w=0,y=c.length;w<y;w++){const I=c[w],V=I.color,z=I.intensity,Y=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=V.r*z,u+=V.g*z,h+=V.b*z;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],z);R++}else if(I.isDirectionalLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,G=e.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=I.shadow.matrix,M++}n.directional[f]=X,f++}else if(I.isSpotLight){const X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(V).multiplyScalar(z),X.distance=Y,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[_]=X;const $=I.shadow;if(I.map&&(n.spotLightMap[P]=I.map,P++,$.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[_]=$.matrix,I.castShadow){const G=e.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=q,x++}_++}else if(I.isRectAreaLight){const X=t.get(I);X.color.copy(V).multiplyScalar(z),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=X,m++}else if(I.isPointLight){const X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const $=I.shadow,G=e.get(I);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=X,g++}else if(I.isHemisphereLight){const X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(z),X.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==v||D.numSpotShadows!==x||D.numSpotMaps!==P||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=v,D.numSpotShadows=x,D.numSpotMaps=P,D.numLightProbes=R,n.version=$m++)}function l(c,d){let u=0,h=0,f=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const v=c[p];if(v.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Wl(i){const t=new Ym(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Zm(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Wl(i),t.set(s,[a])):r>=o.length?(a=new Wl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Km=`uniform sampler2D shadow_pass;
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
}`;function jm(i,t,e){let n=new Ea;const s=new B,r=new B,o=new he,a=new yh({depthPacking:kd}),l=new Sh,c={},d=e.maxTextureSize,u={[zn]:Ue,[Ue]:zn,[pn]:pn},h=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Jm,fragmentShader:Km}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new te(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let p=this.type;this.render=function(C,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Yn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=p!==Dn&&this.type===Dn,Y=p===Dn&&this.type!==Dn;for(let q=0,X=C.length;q<X;q++){const $=C[q],G=$.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const at=G.getFrameExtents();if(s.multiply(at),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/at.x),s.x=r.x*at.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/at.y),s.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||z===!0||Y===!0){const yt=this.type!==Dn?{minFilter:_n,magFilter:_n}:{};G.map!==null&&G.map.dispose(),G.map=new Mi(s.x,s.y,yt),G.map.texture.name=$.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ft=G.getViewportCount();for(let yt=0;yt<ft;yt++){const Ot=G.getViewport(yt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),V.viewport(o),G.updateMatrices($,yt),n=G.getFrustum(),x(R,D,G.camera,$,this.type)}G.isPointLightShadow!==!0&&this.type===Dn&&M(G,D),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,I)};function M(C,R){const D=t.update(_);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Mi(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,D,h,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,D,f,_,null)}function v(C,R,D,w){let y=null;const I=D.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const V=y.uuid,z=R.uuid;let Y=c[V];Y===void 0&&(Y={},c[V]=Y);let q=Y[z];q===void 0&&(q=y.clone(),Y[z]=q,R.addEventListener("dispose",P)),y=q}if(y.visible=R.visible,y.wireframe=R.wireframe,w===Dn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const V=i.properties.get(y);V.light=D}return y}function x(C,R,D,w,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Dn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,C.matrixWorld);const z=t.update(C),Y=C.material;if(Array.isArray(Y)){const q=z.groups;for(let X=0,$=q.length;X<$;X++){const G=q[X],at=Y[G.materialIndex];if(at&&at.visible){const ft=v(C,at,w,y);C.onBeforeShadow(i,C,R,D,z,ft,G),i.renderBufferDirect(D,null,z,ft,C,G),C.onAfterShadow(i,C,R,D,z,ft,G)}}}else if(Y.visible){const q=v(C,Y,w,y);C.onBeforeShadow(i,C,R,D,z,q,null),i.renderBufferDirect(D,null,z,q,C,null),C.onAfterShadow(i,C,R,D,z,q,null)}}const V=C.children;for(let z=0,Y=V.length;z<Y;z++)x(V[z],R,D,w,y)}function P(C){C.target.removeEventListener("dispose",P);for(const D in c){const w=c[D],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Qm={[Eo]:wo,[To]:Ro,[Ao]:Po,[Yi]:Co,[wo]:Eo,[Ro]:To,[Po]:Ao,[Co]:Yi};function tg(i,t){function e(){let U=!1;const gt=new he;let Z=null;const tt=new he(0,0,0,0);return{setMask:function(Mt){Z!==Mt&&!U&&(i.colorMask(Mt,Mt,Mt,Mt),Z=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,vt,Vt,xe,Ie){Ie===!0&&(Mt*=xe,vt*=xe,Vt*=xe),gt.set(Mt,vt,Vt,xe),tt.equals(gt)===!1&&(i.clearColor(Mt,vt,Vt,xe),tt.copy(gt))},reset:function(){U=!1,Z=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,gt=!1,Z=null,tt=null,Mt=null;return{setReversed:function(vt){if(gt!==vt){const Vt=t.get("EXT_clip_control");gt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const xe=Mt;Mt=null,this.setClear(xe)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?dt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(vt){Z!==vt&&!U&&(i.depthMask(vt),Z=vt)},setFunc:function(vt){if(gt&&(vt=Qm[vt]),tt!==vt){switch(vt){case Eo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=vt}},setLocked:function(vt){U=vt},setClear:function(vt){Mt!==vt&&(gt&&(vt=1-vt),i.clearDepth(vt),Mt=vt)},reset:function(){U=!1,Z=null,tt=null,Mt=null,gt=!1}}}function s(){let U=!1,gt=null,Z=null,tt=null,Mt=null,vt=null,Vt=null,xe=null,Ie=null;return{setTest:function(de){U||(de?dt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(de){gt!==de&&!U&&(i.stencilMask(de),gt=de)},setFunc:function(de,cn,An){(Z!==de||tt!==cn||Mt!==An)&&(i.stencilFunc(de,cn,An),Z=de,tt=cn,Mt=An)},setOp:function(de,cn,An){(vt!==de||Vt!==cn||xe!==An)&&(i.stencilOp(de,cn,An),vt=de,Vt=cn,xe=An)},setLocked:function(de){U=de},setClear:function(de){Ie!==de&&(i.clearStencil(de),Ie=de)},reset:function(){U=!1,gt=null,Z=null,tt=null,Mt=null,vt=null,Vt=null,xe=null,Ie=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,v=null,x=null,P=null,C=null,R=new ee(0,0,0),D=0,w=!1,y=null,I=null,V=null,z=null,Y=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,$=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=$>=2);let at=null,ft={};const yt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),Zt=new he().fromArray(yt),J=new he().fromArray(Ot);function ct(U,gt,Z,tt){const Mt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(U,vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<Z;Vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(gt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return vt}const bt={};bt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Yi),rt(!1),St(Ha),dt(i.CULL_FACE),A(Yn);function dt(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function Ut(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function jt(U,gt){return u[U]!==gt?(i.bindFramebuffer(U,gt),u[U]=gt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Lt(U,gt){let Z=f,tt=!1;if(U){Z=h.get(gt),Z===void 0&&(Z=[],h.set(gt,Z));const Mt=U.textures;if(Z.length!==Mt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Vt=Mt.length;vt<Vt;vt++)Z[vt]=i.COLOR_ATTACHMENT0+vt;Z.length=Mt.length,tt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Z)}function Jt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const st={[pi]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};st[gd]=i.MIN,st[_d]=i.MAX;const nt={[xd]:i.ZERO,[vd]:i.ONE,[Md]:i.SRC_COLOR,[So]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[yd]:i.ONE_MINUS_SRC_COLOR,[bo]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Pd]:i.ONE_MINUS_CONSTANT_ALPHA};function A(U,gt,Z,tt,Mt,vt,Vt,xe,Ie,de){if(U===Yn){_===!0&&(Ut(i.BLEND),_=!1);return}if(_===!1&&(dt(i.BLEND),_=!0),U!==fd){if(U!==m||de!==w){if((p!==pi||x!==pi)&&(i.blendEquation(i.FUNC_ADD),p=pi,x=pi),de)switch(U){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ka:i.blendFunc(i.ONE,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Va:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ka:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Va:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,v=null,P=null,C=null,R.set(0,0,0),D=0,m=U,w=de}return}Mt=Mt||gt,vt=vt||Z,Vt=Vt||tt,(gt!==p||Mt!==x)&&(i.blendEquationSeparate(st[gt],st[Mt]),p=gt,x=Mt),(Z!==M||tt!==v||vt!==P||Vt!==C)&&(i.blendFuncSeparate(nt[Z],nt[tt],nt[vt],nt[Vt]),M=Z,v=tt,P=vt,C=Vt),(xe.equals(R)===!1||Ie!==D)&&(i.blendColor(xe.r,xe.g,xe.b,Ie),R.copy(xe),D=Ie),m=U,w=!1}function It(U,gt){U.side===pn?Ut(i.CULL_FACE):dt(i.CULL_FACE);let Z=U.side===Ue;gt&&(Z=!Z),rt(Z),U.blending===Vi&&U.transparent===!1?A(Yn):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function St(U){U!==ud?(dt(i.CULL_FACE),U!==I&&(U===Ha?i.cullFace(i.BACK):U===hd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),I=U}function ut(U){U!==V&&(X&&i.lineWidth(U),V=U)}function Bt(U,gt,Z){U?(dt(i.POLYGON_OFFSET_FILL),(z!==gt||Y!==Z)&&(i.polygonOffset(gt,Z),z=gt,Y=Z)):Ut(i.POLYGON_OFFSET_FILL)}function xt(U){U?dt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function T(U){U===void 0&&(U=i.TEXTURE0+q-1),at!==U&&(i.activeTexture(U),at=U)}function S(U,gt,Z){Z===void 0&&(at===null?Z=i.TEXTURE0+q-1:Z=at);let tt=ft[Z];tt===void 0&&(tt={type:void 0,texture:void 0},ft[Z]=tt),(tt.type!==U||tt.texture!==gt)&&(at!==Z&&(i.activeTexture(Z),at=Z),i.bindTexture(U,gt||bt[U]),tt.type=U,tt.texture=gt)}function H(){const U=ft[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function j(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){Zt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Zt.copy(U))}function At(U){J.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Qt(U,gt){let Z=c.get(gt);Z===void 0&&(Z=new WeakMap,c.set(gt,Z));let tt=Z.get(U);tt===void 0&&(tt=i.getUniformBlockIndex(gt,U.name),Z.set(U,tt))}function Xt(U,gt){const tt=c.get(gt).get(U);l.get(gt)!==tt&&(i.uniformBlockBinding(gt,tt,U.__bindingPointIndex),l.set(gt,tt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},at=null,ft={},u={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,v=null,x=null,P=null,C=null,R=new ee(0,0,0),D=0,w=!1,y=null,I=null,V=null,z=null,Y=null,Zt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Ut,bindFramebuffer:jt,drawBuffers:Lt,useProgram:Jt,setBlending:A,setMaterial:It,setFlipSided:rt,setCullFace:St,setLineWidth:ut,setPolygonOffset:Bt,setScissorTest:xt,activeTexture:T,bindTexture:S,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:Tt,texImage3D:zt,updateUBOMapping:Qt,uniformBlockBinding:Xt,texStorage2D:Kt,texStorage3D:lt,texSubImage2D:Q,texSubImage3D:Dt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Et,scissor:Ht,viewport:At,reset:fe}}function eg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new B,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return f?new OffscreenCanvas(T,S):vr("canvas")}function _(T,S,H){let j=1;const it=xt(T);if((it.width>H||it.height>H)&&(j=H/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Q=Math.floor(j*it.width),Dt=Math.floor(j*it.height);u===void 0&&(u=g(Q,Dt));const mt=S?g(Q,Dt):u;return mt.width=Q,mt.height=Dt,mt.getContext("2d").drawImage(T,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Dt+")."),mt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,S,H,j,it=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=S;if(S===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),S===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),S===i.RGBA){const Dt=it?_r:oe.getTransfer(j);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=Dt===ue?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(T,S){let H;return T?S===null||S===vi||S===Ki?H=i.DEPTH24_STENCIL8:S===Nn?H=i.DEPTH32F_STENCIL8:S===vs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===Ki?H=i.DEPTH_COMPONENT24:S===Nn?H=i.DEPTH_COMPONENT32F:S===vs&&(H=i.DEPTH_COMPONENT16),H}function P(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==_n&&T.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){const S=T.target;S.removeEventListener("dispose",C),D(S),S.isVideoTexture&&d.delete(S)}function R(T){const S=T.target;S.removeEventListener("dispose",R),y(S)}function D(T){const S=n.get(T);if(S.__webglInit===void 0)return;const H=T.source,j=h.get(H);if(j){const it=j[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(T),Object.keys(j).length===0&&h.delete(H)}n.remove(T)}function w(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const H=T.source,j=h.get(H);delete j[S.__cacheKey],o.memory.textures--}function y(T){const S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let it=0;it<S.__webglFramebuffer[j].length;it++)i.deleteFramebuffer(S.__webglFramebuffer[j][it]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=T.textures;for(let j=0,it=H.length;j<it;j++){const Q=n.get(H[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(H[j])}n.remove(T)}let I=0;function V(){I=0}function z(){const T=I;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),I+=1,T}function Y(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function q(T,S){const H=n.get(T);if(T.isVideoTexture&&ut(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,T,S);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function X(T,S){const H=n.get(T);if(T.version>0&&H.__version!==T.version){J(H,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function $(T,S){const H=n.get(T);if(T.version>0&&H.__version!==T.version){J(H,T,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function G(T,S){const H=n.get(T);if(T.version>0&&H.__version!==T.version){ct(H,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}const at={[xi]:i.REPEAT,[pe]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},ft={[_n]:i.NEAREST,[zd]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Br]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},yt={[Vd]:i.NEVER,[Zd]:i.ALWAYS,[Wd]:i.LESS,[yc]:i.LEQUAL,[Xd]:i.EQUAL,[Yd]:i.GEQUAL,[$d]:i.GREATER,[qd]:i.NOTEQUAL};function Ot(T,S){if(S.type===Nn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===yn||S.magFilter===Br||S.magFilter===Os||S.magFilter===gi||S.minFilter===yn||S.minFilter===Br||S.minFilter===Os||S.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,at[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,at[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,at[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ft[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_n||S.minFilter!==Os&&S.minFilter!==gi||S.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Zt(T,S){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",C));const j=S.source;let it=h.get(j);it===void 0&&(it={},h.set(j,it));const Q=Y(S);if(Q!==T.__cacheKey){it[Q]===void 0&&(it[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),it[Q].usedTimes++;const Dt=it[T.__cacheKey];Dt!==void 0&&(it[T.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(S)),T.__cacheKey=Q,T.__webglTexture=it[Q].texture}return H}function J(T,S,H){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);const it=Zt(T,S),Q=S.source;e.bindTexture(j,T.__webglTexture,i.TEXTURE0+H);const Dt=n.get(Q);if(Q.version!==Dt.__version||it===!0){e.activeTexture(i.TEXTURE0+H);const mt=oe.getPrimaries(oe.workingColorSpace),Et=S.colorSpace===Un?null:oe.getPrimaries(S.colorSpace),Kt=S.colorSpace===Un||mt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let lt=_(S.image,!1,s.maxTextureSize);lt=Bt(S,lt);const Tt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type);let Ht=v(S.internalFormat,Tt,zt,S.colorSpace,S.isVideoTexture);Ot(j,S);let At;const Qt=S.mipmaps,Xt=S.isVideoTexture!==!0,fe=Dt.__version===void 0||it===!0,U=Q.dataReady,gt=P(S,lt);if(S.isDepthTexture)Ht=x(S.format===ji,S.type),fe&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Ht,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,lt.width,lt.height,0,Tt,zt,null));else if(S.isDataTexture)if(Qt.length>0){Xt&&fe&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,Qt[0].width,Qt[0].height);for(let Z=0,tt=Qt.length;Z<tt;Z++)At=Qt[Z],Xt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,Z,Ht,At.width,At.height,0,Tt,zt,At.data);S.generateMipmaps=!1}else Xt?(fe&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,lt.width,lt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Tt,zt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,lt.width,lt.height,0,Tt,zt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ht,Qt[0].width,Qt[0].height,lt.depth);for(let Z=0,tt=Qt.length;Z<tt;Z++)if(At=Qt[Z],S.format!==gn)if(Tt!==null)if(Xt){if(U)if(S.layerUpdates.size>0){const Mt=yl(At.width,At.height,S.format,S.type);for(const vt of S.layerUpdates){const Vt=At.data.subarray(vt*Mt/At.data.BYTES_PER_ELEMENT,(vt+1)*Mt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,vt,At.width,At.height,1,Tt,Vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,At.width,At.height,lt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ht,At.width,At.height,lt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,At.width,At.height,lt.depth,Tt,zt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ht,At.width,At.height,lt.depth,0,Tt,zt,At.data)}else{Xt&&fe&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,Qt[0].width,Qt[0].height);for(let Z=0,tt=Qt.length;Z<tt;Z++)At=Qt[Z],S.format!==gn?Tt!==null?Xt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Ht,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,At.width,At.height,Tt,zt,At.data):e.texImage2D(i.TEXTURE_2D,Z,Ht,At.width,At.height,0,Tt,zt,At.data)}else if(S.isDataArrayTexture)if(Xt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ht,lt.width,lt.height,lt.depth),U)if(S.layerUpdates.size>0){const Z=yl(lt.width,lt.height,S.format,S.type);for(const tt of S.layerUpdates){const Mt=lt.data.subarray(tt*Z/lt.data.BYTES_PER_ELEMENT,(tt+1)*Z/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,lt.width,lt.height,1,Tt,zt,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Tt,zt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,lt.width,lt.height,lt.depth,0,Tt,zt,lt.data);else if(S.isData3DTexture)Xt?(fe&&e.texStorage3D(i.TEXTURE_3D,gt,Ht,lt.width,lt.height,lt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Tt,zt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,lt.width,lt.height,lt.depth,0,Tt,zt,lt.data);else if(S.isFramebufferTexture){if(fe)if(Xt)e.texStorage2D(i.TEXTURE_2D,gt,Ht,lt.width,lt.height);else{let Z=lt.width,tt=lt.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Ht,Z,tt,0,Tt,zt,null),Z>>=1,tt>>=1}}else if(Qt.length>0){if(Xt&&fe){const Z=xt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Ht,Z.width,Z.height)}for(let Z=0,tt=Qt.length;Z<tt;Z++)At=Qt[Z],Xt?U&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt,zt,At):e.texImage2D(i.TEXTURE_2D,Z,Ht,Tt,zt,At);S.generateMipmaps=!1}else if(Xt){if(fe){const Z=xt(lt);e.texStorage2D(i.TEXTURE_2D,gt,Ht,Z.width,Z.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,zt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Tt,zt,lt);m(S)&&p(j),Dt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ct(T,S,H){if(S.image.length!==6)return;const j=Zt(T,S),it=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);const Q=n.get(it);if(it.version!==Q.__version||j===!0){e.activeTexture(i.TEXTURE0+H);const Dt=oe.getPrimaries(oe.workingColorSpace),mt=S.colorSpace===Un?null:oe.getPrimaries(S.colorSpace),Et=S.colorSpace===Un||Dt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,lt=S.image[0]&&S.image[0].isDataTexture,Tt=[];for(let tt=0;tt<6;tt++)!Kt&&!lt?Tt[tt]=_(S.image[tt],!0,s.maxCubemapSize):Tt[tt]=lt?S.image[tt].image:S.image[tt],Tt[tt]=Bt(S,Tt[tt]);const zt=Tt[0],Ht=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Qt=v(S.internalFormat,Ht,At,S.colorSpace),Xt=S.isVideoTexture!==!0,fe=Q.__version===void 0||j===!0,U=it.dataReady;let gt=P(S,zt);Ot(i.TEXTURE_CUBE_MAP,S);let Z;if(Kt){Xt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Qt,zt.width,zt.height);for(let tt=0;tt<6;tt++){Z=Tt[tt].mipmaps;for(let Mt=0;Mt<Z.length;Mt++){const vt=Z[Mt];S.format!==gn?Ht!==null?Xt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,vt.width,vt.height,Ht,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,Qt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,vt.width,vt.height,Ht,At,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,Qt,vt.width,vt.height,0,Ht,At,vt.data)}}}else{if(Z=S.mipmaps,Xt&&fe){Z.length>0&&gt++;const tt=xt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Qt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(lt){Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Tt[tt].width,Tt[tt].height,Ht,At,Tt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Qt,Tt[tt].width,Tt[tt].height,0,Ht,At,Tt[tt].data);for(let Mt=0;Mt<Z.length;Mt++){const Vt=Z[Mt].image[tt].image;Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,Vt.width,Vt.height,Ht,At,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,Qt,Vt.width,Vt.height,0,Ht,At,Vt.data)}}else{Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ht,At,Tt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Qt,Ht,At,Tt[tt]);for(let Mt=0;Mt<Z.length;Mt++){const vt=Z[Mt];Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,Ht,At,vt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,Qt,Ht,At,vt.image[tt])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Q.__version=it.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function bt(T,S,H,j,it,Q){const Dt=r.convert(H.format,H.colorSpace),mt=r.convert(H.type),Et=v(H.internalFormat,Dt,mt,H.colorSpace),Kt=n.get(S),lt=n.get(H);if(lt.__renderTarget=S,!Kt.__hasExternalTextures){const Tt=Math.max(1,S.width>>Q),zt=Math.max(1,S.height>>Q);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,Et,Tt,zt,S.depth,0,Dt,mt,null):e.texImage2D(it,Q,Et,Tt,zt,0,Dt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,it,lt.__webglTexture,0,rt(S)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,it,lt.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(T,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const j=S.depthTexture,it=j&&j.isDepthTexture?j.type:null,Q=x(S.stencilBuffer,it),Dt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=rt(S);St(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Q,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,T)}else{const j=S.textures;for(let it=0;it<j.length;it++){const Q=j[it],Dt=r.convert(Q.format,Q.colorSpace),mt=r.convert(Q.type),Et=v(Q.internalFormat,Dt,mt,Q.colorSpace),Kt=rt(S);H&&St(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Et,S.width,S.height):St(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);const it=j.__webglTexture,Q=rt(S);if(S.depthTexture.format===Wi)St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(S.depthTexture.format===ji)St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function jt(T){const S=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=j}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,T)}else if(H){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),dt(S.__webglDepthbuffer[j],T,!1);else{const it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),dt(S.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(T,S,H){const j=n.get(T);S!==void 0&&bt(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&jt(T)}function Jt(T){const S=T.texture,H=n.get(T),j=n.get(S);T.addEventListener("dispose",R);const it=T.textures,Q=T.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,o.memory.textures++),Q){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let Et=0;Et<S.mipmaps.length;Et++)H.__webglFramebuffer[mt][Et]=i.createFramebuffer()}else H.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<S.mipmaps.length;mt++)H.__webglFramebuffer[mt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let mt=0,Et=it.length;mt<Et;mt++){const Kt=n.get(it[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&St(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const Et=it[mt];H.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);const Kt=r.convert(Et.format,Et.colorSpace),lt=r.convert(Et.type),Tt=v(Et.internalFormat,Kt,lt,Et.colorSpace,T.isXRRenderTarget===!0),zt=rt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ot(i.TEXTURE_CUBE_MAP,S);for(let mt=0;mt<6;mt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)bt(H.__webglFramebuffer[mt][Et],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et);else bt(H.__webglFramebuffer[mt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let mt=0,Et=it.length;mt<Et;mt++){const Kt=it[mt],lt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Ot(i.TEXTURE_2D,Kt),bt(H.__webglFramebuffer,T,Kt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(mt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),Ot(mt,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)bt(H.__webglFramebuffer[Et],T,S,i.COLOR_ATTACHMENT0,mt,Et);else bt(H.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,mt,0);m(S)&&p(mt),e.unbindTexture()}T.depthBuffer&&jt(T)}function st(T){const S=T.textures;for(let H=0,j=S.length;H<j;H++){const it=S[H];if(m(it)){const Q=M(T),Dt=n.get(it).__webglTexture;e.bindTexture(Q,Dt),p(Q),e.unbindTexture()}}}const nt=[],A=[];function It(T){if(T.samples>0){if(St(T)===!1){const S=T.textures,H=T.width,j=T.height;let it=i.COLOR_BUFFER_BIT;const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(T),mt=S.length>1;if(mt)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const Kt=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,it,i.NEAREST),l===!0&&(nt.length=0,A.length=0,nt.push(i.COLOR_ATTACHMENT0+Et),T.depthBuffer&&T.resolveDepthBuffer===!1&&(nt.push(Q),A.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const Kt=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(T){return Math.min(s.maxSamples,T.samples)}function St(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ut(T){const S=o.render.frame;d.get(T)!==S&&(d.set(T,S),T.update())}function Bt(T,S){const H=T.colorSpace,j=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Qi&&H!==Un&&(oe.getTransfer(H)===ue?(j!==gn||it!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function xt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Lt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=St}function ng(i,t){function e(n,s=Un){let r;const o=oe.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.BYTE;if(n===uc)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Is)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===gn)return i.RGBA;if(n===mc)return i.LUMINANCE;if(n===gc)return i.LUMINANCE_ALPHA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===_c)return i.RED;if(n===va)return i.RED_INTEGER;if(n===xc)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===ur||n===hr||n===fr||n===pr)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===No||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bo||n===zo||n===Ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bo||n===zo)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===Go||n===Vo||n===Wo||n===Xo||n===$o||n===qo||n===Yo||n===Zo||n===Jo||n===Ko||n===jo||n===Qo||n===ta)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$o)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ta)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mr||n===ea||n===na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mr)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===ia||n===sa||n===ra)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ra)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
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

}`;class rg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Kn({vertexShader:ig,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class og extends is{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null;const _=new rg,m=e.getContextAttributes();let p=null,M=null;const v=[],x=[],P=new B;let C=null;const R=new Qe;R.viewport=new he;const D=new Qe;D.viewport=new he;const w=[R,D],y=new Th;let I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ct=v[J];return ct===void 0&&(ct=new so,v[J]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(J){let ct=v[J];return ct===void 0&&(ct=new so,v[J]=ct),ct.getGripSpace()},this.getHand=function(J){let ct=v[J];return ct===void 0&&(ct=new so,v[J]=ct),ct.getHandSpace()};function z(J){const ct=x.indexOf(J.inputSource);if(ct===-1)return;const bt=v[ct];bt!==void 0&&(bt.update(J.inputSource,J.frame,c||o),bt.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",q);for(let J=0;J<v.length;J++){const ct=x[J];ct!==null&&(x[J]=null,v[J].disconnect(ct))}I=null,V=null,_.reset(),t.setRenderTarget(p),f=null,h=null,u=null,s=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,dt=null,Ut=null;m.depth&&(Ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=m.stencil?ji:Wi,dt=m.stencil?Ki:vi);const jt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(jt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Mi(h.textureWidth,h.textureHeight,{format:gn,type:Hn,depthTexture:new Nc(h.textureWidth,h.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const bt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mi(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(J){for(let ct=0;ct<J.removed.length;ct++){const bt=J.removed[ct],dt=x.indexOf(bt);dt>=0&&(x[dt]=null,v[dt].disconnect(bt))}for(let ct=0;ct<J.added.length;ct++){const bt=J.added[ct];let dt=x.indexOf(bt);if(dt===-1){for(let jt=0;jt<v.length;jt++)if(jt>=x.length){x.push(bt),dt=jt;break}else if(x[jt]===null){x[jt]=bt,dt=jt;break}if(dt===-1)break}const Ut=v[dt];Ut&&Ut.connect(bt)}}const X=new L,$=new L;function G(J,ct,bt){X.setFromMatrixPosition(ct.matrixWorld),$.setFromMatrixPosition(bt.matrixWorld);const dt=X.distanceTo($),Ut=ct.projectionMatrix.elements,jt=bt.projectionMatrix.elements,Lt=Ut[14]/(Ut[10]-1),Jt=Ut[14]/(Ut[10]+1),st=(Ut[9]+1)/Ut[5],nt=(Ut[9]-1)/Ut[5],A=(Ut[8]-1)/Ut[0],It=(jt[8]+1)/jt[0],rt=Lt*A,St=Lt*It,ut=dt/(-A+It),Bt=ut*-A;if(ct.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Bt),J.translateZ(ut),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ut[10]===-1)J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const xt=Lt+ut,T=Jt+ut,S=rt-Bt,H=St+(dt-Bt),j=st*Jt/T*xt,it=nt*Jt/T*xt;J.projectionMatrix.makePerspective(S,H,j,it,xt,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function at(J,ct){ct===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ct.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ct=J.near,bt=J.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(bt=_.depthFar)),y.near=D.near=R.near=ct,y.far=D.far=R.far=bt,(I!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,V=y.far),R.layers.mask=J.layers.mask|2,D.layers.mask=J.layers.mask|4,y.layers.mask=R.layers.mask|D.layers.mask;const dt=J.parent,Ut=y.cameras;at(y,dt);for(let jt=0;jt<Ut.length;jt++)at(Ut[jt],dt);Ut.length===2?G(y,R,D):y.projectionMatrix.copy(R.projectionMatrix),ft(J,y,dt)};function ft(J,ct,bt){bt===null?J.matrix.copy(ct.matrixWorld):(J.matrix.copy(bt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ct.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ct.projectionMatrix),J.projectionMatrixInverse.copy(ct.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ms*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let yt=null;function Ot(J,ct){if(d=ct.getViewerPose(c||o),g=ct,d!==null){const bt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let dt=!1;bt.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let Lt=0;Lt<bt.length;Lt++){const Jt=bt[Lt];let st=null;if(f!==null)st=f.getViewport(Jt);else{const A=u.getViewSubImage(h,Jt);st=A.viewport,Lt===0&&(t.setRenderTargetTextures(M,A.colorTexture,h.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(M))}let nt=w[Lt];nt===void 0&&(nt=new Qe,nt.layers.enable(Lt),nt.viewport=new he,w[Lt]=nt),nt.matrix.fromArray(Jt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Jt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(st.x,st.y,st.width,st.height),Lt===0&&(y.matrix.copy(nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(nt)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Lt=u.getDepthInformation(bt[0]);Lt&&Lt.isValid&&Lt.texture&&_.init(t,Lt,s.renderState)}}for(let bt=0;bt<v.length;bt++){const dt=x[bt],Ut=v[bt];dt!==null&&Ut!==void 0&&Ut.update(dt,ct,c||o)}yt&&yt(J,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const Zt=new $c;Zt.setAnimationLoop(Ot),this.setAnimationLoop=function(J){yt=J},this.dispose=function(){}}}const ci=new En,ag=new me;function lg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,ci.copy(x),ci.x*=-1,ci.y*=-1,ci.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(ci)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=s[M.id];x===void 0&&(g(M),x=d(M),s[M.id]=x,M.addEventListener("dispose",m));const P=v.program;n.updateUBOMapping(M,P);const C=t.render.frame;r[M.id]!==C&&(h(M),r[M.id]=C)}function d(M){const v=u();M.__bindingPointIndex=v;const x=i.createBuffer(),P=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const v=s[M.id],x=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,R=x.length;C<R;C++){const D=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,y=D.length;w<y;w++){const I=D[w];if(f(I,C,w,P)===!0){const V=I.__offset,z=Array.isArray(I.value)?I.value:[I.value];let Y=0;for(let q=0;q<z.length;q++){const X=z[q],$=_(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,V+Y,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,Y),Y+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,x,P){const C=M.value,R=v+"_"+x;if(P[R]===void 0)return typeof C=="number"||typeof C=="boolean"?P[R]=C:P[R]=C.clone(),!0;{const D=P[R];if(typeof C=="number"||typeof C=="boolean"){if(D!==C)return P[R]=C,!0}else if(D.equals(C)===!1)return D.copy(C),!0}return!1}function g(M){const v=M.uniforms;let x=0;const P=16;for(let R=0,D=v.length;R<D;R++){const w=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,I=w.length;y<I;y++){const V=w[y],z=Array.isArray(V.value)?V.value:[V.value];for(let Y=0,q=z.length;Y<q;Y++){const X=z[Y],$=_(X),G=x%P,at=G%$.boundary,ft=G+at;x+=at,ft!==0&&P-ft<$.storage&&(x+=P-ft),V.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=x,x+=$.storage}}}const C=x%P;return C>0&&(x+=P-C),M.__size=x,M.__cache={},this}function _(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class dg{constructor(t={}){const{canvas:e=fu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=Zn,this.toneMappingExposure=1;const x=this;let P=!1,C=0,R=0,D=null,w=-1,y=null;const I=new he,V=new he;let z=null;const Y=new ee(0);let q=0,X=e.width,$=e.height,G=1,at=null,ft=null;const yt=new he(0,0,X,$),Ot=new he(0,0,X,$);let Zt=!1;const J=new Ea;let ct=!1,bt=!1;this.transmissionResolutionScale=1;const dt=new me,Ut=new me,jt=new L,Lt=new he,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function nt(){return D===null?G:1}let A=n;function It(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ma}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),A===null){const F="webgl2";if(A=It(F,E),A===null)throw It(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let rt,St,ut,Bt,xt,T,S,H,j,it,Q,Dt,mt,Et,Kt,lt,Tt,zt,Ht,At,Qt,Xt,fe,U;function gt(){rt=new Mp(A),rt.init(),Xt=new ng(A,rt),St=new fp(A,rt,t,Xt),ut=new tg(A,rt),St.reverseDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),Bt=new bp(A),xt=new km,T=new eg(A,rt,ut,xt,St,Xt,Bt),S=new mp(x),H=new vp(x),j=new Ch(A),fe=new up(A,j),it=new yp(A,j,Bt,fe),Q=new wp(A,it,j,Bt),Ht=new Ep(A,St,T),lt=new pp(xt),Dt=new Hm(x,S,H,rt,St,fe,lt),mt=new lg(x,xt),Et=new Vm,Kt=new Zm(rt),zt=new dp(x,S,H,ut,Q,f,l),Tt=new jm(x,Q,St),U=new cg(A,Bt,St,ut),At=new hp(A,rt,Bt),Qt=new Sp(A,rt,Bt),Bt.programs=Dt.programs,x.capabilities=St,x.extensions=rt,x.properties=xt,x.renderLists=Et,x.shadowMap=Tt,x.state=ut,x.info=Bt}gt();const Z=new og(x,A);this.xr=Z,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(X,$,!1))},this.getSize=function(E){return E.set(X,$)},this.setSize=function(E,F,k=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,$=F,e.width=Math.floor(E*G),e.height=Math.floor(F*G),k===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(X*G,$*G).floor()},this.setDrawingBufferSize=function(E,F,k){X=E,$=F,G=k,e.width=Math.floor(E*k),e.height=Math.floor(F*k),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(yt)},this.setViewport=function(E,F,k,W){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,F,k,W),ut.viewport(I.copy(yt).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Ot)},this.setScissor=function(E,F,k,W){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,F,k,W),ut.scissor(V.copy(Ot).multiplyScalar(G).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(E){ut.setScissorTest(Zt=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){ft=E},this.getClearColor=function(E){return E.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,k=!0){let W=0;if(E){let O=!1;if(D!==null){const ot=D.texture.format;O=ot===ya||ot===Ma||ot===va}if(O){const ot=D.texture.type,_t=ot===Hn||ot===vi||ot===vs||ot===Ki||ot===_a||ot===xa,wt=zt.getClearColor(),Ct=zt.getClearAlpha(),kt=wt.r,Gt=wt.g,Nt=wt.b;_t?(g[0]=kt,g[1]=Gt,g[2]=Nt,g[3]=Ct,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=kt,_[1]=Gt,_[2]=Nt,_[3]=Ct,A.clearBufferiv(A.COLOR,0,_))}else W|=A.COLOR_BUFFER_BIT}F&&(W|=A.DEPTH_BUFFER_BIT),k&&(W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),zt.dispose(),Et.dispose(),Kt.dispose(),xt.dispose(),S.dispose(),H.dispose(),Q.dispose(),fe.dispose(),U.dispose(),Dt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Da),Z.removeEventListener("sessionend",Ua),ni.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=Bt.autoReset,F=Tt.enabled,k=Tt.autoUpdate,W=Tt.needsUpdate,O=Tt.type;gt(),Bt.autoReset=E,Tt.enabled=F,Tt.autoUpdate=k,Tt.needsUpdate=W,Tt.type=O}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Vt(E){const F=E.target;F.removeEventListener("dispose",Vt),xe(F)}function xe(E){Ie(E),xt.remove(E)}function Ie(E){const F=xt.get(E).programs;F!==void 0&&(F.forEach(function(k){Dt.releaseProgram(k)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,k,W,O,ot){F===null&&(F=Jt);const _t=O.isMesh&&O.matrixWorld.determinant()<0,wt=sd(E,F,k,W,O);ut.setMaterial(W,_t);let Ct=k.index,kt=1;if(W.wireframe===!0){if(Ct=it.getWireframeAttribute(k),Ct===void 0)return;kt=2}const Gt=k.drawRange,Nt=k.attributes.position;let ne=Gt.start*kt,le=(Gt.start+Gt.count)*kt;ot!==null&&(ne=Math.max(ne,ot.start*kt),le=Math.min(le,(ot.start+ot.count)*kt)),Ct!==null?(ne=Math.max(ne,0),le=Math.min(le,Ct.count)):Nt!=null&&(ne=Math.max(ne,0),le=Math.min(le,Nt.count));const Se=le-ne;if(Se<0||Se===1/0)return;fe.setup(O,W,wt,k,Ct);let ve,re=At;if(Ct!==null&&(ve=j.get(Ct),re=Qt,re.setIndex(ve)),O.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*nt()),re.setMode(A.LINES)):re.setMode(A.TRIANGLES);else if(O.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),ut.setLineWidth(Ft*nt()),O.isLineSegments?re.setMode(A.LINES):O.isLineLoop?re.setMode(A.LINE_LOOP):re.setMode(A.LINE_STRIP)}else O.isPoints?re.setMode(A.POINTS):O.isSprite&&re.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ft=O._multiDrawStarts,Pe=O._multiDrawCounts,ce=O._multiDrawCount,dn=Ct?j.get(Ct).bytesPerElement:1,Ei=xt.get(W).currentProgram.getUniforms();for(let $e=0;$e<ce;$e++)Ei.setValue(A,"_gl_DrawID",$e),re.render(Ft[$e]/dn,Pe[$e])}else if(O.isInstancedMesh)re.renderInstances(ne,Se,O.count);else if(k.isInstancedBufferGeometry){const Ft=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Pe=Math.min(k.instanceCount,Ft);re.renderInstances(ne,Se,Pe)}else re.render(ne,Se)};function de(E,F,k){E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1?(E.side=Ue,E.needsUpdate=!0,Fs(E,F,k),E.side=zn,E.needsUpdate=!0,Fs(E,F,k),E.side=pn):Fs(E,F,k)}this.compile=function(E,F,k=null){k===null&&(k=E),p=Kt.get(k),p.init(F),v.push(p),k.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==k&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ot=O.material;if(ot)if(Array.isArray(ot))for(let _t=0;_t<ot.length;_t++){const wt=ot[_t];de(wt,k,O),W.add(wt)}else de(ot,k,O),W.add(ot)}),p=v.pop(),W},this.compileAsync=function(E,F,k=null){const W=this.compile(E,F,k);return new Promise(O=>{function ot(){if(W.forEach(function(_t){xt.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){O(E);return}setTimeout(ot,10)}rt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let cn=null;function An(E){cn&&cn(E)}function Da(){ni.stop()}function Ua(){ni.start()}const ni=new $c;ni.setAnimationLoop(An),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(E){cn=E,Z.setAnimationLoop(E),E===null?ni.stop():ni.start()},Z.addEventListener("sessionstart",Da),Z.addEventListener("sessionend",Ua),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,F,D),p=Kt.get(E,v.length),p.init(F),v.push(p),Ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Ut),bt=this.localClippingEnabled,ct=lt.init(this.clippingPlanes,bt),m=Et.get(E,M.length),m.init(),M.push(m),Z.enabled===!0&&Z.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&Nr(ot,F,-1/0,x.sortObjects)}Nr(E,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(at,ft),st=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,st&&zt.addToRenderList(m,E),this.info.render.frame++,ct===!0&&lt.beginShadows();const k=p.state.shadowsArray;Tt.render(k,E,F),ct===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ot=F.cameras;if(O.length>0)for(let _t=0,wt=ot.length;_t<wt;_t++){const Ct=ot[_t];Fa(W,O,E,Ct)}st&&zt.render(E);for(let _t=0,wt=ot.length;_t<wt;_t++){const Ct=ot[_t];Na(m,E,Ct,Ct.viewport)}}else O.length>0&&Fa(W,O,E,F),st&&zt.render(E),Na(m,E,F);D!==null&&R===0&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(x,E,F),fe.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],ct===!0&&lt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Nr(E,F,k,W){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){W&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ut);const _t=Q.update(E),wt=E.material;wt.visible&&m.push(E,_t,wt,k,Lt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){const _t=Q.update(E),wt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Lt.copy(_t.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(Ut)),Array.isArray(wt)){const Ct=_t.groups;for(let kt=0,Gt=Ct.length;kt<Gt;kt++){const Nt=Ct[kt],ne=wt[Nt.materialIndex];ne&&ne.visible&&m.push(E,_t,ne,k,Lt.z,Nt)}}else wt.visible&&m.push(E,_t,wt,k,Lt.z,null)}}const ot=E.children;for(let _t=0,wt=ot.length;_t<wt;_t++)Nr(ot[_t],F,k,W)}function Na(E,F,k,W){const O=E.opaque,ot=E.transmissive,_t=E.transparent;p.setupLightsView(k),ct===!0&&lt.setGlobalState(x.clippingPlanes,k),W&&ut.viewport(I.copy(W)),O.length>0&&Ns(O,F,k),ot.length>0&&Ns(ot,F,k),_t.length>0&&Ns(_t,F,k),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Fa(E,F,k,W){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Mi(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Is:Hn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ot=p.state.transmissionRenderTarget[W.id],_t=W.viewport||I;ot.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);const wt=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(Y),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),st&&zt.render(k);const Ct=x.toneMapping;x.toneMapping=Zn;const kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ct===!0&&lt.setGlobalState(x.clippingPlanes,W),Ns(E,k,W),T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Nt=0,ne=F.length;Nt<ne;Nt++){const le=F[Nt],Se=le.object,ve=le.geometry,re=le.material,Ft=le.group;if(re.side===pn&&Se.layers.test(W.layers)){const Pe=re.side;re.side=Ue,re.needsUpdate=!0,Oa(Se,k,W,ve,re,Ft),re.side=Pe,re.needsUpdate=!0,Gt=!0}}Gt===!0&&(T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot))}x.setRenderTarget(wt),x.setClearColor(Y,q),kt!==void 0&&(W.viewport=kt),x.toneMapping=Ct}function Ns(E,F,k){const W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ot=E.length;O<ot;O++){const _t=E[O],wt=_t.object,Ct=_t.geometry,kt=W===null?_t.material:W,Gt=_t.group;wt.layers.test(k.layers)&&Oa(wt,F,k,Ct,kt,Gt)}}function Oa(E,F,k,W,O,ot){E.onBeforeRender(x,F,k,W,O,ot),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,F,k,W,E,ot),O.transparent===!0&&O.side===pn&&O.forceSinglePass===!1?(O.side=Ue,O.needsUpdate=!0,x.renderBufferDirect(k,F,W,O,E,ot),O.side=zn,O.needsUpdate=!0,x.renderBufferDirect(k,F,W,O,E,ot),O.side=pn):x.renderBufferDirect(k,F,W,O,E,ot),E.onAfterRender(x,F,k,W,O,ot)}function Fs(E,F,k){F.isScene!==!0&&(F=Jt);const W=xt.get(E),O=p.state.lights,ot=p.state.shadowsArray,_t=O.state.version,wt=Dt.getParameters(E,O.state,ot,F,k),Ct=Dt.getProgramCacheKey(wt);let kt=W.programs;W.environment=E.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",Vt),kt=new Map,W.programs=kt);let Gt=kt.get(Ct);if(Gt!==void 0){if(W.currentProgram===Gt&&W.lightsStateVersion===_t)return za(E,wt),Gt}else wt.uniforms=Dt.getUniforms(E),E.onBeforeCompile(wt,x),Gt=Dt.acquireProgram(wt,Ct),kt.set(Ct,Gt),W.uniforms=wt.uniforms;const Nt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),za(E,wt),W.needsLights=od(E),W.lightsStateVersion=_t,W.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=Gt,W.uniformsList=null,Gt}function Ba(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=gr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function za(E,F){const k=xt.get(E);k.outputColorSpace=F.outputColorSpace,k.batching=F.batching,k.batchingColor=F.batchingColor,k.instancing=F.instancing,k.instancingColor=F.instancingColor,k.instancingMorph=F.instancingMorph,k.skinning=F.skinning,k.morphTargets=F.morphTargets,k.morphNormals=F.morphNormals,k.morphColors=F.morphColors,k.morphTargetsCount=F.morphTargetsCount,k.numClippingPlanes=F.numClippingPlanes,k.numIntersection=F.numClipIntersection,k.vertexAlphas=F.vertexAlphas,k.vertexTangents=F.vertexTangents,k.toneMapping=F.toneMapping}function sd(E,F,k,W,O){F.isScene!==!0&&(F=Jt),T.resetTextureUnits();const ot=F.fog,_t=W.isMeshStandardMaterial?F.environment:null,wt=D===null?x.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Qi,Ct=(W.isMeshStandardMaterial?H:S).get(W.envMap||_t),kt=W.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Gt=!!k.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!k.morphAttributes.position,ne=!!k.morphAttributes.normal,le=!!k.morphAttributes.color;let Se=Zn;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Se=x.toneMapping);const ve=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,re=ve!==void 0?ve.length:0,Ft=xt.get(W),Pe=p.state.lights;if(ct===!0&&(bt===!0||E!==y)){const Fe=E===y&&W.id===w;lt.setState(W,E,Fe)}let ce=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Pe.state.version||Ft.outputColorSpace!==wt||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==Ct||W.fog===!0&&Ft.fog!==ot||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==kt||Ft.vertexTangents!==Gt||Ft.morphTargets!==Nt||Ft.morphNormals!==ne||Ft.morphColors!==le||Ft.toneMapping!==Se||Ft.morphTargetsCount!==re)&&(ce=!0):(ce=!0,Ft.__version=W.version);let dn=Ft.currentProgram;ce===!0&&(dn=Fs(W,F,O));let Ei=!1,$e=!1,os=!1;const ge=dn.getUniforms(),Ze=Ft.uniforms;if(ut.useProgram(dn.program)&&(Ei=!0,$e=!0,os=!0),W.id!==w&&(w=W.id,$e=!0),Ei||y!==E){ut.buffers.depth.getReversed()?(dt.copy(E.projectionMatrix),mu(dt),gu(dt),ge.setValue(A,"projectionMatrix",dt)):ge.setValue(A,"projectionMatrix",E.projectionMatrix),ge.setValue(A,"viewMatrix",E.matrixWorldInverse);const ke=ge.map.cameraPosition;ke!==void 0&&ke.setValue(A,jt.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&ge.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ge.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,$e=!0,os=!0)}if(O.isSkinnedMesh){ge.setOptional(A,O,"bindMatrix"),ge.setOptional(A,O,"bindMatrixInverse");const Fe=O.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ge.setValue(A,"boneTexture",Fe.boneTexture,T))}O.isBatchedMesh&&(ge.setOptional(A,O,"batchingTexture"),ge.setValue(A,"batchingTexture",O._matricesTexture,T),ge.setOptional(A,O,"batchingIdTexture"),ge.setValue(A,"batchingIdTexture",O._indirectTexture,T),ge.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(A,"batchingColorTexture",O._colorsTexture,T));const Je=k.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Ht.update(O,k,dn),($e||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,ge.setValue(A,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ze.envMap.value=Ct,Ze.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(Ze.envMapIntensity.value=F.environmentIntensity),$e&&(ge.setValue(A,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&rd(Ze,os),ot&&W.fog===!0&&mt.refreshFogUniforms(Ze,ot),mt.refreshMaterialUniforms(Ze,W,G,$,p.state.transmissionRenderTarget[E.id]),gr.upload(A,Ba(Ft),Ze,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(gr.upload(A,Ba(Ft),Ze,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ge.setValue(A,"center",O.center),ge.setValue(A,"modelViewMatrix",O.modelViewMatrix),ge.setValue(A,"normalMatrix",O.normalMatrix),ge.setValue(A,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Fe=W.uniformsGroups;for(let ke=0,Fr=Fe.length;ke<Fr;ke++){const ii=Fe[ke];U.update(ii,dn),U.bind(ii,dn)}}return dn}function rd(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function od(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,F,k){xt.get(E.texture).__webglTexture=F,xt.get(E.depthTexture).__webglTexture=k;const W=xt.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=k===void 0,W.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const k=xt.get(E);k.__webglFramebuffer=F,k.__useDefaultFramebuffer=F===void 0};const ad=A.createFramebuffer();this.setRenderTarget=function(E,F=0,k=0){D=E,C=F,R=k;let W=!0,O=null,ot=!1,_t=!1;if(E){const Ct=xt.get(E);if(Ct.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(Ct.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Ct.__hasExternalTextures)T.rebindTextures(E,xt.get(E.texture).__webglTexture,xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Nt=E.depthTexture;if(Ct.__boundDepthTexture!==Nt){if(Nt!==null&&xt.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(_t=!0);const Gt=xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?O=Gt[F][k]:O=Gt[F],ot=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?O=xt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[k]:O=Gt,I.copy(E.viewport),V.copy(E.scissor),z=E.scissorTest}else I.copy(yt).multiplyScalar(G).floor(),V.copy(Ot).multiplyScalar(G).floor(),z=Zt;if(k!==0&&(O=ad),ut.bindFramebuffer(A.FRAMEBUFFER,O)&&W&&ut.drawBuffers(E,O),ut.viewport(I),ut.scissor(V),ut.setScissorTest(z),ot){const Ct=xt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ct.__webglTexture,k)}else if(_t){const Ct=xt.get(E.texture),kt=F;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ct.__webglTexture,k,kt)}else if(E!==null&&k!==0){const Ct=xt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ct.__webglTexture,k)}w=-1},this.readRenderTargetPixels=function(E,F,k,W,O,ot,_t){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){ut.bindFramebuffer(A.FRAMEBUFFER,wt);try{const Ct=E.texture,kt=Ct.format,Gt=Ct.type;if(!St.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-W&&k>=0&&k<=E.height-O&&A.readPixels(F,k,W,O,Xt.convert(kt),Xt.convert(Gt),ot)}finally{const Ct=D!==null?xt.get(D).__webglFramebuffer:null;ut.bindFramebuffer(A.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,F,k,W,O,ot,_t){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){const Ct=E.texture,kt=Ct.format,Gt=Ct.type;if(!St.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-W&&k>=0&&k<=E.height-O){ut.bindFramebuffer(A.FRAMEBUFFER,wt);const Nt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.bufferData(A.PIXEL_PACK_BUFFER,ot.byteLength,A.STREAM_READ),A.readPixels(F,k,W,O,Xt.convert(kt),Xt.convert(Gt),0);const ne=D!==null?xt.get(D).__webglFramebuffer:null;ut.bindFramebuffer(A.FRAMEBUFFER,ne);const le=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await pu(A,le,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ot),A.deleteBuffer(Nt),A.deleteSync(le),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,k=0){E.isTexture!==!0&&(ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-k),O=Math.floor(E.image.width*W),ot=Math.floor(E.image.height*W),_t=F!==null?F.x:0,wt=F!==null?F.y:0;T.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,_t,wt,O,ot),ut.unbindTexture()};const ld=A.createFramebuffer(),cd=A.createFramebuffer();this.copyTextureToTexture=function(E,F,k=null,W=null,O=0,ot=null){E.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],F=arguments[2],ot=arguments[3]||0,k=null),ot===null&&(O!==0?(ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=O,O=0):ot=0);let _t,wt,Ct,kt,Gt,Nt,ne,le,Se;const ve=E.isCompressedTexture?E.mipmaps[ot]:E.image;if(k!==null)_t=k.max.x-k.min.x,wt=k.max.y-k.min.y,Ct=k.isBox3?k.max.z-k.min.z:1,kt=k.min.x,Gt=k.min.y,Nt=k.isBox3?k.min.z:0;else{const Je=Math.pow(2,-O);_t=Math.floor(ve.width*Je),wt=Math.floor(ve.height*Je),E.isDataArrayTexture?Ct=ve.depth:E.isData3DTexture?Ct=Math.floor(ve.depth*Je):Ct=1,kt=0,Gt=0,Nt=0}W!==null?(ne=W.x,le=W.y,Se=W.z):(ne=0,le=0,Se=0);const re=Xt.convert(F.format),Ft=Xt.convert(F.type);let Pe;F.isData3DTexture?(T.setTexture3D(F,0),Pe=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),Pe=A.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),Pe=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);const ce=A.getParameter(A.UNPACK_ROW_LENGTH),dn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ei=A.getParameter(A.UNPACK_SKIP_PIXELS),$e=A.getParameter(A.UNPACK_SKIP_ROWS),os=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ve.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ve.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,kt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Gt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Nt);const ge=E.isDataArrayTexture||E.isData3DTexture,Ze=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const Je=xt.get(E),Fe=xt.get(F),ke=xt.get(Je.__renderTarget),Fr=xt.get(Fe.__renderTarget);ut.bindFramebuffer(A.READ_FRAMEBUFFER,ke.__webglFramebuffer),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let ii=0;ii<Ct;ii++)ge&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(E).__webglTexture,O,Nt+ii),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(F).__webglTexture,ot,Se+ii)),A.blitFramebuffer(kt,Gt,_t,wt,ne,le,_t,wt,A.DEPTH_BUFFER_BIT,A.NEAREST);ut.bindFramebuffer(A.READ_FRAMEBUFFER,null),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||xt.has(E)){const Je=xt.get(E),Fe=xt.get(F);ut.bindFramebuffer(A.READ_FRAMEBUFFER,ld),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,cd);for(let ke=0;ke<Ct;ke++)ge?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Je.__webglTexture,O,Nt+ke):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Je.__webglTexture,O),Ze?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Fe.__webglTexture,ot,Se+ke):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Fe.__webglTexture,ot),O!==0?A.blitFramebuffer(kt,Gt,_t,wt,ne,le,_t,wt,A.COLOR_BUFFER_BIT,A.NEAREST):Ze?A.copyTexSubImage3D(Pe,ot,ne,le,Se+ke,kt,Gt,_t,wt):A.copyTexSubImage2D(Pe,ot,ne,le,kt,Gt,_t,wt);ut.bindFramebuffer(A.READ_FRAMEBUFFER,null),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ze?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Pe,ot,ne,le,Se,_t,wt,Ct,re,Ft,ve.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(Pe,ot,ne,le,Se,_t,wt,Ct,re,ve.data):A.texSubImage3D(Pe,ot,ne,le,Se,_t,wt,Ct,re,Ft,ve):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ot,ne,le,_t,wt,re,Ft,ve.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ot,ne,le,ve.width,ve.height,re,ve.data):A.texSubImage2D(A.TEXTURE_2D,ot,ne,le,_t,wt,re,Ft,ve);A.pixelStorei(A.UNPACK_ROW_LENGTH,ce),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,dn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ei),A.pixelStorei(A.UNPACK_SKIP_ROWS,$e),A.pixelStorei(A.UNPACK_SKIP_IMAGES,os),ot===0&&F.generateMipmaps&&A.generateMipmap(Pe),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,F,k=null,W=null,O=0){return E.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,W=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,k,W,O)},this.initRenderTarget=function(E){xt.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){C=0,R=0,D=null,ut.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class ug extends Lc{constructor(){super();const t=new We;t.deleteAttribute("uv");const e=new xn({side:Ue}),n=new xn,s=new Xc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new te(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new te(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new te(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new te(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new te(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const d=new te(t,n);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);const u=new te(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const h=new te(t,zi(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const f=new te(t,zi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new te(t,zi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new te(t,zi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new te(t,zi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new te(t,zi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function zi(i){const t=new wn;return t.color.setScalar(i),t}const hs=new L;function je(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;hs.copy(t),hs[n]=0,hs.normalize();const c=.5*o/(o+a),d=1-hs.angleTo(i)/l;return Math.sign(hs[e])===1?d*c:a/(o+a)+c+c*(1-d)}class hg extends We{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,f=d.length/6,g=new L,_=.5/s;for(let m=0,p=0;m<d.length;m+=3,p+=2)switch(a.fromArray(d,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),d[m+0]=c.x*Math.sign(a.x)+l.x*r,d[m+1]=c.y*Math.sign(a.y)+l.y*r,d[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),h[p+0]=je(g,l,"z","y",r,n),h[p+1]=1-je(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),h[p+0]=1-je(g,l,"z","y",r,n),h[p+1]=1-je(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),h[p+0]=1-je(g,l,"x","z",r,t),h[p+1]=je(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),h[p+0]=1-je(g,l,"x","z",r,t),h[p+1]=1-je(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),h[p+0]=1-je(g,l,"x","y",r,t),h[p+1]=1-je(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),h[p+0]=je(g,l,"x","y",r,t),h[p+1]=1-je(g,l,"y","x",r,e);break}}}const Pt=new Map;function Me(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function ye(i,t=!0){const e=new Uc(i);return e.colorSpace=t?Ge:Un,e.anisotropy=4,e.needsUpdate=!0,e}function Sn(i){const t=i.replace("#",""),e=parseInt(t,16);return[e>>16&255,e>>8&255,e&255]}function Ia(i="circle"){const t=`shadow:v2:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=Me(256,256);if(i==="rect"){const r=n.createRadialGradient(128,128,38,128,128,126);r.addColorStop(0,"rgba(38, 22, 36, 0.42)"),r.addColorStop(.55,"rgba(38, 22, 36, 0.2)"),r.addColorStop(1,"rgba(38, 22, 36, 0)"),n.fillStyle=r,n.beginPath(),n.roundRect(12,12,232,232,48),n.fill()}else{const r=n.createRadialGradient(128,128,10,128,128,122);r.addColorStop(0,"rgba(38, 22, 36, 0.46)"),r.addColorStop(.45,"rgba(38, 22, 36, 0.24)"),r.addColorStop(1,"rgba(38, 22, 36, 0)"),n.fillStyle=r,n.fillRect(0,0,256,256)}const s=ye(e,!1);return Pt.set(t,s),s}function ti(i,t,e,n=17,s=3200){let r=n;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let a=0;a<s;a++){const l=o()*t,c=o()*e,d=.6+o()*1.4;i.fillStyle=o()>.5?"rgba(255, 255, 255, 0.022)":"rgba(42, 24, 38, 0.024)",i.fillRect(l,c,d,d)}}function bi(i,t,e,{cornerHex:n="#52302c",floorHex:s="#482824",cornerSide:r="left",warmSpots:o=[]}={}){const[a,l,c]=Sn(n),d=r==="right"?i.createLinearGradient(t,0,t*.56,0):i.createLinearGradient(0,0,t*.44,0);d.addColorStop(0,`rgba(${a},${l},${c},0.52)`),d.addColorStop(.22,`rgba(${a},${l},${c},0.31)`),d.addColorStop(.55,`rgba(${a},${l},${c},0.1)`),d.addColorStop(1,`rgba(${a},${l},${c},0)`),i.fillStyle=d,i.fillRect(0,0,t,e);const[u,h,f]=Sn(s),g=i.createLinearGradient(0,e,0,e*.56);g.addColorStop(0,`rgba(${u},${h},${f},0.4)`),g.addColorStop(.25,`rgba(${u},${h},${f},0.18)`),g.addColorStop(.6,`rgba(${u},${h},${f},0.05)`),g.addColorStop(1,`rgba(${u},${h},${f},0)`),i.fillStyle=g,i.fillRect(0,0,t,e);const _=i.createLinearGradient(0,0,0,26);_.addColorStop(0,"rgba(255, 244, 232, 0.08)"),_.addColorStop(1,"rgba(255, 244, 232, 0)"),i.fillStyle=_,i.fillRect(0,0,t,26);for(const m of o){const p=m.u*t,M=(1-m.v)*e,v=(m.r??.28)*t,[x,P,C]=Sn(m.color??"#ffcf88"),R=m.alpha??.36,D=i.createRadialGradient(p,M,4,p,M,v);D.addColorStop(0,`rgba(${x},${P},${C},${R})`),D.addColorStop(.45,`rgba(${x},${P},${C},${R*.42})`),D.addColorStop(1,`rgba(${x},${P},${C},0)`),i.fillStyle=D,i.fillRect(0,0,t,e)}}function Xl({baseHex:i="#dfb6bf",cornerHex:t="#8d5d6b",floorHex:e="#865865",cornerSide:n="left",warmSpots:s=[]}={}){const r=s.map(h=>`${h.u},${h.v},${h.r},${h.color},${h.alpha??.36}`).join("|"),o=`wallAO:${i}:${t}:${e}:${n}:${r}`;if(Pt.has(o))return Pt.get(o);const a=512,l=512,[c,d]=Me(a,l);d.fillStyle=i,d.fillRect(0,0,a,l),ti(d,a,l,101,3400),bi(d,a,l,{cornerHex:t,floorHex:e,cornerSide:n,warmSpots:s});const u=ye(c,!0);return u.wrapS=pe,u.wrapT=pe,Pt.set(o,u),u}function Ts({brickHex:i="#9a523c",mortarHex:t="#52342c",cornerHex:e="#3a1f1c",cornerSide:n="left",warmSpots:s=[]}={}){const r=s.map(x=>`${x.u},${x.v},${x.r},${x.color},${x.alpha??.4}`).join("|"),o=`brickWall:${i}:${t}:${e}:${n}:${r}`;if(Pt.has(o))return Pt.get(o);const a=512,l=512,[c,d]=Me(a,l);d.fillStyle=t,d.fillRect(0,0,a,l);const[u,h,f]=Sn(i),g=16,_=l/g,m=64;let p=421;const M=()=>(p=p*1664525+1013904223>>>0,p/4294967296);for(let x=0;x<g;x++){const P=x%2*(m/2);for(let C=-m;C<a+m;C+=m){const R=(M()-.5)*32,D=Math.max(0,Math.min(255,Math.round(u+R))),w=Math.max(0,Math.min(255,Math.round(h+R*.72))),y=Math.max(0,Math.min(255,Math.round(f+R*.6)));d.fillStyle=`rgb(${D},${w},${y})`,d.beginPath(),d.roundRect(C+P+2.5,x*_+2.5,m-5,_-5,3),d.fill()}}ti(d,a,l,513,3e3),bi(d,a,l,{cornerHex:e,floorHex:e,cornerSide:n,warmSpots:s});const v=ye(c,!0);return v.wrapS=pe,v.wrapT=pe,Pt.set(o,v),v}function fg({upperHex:i="#6c6864",tileHex:t="#e9e3d8",groutHex:e="#c5bdb0",splitV:n=.62,cornerHex:s="#3a3430",warmSpots:r=[]}={}){const o=r.map(m=>`${m.u},${m.v},${m.r},${m.color},${m.alpha??.36}`).join("|"),a=`subwayWall:${i}:${t}:${e}:${n}:${s}:${o}`;if(Pt.has(a))return Pt.get(a);const l=512,c=512,[d,u]=Me(l,c),h=Math.round((1-n)*c);u.fillStyle=i,u.fillRect(0,0,l,h),u.fillStyle=e,u.fillRect(0,h,l,c-h);const f=22,g=46;for(let m=h+3,p=0;m<c;m+=f,p++){const M=p%2*(g/2);for(let v=-g;v<l+g;v+=g)u.fillStyle=t,u.beginPath(),u.roundRect(v+M+1.5,m+1.5,g-3,f-3,2),u.fill()}u.fillStyle="#d6cfc3",u.fillRect(0,h-4,l,6),ti(u,l,c,619,2200),bi(u,l,c,{cornerHex:s,floorHex:s,cornerSide:"left",warmSpots:r});const _=ye(d,!0);return _.wrapS=pe,_.wrapT=pe,Pt.set(a,_),_}function pg({woodHex:i="#9c6b3b",seamHex:t="#613e1e",cornerHex:e="#3a2210",warmSpots:n=[]}={}){const s=n.map(h=>`${h.u},${h.v},${h.r},${h.color},${h.alpha??.42}`).join("|"),r=`woodWall:${i}:${t}:${e}:${s}`;if(Pt.has(r))return Pt.get(r);const o=512,a=512,[l,c]=Me(o,a);c.fillStyle=i,c.fillRect(0,0,o,a);const d=128;for(let h=0;h<o;h+=d)c.fillStyle=h/d%2===0?"rgba(255,220,168,0.05)":"rgba(42,20,6,0.06)",c.fillRect(h,0,d,a),c.fillStyle=t,c.fillRect(h,0,3,a),c.fillStyle="rgba(218, 174, 112, 0.28)",c.fillRect(h+3,0,2,a);c.fillStyle=t,c.fillRect(0,0,o,72),ti(c,o,a,733,2400),bi(c,o,a,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:n});const u=ye(l,!0);return u.wrapS=pe,u.wrapT=pe,Pt.set(r,u),u}function As({baseHex:i="#8c7e6a",mottleHex:t="#6b5e4d",cornerHex:e="#3a3128",warmSpots:n=[]}={}){const s=n.map(m=>`${m.u},${m.v},${m.r},${m.color},${m.alpha??.35}`).join("|"),r=`concreteWall:${i}:${t}:${e}:${s}`;if(Pt.has(r))return Pt.get(r);const o=512,a=512,[l,c]=Me(o,a);c.fillStyle=i,c.fillRect(0,0,o,a);const[d,u,h]=Sn(t);let f=881;const g=()=>(f=f*1664525+1013904223>>>0,f/4294967296);for(let m=0;m<65;m++){const p=g()*o,M=g()*a,v=34+g()*88,x=c.createRadialGradient(p,M,4,p,M,v);x.addColorStop(0,`rgba(${d},${u},${h},0.22)`),x.addColorStop(1,`rgba(${d},${u},${h},0)`),c.fillStyle=x,c.fillRect(p-v,M-v,v*2,v*2)}ti(c,o,a,887,3800),bi(c,o,a,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:n});const _=ye(l,!0);return _.wrapS=pe,_.wrapT=pe,Pt.set(r,_),_}function mg({upperHex:i="#9c7852",lowerHex:t="#2a3347",trimHex:e="#75563b",splitV:n=.42,cornerHex:s="#241c24",warmSpots:r=[]}={}){const o=r.map(g=>`${g.u},${g.v},${g.r},${g.color},${g.alpha??.36}`).join("|"),a=`wainscot:${i}:${t}:${e}:${n}:${s}:${o}`;if(Pt.has(a))return Pt.get(a);const l=512,c=512,[d,u]=Me(l,c),h=Math.round((1-n)*c);u.fillStyle=i,u.fillRect(0,0,l,h),u.fillStyle=t,u.fillRect(0,h,l,c-h);for(let g=24;g<l-24;g+=96)u.strokeStyle="rgba(255, 224, 186, 0.08)",u.lineWidth=3,u.strokeRect(g,h+24,72,c-h-46);u.fillStyle=e,u.fillRect(0,h-12,l,18),ti(u,l,c,941,2400),bi(u,l,c,{cornerHex:s,floorHex:s,cornerSide:"left",warmSpots:r});const f=ye(d,!0);return f.wrapS=pe,f.wrapT=pe,Pt.set(a,f),f}function gg({baseHex:i="#34313c",inkHex:t="#ede8e0",cornerHex:e="#1a1820",flipTextX:n=!0,warmSpots:s=[]}={}){const r=s.map(h=>`${h.u},${h.v},${h.r},${h.color},${h.alpha??.35}`).join("|"),o=`kanji:${i}:${t}:${e}:${n}:${r}`;if(Pt.has(o))return Pt.get(o);const a=512,l=512,[c,d]=Me(a,l);d.fillStyle=i,d.fillRect(0,0,a,l),ti(d,a,l,991,3200),d.save(),d.translate(a*.56,0),n&&d.scale(-1,1),d.strokeStyle=t,d.fillStyle=t,d.globalAlpha=.88,d.font="bold 126px serif",d.textAlign="center",d.fillText("ぎる",0,l*.44),d.font="bold 34px sans-serif",d.globalAlpha=.48,d.fillText("SLURP · RAMEN",0,l*.56),d.restore(),bi(d,a,l,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:s});const u=ye(c,!0);return u.wrapS=pe,u.wrapT=pe,Pt.set(o,u),u}function _g({lightHex:i="#e6dac8",darkHex:t="#38343a",cornerHex:e="#2a2222"}={}){const n=`checker:${i}:${t}:${e}`;if(Pt.has(n))return Pt.get(n);const s=512,r=512,[o,a]=Me(s,r);a.fillStyle=i,a.fillRect(0,0,s,r);const l=48;a.save(),a.translate(s/2,r/2),a.rotate(Math.PI/4);for(let _=-12;_<=12;_++)for(let m=-12;m<=12;m++)(_+m)%2===0&&(a.fillStyle=t,a.fillRect(_*l,m*l,l-1,l-1));a.restore();const[c,d,u]=Sn(e),h=a.createLinearGradient(0,0,s*.36,0);h.addColorStop(0,`rgba(${c},${d},${u},0.46)`),h.addColorStop(.4,`rgba(${c},${d},${u},0.16)`),h.addColorStop(1,`rgba(${c},${d},${u},0)`),a.fillStyle=h,a.fillRect(0,0,s,r);const f=a.createLinearGradient(0,0,0,r*.36);f.addColorStop(0,`rgba(${c},${d},${u},0.46)`),f.addColorStop(.4,`rgba(${c},${d},${u},0.16)`),f.addColorStop(1,`rgba(${c},${d},${u},0)`),a.fillStyle=f,a.fillRect(0,0,s,r);const g=ye(o,!0);return g.wrapS=pe,g.wrapT=pe,Pt.set(n,g),g}function $l(i="#c9453c",t="#f7efe4"){const e=`gingham:${i}:${t}`;if(Pt.has(e))return Pt.get(e);const[n,s]=Me(128,128),[r,o,a]=Sn(i);s.fillStyle=t,s.fillRect(0,0,128,128),s.fillStyle=`rgba(${r},${o},${a},0.48)`;for(let c=0;c<128;c+=32)s.fillRect(c,0,16,128),s.fillRect(0,c,128,16);const l=ye(n,!0);return l.wrapS=l.wrapT=xi,l.repeat.set(3.5,3.5),Pt.set(e,l),l}function xg(){const i="zebraPly";if(Pt.has(i))return Pt.get(i);const[t,e]=Me(256,256);e.fillStyle="#e8dfd1",e.fillRect(0,0,256,256),e.strokeStyle="#252624",e.lineWidth=7;for(let s=-20;s<280;s+=22){e.beginPath();for(let r=0;r<=256;r+=16){const o=s+Math.sin(r*.045+s*.08)*14;r===0?e.moveTo(o,r):e.lineTo(o,r)}e.stroke()}const n=ye(t,!0);return n.wrapS=n.wrapT=xi,n.repeat.set(1.5,2.5),Pt.set(i,n),n}function vg(i="ТОМ ЯМ • SANUK & SABAI • CHANG • "){const t=`led:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=Me(1024,128);n.fillStyle="#181a18",n.fillRect(0,0,1024,128),n.fillStyle="#fff8ea",n.font="bold 54px monospace",n.textBaseline="middle",n.fillText(i+i,16,66),n.fillStyle="rgba(24, 26, 24, 0.35)";for(let r=0;r<1024;r+=8)n.fillRect(r,0,2,128);for(let r=0;r<128;r+=8)n.fillRect(0,r,1024,2);const s=ye(e,!0);return s.wrapS=xi,s.wrapT=pe,Pt.set(t,s),s}function Mg({baseHex:i="#e6c8d0",cornerHex:t="#8d5d6b"}={}){const e=`floorAO:${i}:${t}`;if(Pt.has(e))return Pt.get(e);const n=512,s=512,[r,o]=Me(n,s);o.fillStyle=i,o.fillRect(0,0,n,s),ti(o,n,s,307,3600);const[a,l,c]=Sn(t),d=o.createLinearGradient(0,0,n*.38,0);d.addColorStop(0,`rgba(${a},${l},${c},0.34)`),d.addColorStop(.28,`rgba(${a},${l},${c},0.16)`),d.addColorStop(.65,`rgba(${a},${l},${c},0.04)`),d.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=d,o.fillRect(0,0,n,s);const u=o.createLinearGradient(0,0,0,s*.38);u.addColorStop(0,`rgba(${a},${l},${c},0.34)`),u.addColorStop(.28,`rgba(${a},${l},${c},0.16)`),u.addColorStop(.65,`rgba(${a},${l},${c},0.04)`),u.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=u,o.fillRect(0,0,n,s);const h=o.createRadialGradient(24,24,6,24,24,225);h.addColorStop(0,`rgba(${a},${l},${c},0.28)`),h.addColorStop(.45,`rgba(${a},${l},${c},0.1)`),h.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=h,o.fillRect(0,0,n,s);const f=ye(r,!0);return f.wrapS=pe,f.wrapT=pe,Pt.set(e,f),f}function yg({skinHex:i="#f5d2be",eyeHex:t="#2c2023",blushHex:e="#eb9aa0"}={}){const n=`face:${i}:${t}:${e}`;if(Pt.has(n))return Pt.get(n);const s=512,r=256,[o,a]=Me(s,r);a.fillStyle=i,a.fillRect(0,0,s,r);const l=s*.25,c=r*.5,[d,u,h]=Sn(e);for(const g of[-33,33]){const _=a.createRadialGradient(l+g,c+12,1,l+g,c+12,15);_.addColorStop(0,`rgba(${d},${u},${h},0.5)`),_.addColorStop(.6,`rgba(${d},${u},${h},0.17)`),_.addColorStop(1,`rgba(${d},${u},${h},0)`),a.fillStyle=_,a.fillRect(l+g-18,c-6,36,36)}a.fillStyle=t;for(const g of[-21,21])a.beginPath(),a.ellipse(l+g,c+2,4.2,5.8,0,0,Math.PI*2),a.fill(),a.fillStyle="rgba(255,255,255,0.88)",a.beginPath(),a.arc(l+g-1.2,c-.2,1.4,0,Math.PI*2),a.fill(),a.fillStyle=t;a.strokeStyle="rgba(84, 56, 52, 0.56)",a.lineWidth=2.2,a.lineCap="round";for(const g of[-1,1])a.beginPath(),a.arc(l+g*21,c-8,6.8,Math.PI*1.18,Math.PI*1.82),a.stroke();a.strokeStyle="rgba(136, 70, 68, 0.72)",a.lineWidth=2.2,a.beginPath(),a.arc(l,c+11.5,7.2,.18*Math.PI,.82*Math.PI),a.stroke();const f=ye(o,!0);return Pt.set(n,f),f}function Sg(){const i="cornerAO";if(Pt.has(i))return Pt.get(i);const[t,e]=Me(64,128),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(45, 28, 42, 0.24)"),n.addColorStop(.35,"rgba(45, 28, 42, 0.09)"),n.addColorStop(1,"rgba(45, 28, 42, 0)"),e.fillStyle=n,e.fillRect(0,0,64,128);const s=ye(t,!1);return Pt.set(i,s),s}function bg(i="#ffd89a"){const t=`glow:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=Me(256,256),[s,r,o]=Sn(i),a=n.createRadialGradient(128,128,6,128,128,124);a.addColorStop(0,`rgba(${s},${r},${o},0.62)`),a.addColorStop(.42,`rgba(${s},${r},${o},0.25)`),a.addColorStop(1,`rgba(${s},${r},${o},0)`),n.fillStyle=a,n.fillRect(0,0,256,256);const l=ye(e,!0);return Pt.set(t,l),l}function Eg(i="#e6c57a",t="#f5e4bc",e="#edd299"){const n=`rug:${i}:${t}:${e}`;if(Pt.has(n))return Pt.get(n);const[s,r]=Me(512,512);r.fillStyle=i,r.fillRect(0,0,512,512);const o=[{r:248,col:i},{r:215,col:t},{r:162,col:e},{r:102,col:t},{r:55,col:i}];for(const l of o)r.beginPath(),r.arc(256,256,l.r,0,Math.PI*2),r.fillStyle=l.col,r.fill();r.strokeStyle="rgba(255, 255, 255, 0.32)",r.lineWidth=3,r.setLineDash([8,8]);for(const l of[232,186,132])r.beginPath(),r.arc(256,256,l,0,Math.PI*2),r.stroke();r.setLineDash([]);const a=ye(s,!0);return Pt.set(n,a),a}function Kc(i="#edd5b5",t="#dfc19c"){const e=`wood:${i}:${t}`;if(Pt.has(e))return Pt.get(e);const[n,s]=Me(512,512);s.fillStyle=i,s.fillRect(0,0,512,512);const r=64;s.strokeStyle=t,s.lineWidth=2;for(let a=0;a<512;a+=r)s.fillStyle=a/r%2===0?"rgba(255,255,255,0.06)":"rgba(90,55,30,0.03)",s.fillRect(0,a,512,r),s.beginPath(),s.moveTo(0,a),s.lineTo(512,a),s.stroke(),s.strokeStyle="rgba(130, 92, 60, 0.08)",s.beginPath(),s.moveTo(0,a+22),s.bezierCurveTo(150,a+14,340,a+32,512,a+20),s.stroke(),s.strokeStyle=t;const o=ye(n,!0);return o.wrapS=o.wrapT=xi,o.repeat.set(1.5,1.5),Pt.set(e,o),o}function br(i="spb_street"){const t=`vista:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=Me(256,320),s=n.createLinearGradient(0,0,0,320);i==="stained_glass"?(s.addColorStop(0,"#729bb2"),s.addColorStop(.6,"#b7d4d9"),s.addColorStop(1,"#dcebe6")):i==="gulf_ice"?(s.addColorStop(0,"#30486d"),s.addColorStop(.58,"#6688b5"),s.addColorStop(1,"#b8d1eb")):(s.addColorStop(0,"#1f2844"),s.addColorStop(.55,"#424e73"),s.addColorStop(1,"#8c7a94")),n.fillStyle=s,n.fillRect(0,0,256,320),n.fillStyle="rgba(255, 232, 184, 0.92)",n.beginPath(),n.arc(185,58,20,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.75)";for(const[o,a,l]of[[38,42,2],[75,28,1.5],[115,62,2.2],[52,88,1.4],[140,36,1.8],[220,92,1.5]])n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill();if(i==="dome_roofs"){n.fillStyle="#2d324c",n.beginPath(),n.arc(88,228,42,Math.PI,0),n.lineTo(130,320),n.lineTo(46,320),n.fill(),n.fillRect(85,168,6,20),n.fillStyle="#3d3f5a",n.fillRect(168,155,24,165),n.fillRect(0,232,256,88),n.fillStyle="#e8ecf6",n.fillRect(0,230,256,7),n.fillRect(166,152,28,5),n.fillStyle="#ffcf7a";for(const[o,a]of[[24,252],[68,258],[138,252],[212,260]])n.fillRect(o,a,14,18)}else if(i==="stained_glass"){n.fillStyle="rgba(72, 128, 102, 0.55)";for(const[o,a,l]of[[50,240,48],[130,255,58],[210,235,44]])n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}else{n.fillStyle="#474f72",n.fillRect(10,175,110,145),n.fillRect(136,155,112,165),n.fillStyle="#eef3fc",n.fillRect(8,172,114,7),n.fillRect(134,152,116,7),n.fillStyle="#ffda8e";for(const[o,a]of[[30,198],[72,198],[30,242],[156,182],[198,182],[198,228]])n.beginPath(),n.roundRect(o,a,20,28,3),n.fill()}n.fillStyle="rgba(255, 255, 255, 0.85)";for(let o=0;o<24;o++)n.beginPath(),n.arc((o*47+19)%246+5,(o*61+13)%290+10,1.8+o%3*.8,0,Math.PI*2),n.fill();const r=ye(e,!0);return Pt.set(t,r),r}function wg(i="starry_spb"){const t=`art:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=Me(256,320);if(i==="botanical"){n.fillStyle="#f7efe3",n.fillRect(0,0,256,320),n.fillStyle="#e7cbbd",n.beginPath(),n.arc(128,145,76,0,Math.PI*2),n.fill(),n.fillStyle="#4f7f64";for(const[r,o,a,l,c]of[[128,155,26,68,0],[92,180,20,52,-.5],[164,178,20,52,.5]])n.save(),n.translate(r,o),n.rotate(c),n.beginPath(),n.ellipse(0,0,a,l,0,0,Math.PI*2),n.fill(),n.restore();n.fillStyle="#d47c5d",n.fillRect(88,232,80,54)}else if(i==="coffee_print")n.fillStyle="#f6ece0",n.fillRect(0,0,256,320),n.fillStyle="#d98a6c",n.beginPath(),n.arc(128,130,68,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.roundRect(76,136,104,82,[10,10,44,44]),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=10,n.beginPath(),n.arc(182,172,18,-Math.PI/2,Math.PI/2),n.stroke(),n.fillStyle="#4a3d39",n.font="bold 26px sans-serif",n.textAlign="center",n.fillText("SPB · 18:00",128,274);else if(i==="vinyl_cover")n.fillStyle="#eed7de",n.fillRect(0,0,256,320),n.fillStyle="#e07a5f",n.beginPath(),n.arc(128,148,86,0,Math.PI*2),n.fill(),n.fillStyle="#2d3142",n.beginPath(),n.arc(128,148,56,0,Math.PI*2),n.fill(),n.fillStyle="#f4d35e",n.beginPath(),n.arc(128,148,18,0,Math.PI*2),n.fill();else if(i==="ramen_poster")n.fillStyle="#f5e7dc",n.fillRect(0,0,256,320),n.fillStyle="#ee6c6c",n.beginPath(),n.arc(128,128,64,0,Math.PI*2),n.fill(),n.fillStyle="#334257",n.beginPath(),n.arc(128,175,76,0,Math.PI),n.fill(),n.strokeStyle="#334257",n.lineWidth=8,n.beginPath(),n.moveTo(155,86),n.lineTo(205,165),n.moveTo(175,82),n.lineTo(220,165),n.stroke();else if(i==="pizza_print"){n.fillStyle="#f8eedf",n.fillRect(0,0,256,320),n.fillStyle="#e3b05d",n.beginPath(),n.moveTo(128,56),n.lineTo(212,248),n.lineTo(44,248),n.closePath(),n.fill(),n.fillStyle="#d45a44";for(const[r,o]of[[128,145],[104,200],[150,208]])n.beginPath(),n.arc(r,o,16,0,Math.PI*2),n.fill()}else if(i==="jazz_sax")n.fillStyle="#f1dce3",n.fillRect(0,0,256,320),n.fillStyle="#9c4a66",n.fillRect(28,28,200,264),n.fillStyle="#f6c86e",n.beginPath(),n.arc(128,130,52,0,Math.PI*2),n.fill(),n.fillStyle="#3f2a35",n.fillRect(92,160,72,110);else if(i==="la_dolce_vita")n.fillStyle="#f2e4ce",n.fillRect(0,0,256,320),n.fillStyle="#b93f32",n.fillRect(18,22,220,208),n.fillStyle="#f5cb78",n.beginPath(),n.arc(128,128,62,0,Math.PI*2),n.fill(),n.fillStyle="#252126",n.beginPath(),n.arc(128,122,34,0,Math.PI*2),n.fill(),n.font="bold 24px serif",n.textAlign="center",n.fillText("LA DOLCE VITA",128,272);else if(i==="ramen_brush")n.fillStyle="#2a2832",n.fillRect(0,0,256,320),n.strokeStyle="#f4efe6",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(64,92),n.lineTo(192,92),n.moveTo(128,60),n.lineTo(116,224),n.moveTo(74,156),n.lineTo(186,148),n.stroke(),n.fillStyle="#e56e5c",n.fillRect(168,218,42,42);else{const r=n.createLinearGradient(0,0,0,320);r.addColorStop(0,"#3a5b88"),r.addColorStop(.65,"#729ac6"),r.addColorStop(1,"#4c7b5c"),n.fillStyle=r,n.fillRect(0,0,256,320),n.fillStyle="#f7e58b",n.beginPath(),n.arc(185,78,26,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(240, 246, 255, 0.72)",n.lineWidth=10,n.beginPath(),n.arc(92,118,34,.2,Math.PI*1.45),n.stroke(),n.fillStyle="#5a8f6a",n.beginPath(),n.moveTo(0,250),n.quadraticCurveTo(90,195,256,240),n.lineTo(256,320),n.lineTo(0,320),n.fill()}const s=ye(e,!0);return Pt.set(t,s),s}function Tg(i="latte"){const t=`food:${i}`;if(Pt.has(t))return Pt.get(t);const[e,n]=Me(256,256);if(i==="latte")n.fillStyle="#a8744e",n.fillRect(0,0,256,256),n.fillStyle="#fff5ea",n.beginPath(),n.arc(105,112,34,0,Math.PI*2),n.arc(151,112,34,0,Math.PI*2),n.moveTo(73,125),n.lineTo(128,192),n.lineTo(183,125),n.fill();else if(i==="tomyum"){n.fillStyle="#e55f38",n.fillRect(0,0,256,256),n.strokeStyle="rgba(255, 232, 206, 0.75)",n.lineWidth=14,n.beginPath(),n.arc(128,128,58,.4,4.2),n.stroke(),n.strokeStyle="#ff9d7a",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.arc(108,118,28,.3,3.8),n.stroke(),n.fillStyle="#7bbd5c",n.beginPath(),n.arc(165,152,24,0,Math.PI),n.fill(),n.fillStyle="#3c8c4c";for(const[r,o]of[[86,165],[148,86],[134,132]])n.beginPath(),n.arc(r,o,8,0,Math.PI*2),n.fill()}else if(i==="ramen"){n.fillStyle="#e6b268",n.fillRect(0,0,256,256),n.strokeStyle="#f8dea0",n.lineWidth=10;for(let r=0;r<4;r++)n.beginPath(),n.arc(128,145,34+r*14,.2,Math.PI-.2),n.stroke();n.fillStyle="#fff9f0",n.beginPath(),n.ellipse(90,96,28,36,-.3,0,Math.PI*2),n.fill(),n.fillStyle="#ff9933",n.beginPath(),n.arc(92,100,14,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(164,112,22,0,Math.PI*2),n.fill(),n.strokeStyle="#f07f9c",n.lineWidth=5,n.beginPath(),n.arc(164,112,10,0,Math.PI*1.7),n.stroke(),n.fillStyle="#2d4034",n.fillRect(142,48,44,34)}else if(i==="pizza"){n.fillStyle="#e8be7d",n.fillRect(0,0,256,256),n.fillStyle="#de6349",n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.fill(),n.fillStyle="#fff4d8";for(const[r,o]of[[92,92],[164,96],[128,132],[88,164],[162,164]])n.beginPath(),n.arc(r,o,22,0,Math.PI*2),n.fill();n.fillStyle="#c43e33";for(const[r,o]of[[126,78],[80,128],[174,130],[126,178],[104,114],[150,150]])n.beginPath(),n.arc(r,o,14,0,Math.PI*2),n.fill();n.fillStyle="#538a57";for(const[r,o]of[[128,128],[108,165],[148,92]])n.beginPath(),n.ellipse(r,o,10,5,.4,0,Math.PI*2),n.fill()}else n.fillStyle="#d9985b",n.fillRect(0,0,256,256),n.strokeStyle="#9c5a2d",n.lineWidth=14,n.beginPath(),n.arc(128,128,66,0,Math.PI*2),n.stroke(),n.strokeStyle="#fff4e4",n.lineWidth=12,n.beginPath(),n.arc(128,128,36,0,Math.PI*1.6),n.stroke();const s=ye(e,!0);return Pt.set(t,s),s}function qn(i){return typeof i=="string"?i.startsWith("#")?i:`#${i}`:`#${Number(i).toString(16).padStart(6,"0")}`}function Cs(i,t,e=.35){const n=f=>{const g=parseInt(qn(f).slice(1),16);return[g>>16&255,g>>8&255,g&255]},[s,r,o]=n(i),[a,l,c]=n(t),d=Math.round(s+(a-s)*e),u=Math.round(r+(l-r)*e),h=Math.round(o+(c-o)*e);return`#${((1<<24)+(d<<16)+(u<<8)+h).toString(16).slice(1)}`}function cr(i,t,e,n,s){const r=i.attributes.position,o=new Float32Array(r.count*2);for(let a=0;a<r.count;a++){const l=Math.max(0,Math.min(1,(r.getX(a)-t)/e)),c=Math.max(0,Math.min(1,(r.getY(a)-n)/s));o[a*2]=l,o[a*2+1]=c}i.setAttribute("uv",new en(o,2))}function N(i,t={}){return new xn({color:i,roughness:t.roughness??.68,metalness:t.metalness??.03,...t})}function On(i=14413567,t={}){return new xn({color:i,roughness:t.roughness??.14,metalness:t.metalness??.12,transparent:!0,opacity:t.opacity??.34,...t})}function ie(i,t=1.35,e={}){return new xn({color:i,emissive:i,emissiveIntensity:t,roughness:.35,metalness:.04,...e})}function K(i,t,e,n=.08,s=3){return new hg(i,t,e,s,Math.min(n,i*.46,t*.46,e*.46))}function b(i,t,{pos:e=[0,0,0],rot:n=[0,0,0],scale:s=[1,1,1],cast:r=!0,receive:o=!0}={}){const a=new te(i,t);return a.position.set(...e),a.rotation.set(...n),a.scale.set(...s),a.castShadow=r,a.receiveShadow=o,a}function ae(i,t=1,e=1,n=.004,s="circle",r=.72){const o=new wn({map:Ia(s),transparent:!0,opacity:r,depthWrite:!1}),a=new te(new nn(t,e),o);return a.rotation.x=-Math.PI/2,a.position.y=n,a.renderOrder=1,i.add(a),a}function jc(i,t,e,n=1.5,s="#ffd89a",r=.78){const o=new wn({map:bg(s),transparent:!0,opacity:r,depthWrite:!1}),a=new te(new nn(n,n),o);return a.position.set(...t),a.rotation.y=e,i.add(a),a}function Ag(i,t,e={}){i.background=new ee(t);const n=new bh(e.skyColor??16772054,e.groundColor??5453884,e.hemiIntensity??.48);i.add(n);const s=new Ml(e.keyColor??16771276,e.keyIntensity??1.6);s.position.set(...e.keyPos??[-1.4,8.6,7.8]),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=2,s.shadow.camera.far=24,s.shadow.camera.left=-4.4,s.shadow.camera.right=4.4,s.shadow.camera.top=4.4,s.shadow.camera.bottom=-4.4,s.shadow.bias=-4e-4,s.shadow.normalBias=.015,s.shadow.radius=5,i.add(s);const r=new Ml(e.rimColor??14465186,e.rimIntensity??.28);r.position.set(5.4,4.2,-3.6),i.add(r);const o=new Xc(e.warmColor??16758888,e.warmIntensity??1.75,10,1.45);return o.position.set(...e.warmPos??[.65,1.85,-.85]),i.add(o),{hemi:n,key:s,rim:r,warm:o}}function ql(i,t){const e=new Rr,n=i/2,s=Math.min(t,n*.8);return e.moveTo(-n+s,-n),e.lineTo(n-s,-n),e.quadraticCurveTo(n,-n,n,-n+s),e.lineTo(n,n-s),e.quadraticCurveTo(n,n,n-s,n),e.lineTo(-n+s,n),e.quadraticCurveTo(-n,n,-n,n-s),e.lineTo(-n,-n+s),e.quadraticCurveTo(-n,-n,-n+s,-n),e}function Cg(i,t,e=.82){const n=new Rr,s=i/2,r=Math.min(e,i*.4,t*.48);return n.moveTo(-s,0),n.lineTo(s,0),n.lineTo(s,t-r),n.quadraticCurveTo(s,t,s-r,t),n.lineTo(-s,t),n.closePath(),n}function sn(i,{floorColor:t=15124688,floorMap:e=null,woodFloorHex:n=null,woodLineHex:s=null,leftWallColor:r=14067378,rightWallColor:o=14727104,leftWallMap:a=null,rightWallMap:l=null,seamColor:c=null,cornerAOColor:d=null,trimColor:u=null,wallHeight:h=3.1,size:f=4.7,outdoor:g=!1,pebbleColors:_=[15045029,15912574,10463464],leftWarmSpots:m=[],rightWarmSpots:p=[]}={}){const M=new Rt,v=f/2,x=qn(d??Cs(o,"#3b1e20",.45));ae(M,f+1.85,f+1.85,-.45,"rect",.65);const P=.08,C=ql(f,.56),R=new yr(C,{depth:.24,bevelEnabled:!0,bevelThickness:P,bevelSize:P,bevelSegments:6,curveSegments:20});cr(R,-v-P,f+P*2,-v-P,f+P*2);const D=e||Mg({baseHex:qn(t),cornerHex:x}),w=N(16777215,{map:D,roughness:g?.68:.78}),y=b(R,w,{pos:[0,-.32,0],rot:[-Math.PI/2,0,0],cast:!0,receive:!0});if(M.add(y),n){const X=ql(f-.14,.48),$=new Ca(X,16);cr($,-v+.07,f-.14,-v+.07,f-.14);const G=N(16777215,{map:Kc(n,s||"#d4b795"),roughness:.72}),at=new te($,G);at.rotation.x=-Math.PI/2,at.position.y=.002,at.receiveShadow=!0,M.add(at)}if(!g){const G=Cg(f,h,.82),at={depth:.26,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:5,curveSegments:20},ft=-v+.04,yt=nt=>{const A=new yr(G,at),It=A.attributes.position;for(let rt=0;rt<It.count;rt++){if(It.getX(rt)>-v+.06)continue;const St=It.getZ(rt);It.setX(rt,ft+(nt?.26-St:St))}return A.computeVertexNormals(),A},Ot=yt(!0);cr(Ot,-v-.06,f+.06*2,0,h+.06);const Zt=a||Xl({baseHex:qn(r),cornerHex:x,floorHex:x,cornerSide:"left",warmSpots:m}),J=b(Ot,N(16777215,{map:Zt,roughness:.8}),{pos:[ft+.26,-.02,0],rot:[0,-Math.PI/2,0]}),ct=yt(!1);cr(ct,-v-.06,f+.06*2,0,h+.06);const bt=l||Xl({baseHex:qn(o),cornerHex:x,floorHex:x,cornerSide:"left",warmSpots:p}),dt=b(ct,N(16777215,{map:bt,roughness:.8}),{pos:[0,-.02,ft],rot:[0,0,0]}),Ut=c?qn(c):Cs(qn(r),x,.44),jt=b(new et(.15,.15,h+.02,18),N(Ut,{roughness:.8}),{pos:[-v+.26+.03,h/2-.01,-v+.26+.03]});M.add(J,dt,jt);const Lt=new wn({map:Sg(),transparent:!0,opacity:.72,depthWrite:!1}),Jt=new te(new nn(f-.65,.34),Lt);Jt.rotation.order="YXZ",Jt.rotation.set(-Math.PI/2,Math.PI/2,0),Jt.position.set(-v+.26+.24,.004,.12);const st=new te(new nn(f-.65,.34),Lt);if(st.rotation.set(-Math.PI/2,0,0),st.position.set(.12,.004,-v+.26+.24),M.add(Jt,st),u){const nt=N(u,{roughness:.65});M.add(b(K(.055,.11,f-.36,.024),nt,{pos:[-v+.26+.08,.055,.08],cast:!1}),b(K(f-.36,.11,.055,.024),nt,{pos:[.08,.055,-v+.26+.08],cast:!1}))}}const I=[new B(0,-.042),new B(.11,-.042),new B(.165,-.015),new B(.165,.015),new B(.11,.042),new B(0,.042)],V=new ze(I,24),z=[];[[1.82,-.34,2.86],[2.3,-.35,2.58],[2.72,-.33,2.22]].forEach((X,$)=>{const G=b(V,N(_[$%_.length],{roughness:.38,metalness:.04}),{pos:X}),at=new te(new nn(.46,.46),new wn({map:Ia("circle"),transparent:!0,opacity:.56,depthWrite:!1}));at.rotation.x=-Math.PI/2,at.position.set(X[0],-.44,X[2]),M.add(G,at),z.push({mesh:G,baseY:X[1],phase:$*1.4})}),i.add(M);function q(X){for(const $ of z)$.mesh.position.y=$.baseY+Math.sin(X*1.7+$.phase)*.032}return{root:M,update:q}}function Us(i=[0,0,0],t=1.25,e=["#e6c57a","#f6e7c3","#edd299"]){const n=new Rt;n.position.set(...i),ae(n,t*2.15,t*2.15,.003,"circle",.55);const s=N(e[0],{roughness:.88}),r=N(16777215,{map:Eg(e[0],e[1],e[2]||e[0]),roughness:.9}),o=new te(new et(t,t*1.01,.042,42),[s,r,s]);return o.position.y=.022,o.receiveShadow=!0,n.add(o),n}function Ne(i=[0,0,0],t=0,e=15244456,n=14267529){const s=new Rt;s.position.set(...i),s.rotation.y=t,ae(s,.76,.76,.004,"circle",.72);const r=N(e,{roughness:.84}),o=N(n,{roughness:.54});s.add(b(K(.48,.115,.48,.055,4),r,{pos:[0,.34,0]})),s.add(b(K(.49,.38,.115,.055,4),r,{pos:[0,.55,-.195]}),b(K(.36,.24,.075,.036,3),N(Cs(e,"#ffffff",.18),{roughness:.88}),{pos:[0,.51,-.135],rot:[-.08,0,0]}),b(K(.105,.23,.42,.05,4),r,{pos:[-.215,.46,-.02]}),b(K(.105,.23,.42,.05,4),r,{pos:[.215,.46,-.02]}));const a=new et(.028,.018,.34,12);for(const[l,c,d,u]of[[-.16,-.16,-.1,.1],[.16,-.16,-.1,-.1],[-.16,.16,.1,.1],[.16,.16,.1,-.1]])s.add(b(a,o,{pos:[l,.16,c],rot:[d,0,u]}));return s}function Er(i=[0,0,0],t=15244200,e=14465423){const n=new Rt;n.position.set(...i),ae(n,.54,.54,.004,"circle",.68);const s=N(e,{roughness:.55}),r=[new B(0,0),new B(.19,0),new B(.21,.032),new B(.19,.068),new B(0,.072)];n.add(b(new ze(r,28),N(t,{roughness:.76}),{pos:[0,.305,0]}));const o=new et(.025,.016,.34,12);for(let a=0;a<3;a++){const l=a/3*Math.PI*2;n.add(b(o,s,{pos:[Math.cos(l)*.11,.16,Math.sin(l)*.11],rot:[Math.sin(l)*.14,0,-Math.cos(l)*.14]}))}return n}function ei(i=[0,0,0],{radius:t=.52,height:e=.56,topColor:n=16049098,legColor:s=14069892,woodTex:r=!0}={}){const o=new Rt;o.position.set(...i),ae(o,t*2.25,t*2.25,.004,"circle",.76);const a=r?N(n,{map:Kc("#f4e2c7","#e5cba8"),roughness:.56}):N(n,{roughness:.52}),l=[new B(0,0),new B(t*.94,0),new B(t,.028),new B(t*.96,.064),new B(0,.064)],c=b(new ze(l,36),a,{pos:[0,e-.032,0]});o.add(c);const d=N(s,{roughness:.48}),u=[new B(0,0),new B(.25,0),new B(.24,.025),new B(.085,.055),new B(.048,e*.52),new B(.085,e-.03),new B(0,e-.03)];return o.add(b(new ze(u,28),d,{pos:[0,0,0]})),o}function Rs(i=[0,2.45,0],{shadeColor:t=16042116,glowColor:e=16771258,cordLen:n=.6}={}){const s=new Rt;s.position.set(...i);const r=[new B(0,.19),new B(.045,.185),new B(.11,.135),new B(.205,0),new B(.185,0),new B(.095,.12),new B(0,.165)];return s.add(b(new et(.012,.012,n,8),N(7234156),{pos:[0,.18+n/2,0],cast:!1}),b(new ze(r,28),N(t,{roughness:.42,side:pn}),{pos:[0,-.02,0]}),b(new qt(.066,14,12),ie(e,1.85),{pos:[0,-.01,0],cast:!1})),s}function wr(i=[0,1.6,-2],t=0,e=.65,n=.82,s=10252888,r="starry_spb"){const o=new Rt;o.position.set(...i),o.rotation.y=t;const a=new te(new nn(e+.14,n+.14),new wn({map:Ia("rect"),transparent:!0,opacity:.4,depthWrite:!1}));a.position.set(.01,-.02,.005),o.add(a),o.add(b(K(e,n,.055,.025),N(s,{roughness:.55}),{pos:[0,0,.03]}));const l=new xn({map:wg(r),roughness:.62,metalness:.02});return o.add(b(new nn(e-.1,n-.1),l,{pos:[0,0,.062],cast:!1})),o}function Ps({pos:i=[-2.05,1.55,.3],rotY:t=0,width:e=1.4,height:n=1.45,frameColor:s=16050146,vistaTheme:r="spb_street",arched:o=!1}={}){const a=new Rt;a.position.set(...i),a.rotation.y=t;const l=N(s,{roughness:.58}),c=new xn({map:br(r),emissive:16777215,emissiveMap:br(r),emissiveIntensity:.42,roughness:.25});return a.add(b(K(.12,n,e,.05),l,{pos:[0,0,0]})),a.add(b(K(.24,.075,e+.14,.03),l,{pos:[.06,-n/2,0]})),a.add(b(new We(.03,n-.18,e-.18),c,{pos:[.052,0,0],cast:!1})),o&&a.add(b(new et(e/2,e/2,.12,26),l,{pos:[0,n/2,0],rot:[0,0,Math.PI/2]}),b(new et((e-.18)/2,(e-.18)/2,.03,24),c,{pos:[.052,n/2,0],rot:[0,0,Math.PI/2],cast:!1})),a.add(b(K(.05,n-.12,.04,.015),l,{pos:[.06,0,0],cast:!1}),b(K(.05,.04,e-.12,.015),l,{pos:[.06,.12,0],cast:!1})),a.add(b(new et(.065,.048,.09,12),N(15047812),{pos:[.1,-n/2+.08,e*.25]}),b(new qt(.058,10,10),N(6921074),{pos:[.1,-n/2+.14,e*.25],scale:[1,1.3,1]})),a}function jn(i=[0,0,0],{potColor:t=15246482,leafColor:e=6067302,scale:n=1}={}){const s=new Rt;s.position.set(...i),s.scale.setScalar(n),ae(s,.64,.64,.004,"circle",.68);const r=N(t,{roughness:.66}),o=[new B(0,0),new B(.135,0),new B(.165,.12),new B(.195,.28),new B(.21,.34),new B(.185,.34),new B(.168,.29),new B(0,.29)];s.add(b(new ze(o,28),r,{pos:[0,0,0]}),b(new et(.17,.17,.03,18),N(6572606),{pos:[0,.31,0],cast:!1}));const a=new et(.016,.012,.28,8);for(let h=0;h<12;h++){const f=h/12*Math.PI*2;s.add(b(a,r,{pos:[Math.cos(f)*.172,.16,Math.sin(f)*.172],rot:[Math.sin(f)*.14,0,-Math.cos(f)*.14],cast:!1}))}const l=N(Cs(e,"#3f6e49",.22),{roughness:.6}),c=N(e,{roughness:.56}),d=N(Cs(e,"#a7d68d",.28),{roughness:.54}),u=new $i(.044,.22,5,10);for(let h=0;h<9;h++){const f=h/9*Math.PI*2+h%2*.14,g=.44+h%3*.13,_=.16+h%3*.07,m=new ys([new L(Math.cos(f)*.03,.31,Math.sin(f)*.03),new L(Math.cos(f)*(_*.55),.31+g*.68,Math.sin(f)*(_*.55)),new L(Math.cos(f)*_,.31+g,Math.sin(f)*_)]);s.add(b(new es(m,12,.013,6,!1),l,{cast:!0}));const p=m.getPoint(.86);s.add(b(u,h%3===0?d:c,{pos:[p.x+Math.cos(f)*.04,p.y+.05,p.z+Math.sin(f)*.04],rot:[Math.sin(f)*.65,-f,-Math.cos(f)*.65],scale:[1.35,1,.26]}))}return s}function Qc(i=[0,.78,-1.5],t=16049116){const e=new Rt;e.position.set(...i);const n=N(t,{roughness:.42,metalness:.1}),s=N(14476011,{roughness:.22,metalness:.72}),r=N(9329730,{roughness:.55}),o=[new B(0,0),new B(.03,0),new B(.042,.072),new B(.034,.072),new B(.025,.012),new B(0,.012)],a=new ze(o,16);return e.add(b(K(.56,.36,.36,.06,4),n,{pos:[0,.18,0]}),b(K(.52,.022,.32,.01),s,{pos:[0,.37,0]}),b(new et(.034,.034,.02,16),s,{pos:[0,.28,.185],rot:[Math.PI/2,0,0]}),b(K(.48,.052,.17,.02),s,{pos:[0,.026,.185]}),b(new et(.044,.044,.06,14),s,{pos:[-.12,.21,.2]}),b(new et(.014,.012,.11,8),r,{pos:[-.12,.18,.27],rot:[Math.PI/2+.12,0,0]}),b(new et(.044,.044,.06,14),s,{pos:[.12,.21,.2]}),b(new et(.014,.012,.11,8),r,{pos:[.12,.18,.27],rot:[Math.PI/2+.12,0,0]}),b(new et(.008,.008,.13,8),s,{pos:[.22,.18,.18],rot:[.2,0,-.25]}),b(new et(.038,.046,.082,14),s,{pos:[.2,.09,.21]}),b(a,N(16777215),{pos:[-.15,.38,-.02]}),b(a,N(16107704),{pos:[-.03,.38,-.02]}),b(a,N(16777215),{pos:[-.09,.45,-.02]})),e}function ha(i=[0,0,0],t=6,e=[13923947,7113912,14857059,7052922,11043514]){const n=new Rt;n.position.set(...i);for(let s=0;s<t;s++){const r=.22+s%3*.035;n.add(b(K(.055,r,.18,.012),N(e[s%e.length],{roughness:.65}),{pos:[s*.062,r/2,0],rot:s===t-1?[0,0,.16]:[0,0,0]}))}return n}function Ve(i=[0,.6,0],t="latte",e=.14){const n=new Rt;n.position.set(...i);const s=N(16775924,{roughness:.34}),r=new xn({map:Tg(t),roughness:.35});if(t==="pizza")n.add(b(new et(e+.04,e+.03,.022,24),N(13608315),{pos:[0,.011,0]}),b(new et(e,e,.018,24),r,{pos:[0,.025,0],cast:!1}));else if(t==="buns"){const o=[new B(0,0),new B(e*.72,0),new B(e*1.15,.026),new B(e*1.05,.032),new B(e*.65,.012),new B(0,.012)];n.add(b(new ze(o,24),s,{pos:[0,0,0]}),b(new et(e*.78,e*.72,.045,22),r,{pos:[0,.035,0]}))}else if(t==="latte"||t==="coffee"||t==="tea"||t==="wine"){const o=[new B(0,0),new B(e*.72,0),new B(e*1.24,.026),new B(e*1.16,.032),new B(e*.68,.012),new B(0,.012)],a=[new B(0,.012),new B(e*.56,.012),new B(e*.78,.048),new B(e*.88,.1),new B(e*.79,.1),new B(e*.66,.03),new B(0,.03)];n.add(b(new ze(o,26),s,{pos:[0,0,0]}),b(new ze(a,26),s,{pos:[0,0,0]}),b(new Ee(e*.28,.012,8,16),s,{pos:[e*.88,.062,0],cast:!1}),b(new Ss(e*.78,22),r,{pos:[0,.095,0],rot:[-Math.PI/2,0,0],cast:!1}))}else{const o=[new B(0,0),new B(e*.58,0),new B(e*.94,.045),new B(e*1.02,.092),new B(e*.92,.092),new B(e*.52,.018),new B(0,.018)];n.add(b(new ze(o,24),s,{pos:[0,0,0]}),b(new Ss(e*.9,22),r,{pos:[0,.088,0],rot:[-Math.PI/2,0,0],cast:!1}))}return n}function Xe({sweaterColor:i=14910566,collarColor:t=16248808,pantsColor:e=4541022,shoeColor:n=16117994,hairColor:s=2827050,beardColor:r=null,skinColor:o=16109496,scarfColor:a=null,beanieColor:l=null,apronColor:c=null,glasses:d=!1,hairStyle:u="wavy",pose:h="seated",cupColor:f=null}={}){const g=new Rt,_=N(i,{roughness:.78}),m=N(e,{roughness:.78}),p=N(n,{roughness:.52}),M=N(o,{roughness:.56}),v=N(s,{roughness:.7});ae(g,.54,.54,.005,"circle",.5);const x=new Rt;g.add(x);const P=h==="seated"?.34:.4,C=[new B(0,0),new B(.165,0),new B(.172,.06),new B(.155,.16),new B(.125,.25),new B(.082,.295),new B(0,.3)];x.add(b(new ze(C,24),_,{pos:[0,P,0],scale:[1.05,1,.9]}),b(new Ee(.086,.032,12,20),N(t,{roughness:.8}),{pos:[0,P+.295,0],rot:[Math.PI/2,0,0]})),c&&x.add(b(K(.24,.28,.045,.022),N(c,{roughness:.82}),{pos:[0,P+.11,.142]}));const R=new $i(.056,.15,6,14),D=new $i(.05,.16,6,14),w=K(.095,.062,.145,.03);if(h==="seated")for(const $ of[-.075,.075])x.add(b(R,m,{pos:[$,.33,.11],rot:[Math.PI/2-.08,0,0]}),b(D,m,{pos:[$,.17,.22]}),b(w,p,{pos:[$,.045,.25]}));else{const $=new $i(.056,.24,6,14);for(const G of[-.075,.075])x.add(b($,m,{pos:[G,.22,0]}),b(w,p,{pos:[G,.045,.03]})),h==="skating"&&x.add(b(new We(.022,.032,.18),N(15068920,{metalness:.72,roughness:.2}),{pos:[G,.016,.03]}))}const y=new qt(.044,14,12),I=new Rt;I.position.set(-.145,P+.23,.01);const V=new ys([new L(.01,0,0),new L(-.045,-.09,.035),new L(-.02,-.17,.11)]);I.add(b(new es(V,14,.044,10,!1),_),b(y,M,{pos:[-.02,-.175,.12]}));const z=new Rt;z.position.set(.145,P+.23,.01);const Y=new ys([new L(-.01,0,0),new L(.048,-.085,.05),new L(.02,-.155,.145)]);if(z.add(b(new es(Y,14,.044,10,!1),_),b(y,M,{pos:[.02,-.16,.155]})),f&&z.add(b(new et(.044,.034,.085,16),N(f,{roughness:.34}),{pos:[.02,-.165,.205]})),x.add(I,z),a){const $=N(a,{roughness:.86});x.add(b(new Ee(.115,.046,12,22),$,{pos:[0,P+.32,0],rot:[Math.PI/2,0,0]}),b(K(.075,.18,.04,.02),$,{pos:[.05,P+.21,.13],rot:[0,0,-.16]}))}const q=new Rt;q.position.set(0,P+.455,0),x.add(q);const X=new xn({map:yg({skinHex:qn(o),blushHex:"#eb9aa0"}),roughness:.56,metalness:.02});if(q.add(b(new qt(.168,28,22),X,{pos:[0,0,0],scale:[1,1.02,.96]})),r!=null){const $=new nn(1,1,64,16),{position:G,uv:at}=$.attributes;for(let ft=0;ft<G.count;ft++){const yt=(at.getX(ft)-.25)*Math.PI*2,Ot=Math.cos(yt),Zt=1-at.getY(ft),J=.14+.23*Ot**2+1.12*Math.max(0,-Ot)**2,ct=J+(Math.PI/2-J)*Zt,bt=hu.smoothstep(Zt,0,.13),dt=(.164+.015*bt)*Math.cos(ct);G.setXYZ(ft,dt*Math.sin(yt),-(.167+.018*bt)*Math.sin(ct),dt*Ot*.96+.016*Zt)}$.computeVertexNormals(),q.add(b($,N(r,{roughness:.86})))}if(q.add(b(new qt(.032,12,10),M,{pos:[-.16,-.01,0],scale:[.65,1,.8]}),b(new qt(.032,12,10),M,{pos:[.16,-.01,0],scale:[.65,1,.8]}),b(new qt(.019,10,10),M,{pos:[0,-.018,.161],scale:[1.1,.9,.7]})),l){q.add(b(new qt(.174,24,12,0,Math.PI*2,1.12,.87),v,{pos:[0,.012,-.015],rot:[-.53,0,0]}));const $=N(l,{roughness:.88});q.add(b(new qt(.175,22,16,0,Math.PI*2,0,Math.PI*.56),$,{pos:[0,.028,-.01],rot:[-.18,0,0]}),b(new Ee(.158,.034,12,24),$,{pos:[0,.064,-.01],rot:[Math.PI/2-.18,0,0]}),b(new qt(.054,14,12),$,{pos:[0,.205,-.04]}))}else q.add(b(new qt(.178,24,18,0,Math.PI*2,0,Math.PI*.63),v,{pos:[0,.018,-.022],rot:[-.28,0,0]})),u==="wavy"?q.add(b(new qt(.072,14,12),v,{pos:[-.052,.125,.095],scale:[1.12,.72,.85]}),b(new qt(.074,14,12),v,{pos:[.038,.134,.09],scale:[1.16,.74,.85]}),b(new qt(.056,12,10),v,{pos:[.104,.098,.065],scale:[.9,.85,.85]})):q.add(b(new qt(.076,14,12),v,{pos:[-.062,.12,.088],scale:[1.22,.65,.82]}),b(new qt(.068,14,12),v,{pos:[.066,.12,.088],scale:[1.12,.65,.82]}));if(d){const $=N(3815234,{roughness:.28,metalness:.52}),G=new Ee(.032,.0045,8,22);q.add(b(G,$,{pos:[-.043,-.004,.163],rot:[0,-.22,0],cast:!1}),b(G,$,{pos:[.043,-.004,.163],rot:[0,.22,0],cast:!1}),b(new We(.024,.005,.005),$,{pos:[0,-.002,.167],cast:!1}))}return{root:g,bodyGroup:x,headGroup:q,rightArmGroup:z,leftArm:I}}function rn({antonPos:i=[-.56,0,.25],antonRotY:t=1.42,dimaPos:e=[.56,0,.25],dimaRotY:n=-1.42,pose:s="seated",outdoor:r=!1,cupColor:o=16777215}={}){const a=new Rt,l=Xe({sweaterColor:14912109,collarColor:16314344,pantsColor:4541020,hairColor:2761256,hairStyle:"wavy",scarfColor:r?15912842:null,beanieColor:r?14253412:null,glasses:!1,pose:s,cupColor:o});l.root.position.set(...i),l.root.rotation.y=t;const c=Xe({sweaterColor:7768258,collarColor:16119290,pantsColor:4146262,hairColor:15717010,beardColor:12868389,hairStyle:"parted",scarfColor:r?13293812:null,beanieColor:r?6781365:null,glasses:!0,pose:s,cupColor:o});c.root.position.set(...e),c.root.rotation.y=n,a.add(l.root,c.root);const d=(i[0]+e[0])*.5,u=(i[2]+e[2])*.5;function h(f){l.bodyGroup.position.y=Math.sin(f*2.1)*.01,l.headGroup.rotation.y=Math.sin(f*1.1)*.14,l.headGroup.rotation.x=Math.sin(f*1.9)*.055,l.rightArmGroup.rotation.x=Math.sin(f*1.3)*.15,c.bodyGroup.position.y=Math.sin(f*2.1+1.2)*.01,c.headGroup.rotation.y=-Math.sin(f*1.05+.6)*.14,c.headGroup.rotation.x=Math.sin(f*1.7+.9)*.055,c.rightArmGroup.rotation.x=Math.sin(f*1.25+1.8)*.15}return{group:a,anton:l,dima:c,midPos:new L(d,1.18,u),update:h}}function ns(i,t=16768150){const e=new Rt,n=[],s=N(5393238,{roughness:.78}),r=new ys(i.map(c=>new L(...c)));e.add(new te(new es(r,24,.012,6,!1),s));const o=9,a=new qt(.044,10,10);for(let c=1;c<o;c++){const d=r.getPoint(c/o),u=ie(t,1.5),h=b(a,u,{pos:[d.x,d.y-.032,d.z],cast:!1,receive:!1});e.add(h),n.push({mat:u,phase:c*.85})}function l(c){for(const d of n)d.mat.emissiveIntensity=1.15+Math.sin(c*2.5+d.phase)*.42}return{group:e,update:l}}let dr=null;function Rg(){if(dr)return dr;const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.72)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),dr=new Uc(i),dr}function on({count:i=95,xRange:t=[-3.6,3.6],yRange:e=[.05,4.2],zRange:n=[-3.6,3.6],outsideRoomOnly:s=!1,roomHalf:r=2.38}={}){const o=new Float32Array(i*3),a=new Float32Array(i),l=new Float32Array(i),c=f=>{const g=f%3;if(g===0)return[-r-.2-Math.random()*1.4,e[0]+Math.random()*(e[1]-e[0]),n[0]+Math.random()*(n[1]-n[0])];if(g===1)return[t[0]+Math.random()*(t[1]-t[0]),e[0]+Math.random()*(e[1]-e[0]),-r-.2-Math.random()*1.4];const _=Math.random()<.5?2.55+Math.random()*1.1:t[0]+Math.random()*(t[1]-t[0]),m=_>2.5?n[0]+Math.random()*(n[1]-n[0]):2.55+Math.random()*1.1;return[_,e[0]+Math.random()*(e[1]-e[0]),m]};for(let f=0;f<i;f++){const[g,_,m]=s?c(f):[t[0]+Math.random()*(t[1]-t[0]),e[0]+Math.random()*(e[1]-e[0]),n[0]+Math.random()*(n[1]-n[0])];o[f*3]=g,o[f*3+1]=_,o[f*3+2]=m,a[f]=.4+Math.random()*.45,l[f]=Math.random()*Math.PI*2}const d=new Re;d.setAttribute("position",new en(o,3));const u=new Vu(d,new Dc({color:16777215,size:.14,map:Rg(),transparent:!0,opacity:.85,depthWrite:!1}));function h(f,g){if(!u.visible)return;const _=d.attributes.position,m=_.array,p=Math.min(g,.08);for(let M=0;M<i;M++){const v=M*3;m[v+1]-=a[M]*p,m[v]+=Math.sin(f*1.4+l[M])*.15*p,m[v+1]<e[0]&&(m[v+1]=e[1])}_.needsUpdate=!0}return{group:u,update:h}}function Qn(i=[0,.72,0],t=6){const e=new Rt;e.position.set(...i);const n=[],s=new qt(.052,10,10);for(let o=0;o<t;o++){const a=new xn({color:16777215,roughness:.9,transparent:!0,opacity:.45,depthWrite:!1}),l=new te(s,a);e.add(l),n.push({mesh:l,mat:a,offset:o/t,wobble:o*1.7})}function r(o){for(const a of n){const l=(o*.45+a.offset)%1;a.mesh.position.set(Math.sin(o*2.1+a.wobble)*.055,l*.58,Math.cos(o*1.8+a.wobble)*.045),a.mesh.scale.setScalar(.5+l*1.1),a.mat.opacity=(1-l)*.45}}return{group:e,update:r}}function Pg(i=[0,.75,0]){const t=new Rt;t.position.set(...i),t.add(b(K(.46,.07,.36,.025),N(14463108),{pos:[0,0,0]}));const e=new Rt;return e.position.set(-.04,.045,0),e.add(b(new et(.14,.14,.015,24),N(3290174,{roughness:.32}),{cast:!1}),b(new et(.045,.045,.018,16),N(15039076),{cast:!1})),t.add(e),t.add(b(new We(.14,.015,.018),N(14212584,{metalness:.55}),{pos:[.15,.05,-.06],rot:[0,.45,0]})),{group:t,disc:e}}function Ig(i){const t=new Rt;i.add(t);const e=[],n=new Ir(.072,0),s=[16744115,16751990,10194175,16765286];function r(a){for(let l=0;l<9;l++){const c=ie(s[l%s.length],1.2,{transparent:!0,opacity:.95}),d=new te(n,c),u=l/9*Math.PI*2+Math.random()*.4;d.position.copy(a),t.add(d),e.push({mesh:d,mat:c,vx:Math.cos(u)*(.32+Math.random()*.32),vy:.85+Math.random()*.65,vz:Math.sin(u)*(.32+Math.random()*.32),age:0,life:1.15+Math.random()*.35})}}function o(a){const l=Math.min(a,.08);for(let c=e.length-1;c>=0;c--){const d=e[c];d.age+=l;const u=d.age/d.life;if(u>=1){t.remove(d.mesh),d.mat.dispose(),e.splice(c,1);continue}d.mesh.position.x+=d.vx*l,d.mesh.position.y+=d.vy*l,d.mesh.position.z+=d.vz*l,d.mesh.rotation.y+=l*3.2,d.mesh.rotation.x+=l*2.1,d.mesh.scale.setScalar(1-u*.65),d.mat.opacity=1-u}}return{trigger:r,update:o}}function Lg(i){const t=new Rt;t.scale.setScalar(.001),t.visible=!1,i.add(t);let e=0,n=0;function s(o){n=o}function r(o){const a=n-e;Math.abs(a)>.002?e+=a*Math.min(1,o*8.5):e=n,e<=.01?(t.visible=!1,t.scale.setScalar(.001)):(t.visible=!0,t.scale.setScalar(e))}return{detailGroup:t,setTarget:s,update:r}}const Dg=Math.acos(1/Math.sqrt(3));function xo({pos:i=[0,1.56,-1.96],rotY:t=0,radius:e=.54,frameColor:n=3877930,vistaTheme:s="dome_roofs"}={}){const r=new Rt;r.position.set(...i),r.rotation.y=t;const o=N(n,{roughness:.55}),a=new xn({map:br(s),emissive:16777215,emissiveMap:br(s),emissiveIntensity:.55,roughness:.25});return r.add(b(new Ee(e,.068,16,36),o,{pos:[0,0,.04]}),b(new et(e-.04,e-.04,.08,32,1,!0),o,{pos:[0,0,.02],rot:[Math.PI/2,0,0]}),b(new Ss(e-.045,32),a,{pos:[0,0,.026],cast:!1})),r}function Ug(i=[0,1.56,-1.95],t=0){const e=new Rt;e.position.set(...i),e.rotation.y=t;const n=N(14332525,{metalness:.45,roughness:.35}),s=N(16770749,{emissive:16764797,emissiveIntensity:.92,roughness:.42,side:pn});return jc(e,[0,.04,.008],0,1.15,"#ffcf86",.8),e.add(b(new et(.055,.055,.025,16),n,{pos:[0,-.02,.014],rot:[Math.PI/2,0,0]}),b(new et(.015,.015,.09,10),n,{pos:[0,-.02,.055],rot:[Math.PI/2,0,0]}),b(K(.24,.022,.022,.01),n,{pos:[0,-.02,.095]}),b(new et(.042,.075,.125,18),s,{pos:[-.11,.06,.095]}),b(new et(.042,.075,.125,18),s,{pos:[.11,.06,.095]})),e}function Yl(i=[0,2.45,0],t=.45){const e=new Rt;e.position.set(...i);const n=N(4997690,{roughness:.4,metalness:.35}),s=ie(16770749,1.15,{roughness:.42});e.add(b(new et(.015,.015,t,8),n,{pos:[0,.2+t/2,0],cast:!1}),b(new et(.12,.285,.03,8),n,{pos:[0,.22,0],cast:!1}),b(new Ee(.285,.014,8,8),n,{pos:[0,.205,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}),b(new et(.28,.28,.13,8),s,{pos:[0,.14,0]}),b(new et(.285,.425,.024,8),n,{pos:[0,.072,0],cast:!1}),b(new et(.42,.42,.14,8),s,{pos:[0,0,0]}),b(new Ee(.42,.015,8,8),n,{pos:[0,.07,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}),b(new Ee(.42,.015,8,8),n,{pos:[0,-.07,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}));for(let r=0;r<8;r++){const o=r*Math.PI/4,a=Math.sin(o),l=Math.cos(o);e.add(b(new We(.018,.135,.018),n,{pos:[.282*a,.14,.282*l],rot:[0,o,0],cast:!1}),b(new We(.02,.145,.02),n,{pos:[.422*a,0,.422*l],rot:[0,o,0],cast:!1}))}return e}function _i(i=[0,2.2,0],t=.16,e=16770208){const n=new Rt;n.position.set(...i);const s=ie(e,1.45),r=new Ir(t,0);return n.add(b(r,s,{scale:[1.55,.34,.34],cast:!1}),b(r,s,{scale:[.34,1.55,.34],cast:!1}),b(r,s,{scale:[.34,.34,1.55],cast:!1})),n}function fa(i=[0,2.35,0],t=1.15,e=0){const n=new Rt;n.position.set(...i),n.rotation.y=e;const s=N(2631211,{roughness:.42,metalness:.35}),r=N(5393488);return n.add(b(new et(.008,.008,.5,6),r,{pos:[-t*.36,.25,0],cast:!1}),b(new et(.008,.008,.5,6),r,{pos:[t*.36,.25,0],cast:!1}),b(K(t,.055,.072,.018),s,{pos:[0,0,0]}),b(new We(t-.04,.016,.048),ie(16771258,1.75),{pos:[0,-.028,0],cast:!1})),n}const vo={overview:{azimuth:Math.PI/4,polar:Dg,radius:14,halfH:4.08,zoom:1,target:[.05,1.28,.05]},inside:{azimuth:Math.PI/4+.06,polar:1.06,radius:14,halfH:4.08,zoom:1.72,target:[.04,.96,.08]},table:{azimuth:Math.PI/4-.12,polar:1.13,radius:14,halfH:4.08,zoom:2.3,target:[.16,.72,.28]}};function an(i,t={}){const e=new Lc,n=Ag(e,i,t),{detailGroup:s,setTarget:r,update:o}=Lg(e),a=Ig(e);return{scene:e,lights:n,detailGroup:s,setTarget:r,updateDetail:o,hearts:a}}function ln({scene:i,couple:t,snow:e,hearts:n,updateDetail:s,setTarget:r,shellUpdate:o=null,extraUpdates:a=[],cameraPresets:l={}}){return{scene:i,snow:e,cameraPresets:{overview:{...vo.overview,...l.overview},inside:{...vo.inside,...l.inside},table:{...vo.table,target:[t.midPos.x,t.midPos.y-.36,t.midPos.z],...l.table}},setDetailFactor(c){r(c)},setSnowVisible(c){e.group.visible=c},triggerTap(){n.trigger(t.midPos)},update(c,d){t.update(c),e.update(c,d),n.update(d),s(d),o&&o(c);for(const u of a)u(c,d)}}}function Ng(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=an("#5C3B3A",{warmColor:16757608,warmIntensity:1.85,warmPos:[.1,1.75,-1.2]}),o=Ts({brickHex:"#8d4838",mortarHex:"#462822",cornerHex:"#281412",warmSpots:[{u:.52,v:.45,r:.34,color:"#ffbd74",alpha:.34}]}),a=Ts({brickHex:"#9c523e",mortarHex:"#4d2c25",cornerHex:"#281412",warmSpots:[{u:.5,v:.52,r:.42,color:"#ffd088",alpha:.52}]}),l=sn(i,{floorColor:7097413,woodFloorHex:"#7d5642",woodLineHex:"#59392a",leftWallMap:o,rightWallMap:a,seamColor:4924961,cornerAOColor:"#281412",trimColor:3876643,pebbleColors:[14257770,15251576,12088444]});i.add(Us([.22,0,.58],1.22,["#9e5b42","#e8ccb0","#c7885a"])),i.add(xo({pos:[-.82,1.58,-1.96],rotY:0,radius:.48,frameColor:2891806,vistaTheme:"dome_roofs"}),xo({pos:[.82,1.58,-1.96],rotY:0,radius:.48,frameColor:2891806,vistaTheme:"dome_roofs"}),Ug([0,1.6,-1.95],0)),i.add(xo({pos:[-1.96,1.58,.52],rotY:Math.PI/2,radius:.44,frameColor:2891806,vistaTheme:"dome_roofs"}),_i([-.55,2.25,-1.15],.14,16770208));const c=new Rt;c.position.set(-1.46,0,-1.42),ae(c,.96,.92,.004,"circle",.78);const d=N(3814459,{roughness:.56,metalness:.25}),u=N(7227960,{roughness:.82});c.add(b(K(.8,.07,.74,.03),N(8155243,{roughness:.8}),{pos:[0,.035,0]}),b(K(.54,.74,.48,.09),d,{pos:[0,.44,0]}),b(new et(.1,.1,.05,16),N(14332525,{metalness:.45}),{pos:[0,.83,0]}),b(new et(.074,.074,.92,14),d,{pos:[0,1.3,0]}),b(new qt(.08,12,12),d,{pos:[0,1.76,0]}),b(new et(.074,.074,.54,14),d,{pos:[-.26,1.76,0],rot:[0,0,Math.PI/2]}),b(new et(.05,.05,.32,10),u,{pos:[-.14,.12,.5],rot:[0,0,Math.PI/2]}),b(new et(.05,.05,.32,10),u,{pos:[-.14,.12,.62],rot:[0,0,Math.PI/2]}));const h=ie(16748103,2.25);c.add(b(K(.28,.2,.06,.04),h,{pos:[.05,.42,.23],cast:!1})),i.add(c);const f=new Rt;f.position.set(-1.35,0,1.56),f.rotation.y=.78,ae(f,.58,.58,.004,"circle",.6);const g=N(7689796);f.add(b(new et(.022,.016,.9,10),g,{pos:[0,.44,.13],rot:[-.24,0,0]}),b(new et(.022,.016,.9,10),g,{pos:[-.12,.44,-.09],rot:[.2,0,-.22]}),b(new et(.022,.016,.9,10),g,{pos:[.12,.44,-.09],rot:[.2,0,.22]}),b(new et(.075,.05,.76,16),N(14332002,{roughness:.3,metalness:.55}),{pos:[0,.95,0],rot:[0,0,Math.PI/2-.36]})),i.add(f);const _=new Rt;_.position.set(.32,0,-1.28),ae(_,3,.86,.004,"rect",.72),_.add(b(K(2.92,.72,.58,.05),N(4534311,{roughness:.72}),{pos:[0,.36,0]}),b(K(3,.065,.66,.028),N(9199685,{roughness:.56}),{pos:[0,.74,0]})),i.add(_),i.add(Qc([-.05,.775,-1.26],2959661));const m=new Rt;m.position.set(1.42,.775,-1.26);const p=N(16052200,{roughness:.42});m.add(b(new et(.035,.08,.18,14),p,{pos:[0,.09,0]}),b(K(.22,.02,.03,.01),p,{pos:[0,.17,0]}),b(new et(.016,.016,.1,8),p,{pos:[-.09,.22,0]}),b(new et(.016,.016,.12,8),p,{pos:[0,.24,0]}),b(new et(.016,.016,.1,8),p,{pos:[.09,.22,0]}),b(new qt(.018,8,8),ie(16765562,2.2),{pos:[-.09,.28,0],cast:!1}),b(new qt(.018,8,8),ie(16765562,2.2),{pos:[0,.31,0],cast:!1}),b(new qt(.018,8,8),ie(16765562,2.2),{pos:[.09,.28,0],cast:!1})),i.add(m),i.add(ha([-1.06,.775,-1.25],5));const M=Xe({sweaterColor:5204056,apronColor:14668742,pose:"standing",cupColor:14084838});M.root.position.set(.55,0,-1.76),M.root.rotation.y=.08,i.add(M.root);const v=Qn([-.03,1.22,-1.2],5);i.add(v.group),i.add(ei([.22,0,.58],{radius:.48,height:.54,topColor:14267276,legColor:7227960})),i.add(Ve([.04,.57,.58],"latte",.115),Ve([.4,.57,.58],"latte",.115),Ve([.22,.57,.76],"buns",.105)),i.add(Ne([-.44,0,.58],Math.PI/2-.08,12082776,7227960),Ne([.88,0,.58],-Math.PI/2+.08,5927065,7227960),Er([.22,0,1.38],13204328,7227960));const x=rn({antonPos:[-.41,0,.58],antonRotY:1.48,dimaPos:[.85,0,.58],dimaRotY:-1.48,cupColor:16246484});i.add(x.group),i.add(jn([1.76,0,1.56],{potColor:12742752,leafColor:5211225,scale:1.04}));const P=fa([-.72,2.52,.36],1.1,.12),C=fa([.85,2.52,.36],1.1,-.12),R=new Rt;R.position.set(1.08,2.55,.62);const D=b(new qt(.14,18,16),ie(16107668,.65),{pos:[0,0,0]}),w=b(new Ee(.23,.024,10,24),N(16245716),{pos:[0,0,0],rot:[1.2,.3,0]});R.add(D,w),e.add(P,C,R);const y=on({outsideRoomOnly:!0,count:95});return i.add(y.group),ln({scene:i,couple:x,snow:y,hearts:r,updateDetail:s,setTarget:n,shellUpdate:l.update,extraUpdates:[I=>{v.update(I),t.warm.intensity=1.75+Math.sin(I*7)*.22,h.emissiveIntensity=1.9+Math.sin(I*6.5)*.35,M.rightArmGroup.rotation.x=Math.sin(I*2.2)*.28,w.rotation.z=I*.45}]})}function Fg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=an("#354359",{skyColor:12571890,groundColor:2503236,warmColor:16754288,warmIntensity:1.65,warmPos:[.4,1.5,-.8]}),r=sn(i,{floorColor:4543339,outdoor:!0,pebbleColors:[15047531,9350870,13930140]});i.add(b(K(3.4,.05,3.55,.24),N(11980774,{roughness:.16,metalness:.14}),{pos:[.45,.025,.38]}),b(K(.92,.05,4.35,.12),N(2504788,{roughness:.24}),{pos:[-1.74,.02,0]}));const o=N(14849960,{emissive:14253458,emissiveIntensity:.28,roughness:.2});for(const[M,v]of[[-.2,1.15],[.9,1.4],[1.2,.2],[.25,-.25]])i.add(b(new et(.14,.14,.01,14),o,{pos:[M,.052,v],cast:!1}));const a=N(8148028);i.add(b(K(.08,.07,4.05,.025),a,{pos:[-1.3,.42,0]}));for(let M=-1.75;M<=1.75;M+=.87)i.add(b(K(.075,.44,.075,.02),a,{pos:[-1.3,.22,M]}));const l=N(14673650,{roughness:.55});i.add(b(K(.68,.48,.44,.04),N(8949659,{roughness:.78}),{pos:[-1.76,.24,-1.78]}),b(new et(.04,.065,2.25,8),l,{pos:[-1.96,1.12,-1.78],rot:[0,0,-.1]}),b(new et(.04,.065,2.25,8),l,{pos:[-1.58,1.12,-1.78],rot:[0,0,.1]}),b(K(.32,.06,.06,.02),l,{pos:[-1.77,1.7,-1.78]}),b(K(1.45,.06,.08,.02),N(9347256),{pos:[-1.62,.48,-1.88]}));const c=N(13134395,{roughness:.72}),d=N(10768938,{roughness:.75}),u=new Rt;u.position.set(.1,0,-1.62),u.add(b(K(.92,.88,.58,.04),d,{pos:[-1.1,.44,0]}),b(K(.92,.88,.58,.04),d,{pos:[1.1,.44,0]}),b(K(3.15,.34,.56,.04),d,{pos:[0,.84,0]}));for(let M=0;M<5;M++){const v=.72+M*.1;u.add(b(K(3.18,.045,.04,.01),c,{pos:[0,v,.295]}))}u.add(b(K(.86,.09,.04,.02),ie(16022162,1.85),{pos:[0,.72,.32],cast:!1})),i.add(u),i.add(b(K(1.55,2.05,.48,.08),N(6054770,{roughness:.78}),{pos:[1.55,1.02,-1.92]}),b(K(.45,.82,.05,.02),ie(16765572,1.35),{pos:[1.22,1.15,-1.67],cast:!1}),b(K(.45,.82,.05,.02),ie(16765572,1.35),{pos:[1.85,1.15,-1.67],cast:!1}));const h=new Rt;h.position.set(-.62,.05,-.32),ae(h,.86,.86,.004,"circle",.45),h.add(b(new et(.38,.32,.32,8),c,{pos:[0,.16,0]}),b(new et(.05,.07,1.48,10),N(5916218),{pos:[0,.9,0]}),b(new et(.02,.03,.56,8),N(5916218),{pos:[.16,1.35,.06],rot:[.2,0,-.65]}),b(new et(.02,.03,.52,8),N(5916218),{pos:[-.15,1.25,-.05],rot:[-.2,0,.62]}),_i([.28,1.48,.12],.11,16769162),_i([-.24,1.38,-.08],.1,16769162)),i.add(h);const f=ns([[-1.3,1.88,-1.1],[.05,1.62,-1.2],[1.65,1.92,-1.55]],16765572),g=ns([[-1.3,1.82,1.4],[.25,1.58,.35],[1.65,1.88,-1.2]],16765572);i.add(f.group,g.group);const _=rn({antonPos:[-.3,.05,0],dimaPos:[.3,.05,0],antonRotY:.22,dimaRotY:-.22,pose:"skating",outdoor:!0,cupColor:16169337});i.add(_.group);const m=Xe({sweaterColor:14847654,scarfColor:16248804,beanieColor:7768248,pose:"skating"});i.add(m.root),t.add(b(K(.95,.28,.32,.05),a,{pos:[-.88,.14,1.56]}),b(K(.92,.68,.45,.07),d,{pos:[1.52,.34,1.42],rot:[0,-.45,0]}),b(K(.32,.14,.18,.04),ie(16769186,1.3),{pos:[1.52,.8,1.42],rot:[0,-.45,0]}));const p=on({count:120,xRange:[-2.4,2.4],yRange:[.08,3.4],zRange:[-2.4,2.4]});return i.add(p.group),ln({scene:i,couple:_,snow:p,hearts:s,updateDetail:n,setTarget:e,shellUpdate:r.update,extraUpdates:[M=>{f.update(M),g.update(M+1.2);const v=M*.44;_.group.position.set(.45+Math.cos(v)*.58,0,.68+Math.sin(v)*.48),_.group.rotation.y=-v,_.midPos.set(_.group.position.x,1.18,_.group.position.z);const x=-M*.58+2.1;m.root.position.set(.48+Math.cos(x)*.98,.05,.65+Math.sin(x)*.85),m.root.rotation.y=x}]})}function Og(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=an("#593534",{warmColor:16752724,warmIntensity:1.9,warmPos:[.15,1.35,.45]}),o=sn(i,{floorColor:4931396,outdoor:!0,pebbleColors:[14256748,15775598,10780822]});i.add(b(new et(1.88,1.94,.04,36),N(14081256,{roughness:.9}),{pos:[.1,.02,.2]}));const a=N(16777215,{map:Ts({brickHex:"#9c4c3a",mortarHex:"#522c26",cornerHex:"#2f1916"}),roughness:.82}),l=ie(16765562,1.55),c=N(6122365,{roughness:.55}),d=N(15397114,{roughness:.88});for(let x=0;x<5;x++){const P=new Rt,C=(x-2)*.24;P.position.set(-1.68+x*.86,0,-1.78+Math.abs(x-2)*.22),P.rotation.y=C,P.add(b(K(.86,1.92,.34,.06),a,{pos:[0,.96,0]}),b(K(.94,.24,.46,.04),c,{pos:[0,2.02,-.02],rot:[.22,0,0]}),b(K(.96,.06,.46,.02),d,{pos:[0,2.15,-.02],rot:[.22,0,0]}),b(K(.32,.52,.05,.03),l,{pos:[0,.62,.165],cast:!1}),b(K(.32,.46,.05,.03),l,{pos:[0,1.38,.165],cast:!1})),i.add(P)}for(const[x,P,C]of[[-1.12,-1.18,.38],[1.22,-1.1,-.38]]){const R=new Rt;R.position.set(x,0,P),R.rotation.y=C,ae(R,.78,.56,.004,"rect",.5),R.add(b(K(.68,.56,.42,.04),N(8936514),{pos:[0,.28,0]}),b(K(.56,.26,.04,.02),ie(16769178,1.45),{pos:[0,.68,.16],cast:!1}),b(K(.76,.1,.52,.03),d,{pos:[0,.92,0],rot:[.16,0,0]})),i.add(R)}const u=new Rt;u.position.set(.08,.04,-.22),ae(u,1.35,1.35,.004,"circle",.6),u.add(b(new et(.64,.66,.06,26),d,{pos:[0,.03,0]}),b(new Ee(.62,.025,8,28),N(2895928),{pos:[0,.14,0],rot:[Math.PI/2,0,0]}),b(new Mn(.54,1.05,18),N(3828301),{pos:[0,.68,0]}),b(new Mn(.4,.85,18),N(4881758),{pos:[0,1.22,0]}),b(new Mn(.24,.6,16),N(5934446),{pos:[0,1.65,0]}),_i([0,2.02,0],.14,16770206)),i.add(u);const h=[];for(let x=0;x<5;x++){const P=-1.6+x*.82,C=ns([[.08,1.85,-.22],[(P+.08)*.5,1.72,-.95],[P,1.98,-1.68]],16766338);i.add(C.group),h.push(C)}const f=new Rt;f.position.set(.15,.04,1.08),ae(f,1,1,.006,"circle",.65),f.add(b(new Ee(.36,.095,14,24),N(7169644,{roughness:.84}),{pos:[0,.1,0],rot:[Math.PI/2,0,0]}),b(new et(.3,.3,.06,18),ie(16739125,1.45),{pos:[0,.07,0],cast:!1}));const g=b(new Mn(.14,.38,12),ie(16751426,2.2),{pos:[0,.28,0],cast:!1}),_=b(new Mn(.1,.28,12),ie(16769139,2.4),{pos:[.05,.24,-.04],cast:!1});f.add(g,_),i.add(f);const m=rn({antonPos:[-.46,.04,1.25],antonRotY:.82,dimaPos:[.76,.04,1.25],dimaRotY:-.82,pose:"standing",outdoor:!0,cupColor:13194581});i.add(m.group);const p=new Rt;p.position.set(1.42,0,1.45),p.rotation.y=-.58;const M=N(2961462);p.add(b(new et(.03,.03,1.55,8),M,{pos:[-.46,.78,0]}),b(new et(.03,.03,1.55,8),M,{pos:[.46,.78,0]}),b(K(1.06,.34,.05,.02),M,{pos:[0,1.52,0]}),b(new Ee(.15,.018,8,22),ie(16771248,1.85),{pos:[0,1.52,.03],cast:!1}),_i([-1.25,2.08,-.45],.13,16770208),_i([1.35,2.04,-.4],.13,16770208)),e.add(p);const v=on({count:115,xRange:[-2.4,2.4],yRange:[.08,3.4],zRange:[-2.4,2.4]});return i.add(v.group),ln({scene:i,couple:m,snow:v,hearts:r,updateDetail:s,setTarget:n,shellUpdate:o.update,extraUpdates:[x=>{for(const P of h)P.update(x);t.warm.intensity=1.9+Math.sin(x*8.5)*.3,g.scale.set(1+Math.sin(x*9)*.12,1+Math.cos(x*11)*.18,1),_.scale.set(1+Math.cos(x*10)*.14,1+Math.sin(x*12)*.2,1)}]})}function Bg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=an("#5B4738",{warmColor:16762498,warmIntensity:1.8,warmPos:[.55,1.75,-.95]}),r=As({baseHex:"#8d7d67",mottleHex:"#6a5d4b",cornerHex:"#35281c",warmSpots:[{u:.48,v:.45,r:.34,color:"#ffe0a2",alpha:.28}]}),o=pg({woodHex:"#9a6838",seamHex:"#59371a",cornerHex:"#352212",warmSpots:[{u:.26,v:.62,r:.26,color:"#ffdf9a",alpha:.45},{u:.72,v:.62,r:.26,color:"#ffdf9a",alpha:.45}]}),a=sn(i,{floorColor:8088930,leftWallMap:r,rightWallMap:o,seamColor:5652012,cornerAOColor:"#34241a",trimColor:4535595,pebbleColors:[14264174,8559484,12745576]});for(const _ of[-.62,1.02])i.add(Ps({pos:[-1.96,1.54,_],rotY:0,width:1.08,height:1.44,frameColor:2500138,vistaTheme:"spb_street"}),b(K(.14,.54,.96,.02),N(11379864,{roughness:.7}),{pos:[-1.88,.34,_]}));for(const _ of[-1.05,.28])i.add(b(new qt(.12,16,14),ie(16773590,1.9),{pos:[_,1.78,-1.91],cast:!1}));const l=new Rt;l.position.set(-.68,0,-1.68),ae(l,1.95,.68,.004,"rect",.62),l.add(b(K(1.88,.36,.56,.04),N(8936498),{pos:[0,.18,0]}),b(K(1.84,.12,.52,.04),N(6253398,{roughness:.88}),{pos:[0,.41,.02]}),b(K(1.84,.38,.12,.04),N(6253398,{roughness:.88}),{pos:[0,.62,-.2]})),i.add(l),ae(i,1.52,.78,.004,"rect",.65),i.add(b(K(1.42,.74,.6,.06),N(9198642,{roughness:.62}),{pos:[1.32,.37,-1.36]}),b(K(1.38,.05,.24,.02),N(10185534),{pos:[1.32,1.56,-1.88]}),b(K(1.38,.05,.24,.02),N(10185534),{pos:[1.32,1.94,-1.88]}),Qc([1,.74,-1.34],3091762),fa([1.32,1.72,-1.42],1.18,0));for(let _=0;_<4;_++)i.add(b(new et(.036,.038,.19,10),On(13932116,{opacity:.75}),{pos:[.85+_*.28,1.68,-1.88]}));const c=Xe({sweaterColor:4541766,apronColor:15458516,pose:"standing"});c.root.position.set(1.32,0,-1.8),i.add(c.root);const d=Qn([1.02,1.18,-1.28],5);i.add(d.group);const u=new Rt;u.position.set(.25,0,.56),ae(u,1.28,1.28,.004,"circle",.72);const h=N(14668738,{roughness:.52});u.add(b(new et(.54,.52,.06,32),h,{pos:[0,.55,0]})),u.add(b(new et(.21,.22,.52,24),h,{pos:[0,.26,0]}));for(let _=0;_<12;_++){const m=_/12*Math.PI*2;u.add(b(new et(.025,.025,.5,8),h,{pos:[Math.cos(m)*.21,.26,Math.sin(m)*.21]}))}u.add(b(new et(.055,.048,.14,14),On(16777215,{opacity:.45}),{pos:[0,.65,0]}),b(new qt(.085,10,10),N(15247514),{pos:[-.03,.78,.02],scale:[1,.8,1]}),b(new qt(.075,10,10),N(7246956),{pos:[.04,.77,-.02],scale:[1,.85,1]})),i.add(u),i.add(Ve([.04,.58,.56],"latte",.11),b(new et(.05,.022,.15,14),On(11024461,{opacity:.85}),{pos:[.46,.66,.56]})),i.add(Ne([-.46,0,.56],Math.PI/2,13212770,2499624),Ne([.96,0,.56],-Math.PI/2,13212770,2499624));const f=rn({antonPos:[-.43,0,.56],dimaPos:[.93,0,.56],cupColor:16050394});i.add(f.group),i.add(Rs([.25,2.38,.56],{shadeColor:15261392,glowColor:16770218}),jn([1.76,0,1.54],{potColor:9071958,leafColor:5407320})),t.add(b(new qt(.16,20,14,0,Math.PI*2,0,Math.PI*.52),On(14477034,{opacity:.42}),{pos:[1.56,.74,-1.28]}),wr([-1.98,1.98,.2],Math.PI/2,.44,.56,3880240,"coffee_print"));const g=on({outsideRoomOnly:!0,count:85});return i.add(g.group),ln({scene:i,couple:f,snow:g,hearts:s,updateDetail:n,setTarget:e,shellUpdate:a.update,extraUpdates:[_=>{d.update(_),c.rightArmGroup.rotation.x=Math.sin(_*2.4)*.32}]})}function zg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=an("#4B3B3A",{warmColor:16763524,warmIntensity:1.8}),r=sn(i,{floorMap:_g({lightHex:"#dfd3c1",darkHex:"#35323a",cornerHex:"#22181a"}),leftWallColor:9209213,rightWallColor:10590607,seamColor:6445652,cornerAOColor:"#2c2220",trimColor:3552312,pebbleColors:[10897990,14264168,4021365],leftWarmSpots:[{u:.5,v:.65,r:.4,color:"#ffd996",alpha:.32}],rightWarmSpots:[{u:.45,v:.65,r:.4,color:"#ffd996",alpha:.36}]}),o=N(2961976,{roughness:.68}),a=[13198426,6062250,14657878,6196589,10187176,15456702];function l(_,m,p=1.65){const M=new Rt;M.position.set(..._),M.rotation.y=m,ae(M,p+.25,.55,.004,"rect",.6),M.add(b(K(p,2.38,.3,.05),o,{pos:[0,1.19,0]}));for(let v=0;v<4;v++)M.add(ha([-p*.38,.32+v*.5,.09],9,a));i.add(M)}l([-1.82,0,-.25],Math.PI/2,1.68),i.add(b(K(.55,.09,2.25,.03),o,{pos:[-1.72,1.68,-.4]}),b(K(.045,2.05,.045,.015),o,{pos:[-1.42,.96,-.95],rot:[0,0,-.22]}),b(K(.045,2.05,.045,.015),o,{pos:[-1.42,.96,-.65],rot:[0,0,-.22]}));const c=new Rt;c.position.set(-.78,0,-1.68),ae(c,1.25,.65,.004,"rect",.65),c.add(b(K(1.06,2.26,.46,.05),N(9716286,{roughness:.72}),{pos:[0,1.13,0]}),b(K(.56,1.48,.04,.02),N(3813934,{metalness:.4}),{pos:[0,.74,.23]}),b(K(.68,.36,.05,.02),N(13937250,{metalness:.45}),{pos:[0,1.84,.23]})),i.add(c),i.add(Ps({pos:[.85,1.54,-1.96],rotY:-Math.PI/2,width:1.75,height:1.42,frameColor:3552828,vistaTheme:"spb_street"}));const d=new Rt;d.position.set(1.08,0,-.95),ae(d,1.65,.78,.004,"rect",.65),d.add(b(K(1.52,.72,.56,.14),N(3100002,{roughness:.52}),{pos:[0,.36,0]}),b(K(1.58,.06,.62,.03),N(12356700,{roughness:.56}),{pos:[0,.74,0]}),ha([-.48,.77,.08],6,a)),i.add(d),i.add(Ve([1.48,.77,-.92],"buns",.12),b(new qt(.16,18,12,0,Math.PI*2,0,Math.PI*.5),On(16777215,{opacity:.36}),{pos:[1.48,.77,-.92]}));const u=Xe({sweaterColor:4549462,apronColor:16050392,pose:"standing"});u.root.position.set(1.22,0,-1.48),i.add(u.root),i.add(Yl([-.55,2.38,.15],.35),Yl([.75,2.38,-.15],.35)),i.add(ei([.2,0,.72],{radius:.48,height:.54,topColor:14268562,legColor:6046260})),i.add(Ve([.04,.57,.72],"latte",.11)),i.add(Ne([-.46,0,.72],Math.PI/2,5140576,3879986),Ne([.86,0,.72],-Math.PI/2,11031886,3879986));const h=rn({antonPos:[-.43,0,.72],dimaPos:[.83,0,.72],cupColor:16181980});i.add(h.group);const f=Xe({sweaterColor:11956836,pose:"standing"});f.root.position.set(-1.18,0,.65),f.root.rotation.y=-Math.PI/2,i.add(f.root),t.add(b(K(.26,.04,.19,.012),N(16116184),{pos:[.22,.6,.7],rot:[0,.25,0]}),b(K(.22,.036,.16,.012),N(3890296),{pos:[.29,.59,.56],rot:[0,-.3,0]}),jn([1.72,0,1.56],{potColor:12087384,scale:.9}));const g=on({outsideRoomOnly:!0,count:85});return i.add(g.group),ln({scene:i,couple:h,snow:g,hearts:s,updateDetail:n,setTarget:e,shellUpdate:r.update,extraUpdates:[_=>{u.headGroup.rotation.y=Math.sin(_*1.2)*.2,f.headGroup.rotation.x=-.14+Math.sin(_*1.4)*.08}]})}function Hg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=an("#5F453B",{warmColor:16764024,warmIntensity:1.8,warmPos:[0,1.85,.15]}),r=Ts({brickHex:"#9c5242",mortarHex:"#5a3832",cornerHex:"#2f1c18",warmSpots:[{u:.45,v:.5,r:.35,color:"#ffcf88",alpha:.3}]}),o=sn(i,{floorColor:6445652,leftWallMap:r,rightWallColor:12759194,seamColor:7362634,cornerAOColor:"#362720",trimColor:4538686,wallHeight:3.1,pebbleColors:[14261078,13071460,9348828]}),a=ie(16769436,1.25);for(const v of[-1.05,.12,1.25])i.add(b(K(.06,.68,.46,.025),a,{pos:[-1.96,.96,v],cast:!1}),b(K(.06,.62,.46,.025),a,{pos:[-1.96,2.02,v],cast:!1}));for(const v of[-1.1,.15,1.35])i.add(b(K(.46,.72,.06,.025),a,{pos:[v,.65,-1.96],cast:!1}),b(K(.46,.64,.06,.025),a,{pos:[v,2.02,-1.96],cast:!1}));const l=N(3290168,{roughness:.55,metalness:.35}),c=N(9069638);i.add(b(K(3.45,.08,.66,.02),c,{pos:[.35,1.38,-1.66]}),b(K(3.45,.04,.04,.01),l,{pos:[.35,1.72,-1.35]}));for(let v=-1.25;v<=1.95;v+=.35)i.add(b(new et(.02,.02,.35,8),l,{pos:[v,1.56,-1.35]}));for(const v of[-1.2,.35,1.9])i.add(b(new et(.036,.036,1.38,10),l,{pos:[v,.69,-1.36]}));const d=[13917002,15252818,5669542,6066024,15044710];for(let v=0;v<8;v++)i.add(b(new Mn(.065,.15,3),N(d[v%d.length]),{pos:[-.85+v*.36,1.62,-1.32],rot:[Math.PI,0,0]}));const u=new Rt;u.position.set(-1.35,0,-1.25),u.add(b(new et(.05,.05,1.55,10),l,{pos:[0,.78,0]}));for(let v=0;v<8;v++){const x=v*.65;u.add(b(K(.36,.045,.16,.015),c,{pos:[Math.cos(x)*.2,.16+v*.17,Math.sin(x)*.2],rot:[0,-x,0]}))}i.add(u);const h=new Rt;h.position.set(-1.12,0,.85),ae(h,1.4,1.4,.004,"circle",.5),h.add(b(new et(.035,.04,1.72,10),N(8149056),{pos:[0,.86,0]}),b(new Mn(.88,.34,14),N(14075048,{roughness:.78}),{pos:[0,1.72,0],rot:[.06,0,-.08]})),i.add(h),i.add(b(K(.88,.42,.46,.04),c,{pos:[-.95,.21,.65]}));const f=ns([[-1.94,2.48,-.5],[0,2.15,-.8],[1.94,2.48,-1.6]],16766340),g=ns([[-1.94,2.45,1.1],[.1,2.12,.35],[1.9,2.45,-.25]],16766340),_=b(new qt(.14,18,14),N(14410474,{roughness:.14,metalness:.88}),{pos:[-.55,2.22,-.45]});i.add(f.group,g.group,_,_i([.55,2.28,-.45],.13,16770208));const m=rn({antonPos:[-.15,0,.55],antonRotY:.72,dimaPos:[.68,0,.68],dimaRotY:-.72,pose:"standing",outdoor:!0,cupColor:16770244});i.add(m.group);const p=Xe({sweaterColor:8282002,scarfColor:15911033,beanieColor:13923934,pose:"standing"});i.add(p.root),t.add(jn([1.68,0,1.48],{potColor:8022620,leafColor:5209432}),Ve([-.95,.42,.65],"latte",.1));const M=on({count:105,xRange:[-2.1,2.1],yRange:[.08,3.3],zRange:[-2.1,2.1]});return i.add(M.group),ln({scene:i,couple:m,snow:M,hearts:s,updateDetail:n,setTarget:e,shellUpdate:o.update,extraUpdates:[(v,x)=>{f.update(v),g.update(v+1.4),_.rotation.y+=x*.9,p.root.position.set(.3+Math.sin(v*.45)*.65,0,-.45+Math.cos(v*.45)*.3),p.root.rotation.y=v*.45}]})}function kg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=an("#3B4D45",{warmColor:16765586,warmIntensity:1.75}),r=As({baseHex:"#baae9c",mottleHex:"#948878",cornerHex:"#3c4038",warmSpots:[{u:.45,v:.55,r:.38,color:"#ffe0aa",alpha:.28}]}),o=As({baseHex:"#c8bcac",mottleHex:"#a39787",cornerHex:"#3c4038",warmSpots:[{u:.65,v:.55,r:.38,color:"#ffe0aa",alpha:.34}]}),a=sn(i,{floorColor:9275006,leftWallMap:r,rightWallMap:o,seamColor:7498594,cornerAOColor:"#353a34",trimColor:3885120,pebbleColors:[14717542,6067834,15912836]});i.add(Us([.28,0,.55],1.18,["#4e7865","#e4d8c8","#7ba692"])),i.add(Ps({pos:[-1.96,1.48,-.42],rotY:0,width:1.05,height:1.38,frameColor:2500910,vistaTheme:"stained_glass",arched:!0}),Ps({pos:[-1.96,1.48,.98],rotY:0,width:1.05,height:1.38,frameColor:2500910,vistaTheme:"stained_glass",arched:!0}),Rs([-1.36,2.25,-.42],{shadeColor:15722976,glowColor:16770218,cordLen:.45}),Rs([-1.36,2.25,.98],{shadeColor:15722976,glowColor:16770218,cordLen:.45})),ae(i,1.75,.85,.004,"rect",.55),i.add(b(K(.75,1.95,.14,.04),N(4862262,{roughness:.85}),{pos:[1.45,.98,-1.92]}),b(K(.95,.68,.58,.06),N(8217938),{pos:[.45,.34,-1.55]}));const l=[15235996,15902822,16113008,10194656,14179670];for(let g=0;g<4;g++){const _=.05+g*.25;i.add(b(new et(.095,.075,.19,14),N(4875864),{pos:[_,.78,-1.52]}));for(let m=0;m<2;m++)i.add(b(new qt(.065,10,10),N(l[(g+m)%l.length]),{pos:[_+(m-.5)*.04,.94+m*.03,-1.52]}))}i.add(b(K(.65,.72,1.15,.07),N(4150346),{pos:[-1.42,.36,-1.35]}));const c=Xe({sweaterColor:16051940,apronColor:4547413,pose:"standing"});c.root.position.set(-1.38,0,-1.8),i.add(c.root);const d=Qn([-1.32,.82,-1.12],6);i.add(d.group),i.add(b(K(1.55,.84,.24,.05),N(5385001,{roughness:.68}),{pos:[.28,.42,-.22]})),i.add(ei([.28,0,.58],{radius:.48,topColor:15130322,legColor:3880242,woodTex:!1})),i.add(b(new et(.052,.052,.23,14),N(12863042),{pos:[.28,.69,.52]}),b(new et(.042,.052,.055,12),N(14661736),{pos:[.28,.83,.52]}),b(new et(.13,.13,.075,16),N(13608552),{pos:[.15,.61,.68]})),i.add(Ne([-.38,0,.58],Math.PI/2,14054472,3879986),Ne([.94,0,.58],-Math.PI/2,14054472,3879986));const u=rn({antonPos:[-.35,0,.58],dimaPos:[.91,0,.58],cupColor:16050392});i.add(u.group),i.add(jn([1.72,0,1.48],{potColor:12742232,leafColor:5013082,scale:1.04}),jn([1.72,0,-1.12],{potColor:6061164,scale:.85}));const h=new Rt;h.position.set(.35,2.52,-.05),h.add(b(new Ee(.85,.032,10,36),ie(16774368,1.5),{rot:[Math.PI/2,0,0],scale:[1.35,.72,1]})),t.add(h);const f=on({outsideRoomOnly:!0,count:90});return i.add(f.group),ln({scene:i,couple:u,snow:f,hearts:s,updateDetail:n,setTarget:e,shellUpdate:a.update,extraUpdates:[g=>{d.update(g),c.rightArmGroup.rotation.x=Math.sin(g*2.8)*.34}]})}function Gg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=an("#474B3C",{warmColor:16765572,warmIntensity:1.75}),r=As({baseHex:"#b8b6ad",mottleHex:"#8d8c83",cornerHex:"#424438",warmSpots:[{u:.5,v:.65,r:.42,color:"#ffeaac",alpha:.25}]}),o=sn(i,{floorColor:8289908,leftWallMap:r,rightWallMap:r,seamColor:6447704,cornerAOColor:"#3a3d32",trimColor:4935234,pebbleColors:[13292648,15235926,9137320]}),a=N(16777215,{map:xg(),roughness:.65}),l=new Rt;l.position.set(-1.58,0,-1.48),l.add(b(K(.32,2.38,.32,.02),a,{pos:[-.22,1.19,0]}),b(new et(.18,.18,.46,16),N(9210500),{pos:[.16,.23,.14]}),b(new et(.14,.16,1.18,18),N(10467389,{roughness:.32}),{pos:[.16,1.05,.14]})),i.add(l),i.add(b(K(1.45,.72,.56,.06),N(12634485,{roughness:.45}),{pos:[.85,.36,-1.58]}),b(K(.95,1.45,.06,.02),N(12886644,{roughness:.72}),{pos:[-.25,.72,-1.78]}));const c=Xe({sweaterColor:3883068,apronColor:14670024,pose:"standing"});c.root.position.set(.85,0,-1.9),i.add(c.root);const d=new Rt;d.position.set(-.62,0,.42),ae(d,1.25,1.25,.004,"circle",.6),d.add(b(new et(.56,.54,.08,32),N(13620340,{roughness:.24}),{pos:[0,.54,0]}),b(new et(.18,.22,.52,20),N(10131600),{pos:[0,.26,0]}),b(new et(.18,.16,.14,18),N(12434354),{pos:[0,.64,0]}),b(new et(.022,.03,.92,8),N(7230530),{pos:[0,1.1,0]}));for(let p=0;p<6;p++){const M=p/6*Math.PI*2;d.add(b(new qt(.14,12,10),N(4617288),{pos:[Math.cos(M)*.14,1.32+p%2*.16,Math.sin(M)*.14],scale:[1.2,.4,.8]}))}i.add(d);const u=vg("ТОМ ЯМ • SANUK & SABAI • CHANG • "),h=new Rt;h.position.set(-.35,2.26,.15),h.add(b(new et(.72,.72,.14,42,1,!0),new wn({map:u,side:zn}),{cast:!1}),b(new et(.712,.712,.14,42,1,!0),new wn({color:1709852,side:Ue}),{cast:!1}),b(new Ee(.7,.022,8,36),ie(16772280,1.9),{pos:[0,-.07,0],rot:[Math.PI/2,0,0],cast:!1})),i.add(h),i.add(ei([.92,0,.85],{radius:.48,topColor:14071954,legColor:7362626})),i.add(Ve([.75,.59,.85],"tomyum",.135),Ve([1.09,.59,.85],"tomyum",.135),b(new et(.042,.036,.11,14),On(9065164,{opacity:.88}),{pos:[.92,.63,1.02]}));const f=Qn([.75,.72,.85],4),g=Qn([1.09,.72,.85],4);i.add(f.group,g.group),i.add(Ne([.28,0,.85],Math.PI/2,12101784,3882042),Ne([1.56,0,.85],-Math.PI/2,12101784,3882042));const _=rn({antonPos:[.31,0,.85],dimaPos:[1.53,0,.85],cupColor:16771281});i.add(_.group),t.add(b(new et(.11,.11,3.2,16),N(12107976,{metalness:.55,roughness:.35}),{pos:[.15,2.72,-1.35],rot:[0,0,Math.PI/2]}));const m=on({outsideRoomOnly:!0,count:85});return i.add(m.group),ln({scene:i,couple:_,snow:m,hearts:s,updateDetail:n,setTarget:e,shellUpdate:o.update,extraUpdates:[(p,M)=>{f.update(p),g.update(p+.5),u.offset.x+=M*.12}]})}function Vg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=an("#3A3646",{warmColor:16752776,warmIntensity:1.75,warmPos:[.4,1.85,-1.2]}),r=gg({baseHex:"#2c2934",inkHex:"#f0ece4",cornerHex:"#15131a",warmSpots:[{u:.5,v:.48,r:.36,color:"#ff9c82",alpha:.25}]}),o=As({baseHex:"#5b5864",mottleHex:"#43404c",cornerHex:"#1d1b24",warmSpots:[{u:.52,v:.62,r:.38,color:"#ff9c82",alpha:.48}]}),a=sn(i,{floorColor:6051940,leftWallMap:r,rightWallMap:o,seamColor:3091510,cornerAOColor:"#1a1820",trimColor:2499628,pebbleColors:[15239806,14198894,7378616]});i.add(Us([.25,0,.62],1.15,["#4c485a","#c9c2ce","#7c768e"])),jc(i,[.45,1.92,-1.96],0,1.65,"#ff8f7a",.68);const l=ie(16742536,2.15),c=ie(16764792,1.9);i.add(b(new qt(.24,20,14,0,Math.PI*2,Math.PI*.45,Math.PI*.55),l,{pos:[.45,1.9,-1.93],cast:!1}),b(K(.46,.045,.04,.02),c,{pos:[.45,2.2,-1.93],rot:[0,0,.24],cast:!1}),wr([1.65,1.85,-1.98],0,.48,.64,2499628,"ramen_brush")),ae(i,2.55,.85,.004,"rect",.62),i.add(b(K(2.45,.66,.62,.06),N(6710380,{roughness:.82}),{pos:[.25,.33,-1.25]}),b(K(2.52,.07,.68,.03),N(12883044,{roughness:.58}),{pos:[.25,.69,-1.25]}));const d=Xe({sweaterColor:3027260,apronColor:15459544,pose:"standing"});d.root.position.set(.3,0,-1.78),i.add(d.root);const u=Qn([.08,.86,-1.2],6);i.add(u.group),i.add(ei([.25,0,.62],{radius:.5,topColor:12883044,legColor:3881284})),i.add(Ve([.04,.59,.62],"ramen",.145),Ve([.46,.59,.62],"ramen",.145));const h=Qn([.25,.72,.62],5);i.add(h.group),i.add(Er([-.42,0,.62],4539472,2894642),Er([.92,0,.62],12084842,2894642));const f=rn({antonPos:[-.42,0,.62],dimaPos:[.92,0,.62],cupColor:3816520});i.add(f.group),t.add(b(K(1.38,.055,.24,.02),N(8938050),{pos:[.45,1.44,-1.86]}),b(new et(.045,.045,.2,10),N(5408880),{pos:[.08,1.56,-1.84]}),b(new et(.045,.045,.22,10),N(14712414),{pos:[.24,1.57,-1.84]}),Rs([.25,2.38,.62],{shadeColor:3881540,glowColor:16762536}));const g=on({outsideRoomOnly:!0,count:90});return i.add(g.group),ln({scene:i,couple:f,snow:g,hearts:s,updateDetail:n,setTarget:e,shellUpdate:a.update,extraUpdates:[_=>{u.update(_),h.update(_+.7),l.emissiveIntensity=1.9+Math.sin(_*3.1)*.35,d.rightArmGroup.rotation.x=Math.sin(_*2.7)*.34}]})}function Wg(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=an("#523035",{warmColor:16751964,warmIntensity:1.85,warmPos:[-.85,1.45,-.85]}),o=Ts({brickHex:"#5c2d34",mortarHex:"#2f161a",cornerHex:"#220f12",warmSpots:[{u:.62,v:.55,r:.38,color:"#ffbd78",alpha:.38}]}),a=sn(i,{floorColor:8155496,leftWallMap:o,rightWallMap:o,seamColor:3873824,cornerAOColor:"#220f12",trimColor:4533288,pebbleColors:[14245714,15912836,6065256]}),l=N(8156524,{roughness:.88}),c=new Rt;c.position.set(-.62,0,-.45),ae(c,.65,.65,.004,"rect",.6),c.add(b(K(.36,2.65,.36,.03),l,{pos:[0,1.32,0]}));for(let x=-1;x<=1;x++)c.add(b(new qt(.025,8,8),N(16052200),{pos:[x*.085,1.28,.19]}));i.add(c),i.add(b(K(1.44,.24,.28,.02),l,{pos:[-1.28,2.52,-.45]}),b(K(.26,.24,1.62,.02),l,{pos:[-.62,2.52,-1.2]}));const d=N(16777215,{map:$l("#4e7c58","#f4ede2"),roughness:.82});i.add(b(K(1.55,.72,.56,.06),N(2892838),{pos:[-1.18,.36,-1.48]}),b(K(.68,.42,.04,.01),d,{pos:[-.78,.34,-1.19]}),b(K(.58,.28,.04,.01),d,{pos:[-.88,1.68,-1.62]}));const u=N(13909302,{roughness:.38});for(const[x,P]of[[-.8,.78],[-.68,.78],[-.56,.78],[-.74,.89],[-.62,.89],[-.68,1]])i.add(b(new et(.045,.045,.11,12),u,{pos:[x,P,-1.32]}));const h=new Rt;h.position.set(1.38,0,-1.42),ae(h,1.15,1.15,.004,"circle",.68),h.add(b(K(.95,.68,.82,.08),N(7230540),{pos:[0,.34,0]}),b(new qt(.44,22,14,0,Math.PI*2,0,Math.PI*.52),N(12878446),{pos:[0,.68,0]}),b(new et(.09,.1,1,12),N(4932164),{pos:[0,1.38,-.05]}));const f=b(new qt(.18,12,10),ie(16742203,2.25),{pos:[0,.78,.34],cast:!1});h.add(f),i.add(h);const g=new Rt;g.position.set(.28,1.52,-1.98),g.add(b(K(1.18,.64,.05,.02),N(13935702,{roughness:.32,metalness:.55}),{pos:[0,0,0]}),b(K(1.06,.52,.03,.01),N(13349522,{roughness:.14,metalness:.72}),{pos:[0,0,.015],cast:!1})),i.add(g);const _=Xe({sweaterColor:2895412,apronColor:16050392,pose:"standing"});_.root.position.set(-1.12,0,-1.82),i.add(_.root);const m=N(16777215,{map:$l("#c8443a","#f7efe4"),roughness:.8});i.add(ei([.28,0,.78],{radius:.52,topColor:12750695,legColor:3879472})),i.add(b(new et(.55,.58,.16,28),m,{pos:[.28,.51,.78]})),i.add(Ve([.28,.6,.78],"pizza",.24)),i.add(b(new et(.24,.22,.62,18),N(10185538,{roughness:.68}),{pos:[.35,.31,-.28]}),b(new Ee(.23,.015,8,20),N(3815484),{pos:[.35,.48,-.28],rot:[Math.PI/2,0,0]}),b(new Ee(.23,.015,8,20),N(3815484),{pos:[.35,.14,-.28],rot:[Math.PI/2,0,0]})),i.add(Ne([-.42,0,.78],Math.PI/2,9259070,3879472),Ne([.98,0,.78],-Math.PI/2,5401436,3879472));const p=rn({antonPos:[-.39,0,.78],dimaPos:[.95,0,.78],cupColor:16037462});i.add(p.group);const M=ns([[-1.9,2.35,1.1],[.1,2.15,.3],[1.9,2.35,-1.3]],16766340);e.add(M.group,jn([1.72,0,1.55],{potColor:8144444,scale:.9}));const v=on({outsideRoomOnly:!0,count:90});return i.add(v.group),ln({scene:i,couple:p,snow:v,hearts:r,updateDetail:s,setTarget:n,shellUpdate:a.update,extraUpdates:[x=>{M.update(x),t.warm.intensity=1.85+Math.sin(x*7.8)*.28,f.scale.setScalar(1+Math.sin(x*8.5)*.12),_.rightArmGroup.rotation.x=Math.sin(x*2)*.3}]})}function Xg(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=an("#47413D",{warmColor:16762998,warmIntensity:1.85,warmPos:[.35,1.55,-1]}),o=fg({upperHex:"#635f5b",tileHex:"#e7e0d4",groutHex:"#bfb6a8",splitV:.68,cornerHex:"#332f2b",warmSpots:[{u:.48,v:.54,r:.44,color:"#ffcf7d",alpha:.45}]}),a=sn(i,{floorColor:7565162,leftWallMap:o,rightWallMap:o,seamColor:12367272,cornerAOColor:"#36312c",trimColor:3881013,pebbleColors:[14659694,13925732,8032122]});i.add(Us([.2,0,.56],1.15,["#6b7562","#ddd4c4","#9aa48e"])),i.add(Ps({pos:[-1.96,1.5,.65],width:1.25,height:1.4,frameColor:2894638,vistaTheme:"spb_street"})),ae(i,2.75,.85,.004,"rect",.65);const l=N(12094296,{roughness:.58});i.add(b(K(2.65,.68,.58,.04),N(5917755,{roughness:.55,metalness:.28}),{pos:[.22,.34,-1.28]}),b(K(2.75,.08,.68,.03),N(10910802,{roughness:.52}),{pos:[.22,.71,-1.28]}),b(K(2.26,.42,.02,.005),ie(16765050,.72),{pos:[.22,1.38,-1.96],cast:!1}));for(const v of[1.14,1.4,1.66])i.add(b(K(2.38,.032,.2,.01),l,{pos:[.22,v,-1.87]}));for(const v of[-.95,-.36,.22,.8,1.39])i.add(b(K(.032,.54,.2,.01),l,{pos:[v,1.4,-1.87]}));const c=[13929284,6063462,13198418,15252838,8033907,12079690];[-.78,-.53,-.2,.06,.38,.64,.96,1.22].forEach((v,x)=>{i.add(b(new et(.04,.042,.21,10),ie(c[x%c.length],.55),{pos:[v,1.26,-1.84]}))}),[-.65,-.07,.51].forEach((v,x)=>{i.add(b(new et(.038,.04,.19,10),ie(c[(x+2)%c.length],.55),{pos:[v,1.51,-1.84]}))});const u=N(16052200,{roughness:.55});i.add(b(K(.12,.045,.12,.01),l,{pos:[1.12,1.44,-1.84]}),b(new et(.048,.07,.085,12),u,{pos:[1.12,1.5,-1.84]}),b(new qt(.052,12,10),u,{pos:[1.12,1.57,-1.84]}));for(let v=0;v<4;v++)i.add(Er([-.68+v*.58,0,-.82],2763054,2236452));const h=Xe({sweaterColor:3883068,apronColor:15459544,pose:"standing"});h.root.position.set(.28,0,-1.72),i.add(h.root);const f=new Rt;f.position.set(1.52,0,.62),ae(f,.68,.68,.004,"circle",.6);const g=N(2236966,{roughness:.35,metalness:.4});f.add(b(new et(.32,.32,.05,22),N(11962456),{pos:[0,.72,0]}),b(new Ee(.26,.015,8,22),g,{pos:[0,.02,0],rot:[Math.PI/2,0,0]}));for(let v=0;v<10;v++){const x=v/10*Math.PI*2;f.add(b(new et(.01,.01,.7,6),g,{pos:[Math.cos(x)*.25,.35,Math.sin(x)*.25]}))}i.add(f),i.add(ei([.12,0,.65],{radius:.48,topColor:11962456,legColor:2763052}));const _=b(new qt(.042,12,10),ie(16763228,2.5),{pos:[.12,.72,.65],cast:!1});i.add(b(new et(.028,.028,.11,10),N(16775660),{pos:[.12,.63,.65]}),_),i.add(b(new et(.036,.016,.11,12),On(15907420,{opacity:.82}),{pos:[-.04,.62,.78]}),b(new et(.036,.016,.11,12),On(15907420,{opacity:.82}),{pos:[.28,.62,.54]})),i.add(Ne([-.52,0,.65],Math.PI/2,2763054,2236452),Ne([.76,0,.65],-Math.PI/2,2763054,2236452));const m=rn({antonPos:[-.49,0,.65],dimaPos:[.73,0,.65],cupColor:14256980});i.add(m.group);const p=new Rt;p.position.set(.25,2.54,-.85),p.add(b(K(2.6,.035,.04,.01),g,{pos:[0,0,0]}));for(let v=-1;v<=1;v+=.5)p.add(b(new et(.032,.038,.09,10),g,{pos:[v,-.05,.02],rot:[.35,0,0]}),b(new qt(.024,8,8),ie(16770208,1.8),{pos:[v,-.09,.04],cast:!1}));e.add(p,Ve([-.04,.59,.54],"buns",.1));const M=on({outsideRoomOnly:!0,count:85});return i.add(M.group),ln({scene:i,couple:m,snow:M,hearts:r,updateDetail:s,setTarget:n,shellUpdate:a.update,extraUpdates:[v=>{t.warm.intensity=1.8+Math.sin(v*7.5)*.25,_.scale.setScalar(.9+Math.sin(v*10)*.16),h.rightArmGroup.rotation.x=Math.sin(v*2.1)*.3}]})}function $g(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=an("#453949",{warmColor:16762496,warmIntensity:1.8}),r=mg({upperHex:"#96704c",lowerHex:"#232c3e",trimHex:"#6c4d35",splitV:.42,cornerHex:"#201822",warmSpots:[{u:.5,v:.65,r:.38,color:"#ffd898",alpha:.36}]}),o=sn(i,{floorColor:7628380,woodFloorHex:"#8d6c54",woodLineHex:"#664a38",leftWallMap:r,rightWallMap:r,seamColor:4537154,cornerAOColor:"#221a22",trimColor:2501948,pebbleColors:[14853742,13069438,6058646]});i.add(Us([.3,0,.56],1.2,["#944e64","#e8d8ce","#bd7a8e"])),i.add(wr([-1.98,1.86,.52],Math.PI/2,.5,.66,6177074,"la_dolce_vita"),wr([.12,1.92,-1.98],0,.48,.62,6177074,"jazz_sax"),b(K(.28,2.35,.14,.03),N(14662744,{roughness:.6}),{pos:[1.62,1.18,-1.92]}),b(K(.26,.22,.12,.02),N(4871522),{pos:[.85,1.38,-1.88]}),b(new et(.055,.055,.03,14),N(14673130),{pos:[.79,1.4,-1.81],rot:[Math.PI/2,0,0]}),b(new et(.055,.055,.03,14),N(14673130),{pos:[.91,1.4,-1.81],rot:[Math.PI/2,0,0]})),i.add(b(K(.56,.34,.05,.02),N(4928808),{pos:[-.92,1.88,-1.96]}),b(new et(.015,.055,.36,12),N(14858338,{metalness:.55}),{pos:[-.92,1.88,-1.92],rot:[0,0,Math.PI/2-.15]})),ae(i,1.65,.82,.004,"rect",.62),i.add(b(K(1.52,.72,.6,.06),N(5387312),{pos:[.92,.36,-1.48]}),b(K(.64,.1,.4,.03),N(14465150),{pos:[.82,.76,-1.48]}),b(new Mn(.058,.12,12),N(13930056,{metalness:.5}),{pos:[.76,.86,-1.48]}));const a=Qn([.76,.94,-1.48],5);i.add(a.group);const l=new Rt;l.position.set(-1.32,0,-1.48),l.rotation.y=Math.PI/5,ae(l,1.2,.72,.004,"rect",.6),l.add(b(K(1.02,1.08,.45,.06),N(4927538),{pos:[0,.54,0]}),b(K(.92,.06,.22,.02),N(16117476),{pos:[0,.565,.22]})),i.add(l);const c=Xe({sweaterColor:9260130,pose:"seated"});c.root.position.set(0,0,.54),c.root.rotation.y=Math.PI,l.add(c.root);const d=new Rt;d.position.z=c.root.position.z;const u=N(4927538);d.add(b(K(.56,.08,.31,.035),N(12351560),{pos:[0,.24,0]}),b(K(.52,.045,.28,.012),u,{pos:[0,.18,0]}));for(const _ of[-.22,.22])for(const m of[-.1,.1])d.add(b(K(.048,.17,.048,.009),u,{pos:[_,.085,m]}));ae(d,.66,.4,.004,"rect",.55),l.add(d),i.add(ei([.3,0,.56],{radius:.48,topColor:10251851,legColor:3877930})),i.add(Ve([.14,.59,.56],"latte",.11),b(new et(.05,.022,.15,14),On(11024461,{opacity:.85}),{pos:[.46,.66,.56]})),i.add(Ne([-.36,0,.56],Math.PI/2,9260130,3877930),Ne([.96,0,.56],-Math.PI/2,12745320,3877930));const h=rn({antonPos:[-.33,0,.56],dimaPos:[.93,0,.56],cupColor:14261094});i.add(h.group);const f=Pg([1.35,.76,-1.48]);t.add(f.group,jn([1.72,0,1.48],{potColor:9260130,scale:.9}),Rs([.3,2.38,.56],{shadeColor:12742778,glowColor:16766354}));const g=on({outsideRoomOnly:!0,count:85});return i.add(g.group),ln({scene:i,couple:h,snow:g,hearts:s,updateDetail:n,setTarget:e,shellUpdate:o.update,extraUpdates:[(_,m)=>{a.update(_),f.disc.rotation.y+=m*2.2,c.headGroup.rotation.z=Math.sin(_*2)*.08,c.leftArm.rotation.x=-1.15+Math.sin(_*4)*.05,c.rightArmGroup.rotation.x=-1.02-Math.sin(_*4)*.05}]})}const qg={solaris:Ng,sevkabel:Fg,newholland:Og,coffee22:Bg,podpisnye:zg,berthold:Hg,tigerlily:kg,chang:Gg,slurp:Vg,camorra:Wg,hroniki:Xg,mkv:$g};function Yg(i){const t=qg[i];if(!t)throw new Error(`Unknown room id: ${i}`);return t()}class Zg{constructor(){this.renderer=null,this.envTex=null,this.heroCanvas=null,this.rooms=new Map,this.cardCanvases=new Map,this.visibleIds=new Set,this.observer=null,this.modalRoomId=null,this.modalMount=null,this.defaultHalfH=4.08,this.modalHalfH=4.08,this.modalCamera=new Sr(-this.defaultHalfH*1.33,this.defaultHalfH*1.33,this.defaultHalfH,-this.defaultHalfH,.1,60),this.modalSpherical={azimuth:Math.PI/4,polar:.9553,radius:14},this.modalTargetSpherical={azimuth:Math.PI/4,polar:.9553,radius:14},this.modalTargetZoom=1.72,this.modalLook=new L(.04,1.32,.04),this.modalTargetLook=new L(.04,1.32,.04),this.modalCleanupDrag=null,this.resultCanvas=null,this.resultRoomId=null,this.gridCamera=new Sr(-this.defaultHalfH*4/3,this.defaultHalfH*4/3,this.defaultHalfH,-this.defaultHalfH,.1,60),this.offscreenW=680,this.offscreenH=510,this.rafId=null,this.lastTime=performance.now(),this.elapsed=0,this.lastGridDraw=0,this.snowEnabled=!0,this.ensureObserver()}ensureRenderer(){if(this.renderer)return this.renderer;const t=new dg({alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});t.shadowMap.enabled=!0,t.shadowMap.type=oc,t.toneMapping=lc,t.toneMappingExposure=.96,t.outputColorSpace=Ge,t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),t.setSize(this.offscreenW,this.offscreenH,!1);const e=new da(t);return this.envTex=e.fromScene(new ug,.04).texture,e.dispose(),this.renderer=t,t}ensureObserver(){typeof IntersectionObserver>"u"||(this.observer=new IntersectionObserver(t=>{for(const e of t){const n=e.target.dataset.roomId;n&&(e.isIntersecting?this.visibleIds.add(n):this.visibleIds.delete(n))}},{rootMargin:"160px 0px"}))}getOrBuildRoom(t){if(!this.rooms.has(t)){this.ensureRenderer();const e=Yg(t);this.envTex&&(e.scene.environment=this.envTex,e.scene.environmentIntensity=.24),e.setSnowVisible(this.snowEnabled),this.rooms.set(t,e)}return this.rooms.get(t)}start(){if(this.rafId)return;this.lastTime=performance.now();const t=e=>{this.rafId=requestAnimationFrame(t);const n=Math.min((e-this.lastTime)/1e3,.08);this.lastTime=e,this.elapsed+=n,this.renderFrame(e,n)};this.rafId=requestAnimationFrame(t)}setHeroCanvas(t){this.heroCanvas=t,t&&(this.ensureRenderer(),this.getOrBuildRoom("solaris").setDetailFactor(0)),this.start()}clearGallery(){if(this.observer)for(const t of this.cardCanvases.values())this.observer.unobserve(t);this.cardCanvases.clear(),this.visibleIds.clear()}registerCardCanvas(t,e){this.getOrBuildRoom(t),e.dataset.roomId=t,this.cardCanvases.set(t,e),this.visibleIds.add(t),this.observer&&this.observer.observe(e),this.start()}setResultCanvas(t,e){this.resultCanvas=t,this.resultRoomId=e,t&&e&&this.getOrBuildRoom(e),this.start()}setSnowVisible(t){this.snowEnabled=t;for(const e of this.rooms.values())e.setSnowVisible(t)}openModal(t,e){const n=this.ensureRenderer();this.modalRoomId=t,this.modalMount=e;const s=this.getOrBuildRoom(t);s.setDetailFactor(1);const r=s.cameraPresets.overview,o=s.cameraPresets.inside;this.modalSpherical={azimuth:r.azimuth,polar:r.polar,radius:r.radius??14},this.modalTargetSpherical={azimuth:o.azimuth,polar:o.polar,radius:o.radius??14},this.modalHalfH=o.halfH??this.defaultHalfH,this.modalCamera.zoom=r.zoom??1,this.modalTargetZoom=o.zoom??1.72,this.modalLook.set(...r.target),this.modalTargetLook.set(...o.target),e.innerHTML="";const a=n.domElement;a.style.width="100%",a.style.height="100%",a.style.display="block",e.appendChild(a),this.resizeModal(),this.attachDrag(e,s),this.start()}setModalPreset(t){if(!this.modalRoomId)return;const e=this.getOrBuildRoom(this.modalRoomId),n=e.cameraPresets[t]||e.cameraPresets.inside;this.modalTargetSpherical={azimuth:n.azimuth,polar:n.polar,radius:n.radius??14},this.modalTargetZoom=n.zoom??1.72,this.modalTargetLook.set(...n.target)}updateOrthoAspect(t,e,n){t.left=-e*n,t.right=e*n,t.top=e,t.bottom=-e,t.updateProjectionMatrix()}resizeModal(){if(!this.renderer||!this.modalMount)return;const t=Math.max(240,this.modalMount.clientWidth||520),e=Math.max(220,this.modalMount.clientHeight||420);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e,!1),this.updateOrthoAspect(this.modalCamera,this.modalHalfH||this.defaultHalfH,t/e)}attachDrag(t,e){this.modalCleanupDrag&&this.modalCleanupDrag();let n=!1,s=0,r=0,o=0;const a=u=>{var h;n=!0,s=u.clientX,r=u.clientY,o=0,(h=t.setPointerCapture)==null||h.call(t,u.pointerId)},l=u=>{if(!n)return;const h=u.clientX-s,f=u.clientY-r;s=u.clientX,r=u.clientY,o+=Math.hypot(h,f),this.modalTargetSpherical.azimuth=Math.max(-.25,Math.min(Math.PI/2+.25,this.modalTargetSpherical.azimuth-h*.0085)),this.modalTargetSpherical.polar=Math.max(.52,Math.min(1.32,this.modalTargetSpherical.polar-f*.0065))},c=u=>{var h;n&&(n=!1,(h=t.releasePointerCapture)==null||h.call(t,u.pointerId),o<7&&e.triggerTap())},d=u=>{u.preventDefault(),this.modalTargetZoom=Math.max(.85,Math.min(3.2,this.modalTargetZoom-u.deltaY*.0022))};t.addEventListener("pointerdown",a),window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c),t.addEventListener("wheel",d,{passive:!1}),this.modalCleanupDrag=()=>{t.removeEventListener("pointerdown",a),window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),t.removeEventListener("wheel",d)}}closeModal(){this.modalCleanupDrag&&(this.modalCleanupDrag(),this.modalCleanupDrag=null),this.modalRoomId&&this.rooms.has(this.modalRoomId)&&this.rooms.get(this.modalRoomId).setDetailFactor(0),this.renderer&&this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement),this.modalRoomId=null,this.modalMount=null,this.renderer&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(this.offscreenW,this.offscreenH,!1))}blitToCanvas(t){const e=this.renderer.domElement,n=Math.min(window.devicePixelRatio||1,2),s=Math.max(160,Math.round(t.clientWidth*n)),r=Math.max(120,Math.round(t.clientHeight*n));(t.width!==s||t.height!==r)&&(t.width=s,t.height=r);const o=t.getContext("2d");o&&(o.clearRect(0,0,t.width,t.height),o.drawImage(e,0,0,t.width,t.height))}positionCameraFromSpherical(t,e,n){const s=Math.sin(e.polar);t.position.set(n.x+e.radius*s*Math.sin(e.azimuth),n.y+e.radius*Math.cos(e.polar),n.z+e.radius*s*Math.cos(e.azimuth)),t.lookAt(n)}renderFrame(t,e){var a;const n=this.ensureRenderer();if(this.modalRoomId&&this.modalMount){this.resizeModal();const l=this.getOrBuildRoom(this.modalRoomId);l.update(this.elapsed,e);const c=Math.min(1,e*7.5);this.modalSpherical.azimuth+=(this.modalTargetSpherical.azimuth-this.modalSpherical.azimuth)*c,this.modalSpherical.polar+=(this.modalTargetSpherical.polar-this.modalSpherical.polar)*c,this.modalSpherical.radius+=(this.modalTargetSpherical.radius-this.modalSpherical.radius)*c,this.modalLook.lerp(this.modalTargetLook,c),Math.abs(this.modalCamera.zoom-this.modalTargetZoom)>.002&&(this.modalCamera.zoom+=(this.modalTargetZoom-this.modalCamera.zoom)*c,this.modalCamera.updateProjectionMatrix()),this.positionCameraFromSpherical(this.modalCamera,this.modalSpherical,this.modalLook),n.setClearColor(1577748,1),n.render(l.scene,this.modalCamera);return}if(t-this.lastGridDraw<30)return;const s=Math.max(e,.032);this.lastGridDraw=t;const r=(a=this.heroCanvas)==null?void 0:a.isConnected,o=r?this.heroCanvas:this.resultCanvas;if(o!=null&&o.isConnected&&(r||this.resultRoomId)){const l=o.clientWidth/Math.max(1,o.clientHeight),c=480,d=Math.max(1,Math.round(c*l));(n.domElement.width!==d||n.domElement.height!==c)&&(n.setPixelRatio(1),n.setSize(d,c,!1));const u=this.getOrBuildRoom(r?"solaris":this.resultRoomId);u.setDetailFactor(r?0:.8),u.update(this.elapsed,s);const h=u.cameraPresets.inside,f=h.azimuth+Math.sin(this.elapsed*.4)*.07;this.gridCamera.zoom=r?2.1:(h.zoom??1.72)*.84,this.updateOrthoAspect(this.gridCamera,h.halfH??this.defaultHalfH,l),this.positionCameraFromSpherical(this.gridCamera,{azimuth:f,polar:h.polar-.05,radius:h.radius??14},new L(...h.target)),n.setClearColor(1577748,1),n.render(u.scene,this.gridCamera),this.blitToCanvas(o);return}if(this.cardCanvases.size>0){(n.domElement.width!==this.offscreenW||n.domElement.height!==this.offscreenH)&&(n.setPixelRatio(1),n.setSize(this.offscreenW,this.offscreenH,!1)),n.setClearColor(1577748,1);for(const[l,c]of this.cardCanvases.entries()){if(!c.isConnected||!this.visibleIds.has(l))continue;const d=this.getOrBuildRoom(l);d.update(this.elapsed,s);const u=d.cameraPresets.overview,h=c.clientWidth&&c.clientHeight?c.clientWidth/c.clientHeight:4/3;this.gridCamera.zoom=u.zoom??1,this.updateOrthoAspect(this.gridCamera,u.halfH??this.defaultHalfH,h);const f=u.azimuth+Math.sin(this.elapsed*.35+l.length)*.032;this.positionCameraFromSpherical(this.gridCamera,{azimuth:f,polar:u.polar,radius:u.radius??14},new L(...u.target)),n.render(d.scene,this.gridCamera),this.blitToCanvas(c)}}}}const tn=new Zg,td="sunday_1800_dima_v1",Zl="antitranq";function Jg(i){const t=JSON.stringify(i),e=new TextEncoder().encode(t);let n="";for(const s of e)n+=String.fromCharCode(s);return btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Kg(i){try{let t=i.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4;)t+="=";const e=atob(t),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);const s=JSON.parse(new TextDecoder().decode(n));return!s||!Array.isArray(s.s)||typeof s.r!="object"?null:s}catch{return null}}function jg(){try{const i=localStorage.getItem(td);return i?JSON.parse(i)||{}:{}}catch{return{}}}function Dr(i){try{localStorage.setItem(td,JSON.stringify({sliders:i.sliders,ratings:i.ratings,visited:i.visited,comment:i.comment}))}catch{}}const di=jg(),Qg=new URLSearchParams(window.location.search),Jl=Qg.get("res"),Kl=Jl?Kg(Jl):null;var ec,nc,ic,sc;const ht={screen:Kl?"shared":"hero",calibIndex:0,sliders:{food:((ec=di.sliders)==null?void 0:ec.food)??3,drinks:((nc=di.sliders)==null?void 0:nc.drinks)??3,indoor:((ic=di.sliders)==null?void 0:ic.indoor)??3,lively:((sc=di.sliders)==null?void 0:sc.lively)??3},filter:"match",ratings:di.ratings||{},visited:di.visited||{},comment:di.comment||"",activeModalId:null,modalPreset:"inside",snowOn:!0,sharedPayload:Kl},Ur=document.getElementById("app"),Mo=document.getElementById("toast");let jl=null;function t_(i){Mo.textContent=i,Mo.classList.add("is-visible"),clearTimeout(jl),jl=setTimeout(()=>Mo.classList.remove("is-visible"),2500)}function Ql(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function La(i){if(!i)return;const t=i.querySelector(".glass-sheen");let e=null;const n=7.5,s=(o,a)=>{e||(e=i.getBoundingClientRect());const l=Math.max(0,Math.min(1,(o-e.left)/Math.max(1,e.width))),c=Math.max(0,Math.min(1,(a-e.top)/Math.max(1,e.height))),d=(.5-c)*n*2,u=(l-.5)*n*2;i.classList.remove("is-resting"),i.style.transform=`rotateX(${d.toFixed(2)}deg) rotateY(${u.toFixed(2)}deg)`,t&&(t.style.setProperty("--mx",`${(l*100).toFixed(1)}%`),t.style.setProperty("--my",`${(c*100).toFixed(1)}%`))},r=()=>{e=null,i.classList.add("is-resting"),i.style.transform="rotateX(0deg) rotateY(0deg)"};i.addEventListener("pointerenter",()=>{e=i.getBoundingClientRect()}),i.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&s(o.clientX,o.clientY)}),i.addEventListener("pointerleave",r)}function e_(){const i=document.getElementById("snow-bg-canvas");if(!i)return;const t=i.getContext("2d");let e=0,n=0;const s=()=>{const l=Math.min(window.devicePixelRatio||1,1.5);e=window.innerWidth,n=window.innerHeight,i.width=Math.round(e*l),i.height=Math.round(n*l),t.setTransform(l,0,0,l,0,0)};s(),window.addEventListener("resize",s);const r=Array.from({length:52},()=>({x:Math.random()*e,y:Math.random()*n,r:1.4+Math.random()*2.6,vy:16+Math.random()*24,phase:Math.random()*Math.PI*2,alpha:.25+Math.random()*.45}));let o=performance.now();const a=l=>{requestAnimationFrame(a);const c=Math.min((l-o)/1e3,.06);o=l,t.clearRect(0,0,e,n);for(const d of r)d.y+=d.vy*c,d.x+=Math.sin(l*.001+d.phase)*10*c,d.y>n+8&&(d.y=-8,d.x=Math.random()*e),t.beginPath(),t.arc(d.x,d.y,d.r,0,Math.PI*2),t.fillStyle=`rgba(255, 240, 224, ${d.alpha*.72})`,t.fill()};requestAnimationFrame(a)}function ed(i=ht.sliders,t=ht.ratings,e=ht.filter){const n=xs.map(s=>({...s,match:Tr(i,s)}));return e==="rated"?n.filter(s=>t[s.id]!=null).sort((s,r)=>(t[r.id]||0)-(t[s.id]||0)||r.match-s.match):e==="all"?n:[...n].sort((s,r)=>r.match-s.match)}function n_(i=ht.ratings,t=ht.sliders){return xs.map(e=>({...e,rating:i[e.id]??0,match:Tr(t,e)})).filter(e=>e.rating>0).sort((e,n)=>n.rating-e.rating||n.match-e.match).slice(0,3)}function yo(i=ht.ratings,t=ht.sliders,e=ht.visited,n=ht.comment){const s={v:1,s:[t.food,t.drinks,t.indoor,t.lively],r:i,vis:Object.keys(e).filter(o=>e[o]),c:n.trim()};return`${window.location.origin+window.location.pathname}?res=${Jg(s)}`}function bn(){tn.clearGallery(),tn.setHeroCanvas(null),tn.setResultCanvas(null,null),ht.screen==="hero"?i_():ht.screen==="calib"?s_():ht.screen==="gallery"?r_():ht.screen==="result"?tc(!1):ht.screen==="shared"&&tc(!0),window.scrollTo({top:0,behavior:"instant"})}function i_(){var e;const i=Object.keys(ht.ratings).length;Ur.innerHTML=`
    <main class="screen">
      <h1 class="hero-kicker">Дима × Антон</h1>
      <div class="tilt-stage">
        <section class="glass-card" id="hero-card">
          <div class="glass-sheen"></div>
          <div class="hero-visual">
            <canvas id="hero-3d-canvas"></canvas>
            <div class="hero-chip-row">
              <span class="mono-pill">СПБ · ВС 20 ДЕК · 18:00</span>
              <span class="mono-pill">ДЛЯ ДИМЫ</span>
            </div>
          </div>
          <div class="hero-body">
            <h2 class="hero-title">Подбор локации <em>для нашего свидания</em></h2>
            <p class="hero-copy">
              Собрал тут персональный мини-консьерж без официоза и ресторанов с тремя вилками.
              Сначала 4 вопроса про твой вайб на вечер, потом покажу 12 питерских мест в формате живых 3D-комнат.
            </p>
            <div class="hero-promise">
              Каждую комнатку можно открыть и заглянуть внутрь (мы там уже сидим, а за окном идёт декабрьский снег). Оцени понравившиеся от «не очень» до «да, хочу!».
            </div>
            <button class="btn btn-primary" id="start-btn">Начать подбор →</button>
            ${i>0?`<button class="btn btn-glass" id="resume-btn" style="width:100%;margin-top:10px;">Вернуться к комнатам (${i} из 12 оценено)</button>`:""}
          </div>
        </section>
      </div>
    </main>
  `,La(document.getElementById("hero-card"));const t=document.getElementById("hero-3d-canvas");tn.setHeroCanvas(t),document.getElementById("start-btn").addEventListener("click",()=>{ht.screen="calib",ht.calibIndex=0,bn()}),(e=document.getElementById("resume-btn"))==null||e.addEventListener("click",()=>{ht.screen="gallery",bn()})}function s_(){const i=Or[ht.calibIndex],t=ht.sliders[i.id],e=ht.calibIndex===Or.length-1;Ur.innerHTML=`
    <main class="screen">
      <div class="tilt-stage">
        <section class="glass-card calib-card" id="calib-card">
          <div class="glass-sheen"></div>
          <div class="calib-top">
            <span class="mono-pill">${i.stepLabel}</span>
            <div class="progress-dots">
              ${Or.map((a,l)=>`<span class="progress-dot ${l<ht.calibIndex?"is-done":""} ${l===ht.calibIndex?"is-active":""}"></span>`).join("")}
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
  `,La(document.getElementById("calib-card"));const n=document.getElementById("calib-range"),s=document.getElementById("calib-reaction"),r=Array.from(document.querySelectorAll(".stop-pill")),o=a=>{const l=Math.max(1,Math.min(5,Number(a)));ht.sliders[i.id]=l,Dr(ht),n.value=String(l),s.textContent=i.reactions[l];for(const c of r)c.classList.toggle("is-active",Number(c.dataset.stop)===l)};n.addEventListener("input",a=>o(a.target.value));for(const a of r)a.addEventListener("click",()=>o(a.dataset.stop));document.getElementById("calib-back").addEventListener("click",()=>{ht.calibIndex===0?ht.screen="hero":ht.calibIndex-=1,bn()}),document.getElementById("calib-next").addEventListener("click",()=>{e?ht.screen="gallery":ht.calibIndex+=1,bn()})}function nd(i,t){return qi.map(e=>`
      <button
        type="button"
        class="rate-btn ${t===e.value?"is-selected":""}"
        data-rate-venue="${i}"
        data-rate-val="${e.value}"
        aria-pressed="${t===e.value?"true":"false"}"
      >
        <span class="rate-emoji">${e.emoji}</span>
        <span class="rate-text">${e.label}</span>
      </button>`).join("")}function r_(){const i=ed(),t=Object.keys(ht.ratings).length;Ur.innerHTML=`
    <div class="screen screen-top">
      <header class="topbar">
        <div class="topbar-brand">
          <span class="topbar-title">Дима × Антон</span>
          <span class="mono-pill">Вс 18:00</span>
        </div>
        <div class="topbar-controls">
          <div class="filter-group" role="tablist">
            <button type="button" class="filter-btn ${ht.filter==="match"?"is-active":""}" data-filter="match">По совпадению</button>
            <button type="button" class="filter-btn ${ht.filter==="all"?"is-active":""}" data-filter="all">Все 12</button>
            <button type="button" class="filter-btn ${ht.filter==="rated"?"is-active":""}" data-filter="rated">Оценённые (<span id="rated-count-tab">${t}</span>)</button>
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
               </div>`:i.map(e=>{var r;const n=ht.ratings[e.id],s=(r=qi.find(o=>o.value===n))==null?void 0:r.label;return`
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
                        ${nd(e.id,n)}
                      </div>
                    </div>
                  </article>`}).join("")}
      </section>
    </div>
  `;for(const e of i){const n=document.getElementById(`room-canvas-${e.id}`);n&&tn.registerCardCanvas(e.id,n)}document.querySelectorAll("[data-filter]").forEach(e=>{e.addEventListener("click",()=>{ht.filter=e.dataset.filter,bn()})}),document.getElementById("edit-calib-btn").addEventListener("click",()=>{ht.screen="calib",ht.calibIndex=0,bn()}),document.getElementById("go-result-btn").addEventListener("click",()=>{ht.screen="result",bn()}),document.querySelectorAll("[data-open-room]").forEach(e=>{e.addEventListener("click",()=>pa(e.dataset.openRoom))}),document.getElementById("rooms-grid").addEventListener("click",e=>{const n=e.target.closest("[data-rate-venue]");if(!n)return;const s=n.dataset.rateVenue,r=Number(n.dataset.rateVal);id(s,r)})}function id(i,t){var c;ht.ratings[i]=t,Dr(ht);const e=((c=qi.find(d=>d.value===t))==null?void 0:c.label)??"",n=Object.keys(ht.ratings).length,s=document.querySelector(`[data-card-id="${i}"]`);if(s){s.classList.add("is-rated");const d=document.getElementById(`rate-status-${i}`);d&&(d.textContent=`${t} / 5 · ${e}`),s.querySelectorAll(".rate-btn").forEach(u=>{const h=Number(u.dataset.rateVal)===t;u.classList.toggle("is-selected",h),u.setAttribute("aria-pressed",h?"true":"false")})}const r=document.getElementById("modal-rating-scale");if(r&&ht.activeModalId===i){const d=document.getElementById("modal-rate-status");d&&(d.textContent=`${t} / 5 · ${e}`),r.querySelectorAll(".rate-btn").forEach(u=>{const h=Number(u.dataset.rateVal)===t;u.classList.toggle("is-selected",h),u.setAttribute("aria-pressed",h?"true":"false")})}const o=document.getElementById("rated-counter");o&&(o.textContent=`Оценено: ${n} / 12`);const a=document.getElementById("rated-count-tab");a&&(a.textContent=String(n));const l=document.getElementById("go-result-btn");l&&(l.disabled=n===0)}function pa(i){var h;const t=ed(ht.sliders,ht.ratings,ht.filter==="rated"?"match":ht.filter),e=t.find(f=>f.id===i)||xs.find(f=>f.id===i);if(!e)return;ht.activeModalId=e.id,ht.modalPreset="inside";const n=document.getElementById("room-modal");n&&n.remove();const s=Tr(ht.sliders,e),r=ht.ratings[e.id],o=(h=qi.find(f=>f.value===r))==null?void 0:h.label,a=!!ht.visited[e.id],l=document.createElement("div");l.id="room-modal",l.className="modal-backdrop",l.innerHTML=`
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
          <button type="button" class="hud-btn ${ht.snowOn?"is-active":""}" id="modal-snow-btn">❄️ Снег</button>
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
            ${nd(e.id,r)}
          </div>
        </div>

        <div class="modal-footer-nav">
          <button type="button" class="btn btn-glass btn-sm" id="modal-prev-btn">← Пред.</button>
          <button type="button" class="btn btn-primary btn-sm" id="modal-next-btn" style="width:auto;">Следующая комната →</button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(l),tn.openModal(e.id,document.getElementById("modal-3d-mount"));const c=()=>{tn.closeModal(),ht.activeModalId=null,l.remove(),window.removeEventListener("keydown",d)},d=f=>{f.key==="Escape"&&c()};window.addEventListener("keydown",d),l.addEventListener("click",f=>{f.target===l&&c()}),document.getElementById("modal-close-btn").addEventListener("click",c),l.querySelectorAll("[data-preset]").forEach(f=>{f.addEventListener("click",()=>{ht.modalPreset=f.dataset.preset,tn.setModalPreset(f.dataset.preset),l.querySelectorAll("[data-preset]").forEach(g=>g.classList.toggle("is-active",g===f))})}),document.getElementById("modal-snow-btn").addEventListener("click",f=>{ht.snowOn=!ht.snowOn,tn.setSnowVisible(ht.snowOn),f.currentTarget.classList.toggle("is-active",ht.snowOn)}),document.getElementById("modal-visited-btn").addEventListener("click",f=>{ht.visited[e.id]=!ht.visited[e.id],Dr(ht);const g=!!ht.visited[e.id];f.currentTarget.classList.toggle("is-on",g),f.currentTarget.textContent=g?"✓ Уже был здесь":"+ Я уже был здесь"}),document.getElementById("modal-rating-scale").addEventListener("click",f=>{const g=f.target.closest("[data-rate-venue]");g&&id(e.id,Number(g.dataset.rateVal))});const u=t.findIndex(f=>f.id===e.id);document.getElementById("modal-prev-btn").addEventListener("click",()=>{const f=t[(u-1+t.length)%t.length];tn.closeModal(),pa(f.id)}),document.getElementById("modal-next-btn").addEventListener("click",()=>{const f=t[(u+1)%t.length];tn.closeModal(),pa(f.id)})}function tc(i){const t=i?{food:ht.sharedPayload.s[0]??3,drinks:ht.sharedPayload.s[1]??3,indoor:ht.sharedPayload.s[2]??3,lively:ht.sharedPayload.s[3]??3}:ht.sliders,e=i?ht.sharedPayload.r:ht.ratings,n=i?Object.fromEntries((ht.sharedPayload.vis||[]).map(_=>[_,!0])):ht.visited,s=i?ht.sharedPayload.c||"":ht.comment,r=n_(e,t),o=r[0]||xs[0],a=dd(t),l=xs.map(_=>({..._,rating:e[_.id]??0,match:Tr(t,_)})).filter(_=>_.rating>0).sort((_,m)=>m.rating-_.rating||m.match-_.match),c=yo(e,t,n,s),d=["Прошёл подбор места на воскресенье, 18:00:",...r.map((_,m)=>`${m+1}. ${_.name} · ${_.rating}/5`),s?`Комментарий: ${s}`:null,`Полные ответы: ${c}`].filter(Boolean),u=`https://t.me/${Zl}?text=${encodeURIComponent(d.join(`
`))}`;Ur.innerHTML=`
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
            ${a.map(_=>`<span class="tag-chip">${_}</span>`).join("")}
          </div>

          <div class="top3-list">
            ${r.map((_,m)=>{const p=qi.find(v=>v.value===_.rating),M=n[_.id]?" · уже был":"";return`
                <div class="top3-item">
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span class="top3-rank">${m+1}</span>
                    <div>
                      <div style="font-weight:600;font-size:15px;">${_.name}</div>
                      <div style="font-size:12px;color:var(--muted);">${_.metro} · ${_.price}${M}</div>
                    </div>
                  </div>
                  <span class="mono-pill">${(p==null?void 0:p.emoji)??""} ${_.rating}/5</span>
                </div>`}).join("")}
          </div>

          ${i?`${s?`<div class="hero-promise" style="margin-bottom:14px;"><strong>Комментарий:</strong> ${Ql(s)}</div>`:""}
                <details open style="margin-bottom:18px;">
                  <summary style="cursor:pointer;font-weight:600;font-size:13.5px;">Все оценённые места (${l.length})</summary>
                  <div class="all-ratings-grid">
                    ${l.map(_=>{const m=qi.find(p=>p.value===_.rating);return`<div class="all-rating-row">
                          <span>${_.name}${n[_.id]?" (уже был)":""}</span>
                          <span class="mono-pill">${(m==null?void 0:m.emoji)??""} ${_.rating}/5</span>
                        </div>`}).join("")}
                  </div>
                </details>
                <div class="result-actions">
                  <button type="button" class="btn btn-primary" id="retake-from-shared">Открыть комнаты и пройти заново</button>
                </div>`:`<label style="display:block;font-size:12.5px;font-weight:500;margin-bottom:6px;color:var(--ink-2);">
                  Комментарий Антону (необязательно)
                </label>
                <textarea class="comment-input" id="result-comment" placeholder="Например: хочу именно на Петроградку, или без сладкого...">${Ql(s)}</textarea>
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
  `,La(document.getElementById("result-card"));const h=document.getElementById("result-3d-canvas");if(tn.setResultCanvas(h,o.id),i){document.getElementById("retake-from-shared").addEventListener("click",()=>{window.history.replaceState({},"",window.location.pathname),ht.sharedPayload=null,ht.screen="hero",bn()});return}const f=document.getElementById("result-comment"),g=document.getElementById("tg-share-btn");f.addEventListener("input",()=>{ht.comment=f.value,Dr(ht);const _=yo(),m=["Прошёл подбор места на воскресенье, 18:00:",...r.map((p,M)=>`${M+1}. ${p.name} · ${p.rating}/5`),ht.comment.trim()?`Комментарий: ${ht.comment.trim()}`:null,`Полные ответы: ${_}`].filter(Boolean);g.href=`https://t.me/${Zl}?text=${encodeURIComponent(m.join(`
`))}`}),document.getElementById("copy-link-btn").addEventListener("click",async()=>{const _=yo();try{await navigator.clipboard.writeText(_),t_("Ссылка с ответами скопирована")}catch{window.prompt("Скопируй ссылку:",_)}}),document.getElementById("back-to-rooms").addEventListener("click",()=>{ht.screen="gallery",bn()})}e_();bn();
