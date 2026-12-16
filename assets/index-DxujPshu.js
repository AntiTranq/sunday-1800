(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ro=[{id:"food",stepLabel:"01 / 04 · Аппетит",title:"Насколько хочется поесть в воскресенье к 18:00?",leftLabel:"Просто кофе и болтать",rightLabel:"Вкусно и плотно поесть",stops:[{value:1,label:"Только напитки"},{value:2,label:"Кофе + булочка"},{value:3,label:"Небольшие закуски"},{value:4,label:"Нормальный ужин"},{value:5,label:"Плотно поесть"}],reactions:{1:"Ок, идём по кофейной и барной программе без тяжёлых тарелок.",2:"Лёгкий режим: кофе, выпечка и максимум внимания к разговору.",3:"Принято. Закуски тоже считаются ужином.",4:"Голодным тебя не оставим.",5:"Понял запрос: горячий рамен, том ям или пицца из печи на первом плане."}},{id:"drinks",stepLabel:"02 / 04 · Градус",title:"Что по напиткам на этот вечер?",leftLabel:"Кофе, какао, без алко",rightLabel:"Вино, коктейль или сидр",stops:[{value:1,label:"Строго без алко"},{value:2,label:"Скорее кофе/чай"},{value:3,label:"По настроению"},{value:4,label:"Бокал вина/сидра"},{value:5,label:"Давай в бар!"}],reactions:{1:"Безалкогольный маршрут: спешелти, какао, пряные чаи и десерты.",2:"Упор на вкусный кофе, а дальше уже как пойдёт вечер.",3:"Подойдут места, где есть и отличный кофе, и хороший бокал к вечеру.",4:"Бокал вина или крафтового сидра в непафосном месте звучит отлично.",5:"Поднимаем бары и места с настойками в верхнюю часть списка."}},{id:"indoor",stepLabel:"03 / 04 · Декабрьский фактор",title:"Прогулка по зимнему Питеру или сразу в тепло?",leftLabel:"Погулять в огоньках и у воды",rightLabel:"Сразу в уютное тепло",stops:[{value:1,label:"Хочу погулять"},{value:2,label:"Чуть пройтись и греться"},{value:3,label:"50 на 50"},{value:4,label:"Быстрее в тепло"},{value:5,label:"Сразу под крышу"}],reactions:{1:"Каток у залива, гирлянды, уличные очаги и горячий стаканчик в руках.",2:"Гуляем, пока не замёрзнем.",3:"И дворик в огоньках, и тёплый зал в паре шагов.",4:"Минимальный забег от метро и сразу под уютный мягкий свет.",5:"Руководство компании полностью поддерживает твой выбор."}},{id:"lively",stepLabel:"04 / 04 · Децибелы",title:"Какая атмосфера вокруг тебе ближе?",leftLabel:"Камерно и тихо",rightLabel:"Поживее: музыка, винил, люди",stops:[{value:1,label:"Тишина и камерность"},{value:2,label:"Спокойно"},{value:3,label:"Умеренный гул"},{value:4,label:"Живо и музыкально"},{value:5,label:"Движ и энергия"}],reactions:{1:"Укромный столик, свечи или крыша, где слышно каждое слово.",2:"Спокойный фон без толп, можно нормально поговорить.",3:"Живое городское место, но без необходимости перекрикивать музыку.",4:"Винил, живой фон или классный шум открытой кухни.",5:"Ставим повыше живые пространства с музыкой и вечерней суетой."}}],rs=[{value:1,emoji:"😬",label:"Не очень"},{value:2,emoji:"🫤",label:"Ну такое"},{value:3,emoji:"🙂",label:"Можно"},{value:4,emoji:"✨",label:"Класс"},{value:5,emoji:"❤️‍🔥",label:"Да, хочу!"}],Fs=[{id:"solaris",name:"Solaris Lab",category:"Кофейня под куполом",address:"Курляндская ул., 49",metro:"м. Нарвская",hours:"Вс 13:00–23:00",price:"~600–900 ₽",palette:"#5C3B3A",accent:"#E3A46F",tags:["круглые окна","старый кирпич","8-й этаж"],shortNote:"Кофейня на 8-м этаже старой солодовни. Из круглых окон-иллюминаторов открывается невероятно красивый вид на город и заснеженные крыши Питера.",insideHint:"Путь сюда сам по себе мини-квест через заводскую башню, а наверху тепло и тихо. Горит печка, а из окон открывается невероятно красивый вид на город.",vibe:{food:2,drinks:1,indoor:5,lively:2},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Solaris Lab Курляндская 49 Санкт-Петербург")},{id:"sevkabel",name:"Севкабель Порт",category:"Пространство у залива",address:"Кожевенная линия, 40Б",metro:"м. Горный институт",hours:"До 23:00",price:"~800–1 500 ₽",palette:"#354359",accent:"#E59B6B",tags:["каток у моря","деревянный мост","вид на ЗСД"],shortNote:"Каток у зимнего залива, гирлянды, ветер с моря и куча тёплых кафе и фудкортов в Цехе, чтобы согреться.",insideHint:"Если не замёрзнем на набережной, можно залипнуть у катка и потом уйти греться в Цех.",vibe:{food:3,drinks:3,indoor:1,lively:5},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Севкабель Порт Кожевенная линия 40Б Санкт-Петербург")},{id:"newholland",name:"Новая Голландия и «Бутылка»",category:"Остров и бистро",address:"наб. Адмиралтейского канала, 2",metro:"м. Адмиралтейская",hours:"Вс до 23:00",price:"~1 000–1 800 ₽",palette:"#593534",accent:"#F0B76E",tags:["круглая Бутылка","уличные очаги","ёлка и звёзды"],shortNote:"Остров в огоньках, уличные очаги во дворе круглой «Бутылки», глинтвейн и расслабленные бистро внутри.",insideHint:"Очень новогодняя картинка: походить у очагов во дворе, а потом занять столик внутри «Бутылки».",vibe:{food:4,drinks:3,indoor:2,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Новая Голландия Санкт-Петербург")},{id:"coffee22",name:"Coffee 22 / 22 Bistro",category:"Кофе, винил и вино",address:"Казанская ул., 22",metro:"м. Садовая / Невский",hours:"Вс 10:00–23:00",price:"~1 000–1 600 ₽",palette:"#5B4738",accent:"#D9A76E",tags:["деревянные панели","свечи и вино","уютные окна"],shortNote:"Камерное бистро на Казанской: тёплое дерево, старая штукатурка, мягкий свет ламп, кофе и бокал вина.",insideHint:"Редкое место в центре, где кофе вечером плавно превращается в винил и бокал без лишнего официоза.",vibe:{food:3,drinks:4,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Coffee 22 Казанская 22 Санкт-Петербург")},{id:"podpisnye",name:"«Подписные издания» + «Джо»",category:"Книжный и кофейня",address:"Литейный пр., 57",metro:"м. Маяковская / Чернышевская",hours:"10:00–22:00",price:"~500–900 ₽",palette:"#4B3B3A",accent:"#E0A168",tags:["два этажа книг","ар-деко люстры","булочки"],shortNote:"Два этажа деревянных стеллажей, тёплые лампы, выбор странных книг друг другу и кофе с фирменными булочками.",insideHint:"Идеально, если хочется побродить вдоль полок, поспорить про обложки и осесть с кофе на балконе.",vibe:{food:2,drinks:1,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Подписные издания Литейный 57 Санкт-Петербург")},{id:"berthold",name:"Бертгольд Центр",category:"Двор-колодец и бары",address:"Гражданская ул., 13–15",metro:"м. Садовая / Сенная",hours:"До 00:00",price:"~700–1 300 ₽",palette:"#5F453B",accent:"#E8B86D",tags:["винтовая лестница","двор-колодец","гирлянды"],shortNote:"Питерский двор-колодец в гирляндах, винтовые лестницы, смотровая, маленькие кофейни и бары.",insideHint:"За аркой двор с гирляндами и винтовой лестницей. Можно заглянуть в одну из кофеен или в бар.",vibe:{food:2,drinks:3,indoor:2,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Бертгольд Центр Гражданская 13 Санкт-Петербург")},{id:"tigerlily",name:"Tiger Lily",category:"Секретное азиатское бистро",address:"Итальянская ул., 19 (внутри «Пассажа»)",metro:"м. Невский / Гостиный двор",hours:"До 23:00",price:"~1 200–1 600 ₽",palette:"#3B4D45",accent:"#E09266",tags:["арочные окна","вход через цветы","чай в термосах"],shortNote:"Тайный вход через цветочную лавку, огромные окна-витражи, много зелени, дим-самы и чай в ретро-термосах.",insideHint:"Заходишь как будто в обычный цветочный магазин, а за дверью светлый зал с высокими арочными окнами.",vibe:{food:5,drinks:3,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Tiger Lily Итальянская 19 Санкт-Петербург")},{id:"chang",name:"Chang",category:"Тайская кухня и том ям",address:"Большая Конюшенная ул., 9",metro:"м. Невский / Адмиралтейская",hours:"До 23:00",price:"~1 500–1 800 ₽",palette:"#474B3C",accent:"#D8C768",tags:["эталонный том ям","неоновое кольцо","без официоза"],shortNote:"Тайское бистро на Большой Конюшенной: знаменитый том ям и бегущая строка под потолком.",insideHint:"Если за окном слякоть и минус, миска обжигающего том яма под старинными потолками решает всё.",vibe:{food:5,drinks:3,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Chang Большая Конюшенная 9 Санкт-Петербург")},{id:"slurp",name:"Slurp Ramen Bar",category:"Рамен-бар на Петроградке",address:"Большой пр. П.С., 65",metro:"м. Петроградская",hours:"До 23:00",price:"~800–1 100 ₽",palette:"#3A3646",accent:"#E88A7E",tags:["горячий рамен","каллиграфия","ноль пафоса"],shortNote:"Горячий наваристый рамен, бетон, неон, хип-хоп из колонок и ноль официоза.",insideHint:"Рамен-бар на Петроградке. Сели, согрелись бульоном и пошли гулять дальше.",vibe:{food:5,drinks:2,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Slurp Ramen Bar Большой проспект ПС 65 Санкт-Петербург")},{id:"camorra",name:"Camorra Isola Grande",category:"Пицца из печи и сидр",address:"Кожевенная линия, 30 (Брусницын)",metro:"м. Горный институт",hours:"До 23:00",price:"~900–1 300 ₽",palette:"#523035",accent:"#E07D6A",tags:["клетчатые скатерти","пицца из печи","сидр и крафт"],shortNote:"Пиццерия от AF Brew в лофте Брусницын: тёмно-вишнёвый кирпич, клетчатые скатерти, пицца из печи, сидр и крафт.",insideHint:"Красно-белые скатерти, бетонные колонны, пахнет печью и тестом, можно разделить пиццу пополам и вообще не думать про дресс-код.",vibe:{food:5,drinks:5,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Camorra Isola Grande Кожевенная линия 30 Санкт-Петербург")},{id:"hroniki",name:"«Хроники»",category:"Камерный сканди-бар",address:"ул. Некрасова, 26",metro:"м. Чернышевская / Маяковская",hours:"Вс до 01:00",price:"~1 000–1 600 ₽",palette:"#47413D",accent:"#DFB06E",tags:["белый кафель","настойки","свечи и беседы"],shortNote:"Культовый сканди-бар на Некрасова, 26: белый кафель, тёплый свет над полками с настойками, свечи и тихие разговоры.",insideHint:"В воскресенье вечером тут особенно спокойно: приглушённый свет, свечка на столе и никакой клубной суеты.",vibe:{food:3,drinks:5,indoor:5,lively:2},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Бар Хроники Некрасова 26 Санкт-Петербург")},{id:"mkv",name:"«Музыка Кофе и Вина»",category:"Кофе на песке и винил",address:"Невский пр., 60",metro:"м. Гостиный двор",hours:"До 23:00",price:"~1 000–1 700 ₽",palette:"#453949",accent:"#E2A66E",tags:["кофе на песке","сицилийский зал","живое пианино"],shortNote:"Ретро-салон во дворе на Невском: кофе на песке в турке, вино и винил.",insideHint:"Внутри как в старой гостиной. В углу стоит пианино, а кофе варят в турке на горячем песке.",vibe:{food:3,drinks:4,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Музыка Кофе и Вина Невский 60 Санкт-Петербург")}];function Yr(i,t){const e=(i.food??3)-t.vibe.food,n=(i.drinks??3)-t.vibe.drinks,s=(i.indoor??3)-t.vibe.indoor,r=(i.lively??3)-t.vibe.lively,a=99-Math.hypot(e,n,s,r)/8*44;return Math.max(55,Math.min(99,Math.round(a)))}function Gh(i){const t=[];return t.push(i.food>=4?"С хорошим ужином":i.food<=2?"Налегке, без плотной еды":"С лёгкими закусками"),t.push(i.drinks>=4?"Вино / коктейль / сидр":i.drinks<=2?"Кофе, какао или чай":"Напиток по моменту"),t.push(i.indoor<=2?"Прогулка в зимних огоньках":i.indoor>=4?"Сразу в тёплое место":"Чуть пройтись и в тепло"),t.push(i.lively<=2?"Камерно и потише":i.lively>=4?"Живая музыка и энергия":"Спокойный городской фон"),t}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ha="174",Vh=0,dl=1,Wh=2,Nc=1,Fc=2,zn=3,Vn=0,Oe=1,vn=2,Qn=0,es=1,fl=2,pl=3,ml=4,Xh=5,vi=100,$h=101,qh=102,Yh=103,Zh=104,Jh=200,Kh=201,jh=202,Qh=203,Xo=204,$o=205,tu=206,eu=207,nu=208,iu=209,su=210,ru=211,ou=212,au=213,lu=214,qo=0,Yo=1,Zo=2,os=3,Jo=4,Ko=5,jo=6,Qo=7,Oc=0,cu=1,hu=2,ti=0,uu=1,du=2,fu=3,Bc=4,pu=5,mu=6,gu=7,zc=300,as=301,ls=302,ta=303,ea=304,Zr=306,wi=1e3,xe=1001,na=1002,je=1003,xu=1004,Qs=1005,Sn=1006,oo=1007,yi=1008,Wn=1009,kc=1010,Hc=1011,Os=1012,Ga=1013,Ei=1014,En=1015,$s=1016,Va=1017,Wa=1018,cs=1020,Gc=35902,Vc=1021,Wc=1022,bn=1023,Xc=1024,$c=1025,ns=1026,hs=1027,Xa=1028,$a=1029,qc=1030,qa=1031,Ya=1033,Ir=33776,Lr=33777,Dr=33778,Ur=33779,ia=35840,sa=35841,ra=35842,oa=35843,aa=36196,la=37492,ca=37496,ha=37808,ua=37809,da=37810,fa=37811,pa=37812,ma=37813,ga=37814,xa=37815,_a=37816,va=37817,Ma=37818,ya=37819,Sa=37820,ba=37821,Nr=36492,wa=36494,Ea=36495,Yc=36283,Ta=36284,Aa=36285,Ca=36286,_u=3200,vu=3201,Zc=0,Mu=1,kn="",Fe="srgb",us="srgb-linear",Br="linear",pe="srgb",Di=7680,gl=519,yu=512,Su=513,bu=514,Jc=515,wu=516,Eu=517,Tu=518,Au=519,Ra=35044,xl="300 es",Hn=2e3,zr=2001;class gs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let _l=1234567;const Ls=Math.PI/180,Bs=180/Math.PI;function An(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Za(i,t){return(i%t+t)%t}function Cu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ru(i,t,e){return i!==t?(e-i)/(t-i):0}function Ds(i,t,e){return(1-e)*i+e*t}function Pu(i,t,e,n){return Ds(i,t,1-Math.exp(-e*n))}function Iu(i,t=1){return t-Math.abs(Za(i,t*2)-t)}function Lu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Du(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nu(i,t){return i+Math.random()*(t-i)}function Fu(i){return i*(.5-Math.random())}function Ou(i){i!==void 0&&(_l=i);let t=_l+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bu(i){return i*Ls}function zu(i){return i*Bs}function ku(i){return(i&i-1)===0&&i!==0}function Hu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ds={DEG2RAD:Ls,RAD2DEG:Bs,generateUUID:An,clamp:Kt,euclideanModulo:Za,mapLinear:Cu,inverseLerp:Ru,lerp:Ds,damp:Pu,pingpong:Iu,smoothstep:Lu,smootherstep:Du,randInt:Uu,randFloat:Nu,randFloatSpread:Fu,seededRandom:Ou,degToRad:Bu,radToDeg:zu,isPowerOfTwo:ku,ceilPowerOfTwo:Hu,floorPowerOfTwo:Gu,setQuaternionFromProperEuler:Vu,normalize:de,denormalize:Mn};class k{constructor(t=0,e=0){k.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,l,c){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],T=s[2],A=s[5],I=s[8];return r[0]=o*x+a*M+l*T,r[3]=o*m+a*v+l*A,r[6]=o*p+a*_+l*I,r[1]=c*x+h*M+u*T,r[4]=c*m+h*v+u*A,r[7]=c*p+h*_+u*I,r[2]=d*x+f*M+g*T,r[5]=d*m+f*v+g*A,r[8]=d*p+f*_+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ao.makeScale(t,e)),this}rotate(t){return this.premultiply(ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new qt;function Kc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){const i=kr("canvas");return i.style.display="block",i}const vl={};function gi(i){i in vl||(vl[i]=!0,console.warn(i))}function Xu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $u(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ml=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yu(){const i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=Gn(s.r),s.g=Gn(s.g),s.b=Gn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?Br:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Ml,fromXYZ:yl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}const ae=Yu();function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ui;class Zu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=kr("canvas")),Ui.width=t.width,Ui.height=t.height;const n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=kr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ju=0;class Ja{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lo(s[o].image)):r.push(lo(s[o]))}else r=lo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ku=0;class Be extends gs{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=xe,s=xe,r=Sn,o=yi,a=bn,l=Wn,c=Be.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=An(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new k(0,0),this.repeat=new k(1,1),this.center=new k(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case xe:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case xe:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=zc;Be.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,_=(f+1)/2,T=(p+1)/2,A=(h+d)/4,I=(u+x)/4,P=(g+m)/4;return v>_&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=I/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=P/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=I/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ju extends gs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ja(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends ju{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jc extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qu extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class qs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const T=Math.sqrt(v),A=Math.atan2(T,p*M);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}const _=a*M;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-a){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return co.copy(this).projectOnVector(t),this.sub(co)}reflect(t){return this.sub(co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new L,Sl=new qs;class Ri{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ms),er.subVectors(this.max,Ms),Ni.subVectors(t.a,Ms),Fi.subVectors(t.b,Ms),Oi.subVectors(t.c,Ms),$n.subVectors(Fi,Ni),qn.subVectors(Oi,Fi),ci.subVectors(Ni,Oi);let e=[0,-$n.z,$n.y,0,-qn.z,qn.y,0,-ci.z,ci.y,$n.z,0,-$n.x,qn.z,0,-qn.x,ci.z,0,-ci.x,-$n.y,$n.x,0,-qn.y,qn.x,0,-ci.y,ci.x,0];return!ho(e,Ni,Fi,Oi,er)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,Ni,Fi,Oi,er))?!1:(nr.crossVectors($n,qn),e=[nr.x,nr.y,nr.z],ho(e,Ni,Fi,Oi,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new L,new L,new L,new L,new L,new L,new L,new L],gn=new L,tr=new Ri,Ni=new L,Fi=new L,Oi=new L,$n=new L,qn=new L,ci=new L,Ms=new L,er=new L,nr=new L,hi=new L;function ho(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hi.fromArray(i,r);const a=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const td=new Ri,ys=new L,uo=new L;class xs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):td.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(uo)),this.expandByPoint(ys.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Nn=new L,fo=new L,ir=new L,Yn=new L,po=new L,sr=new L,mo=new L;class Qc{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fo.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(fo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ir),a=Yn.dot(this.direction),l=-Yn.dot(ir),c=Yn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fo).addScaledVector(ir,d),f}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);const n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){po.subVectors(e,t),sr.subVectors(n,t),mo.crossVectors(po,sr);let o=this.direction.dot(mo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yn.subVectors(this.origin,t);const l=a*this.direction.dot(sr.crossVectors(Yn,sr));if(l<0)return null;const c=a*this.direction.dot(po.cross(Yn));if(c<0||l+c>o)return null;const h=-a*Yn.dot(mo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),o=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ed,t,nd)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Zn.crossVectors(n,Je),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Zn.crossVectors(n,Je)),Zn.normalize(),rr.crossVectors(Je,Zn),s[0]=Zn.x,s[4]=rr.x,s[8]=Je.x,s[1]=Zn.y,s[5]=rr.y,s[9]=Je.y,s[2]=Zn.z,s[6]=rr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],T=n[15],A=s[0],I=s[4],P=s[8],S=s[12],y=s[1],D=s[5],z=s[9],B=s[13],H=s[2],q=s[6],G=s[10],Y=s[14],X=s[3],tt=s[7],ut=s[11],pt=s[15];return r[0]=o*A+a*y+l*H+c*X,r[4]=o*I+a*D+l*q+c*tt,r[8]=o*P+a*z+l*G+c*ut,r[12]=o*S+a*B+l*Y+c*pt,r[1]=h*A+u*y+d*H+f*X,r[5]=h*I+u*D+d*q+f*tt,r[9]=h*P+u*z+d*G+f*ut,r[13]=h*S+u*B+d*Y+f*pt,r[2]=g*A+x*y+m*H+p*X,r[6]=g*I+x*D+m*q+p*tt,r[10]=g*P+x*z+m*G+p*ut,r[14]=g*S+x*B+m*Y+p*pt,r[3]=M*A+v*y+_*H+T*X,r[7]=M*I+v*D+_*q+T*tt,r[11]=M*P+v*z+_*G+T*ut,r[15]=M*S+v*B+_*Y+T*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,_=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,T=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=e*M+n*v+s*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/A;return t[0]=M*I,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*I,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*I,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*I,t[4]=v*I,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*I,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*I,t[8]=_*I,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*I,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*I,t[12]=T*I,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*I,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,M=l*c,v=l*h,_=l*u,T=n.x,A=n.y,I=n.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+v)*I,s[9]=(m-M)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Bi.set(s[0],s[1],s[2]).length();const o=Bi.set(s[4],s[5],s[6]).length(),a=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xn.copy(this);const c=1/r,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===Hn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let g,x;if(a===Hn)g=(o+r)*u,x=-2*u;else if(a===zr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bi=new L,xn=new fe,ed=new L(0,0,0),nd=new L(1,1,1),Zn=new L,rr=new L,Je=new L,bl=new fe,wl=new qs;class Pn{constructor(t=0,e=0,n=0,s=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class th{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let id=0;const El=new L,zi=new qs,Fn=new fe,or=new L,Ss=new L,sd=new L,rd=new qs,Tl=new L(1,0,0),Al=new L(0,1,0),Cl=new L(0,0,1),Rl={type:"added"},od={type:"removed"},ki={type:"childadded",child:null},go={type:"childremoved",child:null};class Se extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new L,e=new Pn,n=new qs,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new qt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new th,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(Tl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ss,or,this.up):Fn.lookAt(or,Ss,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Fn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),ki.child=t,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(od),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),ki.child=t,this.dispatchEvent(ki),ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Se.DEFAULT_UP=new L(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new L,On=new L,xo=new L,Bn=new L,Hi=new L,Gi=new L,Pl=new L,_o=new L,vo=new L,Mo=new L,yo=new me,So=new me,bo=new me;class on{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),On.subVectors(n,e),xo.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(On),l=_n.dot(xo),c=On.dot(On),h=On.dot(xo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yo.setScalar(0),So.setScalar(0),bo.setScalar(0),yo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),bo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yo,r.x),o.addScaledVector(So,r.y),o.addScaledVector(bo,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),On.subVectors(t,e),_n.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),On.subVectors(this.a,this.b),_n.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return on.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Hi.subVectors(s,n),Gi.subVectors(r,n),_o.subVectors(t,n);const l=Hi.dot(_o),c=Gi.dot(_o);if(l<=0&&c<=0)return e.copy(n);vo.subVectors(t,s);const h=Hi.dot(vo),u=Gi.dot(vo);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hi,o);Mo.subVectors(t,r);const f=Hi.dot(Mo),g=Gi.dot(Mo);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Gi,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Pl.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Pl,a);const p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Hi,o).addScaledVector(Gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Za(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wo(o,r,t+1/3),this.g=wo(o,r,t),this.b=wo(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const n=eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ae.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Kt(Ne.r*255,0,255))*65536+Math.round(Kt(Ne.g*255,0,255))*256+Math.round(Kt(Ne.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ne.copy(this),e);const n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Fe){ae.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,n=Ne.g,s=Ne.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(ar);const n=Ds(Jn.h,ar.h,e),s=Ds(Jn.s,ar.s,e),r=Ds(Jn.l,ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new ee;ee.NAMES=eh;let ad=0;class Pi extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=An(),this.name="",this.type="Material",this.blending=es,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=$o,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class an extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new L,lr=new k;let ld=0;class $e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ra&&(t.usage=this.usage),t}}class nh extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ih extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class re extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cd=0;const en=new fe,Eo=new Se,Vi=new L,Ke=new Ri,bs=new Ri,Ie=new L;class Pe extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kc(t)?ih:nh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(Ke.min,bs.min),Ke.expandByPoint(Ie),Ie.addVectors(Ke.max,bs.max),Ke.expandByPoint(Ie)):(Ke.expandByPoint(bs.min),Ke.expandByPoint(bs.max))}Ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(Vi.fromBufferAttribute(t,c),Ie.add(Vi)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new L,l[P]=new L;const c=new L,h=new L,u=new L,d=new k,f=new k,g=new k,x=new L,m=new L;function p(P,S,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[P].add(x),a[S].add(x),a[y].add(x),l[P].add(m),l[S].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,S=M.length;P<S;++P){const y=M[P],D=y.start,z=y.count;for(let B=D,H=D+z;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new L,_=new L,T=new L,A=new L;function I(P){T.fromBufferAttribute(s,P),A.copy(T);const S=a[P];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(A,S);const D=_.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,D)}for(let P=0,S=M.length;P<S;++P){const y=M[P],D=y.start,z=y.count;for(let B=D,H=D+z;B<H;B+=3)I(t.getX(B+0)),I(t.getX(B+1)),I(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new $e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new fe,ui=new Qc,cr=new xs,Ll=new L,hr=new L,ur=new L,dr=new L,To=new L,fr=new L,Dl=new L,pr=new L;class ie extends Se{constructor(t=new Pe,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(To.fromBufferAttribute(u,t),o?fr.addScaledVector(To,h):fr.addScaledVector(To.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(cr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(cr,Ll)===null||ui.origin.distanceToSquared(Ll)>(t.far-t.near)**2))&&(Il.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=v;_<T;_+=3){const A=a.getX(_),I=a.getX(_+1),P=a.getX(_+2);s=mr(this,p,t,n,c,h,u,A,I,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=mr(this,o,t,n,c,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,T=v;_<T;_+=3){const A=_,I=_+1,P=_+2;s=mr(this,p,t,n,c,h,u,A,I,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=m,v=m+1,_=m+2;s=mr(this,o,t,n,c,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function hd(i,t,e,n,s,r,o,a){let l;if(t.side===Oe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Vn,a),l===null)return null;pr.copy(a),pr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(pr);return c<e.near||c>e.far?null:{distance:c,point:pr.clone(),object:i}}function mr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,hr),i.getVertexPosition(l,ur),i.getVertexPosition(c,dr);const h=hd(i,t,e,n,hr,ur,dr,Dl);if(h){const u=new L;on.getBarycoord(Dl,hr,ur,dr,u),s&&(h.uv=on.getInterpolatedAttribute(s,a,l,c,u,new k)),r&&(h.uv1=on.getInterpolatedAttribute(r,a,l,c,u,new k)),o&&(h.normal=on.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};on.getNormal(hr,ur,dr,d.normal),h.face=d,h.barycoord=u}return h}class qe extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(x,m,p,M,v,_,T,A,I,P,S){const y=_/I,D=T/P,z=_/2,B=T/2,H=A/2,q=I+1,G=P+1;let Y=0,X=0;const tt=new L;for(let ut=0;ut<G;ut++){const pt=ut*D-B;for(let Nt=0;Nt<q;Nt++){const Jt=Nt*y-z;tt[x]=Jt*M,tt[m]=pt*v,tt[p]=H,c.push(tt.x,tt.y,tt.z),tt[x]=0,tt[m]=0,tt[p]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Nt/I),u.push(1-ut/P),Y+=1}}for(let ut=0;ut<P;ut++)for(let pt=0;pt<I;pt++){const Nt=d+pt+q*ut,Jt=d+pt+q*(ut+1),Z=d+(pt+1)+q*(ut+1),rt=d+(pt+1)+q*ut;l.push(Nt,Jt,rt),l.push(Jt,Z,rt),X+=6}a.addGroup(f,X,S),f+=X,d+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){const t={};for(let e=0;e<i.length;e++){const n=fs(i[e]);for(const s in n)t[s]=n[s]}return t}function ud(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function sh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const dd={clone:fs,merge:Ge};var fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class rh extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new L,Ul=new k,Nl=new k;class sn extends rh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Nl),e.subVectors(Nl,Ul)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wi=-90,Xi=1;class md extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Wi,Xi,t,e);s.layers=this.layers,this.add(s);const r=new sn(Wi,Xi,t,e);r.layers=this.layers,this.add(r);const o=new sn(Wi,Xi,t,e);o.layers=this.layers,this.add(o);const a=new sn(Wi,Xi,t,e);a.layers=this.layers,this.add(a);const l=new sn(Wi,Xi,t,e);l.layers=this.layers,this.add(l);const c=new sn(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class oh extends Be{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class gd extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Qn});r.uniforms.tEquirect.value=e;const o=new ie(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=Sn),new md(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class _t extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xd={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ah extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class _d{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ra,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new L;class Hr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lh extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let $i;const ws=new L,qi=new L,Yi=new L,Zi=new k,Es=new k,ch=new fe,gr=new L,Ts=new L,xr=new L,Fl=new k,Co=new k,Ol=new k;class vd extends Se{constructor(t=new lh){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _d(e,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new Hr(n,3,0,!1)),$i.setAttribute("uv",new Hr(n,2,3,!1))}this.geometry=$i,this.material=t,this.center=new k(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qi.setFromMatrixScale(this.matrixWorld),ch.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Yi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qi.multiplyScalar(-Yi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;_r(gr.set(-.5,-.5,0),Yi,o,qi,s,r),_r(Ts.set(.5,-.5,0),Yi,o,qi,s,r),_r(xr.set(.5,.5,0),Yi,o,qi,s,r),Fl.set(0,0),Co.set(1,0),Ol.set(1,1);let a=t.ray.intersectTriangle(gr,Ts,xr,!1,ws);if(a===null&&(_r(Ts.set(-.5,.5,0),Yi,o,qi,s,r),Co.set(0,1),a=t.ray.intersectTriangle(gr,xr,Ts,!1,ws),a===null))return;const l=t.ray.origin.distanceTo(ws);l<t.near||l>t.far||e.push({distance:l,point:ws.clone(),uv:on.getInterpolation(ws,gr,Ts,xr,Fl,Co,Ol,new k),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function _r(i,t,e,n,s,r){Zi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Es.x=r*Zi.x-s*Zi.y,Es.y=s*Zi.x+r*Zi.y):Es.copy(Zi),i.copy(t),i.x+=Es.x,i.y+=Es.y,i.applyMatrix4(ch)}class Md extends Be{constructor(t=null,e=1,n=1,s,r,o,a,l,c=je,h=je,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bl extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ji=new fe,zl=new fe,vr=[],kl=new Ri,yd=new fe,As=new ie,Cs=new xs;class Pa extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),kl.copy(t.boundingBox).applyMatrix4(Ji),this.boundingBox.union(kl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ji),Cs.copy(t.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),t.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ji),zl.multiplyMatrices(n,Ji),As.matrixWorld=zl,As.raycast(t,vr);for(let o=0,a=vr.length;o<a;o++){const l=vr[o];l.instanceId=r,l.object=this,e.push(l)}vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Md(new Float32Array(s*this.count),s,this.count,Xa,En));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ro=new L,Sd=new L,bd=new qt;class xi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ro.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||bd.getNormalMatrix(t),s=this.coplanarPoint(Ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new xs,Mr=new L;class Ka{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],M=s[13],v=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+h,m+g,_+M).normalize(),n[3].setComponents(l-o,d-h,m-g,_-M).normalize(),n[4].setComponents(l-a,d-u,m-x,_-v).normalize(),e===Hn)n[5].setComponents(l+a,d+u,m+x,_+v).normalize();else if(e===zr)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hh extends Pi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hl=new fe,Ia=new Qc,yr=new xs,Sr=new L;class wd extends Se{constructor(t=new Pe,e=new hh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(s),yr.radius+=r,t.ray.intersectsSphere(yr)===!1)return;Hl.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(Hl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);Sr.fromBufferAttribute(u,m),Gl(Sr,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Sr.fromBufferAttribute(u,g),Gl(Sr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Gl(i,t,e,n,s,r,o){const a=Ia.distanceSqToPoint(i);if(a<e){const l=new L;Ia.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Jr extends Be{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uh extends Be{constructor(t,e,n,s,r,o,a,l,c,h=ns){if(h!==ns&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Ei),n===void 0&&h===hs&&(n=cs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ja(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new k:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,l=new fe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Kt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ja extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new k){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ed extends ja{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Qa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const br=new L,Po=new Qa,Io=new Qa,Lo=new Qa;class ps extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(br.subVectors(s[0],s[1]).add(s[0]),c=br);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Po.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Io.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Lo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Io.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Lo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Po.calc(l),Io.calc(l),Lo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Td(i,t){const e=1-i;return e*e*t}function Ad(i,t){return 2*(1-i)*i*t}function Cd(i,t){return i*i*t}function Us(i,t,e,n){return Td(i,t)+Ad(i,e)+Cd(i,n)}function Rd(i,t){const e=1-i;return e*e*e*t}function Pd(i,t){const e=1-i;return 3*e*e*i*t}function Id(i,t){return 3*(1-i)*i*i*t}function Ld(i,t){return i*i*i*t}function Ns(i,t,e,n,s){return Rd(i,t)+Pd(i,e)+Id(i,n)+Ld(i,s)}class dh extends Ln{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,s.x,r.x,o.x,a.x),Ns(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dd extends Ln{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ns(t,s.x,r.x,o.x,a.x),Ns(t,s.y,r.y,o.y,a.y),Ns(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fh extends Ln{constructor(t=new k,e=new k){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends Ln{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ph extends Ln{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(t,s.x,r.x,o.x),Us(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends Ln{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Us(t,s.x,r.x,o.x),Us(t,s.y,r.y,o.y),Us(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gh extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new k){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Vl(a,l.x,c.x,h.x,u.x),Vl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this}}var Gr=Object.freeze({__proto__:null,ArcCurve:Ed,CatmullRomCurve3:ps,CubicBezierCurve:dh,CubicBezierCurve3:Dd,EllipseCurve:ja,LineCurve:fh,LineCurve3:Ud,QuadraticBezierCurve:ph,QuadraticBezierCurve3:mh,SplineCurve:gh});class Nd extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Gr[s.type]().fromJSON(s))}return this}}class La extends Nd{constructor(t){super(),this.type="Path",this.currentPoint=new k,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fh(this.currentPoint.clone(),new k(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ph(this.currentPoint.clone(),new k(t,e),new k(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new dh(this.currentPoint.clone(),new k(t,e),new k(n,s),new k(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new ja(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Xe extends Pe{constructor(t=[new k(0,-.5),new k(.5,0),new k(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new k,f=new L,g=new L,x=new L;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let M=0;M<=e;M++){const v=n+M*h*s,_=Math.sin(v),T=Math.cos(v);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*T,o.push(u.x,u.y,u.z),d.x=M/e,d.y=A/(t.length-1),a.push(d.x,d.y);const I=l[3*A+0]*_,P=l[3*A+1],S=l[3*A+0]*T;c.push(I,P,S)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){const _=v+M*t.length,T=_,A=_+t.length,I=_+t.length+1,P=_+1;r.push(T,A,P),r.push(I,P,A)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xe(t.points,t.segments,t.phiStart,t.phiLength)}}class ss extends Xe{constructor(t=1,e=1,n=4,s=8){const r=new La;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new ss(t.radius,t.length,t.capSegments,t.radialSegments)}}class ii extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,h=new k;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Q extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function M(){const _=new L,T=new L;let A=0;const I=(e-t)/n;for(let P=0;P<=r;P++){const S=[],y=P/r,D=y*(e-t)+t;for(let z=0;z<=s;z++){const B=z/s,H=B*l+a,q=Math.sin(H),G=Math.cos(H);T.x=D*q,T.y=-y*n+m,T.z=D*G,u.push(T.x,T.y,T.z),_.set(q,I,G).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-y),S.push(g++)}x.push(S)}for(let P=0;P<s;P++)for(let S=0;S<r;S++){const y=x[S][P],D=x[S+1][P],z=x[S+1][P+1],B=x[S][P+1];(t>0||S!==0)&&(h.push(y,D,B),A+=3),(e>0||S!==r-1)&&(h.push(D,z,B),A+=3)}c.addGroup(p,A,0),p+=A}function v(_){const T=g,A=new k,I=new L;let P=0;const S=_===!0?t:e,y=_===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const D=g;for(let z=0;z<=s;z++){const H=z/s*l+a,q=Math.cos(H),G=Math.sin(H);I.x=S*G,I.y=m*y,I.z=S*q,u.push(I.x,I.y,I.z),d.push(0,y,0),A.x=q*.5+.5,A.y=G*.5*y+.5,f.push(A.x,A.y),g++}for(let z=0;z<s;z++){const B=T+z,H=D+z;_===!0?h.push(H,H+1,B):h.push(H+1,H,B),P+=3}c.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Q(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yn extends Q{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new yn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tl extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(r.slice(),3)),this.setAttribute("uv",new re(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new L,_=new L,T=new L;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],_),f(e[A+2],T),l(v,_,T,M)}function l(M,v,_,T){const A=T+1,I=[];for(let P=0;P<=A;P++){I[P]=[];const S=M.clone().lerp(_,P/A),y=v.clone().lerp(_,P/A),D=A-P;for(let z=0;z<=D;z++)z===0&&P===A?I[P][z]=S:I[P][z]=S.clone().lerp(y,z/D)}for(let P=0;P<A;P++)for(let S=0;S<2*(A-P)-1;S++){const y=Math.floor(S/2);S%2===0?(d(I[P][y+1]),d(I[P+1][y]),d(I[P][y])):(d(I[P][y+1]),d(I[P+1][y+1]),d(I[P+1][y]))}}function c(M){const v=new L;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new L;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const v=o[M+0],_=o[M+2],T=o[M+4],A=Math.max(v,_,T),I=Math.min(v,_,T);A>.9&&I<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new L,v=new L,_=new L,T=new L,A=new k,I=new k,P=new k;for(let S=0,y=0;S<r.length;S+=9,y+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(o[y+0],o[y+1]),I.set(o[y+2],o[y+3]),P.set(o[y+4],o[y+5]),T.copy(M).add(v).add(_).divideScalar(3);const D=m(T);x(A,y+0,M,D),x(I,y+2,v,D),x(P,y+4,_,D)}}function x(M,v,_,T){T<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.vertices,t.indices,t.radius,t.details)}}class Kr extends La{constructor(t){super(t),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new La().fromJSON(s))}return this}}class Fd{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=xh(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,d,f,g;if(s&&(o=Hd(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let x=n;x<r;x+=n)d=t[x],f=t[x+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return zs(o,a,n,l,c,g,0),a}}function xh(i,t,e,n,s){let r,o;if(s===jd(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Wl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Wl(r,i[r],i[r+1],o);return o&&jr(o,o.next)&&(Hs(o),o=o.next),o}function Ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||ve(e.prev,e,e.next)===0)){if(Hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$d(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Bd(i,n,s,r):Od(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Hs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zd(Ai(i),t,e),zs(i,t,e,n,s,r,2)):o===2&&kd(i,t,e,n,s,r):zs(Ai(i),t,e,n,s,r,1);break}}}function Od(i){const t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Qi(s,a,r,l,o,c,g.x,g.y)&&ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ve(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Da(f,g,t,e,n),M=Da(x,m,t,e,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qi(a,h,l,u,c,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Qi(a,h,l,u,c,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qi(a,h,l,u,c,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Qi(a,h,l,u,c,d,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zd(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!jr(s,r)&&_h(s,n,n.next,r)&&ks(s,r)&&ks(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Hs(n),Hs(n.next),n=i=r),n=n.next}while(n!==i);return Ai(n)}function kd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zd(o,a)){let l=vh(o,a);o=Ai(o,o.next),l=Ai(l,l.next),zs(o,t,e,n,s,r,0),zs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Hd(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Yd(c));for(s.sort(Gd),r=0;r<s.length;r++)e=Vd(s[r],e);return e}function Gd(i,t){return i.x-t.x}function Vd(i,t){const e=Wd(i,t);if(!e)return t;const n=vh(e,i);return Ai(n,n.next),Ai(e,e.next)}function Wd(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Qi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ks(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Xd(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Xd(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function $d(i,t,e,n){let s=i;do s.z===0&&(s.z=Da(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qd(s)}function qd(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Da(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jd(i,t)&&(ks(i,t)&&ks(t,i)&&Kd(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||jr(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function _h(i,t,e,n){const s=Er(ve(i,t,e)),r=Er(ve(i,t,n)),o=Er(ve(e,n,i)),a=Er(ve(e,n,t));return!!(s!==r&&o!==a||s===0&&wr(i,e,t)||r===0&&wr(i,n,t)||o===0&&wr(e,i,n)||a===0&&wr(e,t,n))}function wr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Er(i){return i>0?1:i<0?-1:0}function Jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_h(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ks(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function Kd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vh(i,t){const e=new Ua(i.i,i.x,i.y),n=new Ua(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wl(i,t,e,n){const s=new Ua(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ua(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class ei{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return ei.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Xl(t),$l(n,t);let o=t.length;e.forEach(Xl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$l(n,e[l]);const a=Fd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Xl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $l(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Vr extends Pe{constructor(t=new Kr([new k(.5,.5),new k(-.5,.5),new k(-.5,-.5),new k(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Qd;let v,_=!1,T,A,I,P;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,T=p.computeFrenetFrames(h,!1),A=new L,I=new L,P=new L),d||(m=0,f=0,g=0,x=0);const S=a.extractPoints(c);let y=S.shape;const D=S.holes;if(!ei.isClockWise(y)){y=y.reverse();for(let ot=0,st=D.length;ot<st;ot++){const R=D[ot];ei.isClockWise(R)&&(D[ot]=R.reverse())}}const B=ei.triangulateShape(y,D),H=y;for(let ot=0,st=D.length;ot<st;ot++){const R=D[ot];y=y.concat(R)}function q(ot,st,R){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(st,R)}const G=y.length,Y=B.length;function X(ot,st,R){let Ut,at,Tt;const dt=ot.x-st.x,Bt=ot.y-st.y,yt=R.x-ot.x,C=R.y-ot.y,b=dt*dt+Bt*Bt,V=dt*C-Bt*yt;if(Math.abs(V)>Number.EPSILON){const K=Math.sqrt(b),it=Math.sqrt(yt*yt+C*C),j=st.x-Bt/K,Dt=st.y+dt/K,xt=R.x-C/it,Et=R.y+yt/it,te=((xt-j)*C-(Et-Dt)*yt)/(dt*C-Bt*yt);Ut=j+dt*te-ot.x,at=Dt+Bt*te-ot.y;const ht=Ut*Ut+at*at;if(ht<=2)return new k(Ut,at);Tt=Math.sqrt(ht/2)}else{let K=!1;dt>Number.EPSILON?yt>Number.EPSILON&&(K=!0):dt<-Number.EPSILON?yt<-Number.EPSILON&&(K=!0):Math.sign(Bt)===Math.sign(C)&&(K=!0),K?(Ut=-Bt,at=dt,Tt=Math.sqrt(b)):(Ut=dt,at=Bt,Tt=Math.sqrt(b/2))}return new k(Ut/Tt,at/Tt)}const tt=[];for(let ot=0,st=H.length,R=st-1,Ut=ot+1;ot<st;ot++,R++,Ut++)R===st&&(R=0),Ut===st&&(Ut=0),tt[ot]=X(H[ot],H[R],H[Ut]);const ut=[];let pt,Nt=tt.concat();for(let ot=0,st=D.length;ot<st;ot++){const R=D[ot];pt=[];for(let Ut=0,at=R.length,Tt=at-1,dt=Ut+1;Ut<at;Ut++,Tt++,dt++)Tt===at&&(Tt=0),dt===at&&(dt=0),pt[Ut]=X(R[Ut],R[Tt],R[dt]);ut.push(pt),Nt=Nt.concat(pt)}for(let ot=0;ot<m;ot++){const st=ot/m,R=f*Math.cos(st*Math.PI/2),Ut=g*Math.sin(st*Math.PI/2)+x;for(let at=0,Tt=H.length;at<Tt;at++){const dt=q(H[at],tt[at],Ut);lt(dt.x,dt.y,-R)}for(let at=0,Tt=D.length;at<Tt;at++){const dt=D[at];pt=ut[at];for(let Bt=0,yt=dt.length;Bt<yt;Bt++){const C=q(dt[Bt],pt[Bt],Ut);lt(C.x,C.y,-R)}}}const Jt=g+x;for(let ot=0;ot<G;ot++){const st=d?q(y[ot],Nt[ot],Jt):y[ot];_?(I.copy(T.normals[0]).multiplyScalar(st.x),A.copy(T.binormals[0]).multiplyScalar(st.y),P.copy(v[0]).add(I).add(A),lt(P.x,P.y,P.z)):lt(st.x,st.y,0)}for(let ot=1;ot<=h;ot++)for(let st=0;st<G;st++){const R=d?q(y[st],Nt[st],Jt):y[st];_?(I.copy(T.normals[ot]).multiplyScalar(R.x),A.copy(T.binormals[ot]).multiplyScalar(R.y),P.copy(v[ot]).add(I).add(A),lt(P.x,P.y,P.z)):lt(R.x,R.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){const st=ot/m,R=f*Math.cos(st*Math.PI/2),Ut=g*Math.sin(st*Math.PI/2)+x;for(let at=0,Tt=H.length;at<Tt;at++){const dt=q(H[at],tt[at],Ut);lt(dt.x,dt.y,u+R)}for(let at=0,Tt=D.length;at<Tt;at++){const dt=D[at];pt=ut[at];for(let Bt=0,yt=dt.length;Bt<yt;Bt++){const C=q(dt[Bt],pt[Bt],Ut);_?lt(C.x,C.y+v[h-1].y,v[h-1].x+R):lt(C.x,C.y,u+R)}}}Z(),rt();function Z(){const ot=s.length/3;if(d){let st=0,R=G*st;for(let Ut=0;Ut<Y;Ut++){const at=B[Ut];Lt(at[2]+R,at[1]+R,at[0]+R)}st=h+m*2,R=G*st;for(let Ut=0;Ut<Y;Ut++){const at=B[Ut];Lt(at[0]+R,at[1]+R,at[2]+R)}}else{for(let st=0;st<Y;st++){const R=B[st];Lt(R[2],R[1],R[0])}for(let st=0;st<Y;st++){const R=B[st];Lt(R[0]+G*h,R[1]+G*h,R[2]+G*h)}}n.addGroup(ot,s.length/3-ot,0)}function rt(){const ot=s.length/3;let st=0;gt(H,st),st+=H.length;for(let R=0,Ut=D.length;R<Ut;R++){const at=D[R];gt(at,st),st+=at.length}n.addGroup(ot,s.length/3-ot,1)}function gt(ot,st){let R=ot.length;for(;--R>=0;){const Ut=R;let at=R-1;at<0&&(at=ot.length-1);for(let Tt=0,dt=h+m*2;Tt<dt;Tt++){const Bt=G*Tt,yt=G*(Tt+1),C=st+Ut+Bt,b=st+at+Bt,V=st+at+yt,K=st+Ut+yt;Ht(C,b,V,K)}}}function lt(ot,st,R){l.push(ot),l.push(st),l.push(R)}function Lt(ot,st,R){wt(ot),wt(st),wt(R);const Ut=s.length/3,at=M.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Qt(at[0]),Qt(at[1]),Qt(at[2])}function Ht(ot,st,R,Ut){wt(ot),wt(st),wt(Ut),wt(st),wt(R),wt(Ut);const at=s.length/3,Tt=M.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Qt(Tt[0]),Qt(Tt[1]),Qt(Tt[3]),Qt(Tt[1]),Qt(Tt[2]),Qt(Tt[3])}function wt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function Qt(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Gr[s.type]().fromJSON(s)),new Vr(n,t.options)}}const Qd={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new k(r,o),new k(a,l),new k(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new k(o,1-l),new k(c,1-u),new k(d,1-g),new k(x,1-p)]:[new k(a,1-l),new k(h,1-u),new k(f,1-g),new k(m,1-p)]}};function tf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Qr extends tl{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Qr(t.radius,t.detail)}}class ln extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*d-o;for(let v=0;v<c;v++){const _=v*u-r;g.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const v=M+c*p,_=M+c*(p+1),T=M+1+c*(p+1),A=M+1+c*p;f.push(v,_,A),f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.widthSegments,t.heightSegments)}}class el extends Pe{constructor(t=new Kr([new k(0,.5),new k(-.5,-.5),new k(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new re(s,3)),this.setAttribute("normal",new re(r,3)),this.setAttribute("uv",new re(o,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;ei.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];ei.isClockWise(M)===!0&&(g[m]=M.reverse())}const x=ei.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=x.length;m<p;m++){const M=x[m],v=M[0]+u,_=M[1]+u,T=M[2]+u;n.push(v,_,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return ef(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new el(n,t.curveSegments)}}function ef(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Wt extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],_=h[p][M],T=h[p+1][M],A=h[p+1][M+1];(p!==0||o>0)&&f.push(v,_,A),(p!==n-1||l<Math.PI)&&f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ae extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(x,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ci extends Pe{constructor(t=new mh(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new k;let h=new L;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(d,3)),this.setAttribute("uv",new re(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),p()}function m(v){h=t.getPointAt(v/e,h);const _=o.normals[v],T=o.binormals[v];for(let A=0;A<=s;A++){const I=A/s*Math.PI*2,P=Math.sin(I),S=-Math.cos(I);l.x=S*_.x+P*T.x,l.y=S*_.y+P*T.y,l.z=S*_.z+P*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let _=1;_<=s;_++){const T=(s+1)*(v-1)+(_-1),A=(s+1)*v+(_-1),I=(s+1)*v+_,P=(s+1)*(v-1)+_;g.push(T,A,P),g.push(A,I,P)}}function M(){for(let v=0;v<=e;v++)for(let _=0;_<=s;_++)c.x=v/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ci(new Gr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class In extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zc,this.normalScale=new k(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nf extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sf extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class nl extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rf extends nl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new fe,ql=new L,Yl=new L;class Mh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new k(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new k(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ql.setFromMatrixPosition(t.matrixWorld),e.position.copy(ql),Yl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yl),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zl=new fe,Rs=new L,Uo=new L;class of extends Mh{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new k(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Rs),Uo.copy(n.position),Uo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Uo),n.updateMatrixWorld(),s.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl)}}class Ys extends nl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wr extends rh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class af extends Mh{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends nl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new af}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lf extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function Kl(i,t,e,n){const s=cf(n);switch(e){case Vc:return i*t;case Xc:return i*t;case $c:return i*t*2;case Xa:return i*t/s.components*s.byteLength;case $a:return i*t/s.components*s.byteLength;case qc:return i*t*2/s.components*s.byteLength;case qa:return i*t*2/s.components*s.byteLength;case Wc:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Ya:return i*t*4/s.components*s.byteLength;case Ir:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:case oa:return Math.max(i,16)*Math.max(t,8)/4;case ia:case ra:return Math.max(i,8)*Math.max(t,8)/2;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case da:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nr:case wa:case Ea:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yc:case Ta:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cf(i){switch(i){case Wn:case kc:return{byteLength:1,components:1};case Os:case Hc:case $s:return{byteLength:2,components:1};case Va:case Wa:return{byteLength:2,components:4};case Ei:case Ga:case En:return{byteLength:4,components:1};case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ha);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hf(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uf=`#define PI 3.141592653589793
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
} // validated`,Nf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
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
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,up=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Ip=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Dp=`#define PHONG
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
}`,Up=`#define STANDARD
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define TOON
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
}`,Op=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,kp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:uf,alphahash_pars_fragment:df,alphamap_fragment:ff,alphamap_pars_fragment:pf,alphatest_fragment:mf,alphatest_pars_fragment:gf,aomap_fragment:xf,aomap_pars_fragment:_f,batching_pars_vertex:vf,batching_vertex:Mf,begin_vertex:yf,beginnormal_vertex:Sf,bsdfs:bf,iridescence_fragment:wf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Rf,color_fragment:Pf,color_pars_fragment:If,color_pars_vertex:Lf,color_vertex:Df,common:Uf,cube_uv_reflection_fragment:Nf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:kf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:i0,envmap_vertex:qf,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:Kf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:t0,lights_lambert_pars_fragment:e0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:d0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:_0,map_particle_fragment:v0,map_particle_pars_fragment:M0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:w0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:C0,normal_fragment_maps:R0,normal_pars_fragment:P0,normal_pars_vertex:I0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:z0,premultiplied_alpha_fragment:k0,project_vertex:H0,dithering_fragment:G0,dithering_pars_fragment:V0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:K0,skinning_vertex:j0,skinnormal_vertex:Q0,specularmap_fragment:tp,specularmap_pars_fragment:ep,tonemapping_fragment:np,tonemapping_pars_fragment:ip,transmission_fragment:sp,transmission_pars_fragment:rp,uv_pars_fragment:op,uv_pars_vertex:ap,uv_vertex:lp,worldpos_vertex:cp,background_vert:hp,background_frag:up,backgroundCube_vert:dp,backgroundCube_frag:fp,cube_vert:pp,cube_frag:mp,depth_vert:gp,depth_frag:xp,distanceRGBA_vert:_p,distanceRGBA_frag:vp,equirect_vert:Mp,equirect_frag:yp,linedashed_vert:Sp,linedashed_frag:bp,meshbasic_vert:wp,meshbasic_frag:Ep,meshlambert_vert:Tp,meshlambert_frag:Ap,meshmatcap_vert:Cp,meshmatcap_frag:Rp,meshnormal_vert:Pp,meshnormal_frag:Ip,meshphong_vert:Lp,meshphong_frag:Dp,meshphysical_vert:Up,meshphysical_frag:Np,meshtoon_vert:Fp,meshtoon_frag:Op,points_vert:Bp,points_frag:zp,shadow_vert:kp,shadow_frag:Hp,sprite_vert:Gp,sprite_frag:Vp},mt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new k(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new k(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},wn={basic:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ge([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ge([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ge([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ge([mt.points,mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ge([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ge([mt.common,mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ge([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ge([mt.sprite,mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ge([mt.common,mt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ge([mt.lights,mt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};wn.physical={uniforms:Ge([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new k(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new k},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new k},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Tr={r:0,b:0,g:0},fi=new Pn,Wp=new fe;function Xp(i,t,e,n,s,r,o){const a=new ee(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const T=g(v);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===Zr)?(h===void 0&&(h=new ie(new qe(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:fs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fi.copy(_.backgroundRotation),fi.x*=-1,fi.y*=-1,fi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wp.makeRotationFromEuler(fi)),h.material.toneMapped=ae.getTransfer(T.colorSpace)!==pe,(u!==T||d!==T.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ie(new ln(2,2),new ni({name:"BackgroundMaterial",uniforms:fs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(T.colorSpace)!==pe,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Tr,sh(i)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:M}}function $p(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(y,D,z,B,H){let q=!1;const G=u(B,z,D);r!==G&&(r=G,c(r.object)),q=f(y,B,z,H),q&&g(y,B,z,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(y,D,z,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,D,z){const B=z.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let q=H[D.id];q===void 0&&(q={},H[D.id]=q);let G=q[B];return G===void 0&&(G=d(l()),q[B]=G),G}function d(y){const D=[],z=[],B=[];for(let H=0;H<e;H++)D[H]=0,z[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:B,object:y,attributes:{},index:null}}function f(y,D,z,B){const H=r.attributes,q=D.attributes;let G=0;const Y=z.getAttributes();for(const X in Y)if(Y[X].location>=0){const ut=H[X];let pt=q[X];if(pt===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor)),ut===void 0||ut.attribute!==pt||pt&&ut.data!==pt.data)return!0;G++}return r.attributesNum!==G||r.index!==B}function g(y,D,z,B){const H={},q=D.attributes;let G=0;const Y=z.getAttributes();for(const X in Y)if(Y[X].location>=0){let ut=q[X];ut===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));const pt={};pt.attribute=ut,ut&&ut.data&&(pt.data=ut.data),H[X]=pt,G++}r.attributes=H,r.attributesNum=G,r.index=B}function x(){const y=r.newAttributes;for(let D=0,z=y.length;D<z;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const z=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;z[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),H[y]!==D&&(i.vertexAttribDivisor(y,D),H[y]=D)}function M(){const y=r.newAttributes,D=r.enabledAttributes;for(let z=0,B=D.length;z<B;z++)D[z]!==y[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function v(y,D,z,B,H,q,G){G===!0?i.vertexAttribIPointer(y,D,z,H,q):i.vertexAttribPointer(y,D,z,B,H,q)}function _(y,D,z,B){x();const H=B.attributes,q=z.getAttributes(),G=D.defaultAttributeValues;for(const Y in q){const X=q[Y];if(X.location>=0){let tt=H[Y];if(tt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){const ut=tt.normalized,pt=tt.itemSize,Nt=t.get(tt);if(Nt===void 0)continue;const Jt=Nt.buffer,Z=Nt.type,rt=Nt.bytesPerElement,gt=Z===i.INT||Z===i.UNSIGNED_INT||tt.gpuType===Ga;if(tt.isInterleavedBufferAttribute){const lt=tt.data,Lt=lt.stride,Ht=tt.offset;if(lt.isInstancedInterleavedBuffer){for(let wt=0;wt<X.locationSize;wt++)p(X.location+wt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let wt=0;wt<X.locationSize;wt++)m(X.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let wt=0;wt<X.locationSize;wt++)v(X.location+wt,pt/X.locationSize,Z,ut,Lt*rt,(Ht+pt/X.locationSize*wt)*rt,gt)}else{if(tt.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)p(X.location+lt,tt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let lt=0;lt<X.locationSize;lt++)m(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let lt=0;lt<X.locationSize;lt++)v(X.location+lt,pt/X.locationSize,Z,ut,pt*rt,pt/X.locationSize*lt*rt,gt)}}else if(G!==void 0){const ut=G[Y];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(X.location,ut);break;case 3:i.vertexAttrib3fv(X.location,ut);break;case 4:i.vertexAttrib4fv(X.location,ut);break;default:i.vertexAttrib1fv(X.location,ut)}}}}M()}function T(){P();for(const y in n){const D=n[y];for(const z in D){const B=D[z];for(const H in B)h(B[H].object),delete B[H];delete D[z]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const z in D){const B=D[z];for(const H in B)h(B[H].object),delete B[H];delete D[z]}delete n[y.id]}function I(y){for(const D in n){const z=n[D];if(z[y.id]===void 0)continue;const B=z[y.id];for(const H in B)h(B[H].object),delete B[H];delete z[y.id]}}function P(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function qp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Yp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==bn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const P=I===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Wn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==En&&!P)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function Zp(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new xi,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,v=M*4;let _=p.clippingState||null;l.value=_,_=h(g,d,v,f);for(let T=0;T!==v;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Jp(i){let t=new WeakMap;function e(o,a){return a===ta?o.mapping=as:a===ea&&(o.mapping=ls),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ta||a===ea)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new gd(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ts=4,jl=[.125,.215,.35,.446,.526,.582],Mi=20,No=new Wr,Ql=new ee;let Fo=null,Oo=0,Bo=0,zo=!1;const _i=(1+Math.sqrt(5))/2,Ki=1/_i,tc=[new L(-_i,Ki,0),new L(_i,Ki,0),new L(-Ki,0,_i),new L(Ki,0,_i),new L(0,_i,-Ki),new L(0,_i,Ki),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Kp=new L;class Na{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Kp}=r;Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Fo,Oo,Bo),this._renderer.xr.enabled=zo,t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fo=this._renderer.getRenderTarget(),Oo=this._renderer.getActiveCubeFace(),Bo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:$s,format:bn,colorSpace:us,depthBuffer:!1},s=ec(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ec(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(r)),this._blurMaterial=Qp(r,t,e)}return s}_compileMaterial(t){const e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,No)}_sceneToCubeUV(t,e,n,s,r){const l=new sn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ql),u.toneMapping=ti,u.autoClear=!1;const g=new an({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),x=new ie(new qe,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Ql),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const _=this._cubeSize;Ar(s,v*_,M>2?_:0,_,_),u.setRenderTarget(s),m&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===as||t.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,No)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tc[(s-r-1)%tc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ie(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Mi;m>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let M=0;for(let I=0;I<Mi;++I){const P=I/x,S=Math.exp(-P*P/2);p.push(S),I===0?M+=S:I<m&&(M+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const _=this._sizeLods[s],T=3*_*(s>v-ts?s-v+ts:0),A=4*(this._cubeSize-_);Ar(e,T,A,3*_,2*_),l.setRenderTarget(e),l.render(u,No)}}function jp(i){const t=[],e=[],n=[];let s=i;const r=i-ts+1+jl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ts?l=jl[o-i+ts-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){const I=A%3*2/3-1,P=A>2?0:-1,S=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];M.set(S,x*g*A),v.set(d,m*g*A);const y=[A,A,A,A,A,A];_.set(y,p*g*A)}const T=new Pe;T.setAttribute("position",new $e(M,x)),T.setAttribute("uv",new $e(v,m)),T.setAttribute("faceIndex",new $e(_,p)),t.push(T),s>ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ec(i,t,e){const n=new Ti(i,t,e);return n.texture.mapping=Zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Qp(i,t,e){const n=new Float32Array(Mi),s=new L(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
	`}function tm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ta||l===ea,h=l===as||l===ls;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Na(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Na(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function em(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&gi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){const T=M[v+0],A=M[v+1],I=M[v+2];d.push(T,A,A,I,I,T)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const T=v+0,A=v+1,I=v+2;d.push(T,A,A,I,I,T)}}else return;const m=new(Kc(d)?ih:nh)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function im(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,t,e){const n=new WeakMap,s=new me;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let y=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const I=new Float32Array(T*A*4*u),P=new jc(I,T,A,u);P.type=En,P.needsUpdate=!0;const S=_*4;for(let D=0;D<u;D++){const z=p[D],B=M[D],H=v[D],q=T*A*4*D;for(let G=0;G<z.count;G++){const Y=G*S;g===!0&&(s.fromBufferAttribute(z,G),I[q+Y+0]=s.x,I[q+Y+1]=s.y,I[q+Y+2]=s.z,I[q+Y+3]=0),x===!0&&(s.fromBufferAttribute(B,G),I[q+Y+4]=s.x,I[q+Y+5]=s.y,I[q+Y+6]=s.z,I[q+Y+7]=0),m===!0&&(s.fromBufferAttribute(H,G),I[q+Y+8]=s.x,I[q+Y+9]=s.y,I[q+Y+10]=s.z,I[q+Y+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new k(T,A)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function om(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Sh=new Be,sc=new uh(1,1),bh=new jc,wh=new Qu,Eh=new oh,rc=[],oc=[],ac=new Float32Array(16),lc=new Float32Array(9),cc=new Float32Array(4);function _s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=rc[s];if(r===void 0&&(r=new Float32Array(s),rc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function to(i,t){let e=oc[t];e===void 0&&(e=new Int32Array(t),oc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function am(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function cm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function um(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;cc.set(n),i.uniformMatrix2fv(this.addr,!1,cc),Re(e,n)}}function dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;lc.set(n),i.uniformMatrix3fv(this.addr,!1,lc),Re(e,n)}}function fm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;ac.set(n),i.uniformMatrix4fv(this.addr,!1,ac),Re(e,n)}}function pm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function _m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sc.compareFunction=Jc,r=sc):r=Sh,e.setTexture2D(t||r,s)}function bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wh,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Eh,s)}function Em(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bh,s)}function Tm(i){switch(i){case 5126:return am;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return xm;case 5125:return _m;case 36294:return vm;case 36295:return Mm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Em}}function Am(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){const e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function Rm(i,t){const e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function Pm(i,t){const e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function Im(i,t){const e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lm(i,t){const e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dm(i,t){const e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Um(i,t){i.uniform1iv(this.addr,t)}function Nm(i,t){i.uniform2iv(this.addr,t)}function Fm(i,t){i.uniform3iv(this.addr,t)}function Om(i,t){i.uniform4iv(this.addr,t)}function Bm(i,t){i.uniform1uiv(this.addr,t)}function zm(i,t){i.uniform2uiv(this.addr,t)}function km(i,t){i.uniform3uiv(this.addr,t)}function Hm(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){const n=this.cache,s=t.length,r=to(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sh,r[o])}function Vm(i,t,e){const n=this.cache,s=t.length,r=to(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wh,r[o])}function Wm(i,t,e){const n=this.cache,s=t.length,r=to(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Eh,r[o])}function Xm(i,t,e){const n=this.cache,s=t.length,r=to(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bh,r[o])}function $m(i){switch(i){case 5126:return Am;case 35664:return Cm;case 35665:return Rm;case 35666:return Pm;case 35674:return Im;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return Bm;case 36294:return zm;case 36295:return km;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class qm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tm(e.type)}}class Ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$m(e.type)}}class Zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function hc(i,t){i.seq.push(t),i.map[t.id]=t}function Jm(i,t,e){const n=i.name,s=n.length;for(ko.lastIndex=0;;){const r=ko.exec(n),o=ko.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hc(e,c===void 0?new qm(a,i,t):new Ym(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Zm(a),hc(e,u)),e=u}}}class Fr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Jm(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function uc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Km=37297;let jm=0;function Qm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const dc=new qt;function tg(i){ae._getMatrix(dc,ae.workingColorSpace,i);const t=`mat3( ${dc.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qm(i.getShaderSource(t),o)}else return s}function eg(i,t){const e=tg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ng(i,t){let e;switch(t){case uu:e="Linear";break;case du:e="Reinhard";break;case fu:e="Cineon";break;case Bc:e="ACESFilmic";break;case mu:e="AgX";break;case gu:e="Neutral";break;case pu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Cr=new L;function ig(){ae.getLuminanceCoefficients(Cr);const i=Cr.x.toFixed(4),t=Cr.y.toFixed(4),e=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function rg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function og(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Is(i){return i!==""}function pc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function mc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(i){return i.replace(ag,cg)}const lg=new Map;function cg(i,t){let e=Zt[t];if(e===void 0){const n=lg.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}const hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gc(i){return i.replace(hg,ug)}function ug(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function dg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function fg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case ls:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ls:t="ENVMAP_MODE_REFRACTION";break}return t}function mg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case cu:t="ENVMAP_BLENDING_MIX";break;case hu:t="ENVMAP_BLENDING_ADD";break}return t}function gg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=dg(e),c=fg(e),h=pg(e),u=mg(e),d=gg(e),f=sg(e),g=rg(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(m=[xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?Zt.tonemapping_pars_fragment:"",e.toneMapping!==ti?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Is).join(`
`)),o=Fa(o),o=pc(o,e),o=mc(o,e),a=Fa(a),a=pc(a,e),a=mc(a,e),o=gc(o),a=gc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+o,_=M+p+a,T=uc(s,s.VERTEX_SHADER,v),A=uc(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(D){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(T).trim(),H=s.getShaderInfoLog(A).trim();let q=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,A);else{const Y=fc(s,T,"vertex"),X=fc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+Y+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||H==="")&&(G=!1);G&&(D.diagnostics={runnable:q,programLog:z,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(T),s.deleteShader(A),P=new Fr(s,x),S=og(s,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Km)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let _g=0;class vg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Mg(t),e.set(t,n)),n}}class Mg{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}}function yg(i,t,e,n,s,r,o){const a=new th,l=new vg,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,D,z,B){const H=z.fog,q=B.geometry,G=S.isMeshStandardMaterial?z.environment:null,Y=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),X=Y&&Y.mapping===Zr?Y.image.height:null,tt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pt=ut!==void 0?ut.length:0;let Nt=0;q.morphAttributes.position!==void 0&&(Nt=1),q.morphAttributes.normal!==void 0&&(Nt=2),q.morphAttributes.color!==void 0&&(Nt=3);let Jt,Z,rt,gt;if(tt){const ue=wn[tt];Jt=ue.vertexShader,Z=ue.fragmentShader}else Jt=S.vertexShader,Z=S.fragmentShader,l.update(S),rt=l.getVertexShaderID(S),gt=l.getFragmentShaderID(S);const lt=i.getRenderTarget(),Lt=i.state.buffers.depth.getReversed(),Ht=B.isInstancedMesh===!0,wt=B.isBatchedMesh===!0,Qt=!!S.map,ot=!!S.matcap,st=!!Y,R=!!S.aoMap,Ut=!!S.lightMap,at=!!S.bumpMap,Tt=!!S.normalMap,dt=!!S.displacementMap,Bt=!!S.emissiveMap,yt=!!S.metalnessMap,C=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,K=S.dispersion>0,it=S.iridescence>0,j=S.sheen>0,Dt=S.transmission>0,xt=b&&!!S.anisotropyMap,Et=V&&!!S.clearcoatMap,te=V&&!!S.clearcoatNormalMap,ht=V&&!!S.clearcoatRoughnessMap,Ct=it&&!!S.iridescenceMap,kt=it&&!!S.iridescenceThicknessMap,Gt=j&&!!S.sheenColorMap,Rt=j&&!!S.sheenRoughnessMap,ne=!!S.specularMap,Yt=!!S.specularColorMap,ge=!!S.specularIntensityMap,N=Dt&&!!S.transmissionMap,vt=Dt&&!!S.thicknessMap,J=!!S.gradientMap,nt=!!S.alphaMap,bt=S.alphaTest>0,St=!!S.alphaHash,$t=!!S.extensions;let Me=ti;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Me=i.toneMapping);const De={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:Z,defines:S.defines,customVertexShaderID:rt,customFragmentShaderID:gt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:wt,batchingColor:wt&&B._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&B.instanceColor!==null,instancingMorph:Ht&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:us,alphaToCoverage:!!S.alphaToCoverage,map:Qt,matcap:ot,envMap:st,envMapMode:st&&Y.mapping,envMapCubeUVHeight:X,aoMap:R,lightMap:Ut,bumpMap:at,normalMap:Tt,displacementMap:d&&dt,emissiveMap:Bt,normalMapObjectSpace:Tt&&S.normalMapType===Mu,normalMapTangentSpace:Tt&&S.normalMapType===Zc,metalnessMap:yt,roughnessMap:C,anisotropy:b,anisotropyMap:xt,clearcoat:V,clearcoatMap:Et,clearcoatNormalMap:te,clearcoatRoughnessMap:ht,dispersion:K,iridescence:it,iridescenceMap:Ct,iridescenceThicknessMap:kt,sheen:j,sheenColorMap:Gt,sheenRoughnessMap:Rt,specularMap:ne,specularColorMap:Yt,specularIntensityMap:ge,transmission:Dt,transmissionMap:N,thicknessMap:vt,gradientMap:J,opaque:S.transparent===!1&&S.blending===es&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:bt,alphaHash:St,combine:S.combine,mapUv:Qt&&x(S.map.channel),aoMapUv:R&&x(S.aoMap.channel),lightMapUv:Ut&&x(S.lightMap.channel),bumpMapUv:at&&x(S.bumpMap.channel),normalMapUv:Tt&&x(S.normalMap.channel),displacementMapUv:dt&&x(S.displacementMap.channel),emissiveMapUv:Bt&&x(S.emissiveMap.channel),metalnessMapUv:yt&&x(S.metalnessMap.channel),roughnessMapUv:C&&x(S.roughnessMap.channel),anisotropyMapUv:xt&&x(S.anisotropyMap.channel),clearcoatMapUv:Et&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:te&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(S.sheenRoughnessMap.channel),specularMapUv:ne&&x(S.specularMap.channel),specularColorMapUv:Yt&&x(S.specularColorMap.channel),specularIntensityMapUv:ge&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:vt&&x(S.thicknessMap.channel),alphaMapUv:nt&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Tt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(Qt||nt),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Lt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Nt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Qt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:Bt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===vn,flipSided:S.side===Oe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)y.push(D),y.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const y=g[S.type];let D;if(y){const z=wn[y];D=dd.clone(z.uniforms)}else D=S.uniforms;return D}function T(S,y){let D;for(let z=0,B=h.length;z<B;z++){const H=h[z];if(H.cacheKey===y){D=H,++D.usedTimes;break}}return D===void 0&&(D=new xg(i,y,S,r),h.push(D)),D}function A(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:P}}function Sg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _c(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||bg),n.length>1&&n.sort(d||_c),s.length>1&&s.sort(d||_c)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function wg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new vc,i.set(n,[o])):s>=r.length?(o=new vc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Eg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ee};break;case"SpotLight":e={position:new L,direction:new L,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new k,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ag=0;function Cg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rg(i){const t=new Eg,e=Tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new fe,o=new fe;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,v=0,_=0,T=0,A=0,I=0;c.sort(Cg);for(let S=0,y=c.length;S<y;S++){const D=c[S],z=D.color,B=D.intensity,H=D.distance,q=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=z.r*B,u+=z.g*B,d+=z.b*B;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],B);I++}else if(D.isDirectionalLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,X=e.get(D);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=G,f++}else if(D.isSpotLight){const G=t.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(z).multiplyScalar(B),G.distance=H,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[x]=G;const Y=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Y.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=Y.matrix,D.castShadow){const X=e.get(D);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=q,_++}x++}else if(D.isRectAreaLight){const G=t.get(D);G.color.copy(z).multiplyScalar(B),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=G,m++}else if(D.isPointLight){const G=t.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const Y=D.shadow,X=e.get(D);X.shadowIntensity=Y.intensity,X.shadowBias=Y.bias,X.shadowNormalBias=Y.normalBias,X.shadowRadius=Y.radius,X.shadowMapSize=Y.mapSize,X.shadowCameraNear=Y.camera.near,X.shadowCameraFar=Y.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=G,g++}else if(D.isHemisphereLight){const G=t.get(D);G.skyColor.copy(D.color).multiplyScalar(B),G.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==v||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,P.directionalLength=f,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=v,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=I,n.version=Ag++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const v=c[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Mc(i){const t=new Rg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Pg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Mc(i),t.set(s,[a])):r>=o.length?(a=new Mc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lg=`uniform sampler2D shadow_pass;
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
}`;function Dg(i,t,e){let n=new Ka;const s=new k,r=new k,o=new me,a=new nf({depthPacking:vu}),l=new sf,c={},h=e.maxTextureSize,u={[Vn]:Oe,[Oe]:Vn,[vn]:vn},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new k},radius:{value:4}},vertexShader:Ig,fragmentShader:Lg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pe;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ie(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let p=this.type;this.render=function(A,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Qn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=p!==zn&&this.type===zn,H=p===zn&&this.type!==zn;for(let q=0,G=A.length;q<G;q++){const Y=A[q],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);const tt=X.getFrameExtents();if(s.multiply(tt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,X.mapSize.y=r.y)),X.map===null||B===!0||H===!0){const pt=this.type!==zn?{minFilter:je,magFilter:je}:{};X.map!==null&&X.map.dispose(),X.map=new Ti(s.x,s.y,pt),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();const ut=X.getViewportCount();for(let pt=0;pt<ut;pt++){const Nt=X.getViewport(pt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),z.viewport(o),X.updateMatrices(Y,pt),n=X.getFrustum(),_(I,P,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===zn&&M(X,P),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,D)};function M(A,I){const P=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ti(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,P,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,P,f,x,null)}function v(A,I,P,S){let y=null;const D=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)y=D;else if(y=P.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const z=y.uuid,B=I.uuid;let H=c[z];H===void 0&&(H={},c[z]=H);let q=H[B];q===void 0&&(q=y.clone(),H[B]=q,I.addEventListener("dispose",T)),y=q}if(y.visible=I.visible,y.wireframe=I.wireframe,S===zn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=i.properties.get(y);z.light=P}return y}function _(A,I,P,S,y){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const B=t.update(A),H=A.material;if(Array.isArray(H)){const q=B.groups;for(let G=0,Y=q.length;G<Y;G++){const X=q[G],tt=H[X.materialIndex];if(tt&&tt.visible){const ut=v(A,tt,S,y);A.onBeforeShadow(i,A,I,P,B,ut,X),i.renderBufferDirect(P,null,B,ut,A,X),A.onAfterShadow(i,A,I,P,B,ut,X)}}}else if(H.visible){const q=v(A,H,S,y);A.onBeforeShadow(i,A,I,P,B,q,null),i.renderBufferDirect(P,null,B,q,A,null),A.onAfterShadow(i,A,I,P,B,q,null)}}const z=A.children;for(let B=0,H=z.length;B<H;B++)_(z[B],I,P,S,y)}function T(A){A.target.removeEventListener("dispose",T);for(const P in c){const S=c[P],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Ug={[qo]:Yo,[Zo]:jo,[Jo]:Qo,[os]:Ko,[Yo]:qo,[jo]:Zo,[Qo]:Jo,[Ko]:os};function Ng(i,t){function e(){let N=!1;const vt=new me;let J=null;const nt=new me(0,0,0,0);return{setMask:function(bt){J!==bt&&!N&&(i.colorMask(bt,bt,bt,bt),J=bt)},setLocked:function(bt){N=bt},setClear:function(bt,St,$t,Me,De){De===!0&&(bt*=Me,St*=Me,$t*=Me),vt.set(bt,St,$t,Me),nt.equals(vt)===!1&&(i.clearColor(bt,St,$t,Me),nt.copy(vt))},reset:function(){N=!1,J=null,nt.set(-1,0,0,0)}}}function n(){let N=!1,vt=!1,J=null,nt=null,bt=null;return{setReversed:function(St){if(vt!==St){const $t=t.get("EXT_clip_control");vt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Me=bt;bt=null,this.setClear(Me)}vt=St},getReversed:function(){return vt},setTest:function(St){St?lt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(St){J!==St&&!N&&(i.depthMask(St),J=St)},setFunc:function(St){if(vt&&(St=Ug[St]),nt!==St){switch(St){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=St}},setLocked:function(St){N=St},setClear:function(St){bt!==St&&(vt&&(St=1-St),i.clearDepth(St),bt=St)},reset:function(){N=!1,J=null,nt=null,bt=null,vt=!1}}}function s(){let N=!1,vt=null,J=null,nt=null,bt=null,St=null,$t=null,Me=null,De=null;return{setTest:function(ue){N||(ue?lt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(ue){vt!==ue&&!N&&(i.stencilMask(ue),vt=ue)},setFunc:function(ue,pn,Dn){(J!==ue||nt!==pn||bt!==Dn)&&(i.stencilFunc(ue,pn,Dn),J=ue,nt=pn,bt=Dn)},setOp:function(ue,pn,Dn){(St!==ue||$t!==pn||Me!==Dn)&&(i.stencilOp(ue,pn,Dn),St=ue,$t=pn,Me=Dn)},setLocked:function(ue){N=ue},setClear:function(ue){De!==ue&&(i.clearStencil(ue),De=ue)},reset:function(){N=!1,vt=null,J=null,nt=null,bt=null,St=null,$t=null,Me=null,De=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,T=null,A=null,I=new ee(0,0,0),P=0,S=!1,y=null,D=null,z=null,B=null,H=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,Y=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=Y>=2);let tt=null,ut={};const pt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Jt=new me().fromArray(pt),Z=new me().fromArray(Nt);function rt(N,vt,J,nt){const bt=new Uint8Array(4),St=i.createTexture();i.bindTexture(N,St),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<J;$t++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(vt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(vt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return St}const gt={};gt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(os),at(!1),Tt(dl),lt(i.CULL_FACE),R(Qn);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Lt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ht(N,vt){return u[N]!==vt?(i.bindFramebuffer(N,vt),u[N]=vt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=vt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=vt),!0):!1}function wt(N,vt){let J=f,nt=!1;if(N){J=d.get(vt),J===void 0&&(J=[],d.set(vt,J));const bt=N.textures;if(J.length!==bt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let St=0,$t=bt.length;St<$t;St++)J[St]=i.COLOR_ATTACHMENT0+St;J.length=bt.length,nt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,nt=!0);nt&&i.drawBuffers(J)}function Qt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const ot={[vi]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[qh]:i.FUNC_REVERSE_SUBTRACT};ot[Yh]=i.MIN,ot[Zh]=i.MAX;const st={[Jh]:i.ZERO,[Kh]:i.ONE,[jh]:i.SRC_COLOR,[Xo]:i.SRC_ALPHA,[su]:i.SRC_ALPHA_SATURATE,[nu]:i.DST_COLOR,[tu]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[iu]:i.ONE_MINUS_DST_COLOR,[eu]:i.ONE_MINUS_DST_ALPHA,[ru]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[au]:i.CONSTANT_ALPHA,[lu]:i.ONE_MINUS_CONSTANT_ALPHA};function R(N,vt,J,nt,bt,St,$t,Me,De,ue){if(N===Qn){x===!0&&(Lt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),N!==Xh){if(N!==m||ue!==S){if((p!==vi||_!==vi)&&(i.blendEquation(i.FUNC_ADD),p=vi,_=vi),ue)switch(N){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,v=null,T=null,A=null,I.set(0,0,0),P=0,m=N,S=ue}return}bt=bt||vt,St=St||J,$t=$t||nt,(vt!==p||bt!==_)&&(i.blendEquationSeparate(ot[vt],ot[bt]),p=vt,_=bt),(J!==M||nt!==v||St!==T||$t!==A)&&(i.blendFuncSeparate(st[J],st[nt],st[St],st[$t]),M=J,v=nt,T=St,A=$t),(Me.equals(I)===!1||De!==P)&&(i.blendColor(Me.r,Me.g,Me.b,De),I.copy(Me),P=De),m=N,S=!1}function Ut(N,vt){N.side===vn?Lt(i.CULL_FACE):lt(i.CULL_FACE);let J=N.side===Oe;vt&&(J=!J),at(J),N.blending===es&&N.transparent===!1?R(Qn):R(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Bt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function Tt(N){N!==Vh?(lt(i.CULL_FACE),N!==D&&(N===dl?i.cullFace(i.BACK):N===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),D=N}function dt(N){N!==z&&(G&&i.lineWidth(N),z=N)}function Bt(N,vt,J){N?(lt(i.POLYGON_OFFSET_FILL),(B!==vt||H!==J)&&(i.polygonOffset(vt,J),B=vt,H=J)):Lt(i.POLYGON_OFFSET_FILL)}function yt(N){N?lt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function C(N){N===void 0&&(N=i.TEXTURE0+q-1),tt!==N&&(i.activeTexture(N),tt=N)}function b(N,vt,J){J===void 0&&(tt===null?J=i.TEXTURE0+q-1:J=tt);let nt=ut[J];nt===void 0&&(nt={type:void 0,texture:void 0},ut[J]=nt),(nt.type!==N||nt.texture!==vt)&&(tt!==J&&(i.activeTexture(J),tt=J),i.bindTexture(N,vt||gt[N]),nt.type=N,nt.texture=vt)}function V(){const N=ut[tt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Gt(N){Jt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Jt.copy(N))}function Rt(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function ne(N,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let nt=J.get(N);nt===void 0&&(nt=i.getUniformBlockIndex(vt,N.name),J.set(N,nt))}function Yt(N,vt){const nt=c.get(vt).get(N);l.get(vt)!==nt&&(i.uniformBlockBinding(vt,nt,N.__bindingPointIndex),l.set(vt,nt))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,ut={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,T=null,A=null,I=new ee(0,0,0),P=0,S=!1,y=null,D=null,z=null,B=null,H=null,Jt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Lt,bindFramebuffer:Ht,drawBuffers:wt,useProgram:Qt,setBlending:R,setMaterial:Ut,setFlipSided:at,setCullFace:Tt,setLineWidth:dt,setPolygonOffset:Bt,setScissorTest:yt,activeTexture:C,bindTexture:b,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:it,texImage2D:Ct,texImage3D:kt,updateUBOMapping:ne,uniformBlockBinding:Yt,texStorage2D:te,texStorage3D:ht,texSubImage2D:j,texSubImage3D:Dt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Gt,viewport:Rt,reset:ge}}function Fg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new k,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return f?new OffscreenCanvas(C,b):kr("canvas")}function x(C,b,V){let K=1;const it=yt(C);if((it.width>V||it.height>V)&&(K=V/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor(K*it.width),Dt=Math.floor(K*it.height);u===void 0&&(u=g(j,Dt));const xt=b?g(j,Dt):u;return xt.width=j,xt.height=Dt,xt.getContext("2d").drawImage(C,0,0,j,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Dt+")."),xt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,b,V,K,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=b;if(b===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),b===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),b===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),b===i.RGBA){const Dt=it?Br:ae.getTransfer(K);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Dt===pe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(C,b){let V;return C?b===null||b===Ei||b===cs?V=i.DEPTH24_STENCIL8:b===En?V=i.DEPTH32F_STENCIL8:b===Os&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ei||b===cs?V=i.DEPTH_COMPONENT24:b===En?V=i.DEPTH_COMPONENT32F:b===Os&&(V=i.DEPTH_COMPONENT16),V}function T(C,b){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==je&&C.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function A(C){const b=C.target;b.removeEventListener("dispose",A),P(b),b.isVideoTexture&&h.delete(b)}function I(C){const b=C.target;b.removeEventListener("dispose",I),y(b)}function P(C){const b=n.get(C);if(b.__webglInit===void 0)return;const V=C.source,K=d.get(V);if(K){const it=K[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(C),Object.keys(K).length===0&&d.delete(V)}n.remove(C)}function S(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const V=C.source,K=d.get(V);delete K[b.__cacheKey],o.memory.textures--}function y(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let it=0;it<b.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(b.__webglFramebuffer[K][it]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=C.textures;for(let K=0,it=V.length;K<it;K++){const j=n.get(V[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(C)}let D=0;function z(){D=0}function B(){const C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function H(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function q(C,b){const V=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,C,b);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function G(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Z(V,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function Y(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Z(V,C,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function X(C,b){const V=n.get(C);if(C.version>0&&V.__version!==C.version){rt(V,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const tt={[wi]:i.REPEAT,[xe]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},ut={[je]:i.NEAREST,[xu]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},pt={[yu]:i.NEVER,[Au]:i.ALWAYS,[Su]:i.LESS,[Jc]:i.LEQUAL,[bu]:i.EQUAL,[Tu]:i.GEQUAL,[wu]:i.GREATER,[Eu]:i.NOTEQUAL};function Nt(C,b){if(b.type===En&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===oo||b.magFilter===Qs||b.magFilter===yi||b.minFilter===Sn||b.minFilter===oo||b.minFilter===Qs||b.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,tt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,tt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,tt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ut[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ut[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===je||b.minFilter!==Qs&&b.minFilter!==yi||b.type===En&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Jt(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",A));const K=b.source;let it=d.get(K);it===void 0&&(it={},d.set(K,it));const j=H(b);if(j!==C.__cacheKey){it[j]===void 0&&(it[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[j].usedTimes++;const Dt=it[C.__cacheKey];Dt!==void 0&&(it[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(b)),C.__cacheKey=j,C.__webglTexture=it[j].texture}return V}function Z(C,b,V){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);const it=Jt(C,b),j=b.source;e.bindTexture(K,C.__webglTexture,i.TEXTURE0+V);const Dt=n.get(j);if(j.version!==Dt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);const xt=ae.getPrimaries(ae.workingColorSpace),Et=b.colorSpace===kn?null:ae.getPrimaries(b.colorSpace),te=b.colorSpace===kn||xt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ht=x(b.image,!1,s.maxTextureSize);ht=Bt(b,ht);const Ct=r.convert(b.format,b.colorSpace),kt=r.convert(b.type);let Gt=v(b.internalFormat,Ct,kt,b.colorSpace,b.isVideoTexture);Nt(K,b);let Rt;const ne=b.mipmaps,Yt=b.isVideoTexture!==!0,ge=Dt.__version===void 0||it===!0,N=j.dataReady,vt=T(b,ht);if(b.isDepthTexture)Gt=_(b.format===hs,b.type),ge&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ht.width,ht.height,0,Ct,kt,null));else if(b.isDataTexture)if(ne.length>0){Yt&&ge&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,ne[0].width,ne[0].height);for(let J=0,nt=ne.length;J<nt;J++)Rt=ne[J],Yt?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Ct,kt,Rt.data):e.texImage2D(i.TEXTURE_2D,J,Gt,Rt.width,Rt.height,0,Ct,kt,Rt.data);b.generateMipmaps=!1}else Yt?(ge&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,ht.width,ht.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Ct,kt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ht.width,ht.height,0,Ct,kt,ht.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Yt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Gt,ne[0].width,ne[0].height,ht.depth);for(let J=0,nt=ne.length;J<nt;J++)if(Rt=ne[J],b.format!==bn)if(Ct!==null)if(Yt){if(N)if(b.layerUpdates.size>0){const bt=Kl(Rt.width,Rt.height,b.format,b.type);for(const St of b.layerUpdates){const $t=Rt.data.subarray(St*bt/Rt.data.BYTES_PER_ELEMENT,(St+1)*bt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,St,Rt.width,Rt.height,1,Ct,$t)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,ht.depth,Ct,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Gt,Rt.width,Rt.height,ht.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Rt.width,Rt.height,ht.depth,Ct,kt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Gt,Rt.width,Rt.height,ht.depth,0,Ct,kt,Rt.data)}else{Yt&&ge&&e.texStorage2D(i.TEXTURE_2D,vt,Gt,ne[0].width,ne[0].height);for(let J=0,nt=ne.length;J<nt;J++)Rt=ne[J],b.format!==bn?Ct!==null?Yt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Gt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Rt.width,Rt.height,Ct,kt,Rt.data):e.texImage2D(i.TEXTURE_2D,J,Gt,Rt.width,Rt.height,0,Ct,kt,Rt.data)}else if(b.isDataArrayTexture)if(Yt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,vt,Gt,ht.width,ht.height,ht.depth),N)if(b.layerUpdates.size>0){const J=Kl(ht.width,ht.height,b.format,b.type);for(const nt of b.layerUpdates){const bt=ht.data.subarray(nt*J/ht.data.BYTES_PER_ELEMENT,(nt+1)*J/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ht.width,ht.height,1,Ct,kt,bt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Ct,kt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ht.width,ht.height,ht.depth,0,Ct,kt,ht.data);else if(b.isData3DTexture)Yt?(ge&&e.texStorage3D(i.TEXTURE_3D,vt,Gt,ht.width,ht.height,ht.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Ct,kt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ht.width,ht.height,ht.depth,0,Ct,kt,ht.data);else if(b.isFramebufferTexture){if(ge)if(Yt)e.texStorage2D(i.TEXTURE_2D,vt,Gt,ht.width,ht.height);else{let J=ht.width,nt=ht.height;for(let bt=0;bt<vt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Gt,J,nt,0,Ct,kt,null),J>>=1,nt>>=1}}else if(ne.length>0){if(Yt&&ge){const J=yt(ne[0]);e.texStorage2D(i.TEXTURE_2D,vt,Gt,J.width,J.height)}for(let J=0,nt=ne.length;J<nt;J++)Rt=ne[J],Yt?N&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Ct,kt,Rt):e.texImage2D(i.TEXTURE_2D,J,Gt,Ct,kt,Rt);b.generateMipmaps=!1}else if(Yt){if(ge){const J=yt(ht);e.texStorage2D(i.TEXTURE_2D,vt,Gt,J.width,J.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,kt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Ct,kt,ht);m(b)&&p(K),Dt.__version=j.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function rt(C,b,V){if(b.image.length!==6)return;const K=Jt(C,b),it=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const j=n.get(it);if(it.version!==j.__version||K===!0){e.activeTexture(i.TEXTURE0+V);const Dt=ae.getPrimaries(ae.workingColorSpace),xt=b.colorSpace===kn?null:ae.getPrimaries(b.colorSpace),Et=b.colorSpace===kn||Dt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const te=b.isCompressedTexture||b.image[0].isCompressedTexture,ht=b.image[0]&&b.image[0].isDataTexture,Ct=[];for(let nt=0;nt<6;nt++)!te&&!ht?Ct[nt]=x(b.image[nt],!0,s.maxCubemapSize):Ct[nt]=ht?b.image[nt].image:b.image[nt],Ct[nt]=Bt(b,Ct[nt]);const kt=Ct[0],Gt=r.convert(b.format,b.colorSpace),Rt=r.convert(b.type),ne=v(b.internalFormat,Gt,Rt,b.colorSpace),Yt=b.isVideoTexture!==!0,ge=j.__version===void 0||K===!0,N=it.dataReady;let vt=T(b,kt);Nt(i.TEXTURE_CUBE_MAP,b);let J;if(te){Yt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ne,kt.width,kt.height);for(let nt=0;nt<6;nt++){J=Ct[nt].mipmaps;for(let bt=0;bt<J.length;bt++){const St=J[bt];b.format!==bn?Gt!==null?Yt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,St.width,St.height,Gt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,ne,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,St.width,St.height,Gt,Rt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,ne,St.width,St.height,0,Gt,Rt,St.data)}}}else{if(J=b.mipmaps,Yt&&ge){J.length>0&&vt++;const nt=yt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,ne,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ht){Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ct[nt].width,Ct[nt].height,Gt,Rt,Ct[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ne,Ct[nt].width,Ct[nt].height,0,Gt,Rt,Ct[nt].data);for(let bt=0;bt<J.length;bt++){const $t=J[bt].image[nt].image;Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,$t.width,$t.height,Gt,Rt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,ne,$t.width,$t.height,0,Gt,Rt,$t.data)}}else{Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Gt,Rt,Ct[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ne,Gt,Rt,Ct[nt]);for(let bt=0;bt<J.length;bt++){const St=J[bt];Yt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,Gt,Rt,St.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,ne,Gt,Rt,St.image[nt])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),j.__version=it.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function gt(C,b,V,K,it,j){const Dt=r.convert(V.format,V.colorSpace),xt=r.convert(V.type),Et=v(V.internalFormat,Dt,xt,V.colorSpace),te=n.get(b),ht=n.get(V);if(ht.__renderTarget=b,!te.__hasExternalTextures){const Ct=Math.max(1,b.width>>j),kt=Math.max(1,b.height>>j);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,j,Et,Ct,kt,b.depth,0,Dt,xt,null):e.texImage2D(it,j,Et,Ct,kt,0,Dt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,ht.__webglTexture,0,at(b)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,ht.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const K=b.depthTexture,it=K&&K.isDepthTexture?K.type:null,j=_(b.stencilBuffer,it),Dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=at(b);Tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,j,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,C)}else{const K=b.textures;for(let it=0;it<K.length;it++){const j=K[it],Dt=r.convert(j.format,j.colorSpace),xt=r.convert(j.type),Et=v(j.internalFormat,Dt,xt,j.colorSpace),te=at(b);V&&Tt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Et,b.width,b.height):Tt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Et,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Et,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const it=K.__webglTexture,j=at(b);if(b.depthTexture.format===ns)Tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(b.depthTexture.format===hs)Tt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ht(C){const b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=K}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Lt(b.__webglFramebuffer,C)}else if(V){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[K],C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,C,!1);else{const K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(C,b,V){const K=n.get(C);b!==void 0&&gt(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ht(C)}function Qt(C){const b=C.texture,V=n.get(C),K=n.get(b);C.addEventListener("dispose",I);const it=C.textures,j=C.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,o.memory.textures++),j){V.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[xt]=[];for(let Et=0;Et<b.mipmaps.length;Et++)V.__webglFramebuffer[xt][Et]=i.createFramebuffer()}else V.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let xt=0;xt<b.mipmaps.length;xt++)V.__webglFramebuffer[xt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let xt=0,Et=it.length;xt<Et;xt++){const te=n.get(it[xt]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Tt(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let xt=0;xt<it.length;xt++){const Et=it[xt];V.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[xt]);const te=r.convert(Et.format,Et.colorSpace),ht=r.convert(Et.type),Ct=v(Et.internalFormat,te,ht,Et.colorSpace,C.isXRRenderTarget===!0),kt=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Ct,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,V.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,b);for(let xt=0;xt<6;xt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)gt(V.__webglFramebuffer[xt][Et],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else gt(V.__webglFramebuffer[xt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let xt=0,Et=it.length;xt<Et;xt++){const te=it[xt],ht=n.get(te);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),Nt(i.TEXTURE_2D,te),gt(V.__webglFramebuffer,C,te,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(te)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,K.__webglTexture),Nt(xt,b),b.mipmaps&&b.mipmaps.length>0)for(let Et=0;Et<b.mipmaps.length;Et++)gt(V.__webglFramebuffer[Et],C,b,i.COLOR_ATTACHMENT0,xt,Et);else gt(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,xt,0);m(b)&&p(xt),e.unbindTexture()}C.depthBuffer&&Ht(C)}function ot(C){const b=C.textures;for(let V=0,K=b.length;V<K;V++){const it=b[V];if(m(it)){const j=M(C),Dt=n.get(it).__webglTexture;e.bindTexture(j,Dt),p(j),e.unbindTexture()}}}const st=[],R=[];function Ut(C){if(C.samples>0){if(Tt(C)===!1){const b=C.textures,V=C.width,K=C.height;let it=i.COLOR_BUFFER_BIT;const j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(C),xt=b.length>1;if(xt)for(let Et=0;Et<b.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Et=0;Et<b.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const te=n.get(b[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,it,i.NEAREST),l===!0&&(st.length=0,R.length=0,st.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(st.push(j),R.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<b.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const te=n.get(b[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function at(C){return Math.min(s.maxSamples,C.samples)}function Tt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(C){const b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Bt(C,b){const V=C.colorSpace,K=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==us&&V!==kn&&(ae.getTransfer(V)===pe?(K!==bn||it!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=wt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Tt}function Og(i,t){function e(n,s=kn){let r;const o=ae.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===$s)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Wc)return i.RGB;if(n===bn)return i.RGBA;if(n===Xc)return i.LUMINANCE;if(n===$c)return i.LUMINANCE_ALPHA;if(n===ns)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Xa)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===qc)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===Ir||n===Lr||n===Dr||n===Ur)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ia||n===sa||n===ra||n===oa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===aa||n===la)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ca)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga||n===xa||n===_a||n===va||n===Ma||n===ya||n===Sa||n===ba)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nr||n===wa||n===Ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yc||n===Ta||n===Aa||n===Ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`;class kg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ni({vertexShader:Bg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hg extends gs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new kg,m=e.getContextAttributes();let p=null,M=null;const v=[],_=[],T=new k;let A=null;const I=new sn;I.viewport=new me;const P=new sn;P.viewport=new me;const S=[I,P],y=new lf;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Ao,v[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Ao,v[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=v[Z];return rt===void 0&&(rt=new Ao,v[Z]=rt),rt.getHandSpace()};function B(Z){const rt=_.indexOf(Z.inputSource);if(rt===-1)return;const gt=v[rt];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,c||o),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<v.length;Z++){const rt=_[Z];rt!==null&&(_[Z]=null,v[Z].disconnect(rt))}D=null,z=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,lt=null,Lt=null;m.depth&&(Lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=m.stencil?hs:ns,lt=m.stencil?cs:Ei);const Ht={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ti(d.textureWidth,d.textureHeight,{format:bn,type:Wn,depthTexture:new uh(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ti(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Z){for(let rt=0;rt<Z.removed.length;rt++){const gt=Z.removed[rt],lt=_.indexOf(gt);lt>=0&&(_[lt]=null,v[lt].disconnect(gt))}for(let rt=0;rt<Z.added.length;rt++){const gt=Z.added[rt];let lt=_.indexOf(gt);if(lt===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=_.length){_.push(gt),lt=Ht;break}else if(_[Ht]===null){_[Ht]=gt,lt=Ht;break}if(lt===-1)break}const Lt=v[lt];Lt&&Lt.connect(gt)}}const G=new L,Y=new L;function X(Z,rt,gt){G.setFromMatrixPosition(rt.matrixWorld),Y.setFromMatrixPosition(gt.matrixWorld);const lt=G.distanceTo(Y),Lt=rt.projectionMatrix.elements,Ht=gt.projectionMatrix.elements,wt=Lt[14]/(Lt[10]-1),Qt=Lt[14]/(Lt[10]+1),ot=(Lt[9]+1)/Lt[5],st=(Lt[9]-1)/Lt[5],R=(Lt[8]-1)/Lt[0],Ut=(Ht[8]+1)/Ht[0],at=wt*R,Tt=wt*Ut,dt=lt/(-R+Ut),Bt=dt*-R;if(rt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Bt),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Lt[10]===-1)Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const yt=wt+dt,C=Qt+dt,b=at-Bt,V=Tt+(lt-Bt),K=ot*Qt/C*yt,it=st*Qt/C*yt;Z.projectionMatrix.makePerspective(b,V,K,it,yt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function tt(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,gt=Z.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),y.near=P.near=I.near=rt,y.far=P.far=I.far=gt,(D!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,z=y.far),I.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,y.layers.mask=I.layers.mask|P.layers.mask;const lt=Z.parent,Lt=y.cameras;tt(y,lt);for(let Ht=0;Ht<Lt.length;Ht++)tt(Lt[Ht],lt);Lt.length===2?X(y,I,P):y.projectionMatrix.copy(I.projectionMatrix),ut(Z,y,lt)};function ut(Z,rt,gt){gt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Bs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let pt=null;function Nt(Z,rt){if(h=rt.getViewerPose(c||o),g=rt,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let lt=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let wt=0;wt<gt.length;wt++){const Qt=gt[wt];let ot=null;if(f!==null)ot=f.getViewport(Qt);else{const R=u.getViewSubImage(d,Qt);ot=R.viewport,wt===0&&(t.setRenderTargetTextures(M,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(M))}let st=S[wt];st===void 0&&(st=new sn,st.layers.enable(wt),st.viewport=new me,S[wt]=st),st.matrix.fromArray(Qt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Qt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ot.x,ot.y,ot.width,ot.height),wt===0&&(y.matrix.copy(st.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(st)}const Lt=s.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const wt=u.getDepthInformation(gt[0]);wt&&wt.isValid&&wt.texture&&x.init(t,wt,s.renderState)}}for(let gt=0;gt<v.length;gt++){const lt=_[gt],Lt=v[gt];lt!==null&&Lt!==void 0&&Lt.update(lt,rt,c||o)}pt&&pt(Z,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}const Jt=new yh;Jt.setAnimationLoop(Nt),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}}const pi=new Pn,Gg=new fe;function Vg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,sh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Oe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Oe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,pi.copy(_),pi.x*=-1,pi.y*=-1,pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(pi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function c(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const T=v.program;n.updateUBOMapping(M,T);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const v=u();M.__bindingPointIndex=v;const _=i.createBuffer(),T=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,I=_.length;A<I;A++){const P=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,y=P.length;S<y;S++){const D=P[S];if(f(D,A,S,T)===!0){const z=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let H=0;for(let q=0;q<B.length;q++){const G=B[q],Y=x(G);typeof G=="number"||typeof G=="boolean"?(D.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,z+H,D.__data)):G.isMatrix3?(D.__data[0]=G.elements[0],D.__data[1]=G.elements[1],D.__data[2]=G.elements[2],D.__data[3]=0,D.__data[4]=G.elements[3],D.__data[5]=G.elements[4],D.__data[6]=G.elements[5],D.__data[7]=0,D.__data[8]=G.elements[6],D.__data[9]=G.elements[7],D.__data[10]=G.elements[8],D.__data[11]=0):(G.toArray(D.__data,H),H+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,T){const A=M.value,I=v+"_"+_;if(T[I]===void 0)return typeof A=="number"||typeof A=="boolean"?T[I]=A:T[I]=A.clone(),!0;{const P=T[I];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return T[I]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(M){const v=M.uniforms;let _=0;const T=16;for(let I=0,P=v.length;I<P;I++){const S=Array.isArray(v[I])?v[I]:[v[I]];for(let y=0,D=S.length;y<D;y++){const z=S[y],B=Array.isArray(z.value)?z.value:[z.value];for(let H=0,q=B.length;H<q;H++){const G=B[H],Y=x(G),X=_%T,tt=X%Y.boundary,ut=X+tt;_+=tt,ut!==0&&T-ut<Y.storage&&(_+=T-ut),z.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=Y.storage}}}const A=_%T;return A>0&&(_+=T-A),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Xg{constructor(t={}){const{canvas:e=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=ti,this.toneMappingExposure=1;const _=this;let T=!1,A=0,I=0,P=null,S=-1,y=null;const D=new me,z=new me;let B=null;const H=new ee(0);let q=0,G=e.width,Y=e.height,X=1,tt=null,ut=null;const pt=new me(0,0,G,Y),Nt=new me(0,0,G,Y);let Jt=!1;const Z=new Ka;let rt=!1,gt=!1;this.transmissionResolutionScale=1;const lt=new fe,Lt=new fe,Ht=new L,wt=new me,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ot=!1;function st(){return P===null?X:1}let R=n;function Ut(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ha}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",St,!1),R===null){const F="webgl2";if(R=Ut(F,E),R===null)throw Ut(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let at,Tt,dt,Bt,yt,C,b,V,K,it,j,Dt,xt,Et,te,ht,Ct,kt,Gt,Rt,ne,Yt,ge,N;function vt(){at=new em(R),at.init(),Yt=new Og(R,at),Tt=new Yp(R,at,t,Yt),dt=new Ng(R,at),Tt.reverseDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),Bt=new sm(R),yt=new Sg,C=new Fg(R,at,dt,yt,Tt,Yt,Bt),b=new Jp(_),V=new tm(_),K=new hf(R),ge=new $p(R,K),it=new nm(R,K,Bt,ge),j=new om(R,it,K,Bt),Gt=new rm(R,Tt,C),ht=new Zp(yt),Dt=new yg(_,b,V,at,Tt,ge,ht),xt=new Vg(_,yt),Et=new wg,te=new Pg(at),kt=new Xp(_,b,V,dt,j,f,l),Ct=new Dg(_,j,Tt),N=new Wg(R,Bt,Tt,dt),Rt=new qp(R,at,Bt),ne=new im(R,at,Bt),Bt.programs=Dt.programs,_.capabilities=Tt,_.extensions=at,_.properties=yt,_.renderLists=Et,_.shadowMap=Ct,_.state=dt,_.info=Bt}vt();const J=new Hg(_,R);this.xr=J,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const E=at.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=at.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(G,Y,!1))},this.getSize=function(E){return E.set(G,Y)},this.setSize=function(E,F,W=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,Y=F,e.width=Math.floor(E*X),e.height=Math.floor(F*X),W===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(G*X,Y*X).floor()},this.setDrawingBufferSize=function(E,F,W){G=E,Y=F,X=W,e.width=Math.floor(E*W),e.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,F,W,$){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,F,W,$),dt.viewport(D.copy(pt).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(Nt)},this.setScissor=function(E,F,W,$){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,F,W,$),dt.scissor(z.copy(Nt).multiplyScalar(X).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(E){dt.setScissorTest(Jt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){ut=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,W=!0){let $=0;if(E){let O=!1;if(P!==null){const ct=P.texture.format;O=ct===Ya||ct===qa||ct===$a}if(O){const ct=P.texture.type,Mt=ct===Wn||ct===Ei||ct===Os||ct===cs||ct===Va||ct===Wa,At=kt.getClearColor(),Pt=kt.getClearAlpha(),Vt=At.r,Xt=At.g,Ft=At.b;Mt?(g[0]=Vt,g[1]=Xt,g[2]=Ft,g[3]=Pt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Vt,x[1]=Xt,x[2]=Ft,x[3]=Pt,R.clearBufferiv(R.COLOR,0,x))}else $|=R.COLOR_BUFFER_BIT}F&&($|=R.DEPTH_BUFFER_BIT),W&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),kt.dispose(),Et.dispose(),te.dispose(),yt.dispose(),b.dispose(),V.dispose(),j.dispose(),ge.dispose(),N.dispose(),Dt.dispose(),J.dispose(),J.removeEventListener("sessionstart",rl),J.removeEventListener("sessionend",ol),ai.stop()};function nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const E=Bt.autoReset,F=Ct.enabled,W=Ct.autoUpdate,$=Ct.needsUpdate,O=Ct.type;vt(),Bt.autoReset=E,Ct.enabled=F,Ct.autoUpdate=W,Ct.needsUpdate=$,Ct.type=O}function St(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){const F=E.target;F.removeEventListener("dispose",$t),Me(F)}function Me(E){De(E),yt.remove(E)}function De(E){const F=yt.get(E).programs;F!==void 0&&(F.forEach(function(W){Dt.releaseProgram(W)}),E.isShaderMaterial&&Dt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,$,O,ct){F===null&&(F=Qt);const Mt=O.isMesh&&O.matrixWorld.determinant()<0,At=Fh(E,F,W,$,O);dt.setMaterial($,Mt);let Pt=W.index,Vt=1;if($.wireframe===!0){if(Pt=it.getWireframeAttribute(W),Pt===void 0)return;Vt=2}const Xt=W.drawRange,Ft=W.attributes.position;let se=Xt.start*Vt,le=(Xt.start+Xt.count)*Vt;ct!==null&&(se=Math.max(se,ct.start*Vt),le=Math.min(le,(ct.start+ct.count)*Vt)),Pt!==null?(se=Math.max(se,0),le=Math.min(le,Pt.count)):Ft!=null&&(se=Math.max(se,0),le=Math.min(le,Ft.count));const Ee=le-se;if(Ee<0||Ee===1/0)return;ge.setup(O,$,At,W,Pt);let ye,oe=Rt;if(Pt!==null&&(ye=K.get(Pt),oe=ne,oe.setIndex(ye)),O.isMesh)$.wireframe===!0?(dt.setLineWidth($.wireframeLinewidth*st()),oe.setMode(R.LINES)):oe.setMode(R.TRIANGLES);else if(O.isLine){let Ot=$.linewidth;Ot===void 0&&(Ot=1),dt.setLineWidth(Ot*st()),O.isLineSegments?oe.setMode(R.LINES):O.isLineLoop?oe.setMode(R.LINE_LOOP):oe.setMode(R.LINE_STRIP)}else O.isPoints?oe.setMode(R.POINTS):O.isSprite&&oe.setMode(R.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)gi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ot=O._multiDrawStarts,Le=O._multiDrawCounts,ce=O._multiDrawCount,mn=Pt?K.get(Pt).bytesPerElement:1,Li=yt.get($).currentProgram.getUniforms();for(let Ze=0;Ze<ce;Ze++)Li.setValue(R,"_gl_DrawID",Ze),oe.render(Ot[Ze]/mn,Le[Ze])}else if(O.isInstancedMesh)oe.renderInstances(se,Ee,O.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Le=Math.min(W.instanceCount,Ot);oe.renderInstances(se,Ee,Le)}else oe.render(se,Ee)};function ue(E,F,W){E.transparent===!0&&E.side===vn&&E.forceSinglePass===!1?(E.side=Oe,E.needsUpdate=!0,js(E,F,W),E.side=Vn,E.needsUpdate=!0,js(E,F,W),E.side=vn):js(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),p=te.get(W),p.init(F),v.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==W&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const $=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ct=O.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){const At=ct[Mt];ue(At,W,O),$.add(At)}else ue(ct,W,O),$.add(ct)}),p=v.pop(),$},this.compileAsync=function(E,F,W=null){const $=this.compile(E,F,W);return new Promise(O=>{function ct(){if($.forEach(function(Mt){yt.get(Mt).currentProgram.isReady()&&$.delete(Mt)}),$.size===0){O(E);return}setTimeout(ct,10)}at.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let pn=null;function Dn(E){pn&&pn(E)}function rl(){ai.stop()}function ol(){ai.start()}const ai=new yh;ai.setAnimationLoop(Dn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(E){pn=E,J.setAnimationLoop(E),E===null?ai.stop():ai.start()},J.addEventListener("sessionstart",rl),J.addEventListener("sessionend",ol),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(F),F=J.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,P),p=te.get(E,v.length),p.init(F),v.push(p),Lt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(Lt),gt=this.localClippingEnabled,rt=ht.init(this.clippingPlanes,gt),m=Et.get(E,M.length),m.init(),M.push(m),J.enabled===!0&&J.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&io(ct,F,-1/0,_.sortObjects)}io(E,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(tt,ut),ot=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,ot&&kt.addToRenderList(m,E),this.info.render.frame++,rt===!0&&ht.beginShadows();const W=p.state.shadowsArray;Ct.render(W,E,F),rt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ct=F.cameras;if(O.length>0)for(let Mt=0,At=ct.length;Mt<At;Mt++){const Pt=ct[Mt];ll($,O,E,Pt)}ot&&kt.render(E);for(let Mt=0,At=ct.length;Mt<At;Mt++){const Pt=ct[Mt];al(m,E,Pt,Pt.viewport)}}else O.length>0&&ll($,O,E,F),ot&&kt.render(E),al(m,E,F);P!==null&&I===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,F),ge.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],rt===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function io(E,F,W,$){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){$&&wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt);const Mt=j.update(E),At=E.material;At.visible&&m.push(E,Mt,At,W,wt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const Mt=j.update(E),At=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),wt.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),wt.copy(Mt.boundingSphere.center)),wt.applyMatrix4(E.matrixWorld).applyMatrix4(Lt)),Array.isArray(At)){const Pt=Mt.groups;for(let Vt=0,Xt=Pt.length;Vt<Xt;Vt++){const Ft=Pt[Vt],se=At[Ft.materialIndex];se&&se.visible&&m.push(E,Mt,se,W,wt.z,Ft)}}else At.visible&&m.push(E,Mt,At,W,wt.z,null)}}const ct=E.children;for(let Mt=0,At=ct.length;Mt<At;Mt++)io(ct[Mt],F,W,$)}function al(E,F,W,$){const O=E.opaque,ct=E.transmissive,Mt=E.transparent;p.setupLightsView(W),rt===!0&&ht.setGlobalState(_.clippingPlanes,W),$&&dt.viewport(D.copy($)),O.length>0&&Ks(O,F,W),ct.length>0&&Ks(ct,F,W),Mt.length>0&&Ks(Mt,F,W),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ll(E,F,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ti(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?$s:Wn,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ct=p.state.transmissionRenderTarget[$.id],Mt=$.viewport||D;ct.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);const At=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(H),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),ot&&kt.render(W);const Pt=_.toneMapping;_.toneMapping=ti;const Vt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),rt===!0&&ht.setGlobalState(_.clippingPlanes,$),Ks(E,W,$),C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct),at.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ft=0,se=F.length;Ft<se;Ft++){const le=F[Ft],Ee=le.object,ye=le.geometry,oe=le.material,Ot=le.group;if(oe.side===vn&&Ee.layers.test($.layers)){const Le=oe.side;oe.side=Oe,oe.needsUpdate=!0,cl(Ee,W,$,ye,oe,Ot),oe.side=Le,oe.needsUpdate=!0,Xt=!0}}Xt===!0&&(C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct))}_.setRenderTarget(At),_.setClearColor(H,q),Vt!==void 0&&($.viewport=Vt),_.toneMapping=Pt}function Ks(E,F,W){const $=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ct=E.length;O<ct;O++){const Mt=E[O],At=Mt.object,Pt=Mt.geometry,Vt=$===null?Mt.material:$,Xt=Mt.group;At.layers.test(W.layers)&&cl(At,F,W,Pt,Vt,Xt)}}function cl(E,F,W,$,O,ct){E.onBeforeRender(_,F,W,$,O,ct),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(_,F,W,$,E,ct),O.transparent===!0&&O.side===vn&&O.forceSinglePass===!1?(O.side=Oe,O.needsUpdate=!0,_.renderBufferDirect(W,F,$,O,E,ct),O.side=Vn,O.needsUpdate=!0,_.renderBufferDirect(W,F,$,O,E,ct),O.side=vn):_.renderBufferDirect(W,F,$,O,E,ct),E.onAfterRender(_,F,W,$,O,ct)}function js(E,F,W){F.isScene!==!0&&(F=Qt);const $=yt.get(E),O=p.state.lights,ct=p.state.shadowsArray,Mt=O.state.version,At=Dt.getParameters(E,O.state,ct,F,W),Pt=Dt.getProgramCacheKey(At);let Vt=$.programs;$.environment=E.isMeshStandardMaterial?F.environment:null,$.fog=F.fog,$.envMap=(E.isMeshStandardMaterial?V:b).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",$t),Vt=new Map,$.programs=Vt);let Xt=Vt.get(Pt);if(Xt!==void 0){if($.currentProgram===Xt&&$.lightsStateVersion===Mt)return ul(E,At),Xt}else At.uniforms=Dt.getUniforms(E),E.onBeforeCompile(At,_),Xt=Dt.acquireProgram(At,Pt),Vt.set(Pt,Xt),$.uniforms=At.uniforms;const Ft=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=ht.uniform),ul(E,At),$.needsLights=Bh(E),$.lightsStateVersion=Mt,$.needsLights&&(Ft.ambientLightColor.value=O.state.ambient,Ft.lightProbe.value=O.state.probe,Ft.directionalLights.value=O.state.directional,Ft.directionalLightShadows.value=O.state.directionalShadow,Ft.spotLights.value=O.state.spot,Ft.spotLightShadows.value=O.state.spotShadow,Ft.rectAreaLights.value=O.state.rectArea,Ft.ltc_1.value=O.state.rectAreaLTC1,Ft.ltc_2.value=O.state.rectAreaLTC2,Ft.pointLights.value=O.state.point,Ft.pointLightShadows.value=O.state.pointShadow,Ft.hemisphereLights.value=O.state.hemi,Ft.directionalShadowMap.value=O.state.directionalShadowMap,Ft.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ft.spotShadowMap.value=O.state.spotShadowMap,Ft.spotLightMatrix.value=O.state.spotLightMatrix,Ft.spotLightMap.value=O.state.spotLightMap,Ft.pointShadowMap.value=O.state.pointShadowMap,Ft.pointShadowMatrix.value=O.state.pointShadowMatrix),$.currentProgram=Xt,$.uniformsList=null,Xt}function hl(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=Fr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function ul(E,F){const W=yt.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Fh(E,F,W,$,O){F.isScene!==!0&&(F=Qt),C.resetTextureUnits();const ct=F.fog,Mt=$.isMeshStandardMaterial?F.environment:null,At=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:us,Pt=($.isMeshStandardMaterial?V:b).get($.envMap||Mt),Vt=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ft=!!W.morphAttributes.position,se=!!W.morphAttributes.normal,le=!!W.morphAttributes.color;let Ee=ti;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ee=_.toneMapping);const ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oe=ye!==void 0?ye.length:0,Ot=yt.get($),Le=p.state.lights;if(rt===!0&&(gt===!0||E!==y)){const ke=E===y&&$.id===S;ht.setState($,E,ke)}let ce=!1;$.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Le.state.version||Ot.outputColorSpace!==At||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==Pt||$.fog===!0&&Ot.fog!==ct||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ht.numPlanes||Ot.numIntersection!==ht.numIntersection)||Ot.vertexAlphas!==Vt||Ot.vertexTangents!==Xt||Ot.morphTargets!==Ft||Ot.morphNormals!==se||Ot.morphColors!==le||Ot.toneMapping!==Ee||Ot.morphTargetsCount!==oe)&&(ce=!0):(ce=!0,Ot.__version=$.version);let mn=Ot.currentProgram;ce===!0&&(mn=js($,F,O));let Li=!1,Ze=!1,vs=!1;const _e=mn.getUniforms(),Qe=Ot.uniforms;if(dt.useProgram(mn.program)&&(Li=!0,Ze=!0,vs=!0),$.id!==S&&(S=$.id,Ze=!0),Li||y!==E){dt.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),$u(lt),qu(lt),_e.setValue(R,"projectionMatrix",lt)):_e.setValue(R,"projectionMatrix",E.projectionMatrix),_e.setValue(R,"viewMatrix",E.matrixWorldInverse);const We=_e.map.cameraPosition;We!==void 0&&We.setValue(R,Ht.setFromMatrixPosition(E.matrixWorld)),Tt.logarithmicDepthBuffer&&_e.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Ze=!0,vs=!0)}if(O.isSkinnedMesh){_e.setOptional(R,O,"bindMatrix"),_e.setOptional(R,O,"bindMatrixInverse");const ke=O.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),_e.setValue(R,"boneTexture",ke.boneTexture,C))}O.isBatchedMesh&&(_e.setOptional(R,O,"batchingTexture"),_e.setValue(R,"batchingTexture",O._matricesTexture,C),_e.setOptional(R,O,"batchingIdTexture"),_e.setValue(R,"batchingIdTexture",O._indirectTexture,C),_e.setOptional(R,O,"batchingColorTexture"),O._colorsTexture!==null&&_e.setValue(R,"batchingColorTexture",O._colorsTexture,C));const tn=W.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Gt.update(O,W,mn),(Ze||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,_e.setValue(R,"receiveShadow",O.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Qe.envMap.value=Pt,Qe.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&F.environment!==null&&(Qe.envMapIntensity.value=F.environmentIntensity),Ze&&(_e.setValue(R,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Oh(Qe,vs),ct&&$.fog===!0&&xt.refreshFogUniforms(Qe,ct),xt.refreshMaterialUniforms(Qe,$,X,Y,p.state.transmissionRenderTarget[E.id]),Fr.upload(R,hl(Ot),Qe,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Fr.upload(R,hl(Ot),Qe,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(R,"center",O.center),_e.setValue(R,"modelViewMatrix",O.modelViewMatrix),_e.setValue(R,"normalMatrix",O.normalMatrix),_e.setValue(R,"modelMatrix",O.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const ke=$.uniformsGroups;for(let We=0,so=ke.length;We<so;We++){const li=ke[We];N.update(li,mn),N.bind(li,mn)}}return mn}function Oh(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Bh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,F,W){yt.get(E.texture).__webglTexture=F,yt.get(E.depthTexture).__webglTexture=W;const $=yt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const W=yt.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const zh=R.createFramebuffer();this.setRenderTarget=function(E,F=0,W=0){P=E,A=F,I=W;let $=!0,O=null,ct=!1,Mt=!1;if(E){const Pt=yt.get(E);if(Pt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Pt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Pt.__hasExternalTextures)C.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ft=E.depthTexture;if(Pt.__boundDepthTexture!==Ft){if(Ft!==null&&yt.has(Ft)&&(E.width!==Ft.image.width||E.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);const Xt=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?O=Xt[F][W]:O=Xt[F],ct=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?O=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[W]:O=Xt,D.copy(E.viewport),z.copy(E.scissor),B=E.scissorTest}else D.copy(pt).multiplyScalar(X).floor(),z.copy(Nt).multiplyScalar(X).floor(),B=Jt;if(W!==0&&(O=zh),dt.bindFramebuffer(R.FRAMEBUFFER,O)&&$&&dt.drawBuffers(E,O),dt.viewport(D),dt.scissor(z),dt.setScissorTest(B),ct){const Pt=yt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Pt.__webglTexture,W)}else if(Mt){const Pt=yt.get(E.texture),Vt=F;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pt.__webglTexture,W,Vt)}else if(E!==null&&W!==0){const Pt=yt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pt.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(E,F,W,$,O,ct,Mt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){dt.bindFramebuffer(R.FRAMEBUFFER,At);try{const Pt=E.texture,Vt=Pt.format,Xt=Pt.type;if(!Tt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Tt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-$&&W>=0&&W<=E.height-O&&R.readPixels(F,W,$,O,Yt.convert(Vt),Yt.convert(Xt),ct)}finally{const Pt=P!==null?yt.get(P).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(E,F,W,$,O,ct,Mt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(At=At[Mt]),At){const Pt=E.texture,Vt=Pt.format,Xt=Pt.type;if(!Tt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Tt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-$&&W>=0&&W<=E.height-O){dt.bindFramebuffer(R.FRAMEBUFFER,At);const Ft=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ft),R.bufferData(R.PIXEL_PACK_BUFFER,ct.byteLength,R.STREAM_READ),R.readPixels(F,W,$,O,Yt.convert(Vt),Yt.convert(Xt),0);const se=P!==null?yt.get(P).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,se);const le=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Xu(R,le,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ft),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ct),R.deleteBuffer(Ft),R.deleteSync(le),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,W=0){E.isTexture!==!0&&(gi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const $=Math.pow(2,-W),O=Math.floor(E.image.width*$),ct=Math.floor(E.image.height*$),Mt=F!==null?F.x:0,At=F!==null?F.y:0;C.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,W,0,0,Mt,At,O,ct),dt.unbindTexture()};const kh=R.createFramebuffer(),Hh=R.createFramebuffer();this.copyTextureToTexture=function(E,F,W=null,$=null,O=0,ct=null){E.isTexture!==!0&&(gi("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,E=arguments[1],F=arguments[2],ct=arguments[3]||0,W=null),ct===null&&(O!==0?(gi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=O,O=0):ct=0);let Mt,At,Pt,Vt,Xt,Ft,se,le,Ee;const ye=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(W!==null)Mt=W.max.x-W.min.x,At=W.max.y-W.min.y,Pt=W.isBox3?W.max.z-W.min.z:1,Vt=W.min.x,Xt=W.min.y,Ft=W.isBox3?W.min.z:0;else{const tn=Math.pow(2,-O);Mt=Math.floor(ye.width*tn),At=Math.floor(ye.height*tn),E.isDataArrayTexture?Pt=ye.depth:E.isData3DTexture?Pt=Math.floor(ye.depth*tn):Pt=1,Vt=0,Xt=0,Ft=0}$!==null?(se=$.x,le=$.y,Ee=$.z):(se=0,le=0,Ee=0);const oe=Yt.convert(F.format),Ot=Yt.convert(F.type);let Le;F.isData3DTexture?(C.setTexture3D(F,0),Le=R.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Le=R.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Le=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const ce=R.getParameter(R.UNPACK_ROW_LENGTH),mn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Li=R.getParameter(R.UNPACK_SKIP_PIXELS),Ze=R.getParameter(R.UNPACK_SKIP_ROWS),vs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ye.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ye.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Vt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ft);const _e=E.isDataArrayTexture||E.isData3DTexture,Qe=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){const tn=yt.get(E),ke=yt.get(F),We=yt.get(tn.__renderTarget),so=yt.get(ke.__renderTarget);dt.bindFramebuffer(R.READ_FRAMEBUFFER,We.__webglFramebuffer),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,so.__webglFramebuffer);for(let li=0;li<Pt;li++)_e&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.get(E).__webglTexture,O,Ft+li),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yt.get(F).__webglTexture,ct,Ee+li)),R.blitFramebuffer(Vt,Xt,Mt,At,se,le,Mt,At,R.DEPTH_BUFFER_BIT,R.NEAREST);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||yt.has(E)){const tn=yt.get(E),ke=yt.get(F);dt.bindFramebuffer(R.READ_FRAMEBUFFER,kh),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Hh);for(let We=0;We<Pt;We++)_e?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tn.__webglTexture,O,Ft+We):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,tn.__webglTexture,O),Qe?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ke.__webglTexture,ct,Ee+We):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ke.__webglTexture,ct),O!==0?R.blitFramebuffer(Vt,Xt,Mt,At,se,le,Mt,At,R.COLOR_BUFFER_BIT,R.NEAREST):Qe?R.copyTexSubImage3D(Le,ct,se,le,Ee+We,Vt,Xt,Mt,At):R.copyTexSubImage2D(Le,ct,se,le,Vt,Xt,Mt,At);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Qe?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Le,ct,se,le,Ee,Mt,At,Pt,oe,Ot,ye.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(Le,ct,se,le,Ee,Mt,At,Pt,oe,ye.data):R.texSubImage3D(Le,ct,se,le,Ee,Mt,At,Pt,oe,Ot,ye):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ct,se,le,Mt,At,oe,Ot,ye.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ct,se,le,ye.width,ye.height,oe,ye.data):R.texSubImage2D(R.TEXTURE_2D,ct,se,le,Mt,At,oe,Ot,ye);R.pixelStorei(R.UNPACK_ROW_LENGTH,ce),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,mn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Li),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,vs),ct===0&&F.generateMipmaps&&R.generateMipmap(Le),dt.unbindTexture()},this.copyTextureToTexture3D=function(E,F,W=null,$=null,O=0){return E.isTexture!==!0&&(gi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),gi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,W,$,O)},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){A=0,I=0,P=null,dt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class $g extends ah{constructor(){super();const t=new qe;t.deleteAttribute("uv");const e=new In({side:Oe}),n=new In,s=new Ys(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new ie(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new ie(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new ie(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new ie(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new ie(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new ie(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new ie(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new ie(t,ji(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new ie(t,ji(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new ie(t,ji(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new ie(t,ji(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new ie(t,ji(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new ie(t,ji(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ji(i){const t=new an;return t.color.setScalar(i),t}const Ps=new L;function nn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Ps.copy(t),Ps[n]=0,Ps.normalize();const c=.5*o/(o+a),h=1-Ps.angleTo(i)/l;return Math.sign(Ps[e])===1?h*c:a/(o+a)+c+c*(1-h)}class qg extends qe{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new L,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=nn(g,l,"z","y",r,n),d[p+1]=1-nn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-nn(g,l,"z","y",r,n),d[p+1]=1-nn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-nn(g,l,"x","z",r,t),d[p+1]=nn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[p+0]=1-nn(g,l,"x","z",r,t),d[p+1]=1-nn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[p+0]=1-nn(g,l,"x","y",r,t),d[p+1]=1-nn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=nn(g,l,"x","y",r,t),d[p+1]=1-nn(g,l,"y","x",r,e);break}}}const It=new Map;function be(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function we(i,t=!0){const e=new Jr(i);return e.colorSpace=t?Fe:kn,e.anisotropy=4,e.needsUpdate=!0,e}function Cn(i){const t=i.replace("#",""),e=parseInt(t,16);return[e>>16&255,e>>8&255,e&255]}function Th(i="circle"){const t=`shadow:v2:${i}`;if(It.has(t))return It.get(t);const[e,n]=be(256,256);if(i==="rect"){const r=n.createRadialGradient(128,128,38,128,128,126);r.addColorStop(0,"rgba(38, 22, 36, 0.42)"),r.addColorStop(.55,"rgba(38, 22, 36, 0.2)"),r.addColorStop(1,"rgba(38, 22, 36, 0)"),n.fillStyle=r,n.beginPath(),n.roundRect(12,12,232,232,48),n.fill()}else{const r=n.createRadialGradient(128,128,10,128,128,122);r.addColorStop(0,"rgba(38, 22, 36, 0.46)"),r.addColorStop(.45,"rgba(38, 22, 36, 0.24)"),r.addColorStop(1,"rgba(38, 22, 36, 0)"),n.fillStyle=r,n.fillRect(0,0,256,256)}const s=we(e,!1);return It.set(t,s),s}function ri(i,t,e,n=17,s=3200){let r=n;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let a=0;a<s;a++){const l=o()*t,c=o()*e,h=.6+o()*1.4;i.fillStyle=o()>.5?"rgba(255, 255, 255, 0.022)":"rgba(42, 24, 38, 0.024)",i.fillRect(l,c,h,h)}}function Ii(i,t,e,{cornerHex:n="#52302c",floorHex:s="#482824",cornerSide:r="left",warmSpots:o=[]}={}){const[a,l,c]=Cn(n),h=r==="right"?i.createLinearGradient(t,0,t*.56,0):i.createLinearGradient(0,0,t*.44,0);h.addColorStop(0,`rgba(${a},${l},${c},0.52)`),h.addColorStop(.22,`rgba(${a},${l},${c},0.31)`),h.addColorStop(.55,`rgba(${a},${l},${c},0.1)`),h.addColorStop(1,`rgba(${a},${l},${c},0)`),i.fillStyle=h,i.fillRect(0,0,t,e);const[u,d,f]=Cn(s),g=i.createLinearGradient(0,e,0,e*.56);g.addColorStop(0,`rgba(${u},${d},${f},0.4)`),g.addColorStop(.25,`rgba(${u},${d},${f},0.18)`),g.addColorStop(.6,`rgba(${u},${d},${f},0.05)`),g.addColorStop(1,`rgba(${u},${d},${f},0)`),i.fillStyle=g,i.fillRect(0,0,t,e);const x=i.createLinearGradient(0,0,0,26);x.addColorStop(0,"rgba(255, 244, 232, 0.08)"),x.addColorStop(1,"rgba(255, 244, 232, 0)"),i.fillStyle=x,i.fillRect(0,0,t,26);for(const m of o){const p=m.u*t,M=(1-m.v)*e,v=(m.r??.28)*t,[_,T,A]=Cn(m.color??"#ffcf88"),I=m.alpha??.36,P=i.createRadialGradient(p,M,4,p,M,v);P.addColorStop(0,`rgba(${_},${T},${A},${I})`),P.addColorStop(.45,`rgba(${_},${T},${A},${I*.42})`),P.addColorStop(1,`rgba(${_},${T},${A},0)`),i.fillStyle=P,i.fillRect(0,0,t,e)}}function yc({baseHex:i="#dfb6bf",cornerHex:t="#8d5d6b",floorHex:e="#865865",cornerSide:n="left",warmSpots:s=[]}={}){const r=s.map(d=>`${d.u},${d.v},${d.r},${d.color},${d.alpha??.36}`).join("|"),o=`wallAO:${i}:${t}:${e}:${n}:${r}`;if(It.has(o))return It.get(o);const a=512,l=512,[c,h]=be(a,l);h.fillStyle=i,h.fillRect(0,0,a,l),ri(h,a,l,101,3400),Ii(h,a,l,{cornerHex:t,floorHex:e,cornerSide:n,warmSpots:s});const u=we(c,!0);return u.wrapS=xe,u.wrapT=xe,It.set(o,u),u}function Gs({brickHex:i="#9a523c",mortarHex:t="#52342c",cornerHex:e="#3a1f1c",cornerSide:n="left",warmSpots:s=[]}={}){const r=s.map(_=>`${_.u},${_.v},${_.r},${_.color},${_.alpha??.4}`).join("|"),o=`brickWall:${i}:${t}:${e}:${n}:${r}`;if(It.has(o))return It.get(o);const a=512,l=512,[c,h]=be(a,l);h.fillStyle=t,h.fillRect(0,0,a,l);const[u,d,f]=Cn(i),g=16,x=l/g,m=64;let p=421;const M=()=>(p=p*1664525+1013904223>>>0,p/4294967296);for(let _=0;_<g;_++){const T=_%2*(m/2);for(let A=-m;A<a+m;A+=m){const I=(M()-.5)*32,P=Math.max(0,Math.min(255,Math.round(u+I))),S=Math.max(0,Math.min(255,Math.round(d+I*.72))),y=Math.max(0,Math.min(255,Math.round(f+I*.6)));h.fillStyle=`rgb(${P},${S},${y})`,h.beginPath(),h.roundRect(A+T+2.5,_*x+2.5,m-5,x-5,3),h.fill()}}ri(h,a,l,513,3e3),Ii(h,a,l,{cornerHex:e,floorHex:e,cornerSide:n,warmSpots:s});const v=we(c,!0);return v.wrapS=xe,v.wrapT=xe,It.set(o,v),v}function Yg({upperHex:i="#6c6864",tileHex:t="#e9e3d8",groutHex:e="#c5bdb0",splitV:n=.62,cornerHex:s="#3a3430",warmSpots:r=[]}={}){const o=r.map(m=>`${m.u},${m.v},${m.r},${m.color},${m.alpha??.36}`).join("|"),a=`subwayWall:${i}:${t}:${e}:${n}:${s}:${o}`;if(It.has(a))return It.get(a);const l=512,c=512,[h,u]=be(l,c),d=Math.round((1-n)*c);u.fillStyle=i,u.fillRect(0,0,l,d),u.fillStyle=e,u.fillRect(0,d,l,c-d);const f=22,g=46;for(let m=d+3,p=0;m<c;m+=f,p++){const M=p%2*(g/2);for(let v=-g;v<l+g;v+=g)u.fillStyle=t,u.beginPath(),u.roundRect(v+M+1.5,m+1.5,g-3,f-3,2),u.fill()}u.fillStyle="#d6cfc3",u.fillRect(0,d-4,l,6),ri(u,l,c,619,2200),Ii(u,l,c,{cornerHex:s,floorHex:s,cornerSide:"left",warmSpots:r});const x=we(h,!0);return x.wrapS=xe,x.wrapT=xe,It.set(a,x),x}function Zg({woodHex:i="#9c6b3b",seamHex:t="#613e1e",cornerHex:e="#3a2210",warmSpots:n=[]}={}){const s=n.map(d=>`${d.u},${d.v},${d.r},${d.color},${d.alpha??.42}`).join("|"),r=`woodWall:${i}:${t}:${e}:${s}`;if(It.has(r))return It.get(r);const o=512,a=512,[l,c]=be(o,a);c.fillStyle=i,c.fillRect(0,0,o,a);const h=128;for(let d=0;d<o;d+=h)c.fillStyle=d/h%2===0?"rgba(255,220,168,0.05)":"rgba(42,20,6,0.06)",c.fillRect(d,0,h,a),c.fillStyle=t,c.fillRect(d,0,3,a),c.fillStyle="rgba(218, 174, 112, 0.28)",c.fillRect(d+3,0,2,a);c.fillStyle=t,c.fillRect(0,0,o,72),ri(c,o,a,733,2400),Ii(c,o,a,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:n});const u=we(l,!0);return u.wrapS=xe,u.wrapT=xe,It.set(r,u),u}function Vs({baseHex:i="#8c7e6a",mottleHex:t="#6b5e4d",cornerHex:e="#3a3128",warmSpots:n=[]}={}){const s=n.map(m=>`${m.u},${m.v},${m.r},${m.color},${m.alpha??.35}`).join("|"),r=`concreteWall:${i}:${t}:${e}:${s}`;if(It.has(r))return It.get(r);const o=512,a=512,[l,c]=be(o,a);c.fillStyle=i,c.fillRect(0,0,o,a);const[h,u,d]=Cn(t);let f=881;const g=()=>(f=f*1664525+1013904223>>>0,f/4294967296);for(let m=0;m<65;m++){const p=g()*o,M=g()*a,v=34+g()*88,_=c.createRadialGradient(p,M,4,p,M,v);_.addColorStop(0,`rgba(${h},${u},${d},0.22)`),_.addColorStop(1,`rgba(${h},${u},${d},0)`),c.fillStyle=_,c.fillRect(p-v,M-v,v*2,v*2)}ri(c,o,a,887,3800),Ii(c,o,a,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:n});const x=we(l,!0);return x.wrapS=xe,x.wrapT=xe,It.set(r,x),x}function Jg({upperHex:i="#9c7852",lowerHex:t="#2a3347",trimHex:e="#75563b",splitV:n=.42,cornerHex:s="#241c24",warmSpots:r=[]}={}){const o=r.map(g=>`${g.u},${g.v},${g.r},${g.color},${g.alpha??.36}`).join("|"),a=`wainscot:${i}:${t}:${e}:${n}:${s}:${o}`;if(It.has(a))return It.get(a);const l=512,c=512,[h,u]=be(l,c),d=Math.round((1-n)*c);u.fillStyle=i,u.fillRect(0,0,l,d),u.fillStyle=t,u.fillRect(0,d,l,c-d);for(let g=24;g<l-24;g+=96)u.strokeStyle="rgba(255, 224, 186, 0.08)",u.lineWidth=3,u.strokeRect(g,d+24,72,c-d-46);u.fillStyle=e,u.fillRect(0,d-12,l,18),ri(u,l,c,941,2400),Ii(u,l,c,{cornerHex:s,floorHex:s,cornerSide:"left",warmSpots:r});const f=we(h,!0);return f.wrapS=xe,f.wrapT=xe,It.set(a,f),f}function Kg({baseHex:i="#34313c",inkHex:t="#ede8e0",cornerHex:e="#1a1820",flipTextX:n=!0,warmSpots:s=[]}={}){const r=s.map(d=>`${d.u},${d.v},${d.r},${d.color},${d.alpha??.35}`).join("|"),o=`kanji:${i}:${t}:${e}:${n}:${r}`;if(It.has(o))return It.get(o);const a=512,l=512,[c,h]=be(a,l);h.fillStyle=i,h.fillRect(0,0,a,l),ri(h,a,l,991,3200),h.save(),h.translate(a*.56,0),n&&h.scale(-1,1),h.strokeStyle=t,h.fillStyle=t,h.globalAlpha=.88,h.font="bold 126px serif",h.textAlign="center",h.fillText("ぎる",0,l*.44),h.font="bold 34px sans-serif",h.globalAlpha=.48,h.fillText("SLURP · RAMEN",0,l*.56),h.restore(),Ii(h,a,l,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:s});const u=we(c,!0);return u.wrapS=xe,u.wrapT=xe,It.set(o,u),u}function jg({lightHex:i="#e6dac8",darkHex:t="#38343a",cornerHex:e="#2a2222"}={}){const n=`checker:${i}:${t}:${e}`;if(It.has(n))return It.get(n);const s=512,r=512,[o,a]=be(s,r);a.fillStyle=i,a.fillRect(0,0,s,r);const l=48;a.save(),a.translate(s/2,r/2),a.rotate(Math.PI/4);for(let x=-12;x<=12;x++)for(let m=-12;m<=12;m++)(x+m)%2===0&&(a.fillStyle=t,a.fillRect(x*l,m*l,l-1,l-1));a.restore();const[c,h,u]=Cn(e),d=a.createLinearGradient(0,0,s*.36,0);d.addColorStop(0,`rgba(${c},${h},${u},0.46)`),d.addColorStop(.4,`rgba(${c},${h},${u},0.16)`),d.addColorStop(1,`rgba(${c},${h},${u},0)`),a.fillStyle=d,a.fillRect(0,0,s,r);const f=a.createLinearGradient(0,0,0,r*.36);f.addColorStop(0,`rgba(${c},${h},${u},0.46)`),f.addColorStop(.4,`rgba(${c},${h},${u},0.16)`),f.addColorStop(1,`rgba(${c},${h},${u},0)`),a.fillStyle=f,a.fillRect(0,0,s,r);const g=we(o,!0);return g.wrapS=xe,g.wrapT=xe,It.set(n,g),g}function Sc(i="#c9453c",t="#f7efe4"){const e=`gingham:${i}:${t}`;if(It.has(e))return It.get(e);const[n,s]=be(128,128),[r,o,a]=Cn(i);s.fillStyle=t,s.fillRect(0,0,128,128),s.fillStyle=`rgba(${r},${o},${a},0.48)`;for(let c=0;c<128;c+=32)s.fillRect(c,0,16,128),s.fillRect(0,c,128,16);const l=we(n,!0);return l.wrapS=l.wrapT=wi,l.repeat.set(3.5,3.5),It.set(e,l),l}function Qg(){const i="zebraPly";if(It.has(i))return It.get(i);const[t,e]=be(256,256);e.fillStyle="#e8dfd1",e.fillRect(0,0,256,256),e.strokeStyle="#252624",e.lineWidth=7;for(let s=-20;s<280;s+=22){e.beginPath();for(let r=0;r<=256;r+=16){const o=s+Math.sin(r*.045+s*.08)*14;r===0?e.moveTo(o,r):e.lineTo(o,r)}e.stroke()}const n=we(t,!0);return n.wrapS=n.wrapT=wi,n.repeat.set(1.5,2.5),It.set(i,n),n}function tx(i="ТОМ ЯМ • SANUK & SABAI • CHANG • "){const t=`led:${i}`;if(It.has(t))return It.get(t);const[e,n]=be(1024,128);n.fillStyle="#181a18",n.fillRect(0,0,1024,128),n.fillStyle="#fff8ea",n.font="bold 54px monospace",n.textBaseline="middle",n.fillText(i+i,16,66),n.fillStyle="rgba(24, 26, 24, 0.35)";for(let r=0;r<1024;r+=8)n.fillRect(r,0,2,128);for(let r=0;r<128;r+=8)n.fillRect(0,r,1024,2);const s=we(e,!0);return s.wrapS=wi,s.wrapT=xe,It.set(t,s),s}function ex({baseHex:i="#e6c8d0",cornerHex:t="#8d5d6b"}={}){const e=`floorAO:${i}:${t}`;if(It.has(e))return It.get(e);const n=512,s=512,[r,o]=be(n,s);o.fillStyle=i,o.fillRect(0,0,n,s),ri(o,n,s,307,3600);const[a,l,c]=Cn(t),h=o.createLinearGradient(0,0,n*.38,0);h.addColorStop(0,`rgba(${a},${l},${c},0.34)`),h.addColorStop(.28,`rgba(${a},${l},${c},0.16)`),h.addColorStop(.65,`rgba(${a},${l},${c},0.04)`),h.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=h,o.fillRect(0,0,n,s);const u=o.createLinearGradient(0,0,0,s*.38);u.addColorStop(0,`rgba(${a},${l},${c},0.34)`),u.addColorStop(.28,`rgba(${a},${l},${c},0.16)`),u.addColorStop(.65,`rgba(${a},${l},${c},0.04)`),u.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=u,o.fillRect(0,0,n,s);const d=o.createRadialGradient(24,24,6,24,24,225);d.addColorStop(0,`rgba(${a},${l},${c},0.28)`),d.addColorStop(.45,`rgba(${a},${l},${c},0.1)`),d.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=d,o.fillRect(0,0,n,s);const f=we(r,!0);return f.wrapS=xe,f.wrapT=xe,It.set(e,f),f}function nx({skinHex:i="#f5d2be",eyeHex:t="#2c2023",blushHex:e="#eb9aa0"}={}){const n=`face:${i}:${t}:${e}`;if(It.has(n))return It.get(n);const s=512,r=256,[o,a]=be(s,r);a.fillStyle=i,a.fillRect(0,0,s,r);const l=s*.25,c=r*.5,[h,u,d]=Cn(e);for(const g of[-33,33]){const x=a.createRadialGradient(l+g,c+12,1,l+g,c+12,15);x.addColorStop(0,`rgba(${h},${u},${d},0.5)`),x.addColorStop(.6,`rgba(${h},${u},${d},0.17)`),x.addColorStop(1,`rgba(${h},${u},${d},0)`),a.fillStyle=x,a.fillRect(l+g-18,c-6,36,36)}a.fillStyle=t;for(const g of[-21,21])a.beginPath(),a.ellipse(l+g,c+2,4.2,5.8,0,0,Math.PI*2),a.fill(),a.fillStyle="rgba(255,255,255,0.88)",a.beginPath(),a.arc(l+g-1.2,c-.2,1.4,0,Math.PI*2),a.fill(),a.fillStyle=t;a.strokeStyle="rgba(84, 56, 52, 0.56)",a.lineWidth=2.2,a.lineCap="round";for(const g of[-1,1])a.beginPath(),a.arc(l+g*21,c-8,6.8,Math.PI*1.18,Math.PI*1.82),a.stroke();a.strokeStyle="rgba(136, 70, 68, 0.72)",a.lineWidth=2.2,a.beginPath(),a.arc(l,c+11.5,7.2,.18*Math.PI,.82*Math.PI),a.stroke();const f=we(o,!0);return It.set(n,f),f}function ix(){const i="cornerAO";if(It.has(i))return It.get(i);const[t,e]=be(64,128),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(45, 28, 42, 0.24)"),n.addColorStop(.35,"rgba(45, 28, 42, 0.09)"),n.addColorStop(1,"rgba(45, 28, 42, 0)"),e.fillStyle=n,e.fillRect(0,0,64,128);const s=we(t,!1);return It.set(i,s),s}function sx(i="#ffd89a"){const t=`glow:${i}`;if(It.has(t))return It.get(t);const[e,n]=be(256,256),[s,r,o]=Cn(i),a=n.createRadialGradient(128,128,6,128,128,124);a.addColorStop(0,`rgba(${s},${r},${o},0.62)`),a.addColorStop(.42,`rgba(${s},${r},${o},0.25)`),a.addColorStop(1,`rgba(${s},${r},${o},0)`),n.fillStyle=a,n.fillRect(0,0,256,256);const l=we(e,!0);return It.set(t,l),l}function rx(i="#e6c57a",t="#f5e4bc",e="#edd299"){const n=`rug:${i}:${t}:${e}`;if(It.has(n))return It.get(n);const[s,r]=be(512,512);r.fillStyle=i,r.fillRect(0,0,512,512);const o=[{r:248,col:i},{r:215,col:t},{r:162,col:e},{r:102,col:t},{r:55,col:i}];for(const l of o)r.beginPath(),r.arc(256,256,l.r,0,Math.PI*2),r.fillStyle=l.col,r.fill();r.strokeStyle="rgba(255, 255, 255, 0.32)",r.lineWidth=3,r.setLineDash([8,8]);for(const l of[232,186,132])r.beginPath(),r.arc(256,256,l,0,Math.PI*2),r.stroke();r.setLineDash([]);const a=we(s,!0);return It.set(n,a),a}function Ah(i="#edd5b5",t="#dfc19c"){const e=`wood:${i}:${t}`;if(It.has(e))return It.get(e);const[n,s]=be(512,512);s.fillStyle=i,s.fillRect(0,0,512,512);const r=64;s.strokeStyle=t,s.lineWidth=2;for(let a=0;a<512;a+=r)s.fillStyle=a/r%2===0?"rgba(255,255,255,0.06)":"rgba(90,55,30,0.03)",s.fillRect(0,a,512,r),s.beginPath(),s.moveTo(0,a),s.lineTo(512,a),s.stroke(),s.strokeStyle="rgba(130, 92, 60, 0.08)",s.beginPath(),s.moveTo(0,a+22),s.bezierCurveTo(150,a+14,340,a+32,512,a+20),s.stroke(),s.strokeStyle=t;const o=we(n,!0);return o.wrapS=o.wrapT=wi,o.repeat.set(1.5,1.5),It.set(e,o),o}function Xr(i="spb_street"){const t=`vista:${i}`;if(It.has(t))return It.get(t);const[e,n]=be(256,320),s=n.createLinearGradient(0,0,0,320);i==="stained_glass"?(s.addColorStop(0,"#729bb2"),s.addColorStop(.6,"#b7d4d9"),s.addColorStop(1,"#dcebe6")):i==="gulf_ice"?(s.addColorStop(0,"#30486d"),s.addColorStop(.58,"#6688b5"),s.addColorStop(1,"#b8d1eb")):(s.addColorStop(0,"#1f2844"),s.addColorStop(.55,"#424e73"),s.addColorStop(1,"#8c7a94")),n.fillStyle=s,n.fillRect(0,0,256,320),n.fillStyle="rgba(255, 232, 184, 0.92)",n.beginPath(),n.arc(185,58,20,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.75)";for(const[o,a,l]of[[38,42,2],[75,28,1.5],[115,62,2.2],[52,88,1.4],[140,36,1.8],[220,92,1.5]])n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill();if(i==="dome_roofs"){n.fillStyle="#2d324c",n.beginPath(),n.arc(88,228,42,Math.PI,0),n.lineTo(130,320),n.lineTo(46,320),n.fill(),n.fillRect(85,168,6,20),n.fillStyle="#3d3f5a",n.fillRect(168,155,24,165),n.fillRect(0,232,256,88),n.fillStyle="#e8ecf6",n.fillRect(0,230,256,7),n.fillRect(166,152,28,5),n.fillStyle="#ffcf7a";for(const[o,a]of[[24,252],[68,258],[138,252],[212,260]])n.fillRect(o,a,14,18)}else if(i==="stained_glass"){n.fillStyle="rgba(72, 128, 102, 0.55)";for(const[o,a,l]of[[50,240,48],[130,255,58],[210,235,44]])n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}else{n.fillStyle="#474f72",n.fillRect(10,175,110,145),n.fillRect(136,155,112,165),n.fillStyle="#eef3fc",n.fillRect(8,172,114,7),n.fillRect(134,152,116,7),n.fillStyle="#ffda8e";for(const[o,a]of[[30,198],[72,198],[30,242],[156,182],[198,182],[198,228]])n.beginPath(),n.roundRect(o,a,20,28,3),n.fill()}const r=we(e,!0);return It.set(t,r),r}function ox(i="starry_spb"){const t=`art:${i}`;if(It.has(t))return It.get(t);const[e,n]=be(256,320);if(i==="botanical"){n.fillStyle="#f7efe3",n.fillRect(0,0,256,320),n.fillStyle="#e7cbbd",n.beginPath(),n.arc(128,145,76,0,Math.PI*2),n.fill(),n.fillStyle="#4f7f64";for(const[r,o,a,l,c]of[[128,155,26,68,0],[92,180,20,52,-.5],[164,178,20,52,.5]])n.save(),n.translate(r,o),n.rotate(c),n.beginPath(),n.ellipse(0,0,a,l,0,0,Math.PI*2),n.fill(),n.restore();n.fillStyle="#d47c5d",n.fillRect(88,232,80,54)}else if(i==="coffee_print")n.fillStyle="#f6ece0",n.fillRect(0,0,256,320),n.fillStyle="#d98a6c",n.beginPath(),n.arc(128,130,68,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.roundRect(76,136,104,82,[10,10,44,44]),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=10,n.beginPath(),n.arc(182,172,18,-Math.PI/2,Math.PI/2),n.stroke(),n.fillStyle="#4a3d39",n.font="bold 26px sans-serif",n.textAlign="center",n.fillText("SPB · 18:00",128,274);else if(i==="vinyl_cover")n.fillStyle="#eed7de",n.fillRect(0,0,256,320),n.fillStyle="#e07a5f",n.beginPath(),n.arc(128,148,86,0,Math.PI*2),n.fill(),n.fillStyle="#2d3142",n.beginPath(),n.arc(128,148,56,0,Math.PI*2),n.fill(),n.fillStyle="#f4d35e",n.beginPath(),n.arc(128,148,18,0,Math.PI*2),n.fill();else if(i==="ramen_poster")n.fillStyle="#f5e7dc",n.fillRect(0,0,256,320),n.fillStyle="#ee6c6c",n.beginPath(),n.arc(128,128,64,0,Math.PI*2),n.fill(),n.fillStyle="#334257",n.beginPath(),n.arc(128,175,76,0,Math.PI),n.fill(),n.strokeStyle="#334257",n.lineWidth=8,n.beginPath(),n.moveTo(155,86),n.lineTo(205,165),n.moveTo(175,82),n.lineTo(220,165),n.stroke();else if(i==="pizza_print"){n.fillStyle="#f8eedf",n.fillRect(0,0,256,320),n.fillStyle="#e3b05d",n.beginPath(),n.moveTo(128,56),n.lineTo(212,248),n.lineTo(44,248),n.closePath(),n.fill(),n.fillStyle="#d45a44";for(const[r,o]of[[128,145],[104,200],[150,208]])n.beginPath(),n.arc(r,o,16,0,Math.PI*2),n.fill()}else if(i==="jazz_sax")n.fillStyle="#f1dce3",n.fillRect(0,0,256,320),n.fillStyle="#9c4a66",n.fillRect(28,28,200,264),n.fillStyle="#f6c86e",n.beginPath(),n.arc(128,130,52,0,Math.PI*2),n.fill(),n.fillStyle="#3f2a35",n.fillRect(92,160,72,110);else if(i==="la_dolce_vita")n.fillStyle="#f2e4ce",n.fillRect(0,0,256,320),n.fillStyle="#b93f32",n.fillRect(18,22,220,208),n.fillStyle="#f5cb78",n.beginPath(),n.arc(128,128,62,0,Math.PI*2),n.fill(),n.fillStyle="#252126",n.beginPath(),n.arc(128,122,34,0,Math.PI*2),n.fill(),n.font="bold 24px serif",n.textAlign="center",n.fillText("LA DOLCE VITA",128,272);else if(i==="ramen_brush")n.fillStyle="#2a2832",n.fillRect(0,0,256,320),n.strokeStyle="#f4efe6",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(64,92),n.lineTo(192,92),n.moveTo(128,60),n.lineTo(116,224),n.moveTo(74,156),n.lineTo(186,148),n.stroke(),n.fillStyle="#e56e5c",n.fillRect(168,218,42,42);else{const r=n.createLinearGradient(0,0,0,320);r.addColorStop(0,"#3a5b88"),r.addColorStop(.65,"#729ac6"),r.addColorStop(1,"#4c7b5c"),n.fillStyle=r,n.fillRect(0,0,256,320),n.fillStyle="#f7e58b",n.beginPath(),n.arc(185,78,26,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(240, 246, 255, 0.72)",n.lineWidth=10,n.beginPath(),n.arc(92,118,34,.2,Math.PI*1.45),n.stroke(),n.fillStyle="#5a8f6a",n.beginPath(),n.moveTo(0,250),n.quadraticCurveTo(90,195,256,240),n.lineTo(256,320),n.lineTo(0,320),n.fill()}const s=we(e,!0);return It.set(t,s),s}function ax(i="latte"){const t=`food:${i}`;if(It.has(t))return It.get(t);const[e,n]=be(256,256);if(i==="latte")n.fillStyle="#a8744e",n.fillRect(0,0,256,256),n.fillStyle="#fff5ea",n.beginPath(),n.arc(105,112,34,0,Math.PI*2),n.arc(151,112,34,0,Math.PI*2),n.moveTo(73,125),n.lineTo(128,192),n.lineTo(183,125),n.fill();else if(i==="tomyum"){n.fillStyle="#e55f38",n.fillRect(0,0,256,256),n.strokeStyle="rgba(255, 232, 206, 0.75)",n.lineWidth=14,n.beginPath(),n.arc(128,128,58,.4,4.2),n.stroke(),n.strokeStyle="#ff9d7a",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.arc(108,118,28,.3,3.8),n.stroke(),n.fillStyle="#7bbd5c",n.beginPath(),n.arc(165,152,24,0,Math.PI),n.fill(),n.fillStyle="#3c8c4c";for(const[r,o]of[[86,165],[148,86],[134,132]])n.beginPath(),n.arc(r,o,8,0,Math.PI*2),n.fill()}else if(i==="ramen"){n.fillStyle="#e6b268",n.fillRect(0,0,256,256),n.strokeStyle="#f8dea0",n.lineWidth=10;for(let r=0;r<4;r++)n.beginPath(),n.arc(128,145,34+r*14,.2,Math.PI-.2),n.stroke();n.fillStyle="#fff9f0",n.beginPath(),n.ellipse(90,96,28,36,-.3,0,Math.PI*2),n.fill(),n.fillStyle="#ff9933",n.beginPath(),n.arc(92,100,14,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(164,112,22,0,Math.PI*2),n.fill(),n.strokeStyle="#f07f9c",n.lineWidth=5,n.beginPath(),n.arc(164,112,10,0,Math.PI*1.7),n.stroke(),n.fillStyle="#2d4034",n.fillRect(142,48,44,34)}else if(i==="pizza"){n.fillStyle="#e8be7d",n.fillRect(0,0,256,256),n.fillStyle="#de6349",n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.fill(),n.fillStyle="#fff4d8";for(const[r,o]of[[92,92],[164,96],[128,132],[88,164],[162,164]])n.beginPath(),n.arc(r,o,22,0,Math.PI*2),n.fill();n.fillStyle="#c43e33";for(const[r,o]of[[126,78],[80,128],[174,130],[126,178],[104,114],[150,150]])n.beginPath(),n.arc(r,o,14,0,Math.PI*2),n.fill();n.fillStyle="#538a57";for(const[r,o]of[[128,128],[108,165],[148,92]])n.beginPath(),n.ellipse(r,o,10,5,.4,0,Math.PI*2),n.fill()}else n.fillStyle="#d9985b",n.fillRect(0,0,256,256),n.strokeStyle="#9c5a2d",n.lineWidth=14,n.beginPath(),n.arc(128,128,66,0,Math.PI*2),n.stroke(),n.strokeStyle="#fff4e4",n.lineWidth=12,n.beginPath(),n.arc(128,128,36,0,Math.PI*1.6),n.stroke();const s=we(e,!0);return It.set(t,s),s}function jn(i){return typeof i=="string"?i.startsWith("#")?i:`#${i}`:`#${Number(i).toString(16).padStart(6,"0")}`}function Ws(i,t,e=.35){const n=f=>{const g=parseInt(jn(f).slice(1),16);return[g>>16&255,g>>8&255,g&255]},[s,r,o]=n(i),[a,l,c]=n(t),h=Math.round(s+(a-s)*e),u=Math.round(r+(l-r)*e),d=Math.round(o+(c-o)*e);return`#${((1<<24)+(h<<16)+(u<<8)+d).toString(16).slice(1)}`}function Rr(i,t,e,n,s){const r=i.attributes.position,o=new Float32Array(r.count*2);for(let a=0;a<r.count;a++){const l=Math.max(0,Math.min(1,(r.getX(a)-t)/e)),c=Math.max(0,Math.min(1,(r.getY(a)-n)/s));o[a*2]=l,o[a*2+1]=c}i.setAttribute("uv",new $e(o,2))}function U(i,t={}){return new In({color:i,roughness:t.roughness??.68,metalness:t.metalness??.03,...t})}function Tn(i=14413567,t={}){return new In({color:i,roughness:t.roughness??.14,metalness:t.metalness??.12,transparent:!0,opacity:t.opacity??.34,...t})}function jt(i,t=1.35,e={}){return new In({color:i,emissive:i,emissiveIntensity:t,roughness:.35,metalness:.04,...e})}function et(i,t,e,n=.08,s=3){return new qg(i,t,e,s,Math.min(n,i*.46,t*.46,e*.46))}function w(i,t,{pos:e=[0,0,0],rot:n=[0,0,0],scale:s=[1,1,1],cast:r=!0,receive:o=!0}={}){const a=new ie(i,t);return a.position.set(...e),a.rotation.set(...n),a.scale.set(...s),a.castShadow=r,a.receiveShadow=o,a}function he(i,t=1,e=1,n=.004,s="circle",r=.72){const o=new an({map:Th(s),transparent:!0,opacity:r,depthWrite:!1}),a=new ie(new ln(t,e),o);return a.rotation.x=-Math.PI/2,a.position.y=n,a.renderOrder=1,i.add(a),a}function Ch(i,t,e,n=1.5,s="#ffd89a",r=.78){const o=new an({map:sx(s),transparent:!0,opacity:r,depthWrite:!1}),a=new ie(new ln(n,n),o);return a.position.set(...t),a.rotation.y=e,i.add(a),a}function lx(i,t,e={}){i.background=new ee(t);const n=new rf(e.skyColor??16772054,e.groundColor??5453884,e.hemiIntensity??.48);i.add(n);const s=new Jl(e.keyColor??16771276,e.keyIntensity??1.6);s.position.set(...e.keyPos??[-1.4,8.6,7.8]),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=2,s.shadow.camera.far=24,s.shadow.camera.left=-4.4,s.shadow.camera.right=4.4,s.shadow.camera.top=4.4,s.shadow.camera.bottom=-4.4,s.shadow.bias=-4e-4,s.shadow.normalBias=.015,s.shadow.radius=5,i.add(s);const r=new Jl(e.rimColor??14465186,e.rimIntensity??.28);r.position.set(5.4,4.2,-3.6),i.add(r);const o=new Ys(e.warmColor??16758888,e.warmIntensity??1.75,10,1.45);return o.position.set(...e.warmPos??[.65,1.85,-.85]),i.add(o),{hemi:n,key:s,rim:r,warm:o}}function bc(i,t){const e=new Kr,n=i/2,s=Math.min(t,n*.8);return e.moveTo(-n+s,-n),e.lineTo(n-s,-n),e.quadraticCurveTo(n,-n,n,-n+s),e.lineTo(n,n-s),e.quadraticCurveTo(n,n,n-s,n),e.lineTo(-n+s,n),e.quadraticCurveTo(-n,n,-n,n-s),e.lineTo(-n,-n+s),e.quadraticCurveTo(-n,-n,-n+s,-n),e}function cx(i,t,e=.82){const n=new Kr,s=i/2,r=Math.min(e,i*.4,t*.48);return n.moveTo(-s,0),n.lineTo(s,0),n.lineTo(s,t-r),n.quadraticCurveTo(s,t,s-r,t),n.lineTo(-s,t),n.closePath(),n}function cn(i,{floorColor:t=15124688,floorMap:e=null,woodFloorHex:n=null,woodLineHex:s=null,leftWallColor:r=14067378,rightWallColor:o=14727104,leftWallMap:a=null,rightWallMap:l=null,seamColor:c=null,cornerAOColor:h=null,trimColor:u=null,wallHeight:d=3.1,size:f=4.7,outdoor:g=!1,leftWarmSpots:x=[],rightWarmSpots:m=[]}={}){const p=new _t,M=f/2,v=jn(h??Ws(o,"#3b1e20",.45));he(p,f+1.85,f+1.85,-.45,"rect",.65);const _=.08,T=bc(f,.56),A=new Vr(T,{depth:.24,bevelEnabled:!0,bevelThickness:_,bevelSize:_,bevelSegments:6,curveSegments:20});Rr(A,-M-_,f+_*2,-M-_,f+_*2);const I=e||ex({baseHex:jn(t),cornerHex:v}),P=U(16777215,{map:I,roughness:g?.68:.78}),S=w(A,P,{pos:[0,-.32,0],rot:[-Math.PI/2,0,0],cast:!0,receive:!0});if(p.add(S),n){const y=bc(f-.14,.48),D=new el(y,16);Rr(D,-M+.07,f-.14,-M+.07,f-.14);const z=U(16777215,{map:Ah(n,s||"#d4b795"),roughness:.72}),B=new ie(D,z);B.rotation.x=-Math.PI/2,B.position.y=.002,B.receiveShadow=!0,p.add(B)}if(!g){const z=cx(f,d,.82),B={depth:.26,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:5,curveSegments:20},H=-M+.04,q=lt=>{const Lt=new Vr(z,B),Ht=Lt.attributes.position;for(let wt=0;wt<Ht.count;wt++){if(Ht.getX(wt)>-M+.06)continue;const Qt=Ht.getZ(wt);Ht.setX(wt,H+(lt?.26-Qt:Qt))}return Lt.computeVertexNormals(),Lt},G=q(!0);Rr(G,-M-.06,f+.06*2,0,d+.06);const Y=a||yc({baseHex:jn(r),cornerHex:v,floorHex:v,cornerSide:"left",warmSpots:x}),X=w(G,U(16777215,{map:Y,roughness:.8}),{pos:[H+.26,-.02,0],rot:[0,-Math.PI/2,0]}),tt=q(!1);Rr(tt,-M-.06,f+.06*2,0,d+.06);const ut=l||yc({baseHex:jn(o),cornerHex:v,floorHex:v,cornerSide:"left",warmSpots:m}),pt=w(tt,U(16777215,{map:ut,roughness:.8}),{pos:[0,-.02,H],rot:[0,0,0]}),Nt=c?jn(c):Ws(jn(r),v,.44),Jt=w(new Q(.15,.15,d+.02,18),U(Nt,{roughness:.8}),{pos:[-M+.26+.03,d/2-.01,-M+.26+.03]});p.add(X,pt,Jt);const Z=new an({map:ix(),transparent:!0,opacity:.72,depthWrite:!1}),rt=new ie(new ln(f-.65,.34),Z);rt.rotation.order="YXZ",rt.rotation.set(-Math.PI/2,Math.PI/2,0),rt.position.set(-M+.26+.24,.004,.12);const gt=new ie(new ln(f-.65,.34),Z);if(gt.rotation.set(-Math.PI/2,0,0),gt.position.set(.12,.004,-M+.26+.24),p.add(rt,gt),u){const lt=U(u,{roughness:.65});p.add(w(et(.055,.11,f-.36,.024),lt,{pos:[-M+.26+.08,.055,.08],cast:!1}),w(et(f-.36,.11,.055,.024),lt,{pos:[.08,.055,-M+.26+.08],cast:!1}))}}return i.add(p),{root:p}}function Zs(i=[0,0,0],t=1.25,e=["#e6c57a","#f6e7c3","#edd299"]){const n=new _t;n.position.set(...i),he(n,t*2.15,t*2.15,.003,"circle",.55);const s=U(e[0],{roughness:.88}),r=U(16777215,{map:rx(e[0],e[1],e[2]||e[0]),roughness:.9}),o=new ie(new Q(t,t*1.01,.042,42),[s,r,s]);return o.position.y=.022,o.receiveShadow=!0,n.add(o),n}function ze(i=[0,0,0],t=0,e=15244456,n=14267529){const s=new _t;s.position.set(...i),s.rotation.y=t,he(s,.76,.76,.004,"circle",.72);const r=U(e,{roughness:.84}),o=U(n,{roughness:.54});s.add(w(et(.48,.115,.48,.055,4),r,{pos:[0,.34,0]})),s.add(w(et(.49,.38,.115,.055,4),r,{pos:[0,.55,-.195]}),w(et(.36,.24,.075,.036,3),U(Ws(e,"#ffffff",.18),{roughness:.88}),{pos:[0,.51,-.135],rot:[-.08,0,0]}),w(et(.105,.23,.42,.05,4),r,{pos:[-.215,.46,-.02]}),w(et(.105,.23,.42,.05,4),r,{pos:[.215,.46,-.02]}));const a=new Q(.028,.018,.34,12);for(const[l,c,h,u]of[[-.16,-.16,-.1,.1],[.16,-.16,-.1,-.1],[-.16,.16,.1,.1],[.16,.16,.1,-.1]])s.add(w(a,o,{pos:[l,.16,c],rot:[h,0,u]}));return s}function Si(i=[0,0,0],t=15244200,e=14465423){const n=new _t;n.position.set(...i),he(n,.54,.54,.004,"circle",.68);const s=U(e,{roughness:.55}),r=[new k(0,0),new k(.19,0),new k(.21,.032),new k(.19,.068),new k(0,.072)];n.add(w(new Xe(r,28),U(t,{roughness:.76}),{pos:[0,.305,0]}));const o=new Q(.025,.016,.34,12);for(let a=0;a<3;a++){const l=a/3*Math.PI*2;n.add(w(o,s,{pos:[Math.cos(l)*.11,.16,Math.sin(l)*.11],rot:[Math.sin(l)*.14,0,-Math.cos(l)*.14]}))}return n}function oi(i=[0,0,0],{radius:t=.52,height:e=.56,topColor:n=16049098,legColor:s=14069892,woodTex:r=!0}={}){const o=new _t;o.position.set(...i),he(o,t*2.25,t*2.25,.004,"circle",.76);const a=r?U(n,{map:Ah("#f4e2c7","#e5cba8"),roughness:.56}):U(n,{roughness:.52}),l=[new k(0,0),new k(t*.94,0),new k(t,.028),new k(t*.96,.064),new k(0,.064)],c=w(new Xe(l,36),a,{pos:[0,e-.032,0]});o.add(c);const h=U(s,{roughness:.48}),u=[new k(0,0),new k(.25,0),new k(.24,.025),new k(.085,.055),new k(.048,e*.52),new k(.085,e-.03),new k(0,e-.03)];return o.add(w(new Xe(u,28),h,{pos:[0,0,0]})),o}function $r(i=[0,2.45,0],{shadeColor:t=16042116,glowColor:e=16771258,cordLen:n=.6}={}){const s=new _t;s.position.set(...i);const r=new _t;r.position.set(...i),r.position.y+=n+.18,s.position.set(0,-n-.18,0),r.add(s),r.userData.animate=a=>{r.rotation.z=.115*Math.sin(2.3*a+i[2])+.03*Math.sin(3.4*a)};const o=[new k(0,.19),new k(.045,.185),new k(.11,.135),new k(.205,0),new k(.185,0),new k(.095,.12),new k(0,.165)];return s.add(w(new Q(.012,.012,n,8),U(7234156),{pos:[0,.18+n/2,0],cast:!1}),w(new Xe(o,28),U(t,{roughness:.42,side:vn}),{pos:[0,-.02,0]}),w(new Wt(.066,14,12),jt(e,1.85),{pos:[0,-.01,0],cast:!1})),r}function qr(i=[0,1.6,-2],t=0,e=.65,n=.82,s=10252888,r="starry_spb"){const o=new _t;o.position.set(...i),o.rotation.y=t;const a=new ie(new ln(e+.14,n+.14),new an({map:Th("rect"),transparent:!0,opacity:.4,depthWrite:!1}));a.position.set(.01,-.02,.005),o.add(a),o.add(w(et(e,n,.055,.025),U(s,{roughness:.55}),{pos:[0,0,.03]}));const l=new In({map:ox(r),roughness:.62,metalness:.02});return o.add(w(new ln(e-.1,n-.1),l,{pos:[0,0,.062],cast:!1})),o}function Rh(i,t,e,n){const s=t.map.image,r=document.createElement("canvas");r.width=128,r.height=160;const o=r.getContext("2d"),a=new Jr(r);a.colorSpace=Fe,a.generateMipmaps=!1,a.minFilter=Sn,t.map=t.emissiveMap=a;const l=8+n[0]+n[2];let c=-1;i.userData.animate=(h,u)=>{const d=h+l,f=Math.floor(d*15);if(f!==c){if(c=f,o.drawImage(s,0,0,128,160),e==="spb_street"){const g=d*69%390-115;o.fillStyle="#b44937",o.fillRect(g,123,108,32),o.fillStyle="#ffdfa1";for(let x=0;x<7;x++)o.fillRect(g+4+x*15,126,11,14);o.fillRect(g,144,108,2)}else if(e==="dome_roofs")for(let g=0;g<6;g++){const x=(d*.28+g/6)%1;o.fillStyle="rgba(209,211,239,"+.48*(1-x)+")",o.beginPath(),o.arc(90-52*x+Math.sin(7*x)*4,76-67*x,3+11*x,0,Math.PI*2),o.fill()}if(u){o.fillStyle="rgba(255,255,255,0.85)";for(let g=0;g<31;g++){const x=(g*47+9*d+6*Math.sin(g+d*2))%128,m=(g*61+d*(31+g%5*7))%160;o.beginPath(),o.arc(x,m,1+g%3*.6,0,Math.PI*2),o.fill()}}a.needsUpdate=!0}}}function Xs({pos:i=[-2.05,1.55,.3],rotY:t=0,width:e=1.4,height:n=1.45,frameColor:s=16050146,vistaTheme:r="spb_street",arched:o=!1}={}){const a=new _t;a.position.set(...i),a.rotation.y=t;const l=U(s,{roughness:.58}),c=new In({map:Xr(r),emissive:16777215,emissiveMap:Xr(r),emissiveIntensity:.42,roughness:.25});return Rh(a,c,r,i),a.add(w(et(.12,n,e,.05),l,{pos:[0,0,0]})),a.add(w(et(.24,.075,e+.14,.03),l,{pos:[.06,-n/2,0]})),a.add(w(new qe(.03,n-.18,e-.18),c,{pos:[.052,0,0],cast:!1})),o&&a.add(w(new Q(e/2,e/2,.12,26),l,{pos:[0,n/2,0],rot:[0,0,Math.PI/2]}),w(new Q((e-.18)/2,(e-.18)/2,.03,24),c,{pos:[.052,n/2,0],rot:[0,0,Math.PI/2],cast:!1})),a.add(w(et(.05,n-.12,.04,.015),l,{pos:[.06,0,0],cast:!1}),w(et(.05,.04,e-.12,.015),l,{pos:[.06,.12,0],cast:!1})),a.add(w(new Q(.065,.048,.09,12),U(15047812),{pos:[.1,-n/2+.08,e*.25]}),w(new Wt(.058,10,10),U(6921074),{pos:[.1,-n/2+.14,e*.25],scale:[1,1.3,1]})),a}function Xn(i=[0,0,0],{potColor:t=15246482,leafColor:e=6067302,scale:n=1}={}){const s=new _t;s.position.set(...i),s.scale.setScalar(n),he(s,.64,.64,.004,"circle",.68);const r=U(t,{roughness:.66}),o=[new k(0,0),new k(.135,0),new k(.165,.12),new k(.195,.28),new k(.21,.34),new k(.185,.34),new k(.168,.29),new k(0,.29)];s.add(w(new Xe(o,28),r,{pos:[0,0,0]}),w(new Q(.17,.17,.03,18),U(6572606),{pos:[0,.31,0],cast:!1}));const a=new Q(.016,.012,.28,8);for(let d=0;d<12;d++){const f=d/12*Math.PI*2;s.add(w(a,r,{pos:[Math.cos(f)*.172,.16,Math.sin(f)*.172],rot:[Math.sin(f)*.14,0,-Math.cos(f)*.14],cast:!1}))}const l=U(Ws(e,"#3f6e49",.22),{roughness:.6}),c=U(e,{roughness:.56}),h=U(Ws(e,"#a7d68d",.28),{roughness:.54}),u=new ss(.044,.22,5,10);for(let d=0;d<9;d++){const f=d/9*Math.PI*2+d%2*.14,g=.44+d%3*.13,x=.16+d%3*.07,m=new ps([new L(Math.cos(f)*.03,.31,Math.sin(f)*.03),new L(Math.cos(f)*(x*.55),.31+g*.68,Math.sin(f)*(x*.55)),new L(Math.cos(f)*x,.31+g,Math.sin(f)*x)]);s.add(w(new Ci(m,12,.013,6,!1),l,{cast:!0}));const p=m.getPoint(.86);s.add(w(u,d%3===0?h:c,{pos:[p.x+Math.cos(f)*.04,p.y+.05,p.z+Math.sin(f)*.04],rot:[Math.sin(f)*.65,-f,-Math.cos(f)*.65],scale:[1.35,1,.26]}))}return s}function Ph(i=[0,.78,-1.5],t=16049116){const e=new _t;e.position.set(...i);const n=U(t,{roughness:.42,metalness:.1}),s=U(14476011,{roughness:.22,metalness:.72}),r=U(9329730,{roughness:.55}),o=[new k(0,0),new k(.03,0),new k(.042,.072),new k(.034,.072),new k(.025,.012),new k(0,.012)],a=new Xe(o,16);return e.add(w(et(.56,.36,.36,.06,4),n,{pos:[0,.18,0]}),w(et(.52,.022,.32,.01),s,{pos:[0,.37,0]}),w(new Q(.034,.034,.02,16),s,{pos:[0,.28,.185],rot:[Math.PI/2,0,0]}),w(et(.48,.052,.17,.02),s,{pos:[0,.026,.185]}),w(new Q(.044,.044,.06,14),s,{pos:[-.12,.21,.2]}),w(new Q(.014,.012,.11,8),r,{pos:[-.12,.18,.27],rot:[Math.PI/2+.12,0,0]}),w(new Q(.044,.044,.06,14),s,{pos:[.12,.21,.2]}),w(new Q(.014,.012,.11,8),r,{pos:[.12,.18,.27],rot:[Math.PI/2+.12,0,0]}),w(new Q(.008,.008,.13,8),s,{pos:[.22,.18,.18],rot:[.2,0,-.25]}),w(new Q(.038,.046,.082,14),s,{pos:[.2,.09,.21]}),w(a,U(16777215),{pos:[-.15,.38,-.02]}),w(a,U(16107704),{pos:[-.03,.38,-.02]}),w(a,U(16777215),{pos:[-.09,.45,-.02]})),e}function Or(i=[0,0,0],t=6,e=[13923947,7113912,14857059,7052922,11043514]){const n=new _t;n.position.set(...i);for(let s=0;s<t;s++){const r=.22+s%3*.035;n.add(w(et(.055,r,.18,.012),U(e[s%e.length],{roughness:.65}),{pos:[s*.062,r/2,0],rot:s===t-1?[0,0,.16]:[0,0,0]}))}return n}function Ve(i=[0,.6,0],t="latte",e=.14){const n=new _t;n.position.set(...i);const s=U(16775924,{roughness:.34}),r=new In({map:ax(t),roughness:.35});if(t==="pizza")n.add(w(new Q(e+.04,e+.03,.022,24),U(13608315),{pos:[0,.011,0]}),w(new Q(e,e,.018,24),r,{pos:[0,.025,0],cast:!1}));else if(t==="buns"){const o=[new k(0,0),new k(e*.72,0),new k(e*1.15,.026),new k(e*1.05,.032),new k(e*.65,.012),new k(0,.012)];n.add(w(new Xe(o,24),s,{pos:[0,0,0]}),w(new Q(e*.78,e*.72,.045,22),r,{pos:[0,.035,0]}))}else if(t==="latte"||t==="coffee"||t==="tea"||t==="wine"){const o=[new k(0,0),new k(e*.72,0),new k(e*1.24,.026),new k(e*1.16,.032),new k(e*.68,.012),new k(0,.012)],a=[new k(0,.012),new k(e*.56,.012),new k(e*.78,.048),new k(e*.88,.1),new k(e*.79,.1),new k(e*.66,.03),new k(0,.03)];n.add(w(new Xe(o,26),s,{pos:[0,0,0]}),w(new Xe(a,26),s,{pos:[0,0,0]}),w(new Ae(e*.28,.012,8,16),s,{pos:[e*.88,.062,0],cast:!1}),w(new ii(e*.78,22),r,{pos:[0,.095,0],rot:[-Math.PI/2,0,0],cast:!1}))}else{const o=[new k(0,0),new k(e*.58,0),new k(e*.94,.045),new k(e*1.02,.092),new k(e*.92,.092),new k(e*.52,.018),new k(0,.018)];n.add(w(new Xe(o,24),s,{pos:[0,0,0]}),w(new ii(e*.9,22),r,{pos:[0,.088,0],rot:[-Math.PI/2,0,0],cast:!1}))}return n}function Ye({sweaterColor:i=14910566,collarColor:t=16248808,pantsColor:e=4541022,shoeColor:n=16117994,hairColor:s=2827050,beardColor:r=null,skinColor:o=16109496,scarfColor:a=null,beanieColor:l=null,apronColor:c=null,glasses:h=!1,hairStyle:u="wavy",pose:d="seated",cupColor:f=null}={}){const g=new _t,x=U(i,{roughness:.78}),m=U(e,{roughness:.78}),p=U(n,{roughness:.52}),M=U(o,{roughness:.56}),v=U(s,{roughness:.7});he(g,.54,.54,.005,"circle",.5);const _=new _t;g.add(_);const T=d==="seated"?.34:.4,A=[new k(0,0),new k(.165,0),new k(.172,.06),new k(.155,.16),new k(.125,.25),new k(.082,.295),new k(0,.3)];_.add(w(new Xe(A,24),x,{pos:[0,T,0],scale:[1.05,1,.9]}),w(new Ae(.086,.032,12,20),U(t,{roughness:.8}),{pos:[0,T+.295,0],rot:[Math.PI/2,0,0]})),c&&_.add(w(et(.24,.28,.045,.022),U(c,{roughness:.82}),{pos:[0,T+.11,.142]}));const I=new ss(.056,.15,6,14),P=new ss(.05,.16,6,14),S=et(.095,.062,.145,.03),y=[];if(d==="seated")for(const tt of[-.075,.075])_.add(w(I,m,{pos:[tt,.33,.11],rot:[Math.PI/2-.08,0,0]}),w(P,m,{pos:[tt,.17,.22]}),w(S,p,{pos:[tt,.045,.25]}));else{const tt=new ss(.056,.24,6,14);for(const ut of[-.075,.075]){const pt=new _t;pt.position.set(ut,.38,0),y.push(pt),_.add(pt),pt.add(w(tt,m,{pos:[0,-.16,0]}),w(S,p,{pos:[0,-.335,.03]})),d==="skating"&&pt.add(w(new qe(.022,.032,.18),U(15068920,{metalness:.72,roughness:.2}),{pos:[0,-.364,.03]}))}}const D=new Wt(.044,14,12),z=new _t;z.position.set(-.145,T+.23,.01);const B=new ps([new L(.01,0,0),new L(-.045,-.09,.035),new L(-.02,-.17,.11)]);z.add(w(new Ci(B,14,.044,10,!1),x),w(D,M,{pos:[-.02,-.175,.12]}));const H=new _t;H.position.set(.145,T+.23,.01);const q=new ps([new L(-.01,0,0),new L(.048,-.085,.05),new L(.02,-.155,.145)]);H.add(w(new Ci(q,14,.044,10,!1),x),w(D,M,{pos:[.02,-.16,.155]}));const G=f?w(new Q(.055,.042,.098,16),U(f,{roughness:.34}),{pos:[.02,-.196,.199]}):null;if(G&&H.add(G),_.add(z,H),a){const tt=U(a,{roughness:.86});_.add(w(new Ae(.115,.046,12,22),tt,{pos:[0,T+.32,0],rot:[Math.PI/2,0,0]}),w(et(.075,.18,.04,.02),tt,{pos:[.05,T+.21,.13],rot:[0,0,-.16]}))}const Y=new _t;Y.position.set(0,T+.455,0),_.add(Y);const X=new In({map:nx({skinHex:jn(o),blushHex:"#eb9aa0"}),roughness:.56,metalness:.02});if(Y.add(w(new Wt(.168,28,22),X,{pos:[0,0,0],scale:[1,1.02,.96]})),r!=null){const tt=new ln(1,1,64,16),{position:ut,uv:pt}=tt.attributes;for(let Nt=0;Nt<ut.count;Nt++){const Jt=(pt.getX(Nt)-.25)*Math.PI*2,Z=Math.cos(Jt),rt=1-pt.getY(Nt),gt=.14+.23*Z**2+1.12*Math.max(0,-Z)**2,lt=gt+(Math.PI/2-gt)*rt,Lt=ds.smoothstep(rt,0,.13),Ht=(.164+.015*Lt)*Math.cos(lt);ut.setXYZ(Nt,Ht*Math.sin(Jt),-(.167+.018*Lt)*Math.sin(lt),Ht*Z*.96+.016*rt)}tt.computeVertexNormals(),Y.add(w(tt,U(r,{roughness:.86})))}if(Y.add(w(new Wt(.032,12,10),M,{pos:[-.16,-.01,0],scale:[.65,1,.8]}),w(new Wt(.032,12,10),M,{pos:[.16,-.01,0],scale:[.65,1,.8]}),w(new Wt(.019,10,10),M,{pos:[0,-.018,.161],scale:[1.1,.9,.7]})),l){Y.add(w(new Wt(.174,24,12,0,Math.PI*2,1.12,.87),v,{pos:[0,.012,-.015],rot:[-.53,0,0]}));const tt=U(l,{roughness:.88});Y.add(w(new Wt(.175,22,16,0,Math.PI*2,0,Math.PI*.56),tt,{pos:[0,.028,-.01],rot:[-.18,0,0]}),w(new Ae(.158,.034,12,24),tt,{pos:[0,.064,-.01],rot:[Math.PI/2-.18,0,0]}),w(new Wt(.054,14,12),tt,{pos:[0,.205,-.04]}))}else Y.add(w(new Wt(.178,24,18,0,Math.PI*2,0,Math.PI*.63),v,{pos:[0,.018,-.022],rot:[-.28,0,0]})),u==="wavy"?Y.add(w(new Wt(.072,14,12),v,{pos:[-.052,.125,.095],scale:[1.12,.72,.85]}),w(new Wt(.074,14,12),v,{pos:[.038,.134,.09],scale:[1.16,.74,.85]}),w(new Wt(.056,12,10),v,{pos:[.104,.098,.065],scale:[.9,.85,.85]})):Y.add(w(new Wt(.076,14,12),v,{pos:[-.062,.12,.088],scale:[1.22,.65,.82]}),w(new Wt(.068,14,12),v,{pos:[.066,.12,.088],scale:[1.12,.65,.82]}));if(h){const tt=U(3815234,{roughness:.28,metalness:.52}),ut=new Ae(.032,.0045,8,22);Y.add(w(ut,tt,{pos:[-.043,-.004,.163],rot:[0,-.22,0],cast:!1}),w(ut,tt,{pos:[.043,-.004,.163],rot:[0,.22,0],cast:!1}),w(new qe(.024,.005,.005),tt,{pos:[0,-.002,.167],cast:!1}))}return{root:g,bodyGroup:_,headGroup:Y,rightArmGroup:H,leftArm:z,legs:y,cup:G}}function Oa(i,t){const e=Math.sin(t*3.5);i.legs.forEach((n,s)=>{const r=s?1:-1,o=Math.max(0,r*e);n.rotation.set(.42*o,r*.18,r*.39*o)}),i.leftArm.rotation.x=-.65+e*.52,i.rightArmGroup.rotation.x=-.65-e*.52,i.headGroup.rotation.z=e*.15}function hn({antonPos:i=[-.56,0,.25],antonRotY:t=1.42,dimaPos:e=[.56,0,.25],dimaRotY:n=-1.42,pose:s="seated",outdoor:r=!1,cupColor:o=16777215}={}){const a=new _t,l=Ye({sweaterColor:14912109,collarColor:16314344,pantsColor:4541020,hairColor:2761256,hairStyle:"wavy",scarfColor:r?15912842:null,beanieColor:r?14253412:null,glasses:!1,pose:s,cupColor:o});l.root.position.set(...i),l.root.rotation.y=t;const c=Ye({sweaterColor:7768258,collarColor:16119290,pantsColor:4146262,hairColor:15717010,beardColor:12868389,hairStyle:"parted",scarfColor:r?13293812:null,beanieColor:r?6781365:null,glasses:!0,pose:s,cupColor:o});c.root.position.set(...e),c.root.rotation.y=n,a.add(l.root,c.root);const h=(i[0]+e[0])*.5,u=(i[2]+e[2])*.5,d=(h*17+u*29+12)%10;function f(x,m,p){const M=m%10,v=(B,H)=>1-ds.smoothstep(Math.abs(M-B),0,H),_=v(1.1,1.1)+.8*v(2.65,.85),T=v(6.5,1.35),A=x.cup?v(4.32,1.05):0,I=v(8.75,1.12),{headGroup:P,leftArm:S,rightArmGroup:y,cup:D}=x;P.rotation.set(.1*A+T*(.09+.16*Math.sin(m*7))-.13*_,p*(.48*I+.13*Math.sin(m*2.6))+.18*A,p*(.13*T-.1*_)),S.rotation.set(-.46-1.1*_,-.44*_,-.18*_);const z=1.06+.4*A+.13*T;y.rotation.set(-z,-.54*A,0,"YXZ"),D&&(D.rotation.x=z-.36*A)}function g(x){if(s==="skating"){Oa(l,x),Oa(c,x+.55);return}f(l,x+d,1),f(c,x+d+5,-1)}return{group:a,anton:l,dima:c,midPos:new L(h,1.18,u),update:g}}function ms(i,t=16768150){const e=new _t,n=[],s=U(5393238,{roughness:.78}),r=new ps(i.map(c=>new L(...c)));e.add(new ie(new Ci(r,24,.012,6,!1),s));const o=9,a=new Wt(.044,10,10);for(let c=1;c<o;c++){const h=r.getPoint(c/o),u=jt(t,1.5),d=w(a,u,{pos:[h.x,h.y-.032,h.z],cast:!1,receive:!1});e.add(d),n.push({mat:u,phase:c*.85})}function l(c){for(const h of n)h.mat.emissiveIntensity=1.15+Math.sin(c*2.5+h.phase)*.42}return{group:e,update:l}}let Pr=null;function Ih(){if(Pr)return Pr;const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.72)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Pr=new Jr(i),Pr}function un({count:i=95,xRange:t=[-3.6,3.6],yRange:e=[.05,4.2],zRange:n=[-3.6,3.6],outsideRoomOnly:s=!1,roomHalf:r=2.38}={}){const o=new Float32Array(i*3),a=new Float32Array(i),l=new Float32Array(i),c=f=>{const g=f%3;if(g===0)return[-r-.2-Math.random()*1.4,e[0]+Math.random()*(e[1]-e[0]),n[0]+Math.random()*(n[1]-n[0])];if(g===1)return[t[0]+Math.random()*(t[1]-t[0]),e[0]+Math.random()*(e[1]-e[0]),-r-.2-Math.random()*1.4];const x=Math.random()<.5?2.55+Math.random()*1.1:t[0]+Math.random()*(t[1]-t[0]),m=x>2.5?n[0]+Math.random()*(n[1]-n[0]):2.55+Math.random()*1.1;return[x,e[0]+Math.random()*(e[1]-e[0]),m]};for(let f=0;f<i;f++){const[g,x,m]=s?c(f):[t[0]+Math.random()*(t[1]-t[0]),e[0]+Math.random()*(e[1]-e[0]),n[0]+Math.random()*(n[1]-n[0])];o[f*3]=g,o[f*3+1]=x,o[f*3+2]=m,a[f]=.4+Math.random()*.45,l[f]=Math.random()*Math.PI*2}const h=new Pe;h.setAttribute("position",new $e(o,3));const u=new wd(h,new hh({color:16777215,size:2.8,sizeAttenuation:!1,map:Ih(),transparent:!0,opacity:.85,depthWrite:!1}));function d(f,g){if(!u.visible)return;const x=h.attributes.position,m=x.array,p=Math.min(g,.08);for(let M=0;M<i;M++){const v=M*3;m[v+1]-=a[M]*p,m[v]+=Math.sin(f*1.4+l[M])*.15*p,m[v+1]<e[0]&&(m[v+1]=e[1])}x.needsUpdate=!0}return{group:u,update:d}}function si(i=[0,.72,0],t=6){const e=new _t;e.position.set(...i);const n=[];for(let r=0;r<t;r++){const o=new lh({map:Ih(),color:16774372,depthWrite:!1,transparent:!0}),a=new vd(o);e.add(a),n.push({mesh:a,mat:o,offset:r/t,wobble:r*1.7})}function s(r){for(const o of n){const a=(r*.45+o.offset)%1;o.mesh.position.set(Math.sin(r*2.1+o.wobble)*.055,a*.78,Math.cos(r*1.8+o.wobble)*.045),o.mesh.scale.set(.1+a*.26,.18+a*.32,1),o.mat.opacity=Math.sin(a*Math.PI)*.37}}return{group:e,update:s}}function hx(i=[0,.75,0]){const t=new _t;t.position.set(...i),t.add(w(et(.46,.07,.36,.025),U(14463108),{pos:[0,0,0]}));const e=new _t;return e.position.set(-.04,.045,0),e.add(w(new Q(.14,.14,.015,24),U(3290174,{roughness:.32}),{cast:!1}),w(new Q(.045,.045,.018,16),U(15039076),{cast:!1})),e.add(w(new ii(.12,20,0,.42),U(6841208),{pos:[0,.008,0],rot:[-Math.PI/2,0,0],cast:!1})),t.add(e),t.add(w(new qe(.14,.015,.018),U(14212584,{metalness:.55}),{pos:[.15,.05,-.06],rot:[0,.45,0]})),{group:t,disc:e}}function ux(i){const t=new _t;i.add(t);const e=[],n=new Qr(.072,0),s=[16744115,16751990,10194175,16765286];function r(a){for(let l=0;l<9;l++){const c=jt(s[l%s.length],1.2,{transparent:!0,opacity:.95}),h=new ie(n,c),u=l/9*Math.PI*2+Math.random()*.4;h.position.copy(a),t.add(h),e.push({mesh:h,mat:c,vx:Math.cos(u)*(.32+Math.random()*.32),vy:.85+Math.random()*.65,vz:Math.sin(u)*(.32+Math.random()*.32),age:0,life:1.15+Math.random()*.35})}}function o(a){const l=Math.min(a,.08);for(let c=e.length-1;c>=0;c--){const h=e[c];h.age+=l;const u=h.age/h.life;if(u>=1){t.remove(h.mesh),h.mat.dispose(),e.splice(c,1);continue}h.mesh.position.x+=h.vx*l,h.mesh.position.y+=h.vy*l,h.mesh.position.z+=h.vz*l,h.mesh.rotation.y+=l*3.2,h.mesh.rotation.x+=l*2.1,h.mesh.scale.setScalar(1-u*.65),h.mat.opacity=1-u}}return{trigger:r,update:o}}function dx(i){const t=new _t;t.scale.setScalar(.001),t.visible=!1,i.add(t);let e=0,n=0;function s(o){n=o}function r(o){const a=n-e;Math.abs(a)>.002?e+=a*Math.min(1,o*8.5):e=n,e<=.01?(t.visible=!1,t.scale.setScalar(.001)):(t.visible=!0,t.scale.setScalar(e))}return{detailGroup:t,setTarget:s,update:r}}const fx=Math.acos(1/Math.sqrt(3));function Ho({pos:i=[0,1.56,-1.96],rotY:t=0,radius:e=.54,frameColor:n=3877930,vistaTheme:s="dome_roofs"}={}){const r=new _t;r.position.set(...i),r.rotation.y=t;const o=U(n,{roughness:.55}),a=new In({map:Xr(s),emissive:16777215,emissiveMap:Xr(s),emissiveIntensity:.55,roughness:.25});return Rh(r,a,s,i),r.add(w(new Ae(e,.068,16,36),o,{pos:[0,0,.04]}),w(new Q(e-.04,e-.04,.08,32,1,!0),o,{pos:[0,0,.02],rot:[Math.PI/2,0,0]}),w(new ii(e-.045,32),a,{pos:[0,0,.026],cast:!1})),r}function px(i=[0,1.56,-1.95],t=0){const e=new _t;e.position.set(...i),e.rotation.y=t;const n=U(14332525,{metalness:.45,roughness:.35}),s=U(16770749,{emissive:16764797,emissiveIntensity:.92,roughness:.42,side:vn});return Ch(e,[0,.04,.008],0,1.15,"#ffcf86",.8),e.add(w(new Q(.055,.055,.025,16),n,{pos:[0,-.02,.014],rot:[Math.PI/2,0,0]}),w(new Q(.015,.015,.09,10),n,{pos:[0,-.02,.055],rot:[Math.PI/2,0,0]}),w(et(.24,.022,.022,.01),n,{pos:[0,-.02,.095]}),w(new Q(.042,.075,.125,18),s,{pos:[-.11,.06,.095]}),w(new Q(.042,.075,.125,18),s,{pos:[.11,.06,.095]})),e}function wc(i=[0,2.45,0],t=.45){const e=new _t;e.position.set(...i);const n=U(4997690,{roughness:.4,metalness:.35}),s=jt(16770749,1.15,{roughness:.42});e.add(w(new Q(.015,.015,t,8),n,{pos:[0,.2+t/2,0],cast:!1}),w(new Q(.12,.285,.03,8),n,{pos:[0,.22,0],cast:!1}),w(new Ae(.285,.014,8,8),n,{pos:[0,.205,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}),w(new Q(.28,.28,.13,8),s,{pos:[0,.14,0]}),w(new Q(.285,.425,.024,8),n,{pos:[0,.072,0],cast:!1}),w(new Q(.42,.42,.14,8),s,{pos:[0,0,0]}),w(new Ae(.42,.015,8,8),n,{pos:[0,.07,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}),w(new Ae(.42,.015,8,8),n,{pos:[0,-.07,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}));for(let r=0;r<8;r++){const o=r*Math.PI/4,a=Math.sin(o),l=Math.cos(o);e.add(w(new qe(.018,.135,.018),n,{pos:[.282*a,.14,.282*l],rot:[0,o,0],cast:!1}),w(new qe(.02,.145,.02),n,{pos:[.422*a,0,.422*l],rot:[0,o,0],cast:!1}))}return e}function bi(i=[0,2.2,0],t=.16,e=16770208){const n=new _t;n.position.set(...i);const s=jt(e,1.45),r=new Qr(t,0);return n.add(w(r,s,{scale:[1.55,.34,.34],cast:!1}),w(r,s,{scale:[.34,1.55,.34],cast:!1}),w(r,s,{scale:[.34,.34,1.55],cast:!1})),n}function Ba(i=[0,2.35,0],t=1.15,e=0){const n=new _t;n.position.set(...i),n.rotation.y=e;const s=U(2631211,{roughness:.42,metalness:.35}),r=U(5393488);return n.add(w(new Q(.008,.008,.5,6),r,{pos:[-t*.36,.25,0],cast:!1}),w(new Q(.008,.008,.5,6),r,{pos:[t*.36,.25,0],cast:!1}),w(et(t,.055,.072,.018),s,{pos:[0,0,0]}),w(new qe(t-.04,.016,.048),jt(16771258,1.75),{pos:[0,-.028,0],cast:!1})),n}const Go={overview:{azimuth:Math.PI/4,polar:fx,radius:14,halfH:4.08,zoom:1,target:[.05,1.28,.05]},inside:{azimuth:Math.PI/4+.06,polar:1.06,radius:14,halfH:4.08,zoom:1.72,target:[.04,.96,.08]},table:{azimuth:Math.PI/4-.12,polar:1.13,radius:14,halfH:4.08,zoom:2.3,target:[.16,.72,.28]}};function dn(i,t={}){const e=new ah,n=lx(e,i,t),{detailGroup:s,setTarget:r,update:o}=dx(e),a=ux(e);return{scene:e,lights:n,detailGroup:s,setTarget:r,updateDetail:o,hearts:a}}function fn({scene:i,couple:t,snow:e,hearts:n,updateDetail:s,setTarget:r,extraUpdates:o=[],cameraPresets:a={}}){const l=[];return i.traverse(c=>{c.userData.animate&&l.push(c.userData.animate)}),{scene:i,snow:e,cameraPresets:{overview:{...Go.overview,...a.overview},inside:{...Go.inside,...a.inside},table:{...Go.table,target:[t.midPos.x,t.midPos.y-.36,t.midPos.z],...a.table}},setDetailFactor(c){r(c)},setSnowVisible(c){e.group.visible=c},triggerTap(){n.trigger(t.midPos)},update(c,h){for(const u of l)u(c,e.group.visible);t.update(c),e.update(c,h),n.update(h),s(h);for(const u of o)u(c,h)}}}function Js(i,t,e,n=0){const s=i.root.position.x;i.root.userData.animate=r=>{const o=r*e+n,a=ds.smoothstep(Math.sin(o),-.84,.84),l=Math.abs(Math.sin(o))<.84?Math.cos(o)*Math.sin(9*o):0;i.root.position.x=s+t*a,i.root.rotation.y=Math.sign(t)*Math.cos(o)*.85,i.headGroup.rotation.x=.32*Math.sin(o)**6,i.legs[0].rotation.x=l*.36,i.legs[1].rotation.x=-l*.36,i.leftArm.rotation.x=-.6-.85*Math.sin(o)**6}}function mx(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=dn("#5C3B3A",{warmColor:16757608,warmIntensity:1.85,warmPos:[.1,1.75,-1.2]}),o=Gs({brickHex:"#8d4838",mortarHex:"#462822",cornerHex:"#281412",warmSpots:[{u:.52,v:.45,r:.34,color:"#ffbd74",alpha:.34}]}),a=Gs({brickHex:"#9c523e",mortarHex:"#4d2c25",cornerHex:"#281412",warmSpots:[{u:.5,v:.52,r:.42,color:"#ffd088",alpha:.52}]});cn(i,{floorColor:7097413,woodFloorHex:"#7d5642",woodLineHex:"#59392a",leftWallMap:o,rightWallMap:a,seamColor:4924961,cornerAOColor:"#281412",trimColor:3876643}),i.add(Zs([.22,0,.58],1.22,["#9e5b42","#e8ccb0","#c7885a"])),i.add(Ho({pos:[-.82,1.58,-1.96],rotY:0,radius:.48,frameColor:2891806,vistaTheme:"dome_roofs"}),Ho({pos:[.82,1.58,-1.96],rotY:0,radius:.48,frameColor:2891806,vistaTheme:"dome_roofs"}),px([0,1.6,-1.95],0)),i.add(Ho({pos:[-1.96,1.58,.52],rotY:Math.PI/2,radius:.44,frameColor:2891806,vistaTheme:"dome_roofs"}));const l=new _t;l.position.set(-1.46,0,-1.42),he(l,.96,.92,.004,"circle",.78);const c=U(3814459,{roughness:.56,metalness:.25}),h=U(7227960,{roughness:.82});l.add(w(et(.8,.07,.74,.03),U(8155243,{roughness:.8}),{pos:[0,.035,0]}),w(et(.54,.74,.48,.09),c,{pos:[0,.44,0]}),w(new Q(.1,.1,.05,16),U(14332525,{metalness:.45}),{pos:[0,.83,0]}),w(new Q(.074,.074,.92,14),c,{pos:[0,1.3,0]}),w(new Wt(.08,12,12),c,{pos:[0,1.76,0]}),w(new Q(.074,.074,.54,14),c,{pos:[-.26,1.76,0],rot:[0,0,Math.PI/2]}),w(new Q(.05,.05,.32,10),h,{pos:[-.14,.12,.5],rot:[0,0,Math.PI/2]}),w(new Q(.05,.05,.32,10),h,{pos:[-.14,.12,.62],rot:[0,0,Math.PI/2]}));const u=jt(16748103,2.25);l.add(w(et(.28,.2,.06,.04),u,{pos:[.05,.42,.23],cast:!1}));const d=new Ys(16746811,.7,1.95);d.position.set(.1,.54,.55),d.userData.animate=B=>{d.intensity=.74+.23*Math.sin(B*4.3)+.14*Math.sin(B*9.7)},l.add(d),i.add(l);const f=bi([0,-.78,0],.19,16767379),g=new _t;g.position.set(-.55,3.03,-1.15),g.add(f,w(new Q(.009,.009,.78,6),U(9987649),{pos:[0,-.39,0],cast:!1})),g.userData.animate=B=>{g.rotation.z=.24*Math.sin(B*2.2),f.rotation.y=B*1.15},i.add(g);const x=new _t;x.position.set(-1.35,0,1.56),x.rotation.y=.78,he(x,.58,.58,.004,"circle",.6);const m=U(7689796);x.add(w(new Q(.022,.016,.9,10),m,{pos:[0,.44,.13],rot:[-.24,0,0]}),w(new Q(.022,.016,.9,10),m,{pos:[-.12,.44,-.09],rot:[.2,0,-.22]}),w(new Q(.022,.016,.9,10),m,{pos:[.12,.44,-.09],rot:[.2,0,.22]}),w(new Q(.075,.05,.76,16),U(14332002,{roughness:.3,metalness:.55}),{pos:[0,.95,0],rot:[0,0,Math.PI/2-.36]})),i.add(x);const p=new _t;p.position.set(.32,0,-1.28),he(p,3,.86,.004,"rect",.72),p.add(w(et(2.92,.72,.58,.05),U(4534311,{roughness:.72}),{pos:[0,.36,0]}),w(et(3,.065,.66,.028),U(9199685,{roughness:.56}),{pos:[0,.74,0]})),i.add(p),i.add(Ph([-.05,.775,-1.26],2959661));const M=new _t;M.position.set(1.42,.775,-1.26);const v=U(16052200,{roughness:.42});M.add(w(new Q(.035,.08,.18,14),v,{pos:[0,.09,0]}),w(et(.22,.02,.03,.01),v,{pos:[0,.17,0]}),w(new Q(.016,.016,.1,8),v,{pos:[-.09,.22,0]}),w(new Q(.016,.016,.12,8),v,{pos:[0,.24,0]}),w(new Q(.016,.016,.1,8),v,{pos:[.09,.22,0]}),w(new Wt(.018,8,8),jt(16765562,2.2),{pos:[-.09,.28,0],cast:!1}),w(new Wt(.018,8,8),jt(16765562,2.2),{pos:[0,.31,0],cast:!1}),w(new Wt(.018,8,8),jt(16765562,2.2),{pos:[.09,.28,0],cast:!1})),i.add(M),i.add(Or([-1.06,.775,-1.25],5));const _=Ye({sweaterColor:5204056,apronColor:14668742,pose:"standing",cupColor:14084838});_.root.position.set(.55,0,-1.76),Js(_,.64,1.02),i.add(_.root);const T=si([-.03,1.22,-1.2],5);i.add(T.group),i.add(oi([.22,0,.58],{radius:.48,height:.54,topColor:14267276,legColor:7227960})),i.add(Ve([.04,.57,.58],"latte",.115),Ve([.4,.57,.58],"latte",.115),Ve([.22,.57,.76],"buns",.105)),i.add(ze([-.44,0,.58],Math.PI/2-.08,12082776,7227960),ze([.88,0,.58],-Math.PI/2+.08,5927065,7227960),Si([.22,0,1.38],13204328,7227960));const A=hn({antonPos:[-.41,0,.58],antonRotY:1.48,dimaPos:[.85,0,.58],dimaRotY:-1.48,cupColor:16246484});i.add(A.group),i.add(Xn([1.76,0,1.56],{potColor:12742752,leafColor:5211225,scale:1.04}));const I=Ba([-.72,2.52,.36],1.1,.12),P=Ba([.85,2.52,.36],1.1,-.12),S=new _t;S.position.set(1.08,2.55,.62);const y=w(new Wt(.14,18,16),jt(16107668,.65),{pos:[0,0,0]}),D=w(new Ae(.23,.024,10,24),U(16245716),{pos:[0,0,0],rot:[1.2,.3,0]});S.add(y,D),e.add(I,P,S);const z=un({outsideRoomOnly:!0,count:95});return i.add(z.group),fn({scene:i,couple:A,snow:z,hearts:r,updateDetail:s,setTarget:n,extraUpdates:[B=>{T.update(B),t.warm.intensity=1.75+Math.sin(B*7)*.22,u.emissiveIntensity=1.9+Math.sin(B*6.5)*.35,_.rightArmGroup.rotation.x=Math.sin(B*2.2)*.28,D.rotation.z=B*.45}]})}function zt(i,t,e,n,s=.02){const r=w(et(...e,s),t.isMaterial?t:U(t),{pos:n});return i.add(r),r}function gx(){const{scene:i,setTarget:t,updateDetail:e,hearts:n}=dn("#354359",{skyColor:12571890,groundColor:2503236,warmColor:16754288,warmIntensity:1.65,warmPos:[.4,1.5,-.8]});cn(i,{floorColor:4543339,outdoor:!0}),i.add(w(et(3.4,.05,3.55,.24),U(11980774,{roughness:.16,metalness:.14}),{pos:[.45,.025,.38]}),w(et(.92,.05,4.35,.12),U(2504788,{roughness:.24}),{pos:[-1.74,.02,0]}));const s=U(14849960,{emissive:14253458,emissiveIntensity:.28,roughness:.2});for(const[p,M]of[[-.2,1.15],[.9,1.4],[1.2,.2],[.25,-.25]])i.add(w(new Q(.14,.14,.01,14),s,{pos:[p,.052,M],cast:!1}));const r=U(8148028);i.add(w(et(.08,.07,4.05,.025),r,{pos:[-1.3,.42,0]}));for(let p=-1.75;p<=1.75;p+=.87)i.add(w(et(.075,.44,.075,.02),r,{pos:[-1.3,.22,p]}));const o=U(14673650,{roughness:.55});i.add(w(et(.68,.48,.44,.04),U(8949659,{roughness:.78}),{pos:[-1.76,.24,-1.78]}),w(new Q(.04,.065,2.25,8),o,{pos:[-1.96,1.12,-1.78],rot:[0,0,-.1]}),w(new Q(.04,.065,2.25,8),o,{pos:[-1.58,1.12,-1.78],rot:[0,0,.1]}),w(et(.32,.06,.06,.02),o,{pos:[-1.77,1.7,-1.78]}),w(et(.92,.06,.08,.02),U(9347256),{pos:[-1.87,.48,-1.88]}));const a=U(13134395,{roughness:.72}),l=U(10768938,{roughness:.75}),c=new _t;c.position.set(.12,0,-1.64),c.scale.x=.89,c.add(w(et(.92,.68,.58,.04),l,{pos:[-1.1,.34,0]}),w(et(.92,.68,.58,.04),l,{pos:[1.1,.34,0]}),w(et(3.15,.34,.56,.04),l,{pos:[0,.84,0]}));for(let p=0;p<5;p++){const M=.72+p*.1;c.add(w(et(3.18,.045,.04,.01),a,{pos:[0,M,.295]}))}c.add(w(et(.86,.09,.04,.02),jt(16022162,1.85),{pos:[0,.72,.32],cast:!1})),i.add(c),zt(i,8929068,[1.78,1.67,.34],[1.28,.835,-2.13]),zt(i,16772577,[1.9,.09,.41],[1.28,1.71,-2.13]);for(let p=0;p<5;p++)zt(i,jt(16759650,.9),[.24,.4,.035],[.62+p*.33,1.36,-1.94]);for(const p of[-1.1,1.1])for(let M=0;M<7;M++)zt(c,a,[.1,.62,.04],[p+(M-3)*.126,.34,.3]);zt(c,16772063,[3.18,.055,.61],[0,1.14,0]);const h=new _t;h.position.set(-.86,.05,-.84),he(h,.86,.86,.004,"circle",.45),h.add(w(new Q(.38,.32,.32,8),a,{pos:[0,.16,0]}),w(new Q(.05,.07,1.48,10),U(5916218),{pos:[0,.9,0]}),w(new Q(.02,.03,.56,8),U(5916218),{pos:[.16,1.35,.06],rot:[.2,0,-.65]}),w(new Q(.02,.03,.52,8),U(5916218),{pos:[-.15,1.25,-.05],rot:[-.2,0,.62]}),bi([.28,1.48,.12],.11,16769162),bi([-.24,1.38,-.08],.1,16769162)),i.add(h);for(const[p,M,v]of[[-1.3,1.88,-1.1],[-1.3,1.82,1.4],[1.65,1.92,-1.55],[1.65,1.88,-1.2]])zt(i,r,[.046,M,.046],[p,M/2,v]);const u=ms([[-1.3,1.88,-1.1],[.05,1.62,-1.2],[1.65,1.92,-1.55]],16765572),d=ms([[-1.3,1.82,1.4],[.25,1.58,.35],[1.65,1.88,-1.2]],16765572);i.add(u.group,d.group);const f=hn({antonPos:[-.3,.05,0],dimaPos:[.3,.05,0],antonRotY:.22,dimaRotY:-.22,pose:"skating",outdoor:!0,cupColor:null});i.add(f.group);const g=Ye({sweaterColor:14847654,scarfColor:16248804,beanieColor:7768248,pose:"skating"});i.add(g.root);const x=(p,M,v)=>{const _=.5+.91*Math.cos(M)+.105*Math.sin(2*M),T=.41+.93*Math.sin(M)+.11*Math.cos(2*M),A=-.91*Math.sin(M)+.21*Math.cos(2*M),I=.93*Math.cos(M)-.22*Math.sin(2*M),P=v?.16*Math.sin(3*M):0,S=v?.25*Math.sin(M)**3:0;p.position.set(_+P,v?.05:0,T-S),p.rotation.y=Math.atan2(A+(v?.48*Math.cos(3*M):0),I-(v?.75*Math.sin(M)**2*Math.cos(M):0))},m=un({count:120,xRange:[-2.4,2.4],yRange:[.08,3.4],zRange:[-2.4,2.4]});return i.add(m.group),fn({scene:i,couple:f,snow:m,hearts:n,updateDetail:e,setTarget:t,extraUpdates:[p=>{u.update(p),d.update(p+1.2);const M=p*.68+.17*Math.sin(p*1.36);x(f.group,M,!1),f.midPos.set(f.group.position.x,1.18,f.group.position.z),Oa(g,p+1.4),x(g.root,M+Math.PI+.28*Math.cos(M),!0)}]})}function xx(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=dn("#593534",{warmColor:16752724,warmIntensity:1.9,warmPos:[.15,1.35,.45]});cn(i,{floorColor:4931396,outdoor:!0}),i.add(w(new Q(1.88,1.94,.04,36),U(14081256,{roughness:.9}),{pos:[.1,.02,.2]}));const o=U(16777215,{map:Gs({brickHex:"#9c4c3a",mortarHex:"#522c26",cornerHex:"#2f1916"}),roughness:.82}),a=jt(16765562,1.55),l=U(6122365,{roughness:.55}),c=U(15397114,{roughness:.88});for(let P=0;P<5;P++){const S=new _t,y=(P-2)*.24;S.position.set(-1.68+P*.86,0,-1.78+Math.abs(P-2)*.22),S.rotation.y=y,S.add(w(et(.86,1.92,.34,.06),o,{pos:[0,.96,0]}),w(et(.94,.24,.46,.04),l,{pos:[0,2.02,-.02],rot:[.22,0,0]}),w(et(.96,.06,.46,.02),c,{pos:[0,2.15,-.02],rot:[.22,0,0]}),w(et(.32,.52,.05,.03),a,{pos:[0,.62,.165],cast:!1}),w(et(.32,.46,.05,.03),a,{pos:[0,1.38,.165],cast:!1})),i.add(S)}for(const[P,S,y]of[[-1.12,-1.18,.38],[1.22,-1.1,-.38]]){const D=new _t;D.position.set(P,0,S),D.rotation.y=y,he(D,.78,.56,.004,"rect",.5),D.add(w(et(.68,.56,.42,.04),U(8936514),{pos:[0,.28,0]}),w(et(.56,.26,.04,.02),jt(16769178,1.45),{pos:[0,.68,.16],cast:!1}),w(et(.76,.1,.52,.03),c,{pos:[0,.92,0],rot:[.16,0,0]})),i.add(D)}const h=new _t;h.position.set(.08,.04,-.22),he(h,1.35,1.35,.004,"circle",.6),h.add(w(new Q(.64,.66,.06,26),c,{pos:[0,.03,0]}),w(new Ae(.62,.025,8,28),U(2895928),{pos:[0,.14,0],rot:[Math.PI/2,0,0]}),w(new yn(.54,1.05,18),U(3828301),{pos:[0,.68,0]}),w(new yn(.4,.85,18),U(4881758),{pos:[0,1.22,0]}),w(new yn(.24,.6,16),U(5934446),{pos:[0,1.65,0]}),bi([0,2.02,0],.14,16770206));const u=new Pa(new Wt(.037,8,6),new an,48),d=new Se,f=new ee;for(let P=0;P<u.count;P++){const S=Math.floor(P/16),y=P*Math.PI/8,D=[.49,.37,.225][S];d.position.set(D*Math.cos(y),[.29,.9,1.43][S]+.025*Math.cos(y*4),D*Math.sin(y)),d.updateMatrix(),u.setMatrixAt(P,d.matrix)}u.userData.animate=P=>{for(let S=0;S<u.count;S++){const y=.55+.45*Math.sin(S*Math.PI/4-3*P+Math.floor(S/16));u.setColorAt(S,f.setRGB(.45+y,.13+.85*y,.03+.4*y))}u.instanceColor.needsUpdate=!0},h.add(u),i.add(h);const g=[];for(let P=0;P<5;P++){const S=-1.6+P*.82,y=ms([[.08,1.85,-.22],[(S+.08)*.5,1.72,-.95],[S,1.98,-1.68]],16766338);i.add(y.group),g.push(y)}const x=new _t;x.position.set(.15,.04,1.08),he(x,1,1,.006,"circle",.65),x.add(w(new Ae(.36,.095,14,24),U(7169644,{roughness:.84}),{pos:[0,.1,0],rot:[Math.PI/2,0,0]}),w(new Q(.3,.3,.06,18),jt(16739125,1.45),{pos:[0,.07,0],cast:!1}));const m=w(new yn(.14,.38,12),jt(16751426,2.2),{pos:[0,.28,0],cast:!1}),p=w(new yn(.1,.28,12),jt(16769139,2.4),{pos:[.05,.24,-.04],cast:!1});x.add(m,p),i.add(x);const M=new Pa(new Wt(.019,6,4),jt(16758350,2),14),v=new Se;M.frustumCulled=!1,x.add(M),x.userData.animate=P=>{for(let S=0;S<M.count;S++){const y=(P*(.55+.08*(S%4))+S/M.count)%1;v.position.set(.1*Math.sin(7*y+S)+.26*y*y,.34+y,.1*Math.cos(S)),v.scale.setScalar(1-y),v.updateMatrix(),M.setMatrixAt(S,v.matrix)}M.instanceMatrix.needsUpdate=!0};const _=hn({antonPos:[-.46,.04,1.25],antonRotY:.82,dimaPos:[.76,.04,1.25],dimaRotY:-.82,pose:"standing",outdoor:!0,cupColor:13194581});i.add(_.group);const T=new _t;T.position.set(1.42,0,1.45),T.rotation.y=-.58;const A=U(2961462);T.add(w(new Q(.03,.03,1.55,8),A,{pos:[-.46,.78,0]}),w(new Q(.03,.03,1.55,8),A,{pos:[.46,.78,0]}),w(et(1.06,.34,.05,.02),A,{pos:[0,1.52,0]}),w(new Ae(.15,.018,8,22),jt(16771248,1.85),{pos:[0,1.52,.03],cast:!1}),bi([-1.25,2.08,-.45],.13,16770208),bi([1.35,2.04,-.4],.13,16770208)),e.add(T);const I=un({count:115,xRange:[-2.4,2.4],yRange:[.08,3.4],zRange:[-2.4,2.4]});return i.add(I.group),fn({scene:i,couple:_,snow:I,hearts:r,updateDetail:s,setTarget:n,extraUpdates:[P=>{for(const S of g)S.update(P);t.warm.intensity=1.9+Math.sin(P*8.5)*.3,m.scale.set(1+Math.sin(P*9)*.12,1+Math.cos(P*11)*.18,1),p.scale.set(1+Math.cos(P*10)*.14,1+Math.sin(P*12)*.2,1)}]})}function _x(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#5B4738",{warmColor:16762498,warmIntensity:1.8,warmPos:[.55,1.75,-.95]}),r=Vs({baseHex:"#8d7d67",mottleHex:"#6a5d4b",cornerHex:"#35281c",warmSpots:[{u:.48,v:.45,r:.34,color:"#ffe0a2",alpha:.28}]}),o=Zg({woodHex:"#9a6838",seamHex:"#59371a",cornerHex:"#352212",warmSpots:[{u:.26,v:.62,r:.26,color:"#ffdf9a",alpha:.45},{u:.72,v:.62,r:.26,color:"#ffdf9a",alpha:.45}]});cn(i,{floorColor:8088930,leftWallMap:r,rightWallMap:o,seamColor:5652012,cornerAOColor:"#34241a",trimColor:4535595});for(const g of[-.62,1.02])i.add(Xs({pos:[-1.96,1.54,g],rotY:0,width:1.08,height:1.44,frameColor:2500138,vistaTheme:"spb_street"}),w(et(.14,.54,.96,.02),U(11379864,{roughness:.7}),{pos:[-1.88,.34,g]}));for(const g of[-1.05,.28])i.add(w(new Wt(.12,16,14),jt(16773590,1.9),{pos:[g,1.78,-1.91],cast:!1}));const a=new _t;a.position.set(-.68,0,-1.68),he(a,1.95,.68,.004,"rect",.62),a.add(w(et(1.88,.36,.56,.04),U(8936498),{pos:[0,.18,0]}),w(et(1.84,.12,.52,.04),U(6253398,{roughness:.88}),{pos:[0,.41,.02]}),w(et(1.84,.38,.12,.04),U(6253398,{roughness:.88}),{pos:[0,.62,-.2]})),i.add(a),he(i,1.52,.78,.004,"rect",.65),i.add(w(et(1.42,.74,.6,.06),U(9198642,{roughness:.62}),{pos:[1.32,.37,-1.36]}),w(et(1.38,.05,.24,.02),U(10185534),{pos:[1.32,1.56,-1.88]}),w(et(1.38,.05,.24,.02),U(10185534),{pos:[1.32,1.94,-1.88]}),Ph([1,.74,-1.34],3091762),Ba([1.32,1.72,-1.42],1.18,0));for(let g=0;g<4;g++)i.add(w(new Q(.036,.038,.19,10),Tn(13932116,{opacity:.75}),{pos:[.85+g*.28,1.68,-1.88]}));const l=Ye({sweaterColor:4541766,apronColor:15458516,pose:"standing"});l.root.position.set(1.12,0,-1.82),Js(l,.58,.97,2),i.add(l.root);const c=si([1.02,1.18,-1.28],5);i.add(c.group);const h=new _t;h.position.set(.25,0,.56),he(h,1.28,1.28,.004,"circle",.72);const u=U(14668738,{roughness:.52});h.add(w(new Q(.54,.52,.06,32),u,{pos:[0,.55,0]})),h.add(w(new Q(.21,.22,.52,24),u,{pos:[0,.26,0]}));for(let g=0;g<12;g++){const x=g/12*Math.PI*2;h.add(w(new Q(.025,.025,.5,8),u,{pos:[Math.cos(x)*.21,.26,Math.sin(x)*.21]}))}h.add(w(new Q(.055,.048,.14,14),Tn(16777215,{opacity:.45}),{pos:[0,.65,0]}),w(new Wt(.085,10,10),U(15247514),{pos:[-.03,.78,.02],scale:[1,.8,1]}),w(new Wt(.075,10,10),U(7246956),{pos:[.04,.77,-.02],scale:[1,.85,1]})),i.add(h),i.add(Ve([.04,.58,.56],"latte",.11),w(new Q(.05,.022,.15,14),Tn(11024461,{opacity:.85}),{pos:[.46,.66,.56]})),i.add(ze([-.46,0,.56],Math.PI/2,13212770,2499624),ze([.96,0,.56],-Math.PI/2,13212770,2499624));const d=hn({antonPos:[-.43,0,.56],dimaPos:[.93,0,.56],cupColor:16050394});i.add(d.group),i.add($r([.25,2.38,.56],{shadeColor:15261392,glowColor:16770218}),Xn([1.76,0,1.54],{potColor:9071958,leafColor:5407320})),t.add(w(new Wt(.16,20,14,0,Math.PI*2,0,Math.PI*.52),Tn(14477034,{opacity:.42}),{pos:[1.56,.74,-1.28]}),qr([-1.98,1.98,.2],Math.PI/2,.44,.56,3880240,"coffee_print"));const f=un({outsideRoomOnly:!0,count:85});return i.add(f.group),fn({scene:i,couple:d,snow:f,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[g=>{c.update(g),l.rightArmGroup.rotation.x=Math.sin(g*2.4)*.32}]})}function vx(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#4B3B3A",{warmColor:16763524,warmIntensity:1.8});cn(i,{floorMap:jg({lightHex:"#dfd3c1",darkHex:"#35323a",cornerHex:"#22181a"}),leftWallColor:9209213,rightWallColor:10590607,seamColor:6445652,cornerAOColor:"#2c2220",trimColor:3552312,leftWarmSpots:[{u:.5,v:.65,r:.4,color:"#ffd996",alpha:.32}],rightWarmSpots:[{u:.45,v:.65,r:.4,color:"#ffd996",alpha:.36}]});const r=U(2961976,{roughness:.68}),o=[13198426,6062250,14657878,6196589,10187176,15456702];function a(H,q,G=1.65){const Y=new _t;Y.position.set(...H),Y.rotation.y=q,he(Y,G+.25,.55,.004,"rect",.6),Y.add(w(et(G,2.38,.3,.05),r,{pos:[0,1.19,0]}));for(let X=0;X<4;X++){const tt=.16+X*.51;zt(Y,r,[1.65,.043,.23],[0,tt,.21]),Y.add(Or([-.09,tt+.022,.2],12,o)),X!==1&&Y.add(Or([-.71,tt+.022,.2],9,o))}i.add(Y)}a([-1.82,0,-.25],Math.PI/2,1.68),i.add(w(et(.55,.09,2.25,.03),r,{pos:[-1.72,1.68,-.4]}),w(et(.045,2.05,.045,.015),r,{pos:[-1.42,.96,-.95],rot:[0,0,-.22]}),w(et(.045,2.05,.045,.015),r,{pos:[-1.42,.96,-.65],rot:[0,0,-.22]}));const l=new _t;l.position.set(-.78,0,-1.68),he(l,1.25,.65,.004,"rect",.65);const c=U(9122866),h=U(15382368,{metalness:.32});zt(l,c,[1.22,2.36,.09],[0,1.18,-.21]),zt(l,7815465,[.8,1.75,.04],[0,.88,-.14]),zt(l,jt(16765580,.84),[.62,1.28,.025],[0,1.06,-.108]),zt(l,h,[.78,.06,.45],[0,.035,.055]),zt(l,h,[.75,.04,.05],[0,.69,-.05]),zt(l,c,[1.25,.57,.52],[0,2.06,0]),zt(l,h,[.88,.08,.04],[0,1.84,.27]);const u=zt(l,jt(16763766,1),[.24,.12,.04],[0,2.07,.27]),d=H=>ds.smoothstep(Math.sin(1.16*H),-.46,.52);u.userData.animate=H=>{u.material.emissiveIntensity=.1+2*d(H)};for(const H of[-1,1]){zt(l,c,[.245,1.8,.48],[H*.495,.9,0]),zt(l,h,[.035,1.76,.04],[H*.39,.88,.256]);const q=zt(l,5514545,[.37,1.72,.048],[H*.187,.91,.185]);for(const G of[-.14,0,.14])zt(q,h,[.019,1.66,.018],[G,0,.026]);q.userData.animate=G=>{q.position.x=H*(.187+.18*d(G)),q.scale.x=1-.9*d(G)}}i.add(l),i.add(Xs({pos:[.85,1.54,-1.96],rotY:-Math.PI/2,width:1.75,height:1.42,frameColor:3552828,vistaTheme:"spb_street"}));const f=new _t;f.position.set(1.08,0,-.95),he(f,1.65,.78,.004,"rect",.65),f.add(w(et(1.52,.72,.56,.14),U(3100002,{roughness:.52}),{pos:[0,.36,0]}),w(et(1.58,.06,.62,.03),U(12356700,{roughness:.56}),{pos:[0,.74,0]}),Or([-.48,.77,.08],6,o)),i.add(f),i.add(Ve([1.48,.77,-.92],"buns",.12),w(new Wt(.16,18,12,0,Math.PI*2,0,Math.PI*.5),Tn(16777215,{opacity:.36}),{pos:[1.48,.77,-.92]}));const g=Ye({sweaterColor:4549462,apronColor:16050392,pose:"standing"});g.root.position.set(1.22,0,-1.48),i.add(g.root),i.add(wc([-.72,2.58,.64],.35),wc([1.38,2.58,-.4],.35)),i.add(oi([.2,0,.72],{radius:.48,height:.54,topColor:14268562,legColor:6046260})),i.add(Ve([.04,.57,.72],"latte",.11)),i.add(ze([-.46,0,.72],Math.PI/2,5140576,3879986),ze([.86,0,.72],-Math.PI/2,11031886,3879986));const x=hn({antonPos:[-.43,0,.72],dimaPos:[.83,0,.72],cupColor:16181980});i.add(x.group);const m=Ye({sweaterColor:11956836,pose:"standing"});m.root.position.set(-1.19,0,.18);const p=new _t;m.bodyGroup.add(p);const M=U(1663572),v=U(16772549);zt(p,M,[.046,.214,.018],[0,0,0],.008);const _=[-1,1].map(H=>{const q=new _t;q.position.x=H*.021,p.add(q),zt(q,M,[.147,.214,.01],[H*.0735,0,0],.004),zt(q,v,[.14,.202,.014],[H*.07,0,-.011],.004);const G=H<0?m.leftArm:m.rightArmGroup,[Y,X]=G.children;Y.visible=!1;const tt=w(new Q(.045,.047,1,12),Y.material),ut=w(new Q(.038,.045,1,12),Y.material),pt=w(new Wt(.045,12,10),Y.material);return G.add(tt,ut,pt),{side:H,cover:q,arm:G,upper:tt,lower:ut,joint:pt,hand:X,rest:X.position.clone()}}),T=new _t;p.add(T),zt(T,v,[.15,.193,.003],[.075,0,0],.001);const A=new L(0,1,0),I=new L,P=new L,S=new L,y=new L;function D(H,q,G){y.subVectors(G,q),H.scale.y=y.length(),H.position.lerpVectors(q,G,.5),H.quaternion.setFromUnitVectors(A,y.normalize())}const z=ds.smoothstep;p.userData.animate=H=>{const q=H%10,G=Math.min(q,10-q),Y=z(G,.2,1.05),X=z(G,1.1,2.05),tt=z(G,2.04,3.25),ut=z(G,2.85,3.8),pt=z(q,4.38,5.42),Nt=z(G,1.16,2.03);m.root.position.x=-1.19+.115*Nt,m.legs.forEach((Z,rt)=>{const gt=z(G,1.16+rt*.43,1.6+rt*.43);Z.rotation.x=(gt-Nt)*.33,Z.position.y=.38+.032*Math.sin(Math.PI*gt)}),m.root.rotation.y=-Math.PI/2+1.85*tt,m.headGroup.rotation.x=.12+.39*tt,m.headGroup.rotation.y=.08*Math.sin(H*2.5)*tt,p.position.set(0,.799-.22*z(G,1.96,2.86)+.016*z(G,1.1,1.4),.439-.081*X-.086*z(G,2.55,3.18)),p.rotation.x=.93*ut;const Jt=Math.PI/2-1.31*ut;T.visible=ut>.98,T.position.z=-.022,T.rotation.y=Jt+pt*(Math.PI-2*Jt);for(const{side:Z,cover:rt,arm:gt,upper:lt,lower:Lt,joint:Ht,hand:wt,rest:Qt}of _)rt.rotation.y=Z*Jt,P.set(Z*.122,-.066,.032).applyQuaternion(rt.quaternion).add(rt.position).applyQuaternion(p.quaternion).add(p.position).sub(gt.position),wt.position.lerpVectors(Qt,P,Y),y.copy(wt.position).normalize(),S.set(Z*.48,-1,-.2),S.addScaledVector(y,-S.dot(y)).normalize(),Ht.position.copy(wt.position).multiplyScalar(.5).addScaledVector(S,Math.sqrt(Math.max(0,.18**2-wt.position.lengthSq()/4))),D(lt,I,Ht.position),D(Lt,Ht.position,wt.position)},i.add(m.root),t.add(w(et(.26,.04,.19,.012),U(16116184),{pos:[.22,.6,.7],rot:[0,.25,0]}),w(et(.22,.036,.16,.012),U(3890296),{pos:[.29,.59,.56],rot:[0,-.3,0]}),Xn([1.72,0,1.56],{potColor:12087384,scale:.9}));const B=un({outsideRoomOnly:!0,count:85});return i.add(B.group),fn({scene:i,couple:x,snow:B,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[H=>{g.headGroup.rotation.y=Math.sin(H*1.2)*.2}]})}function Mx(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#5F453B",{warmColor:16764024,warmIntensity:1.8,warmPos:[0,1.85,.15]}),r=Gs({brickHex:"#9c5242",mortarHex:"#5a3832",cornerHex:"#2f1c18",warmSpots:[{u:.45,v:.5,r:.35,color:"#ffcf88",alpha:.3}]});cn(i,{floorColor:6445652,leftWallMap:r,rightWallColor:12759194,seamColor:7362634,cornerAOColor:"#362720",trimColor:4538686,wallHeight:3.1});const o=jt(16769436,1.25);for(const T of[-1.05,.12,1.25])i.add(w(et(.06,.68,.46,.025),o,{pos:[-1.96,.96,T],cast:!1}),w(et(.06,.62,.46,.025),o,{pos:[-1.96,2.02,T],cast:!1}));for(const T of[-1.1,.15,1.35])i.add(w(et(.46,.72,.06,.025),o,{pos:[T,.65,-1.96],cast:!1}),w(et(.46,.64,.06,.025),o,{pos:[T,2.02,-1.96],cast:!1}));const a=U(3290168,{roughness:.55,metalness:.35}),l=U(9069638);i.add(w(et(3.45,.08,.66,.02),l,{pos:[.35,1.38,-1.66]}),w(et(3.45,.04,.04,.01),a,{pos:[.35,1.72,-1.35]}));for(let T=-1.25;T<=1.95;T+=.35)i.add(w(new Q(.02,.02,.35,8),a,{pos:[T,1.56,-1.35]}));for(const T of[-1.2,.35,1.9])i.add(w(new Q(.036,.036,1.38,10),a,{pos:[T,.69,-1.36]}));const c=new _t;i.add(c),c.userData.animate=T=>c.children.forEach((A,I)=>{A.rotation.x=Math.PI+.72*Math.sin(T*3.6-I*.65)});const h=[13917002,15252818,5669542,6066024,15044710];for(let T=0;T<8;T++)c.add(w(new yn(.085,.22,3),U(h[T%h.length]),{pos:[-.85+T*.36,1.62,-1.32],rot:[Math.PI,0,0]}));const u=new _t;u.position.set(-1.35,0,-1.25),u.add(w(new Q(.05,.05,1.55,10),a,{pos:[0,.78,0]}));for(let T=0;T<8;T++){const A=T*.65;u.add(w(et(.36,.045,.16,.015),l,{pos:[Math.cos(A)*.2,.16+T*.17,Math.sin(A)*.2],rot:[0,-A,0]}))}i.add(u);const d=new _t;d.position.set(-1.12,0,.85),he(d,1.4,1.4,.004,"circle",.5),d.add(w(new Q(.035,.04,1.72,10),U(8149056),{pos:[0,.86,0]}),w(new yn(.88,.34,14),U(14075048,{roughness:.78}),{pos:[0,1.72,0],rot:[.06,0,-.08]})),i.add(d),i.add(w(et(.88,.42,.46,.04),l,{pos:[-.95,.21,.65]}));const f=ms([[-1.94,2.48,-.5],[0,2.15,-.8],[1.94,2.48,-1.6]],16766340),g=ms([[-1.94,2.45,1.1],[.1,2.12,.35],[1.9,2.45,-.25]],16766340),x=w(new Wt(.14,18,14),U(14410474,{roughness:.14,metalness:.88}),{pos:[-.55,2.22,-.45]}),m=new Pa(new ii(.05,10),new an({color:16768417,transparent:!0,opacity:.56,depthWrite:!1}),16),p=new Se;m.frustumCulled=!1,m.userData.animate=T=>{for(let A=0;A<m.count;A++){const I=1.35*T+A*2.4;p.position.set(.23+Math.cos(I)*1.66,1.77+.87*Math.sin(I+A),-1.94),p.scale.set(1.45,.65,1),p.rotation.z=I,p.updateMatrix(),m.setMatrixAt(A,p.matrix)}m.instanceMatrix.needsUpdate=!0},i.add(m),i.add(f.group,g.group,x,bi([.55,2.28,-.45],.13,16770208));const M=hn({antonPos:[-.15,0,.55],antonRotY:.72,dimaPos:[.68,0,.68],dimaRotY:-.72,pose:"standing",outdoor:!0,cupColor:16770244});i.add(M.group);const v=Ye({sweaterColor:8282002,scarfColor:15911033,beanieColor:13923934,pose:"standing"});i.add(v.root),t.add(Xn([1.68,0,1.48],{potColor:8022620,leafColor:5209432}),Ve([-.95,.42,.65],"latte",.1));const _=un({count:105,xRange:[-2.1,2.1],yRange:[.08,3.3],zRange:[-2.1,2.1]});return i.add(_.group),fn({scene:i,couple:M,snow:_,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[(T,A)=>{f.update(T),g.update(T+1.4),x.rotation.y+=A*.9,v.root.position.set(.3+Math.sin(T*.45)*.65,0,-.45+Math.cos(T*.45)*.3),v.root.rotation.y=Math.atan2(.65*Math.cos(T*.45),-.3*Math.sin(T*.45));const I=.31*Math.sin(T*5);v.legs[0].rotation.x=v.rightArmGroup.rotation.x=I,v.legs[1].rotation.x=v.leftArm.rotation.x=-I}]})}function yx(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#3B4D45",{warmColor:16765586,warmIntensity:1.75}),r=Vs({baseHex:"#baae9c",mottleHex:"#948878",cornerHex:"#3c4038",warmSpots:[{u:.45,v:.55,r:.38,color:"#ffe0aa",alpha:.28}]}),o=Vs({baseHex:"#c8bcac",mottleHex:"#a39787",cornerHex:"#3c4038",warmSpots:[{u:.65,v:.55,r:.38,color:"#ffe0aa",alpha:.34}]});cn(i,{floorColor:9275006,leftWallMap:r,rightWallMap:o,seamColor:7498594,cornerAOColor:"#353a34",trimColor:3885120}),i.add(Zs([.28,0,.55],1.18,["#4e7865","#e4d8c8","#7ba692"])),i.add(Xs({pos:[-1.96,1.48,-.42],rotY:0,width:1.05,height:1.38,frameColor:2500910,vistaTheme:"stained_glass",arched:!0}),Xs({pos:[-1.96,1.48,.98],rotY:0,width:1.05,height:1.38,frameColor:2500910,vistaTheme:"stained_glass",arched:!0}),$r([-1.36,2.25,-.42],{shadeColor:15722976,glowColor:16770218,cordLen:.45}),$r([-1.36,2.25,.98],{shadeColor:15722976,glowColor:16770218,cordLen:.45})),he(i,1.75,.85,.004,"rect",.55),i.add(w(et(.75,1.95,.14,.04),U(4862262,{roughness:.85}),{pos:[1.45,.98,-1.92]}),w(et(.95,.68,.58,.06),U(8217938),{pos:[.45,.34,-1.55]})),i.add(w(et(.66,1.81,.03,.01),jt(16759144,.52),{pos:[1.45,.94,-1.83]}));for(const f of[-1,1]){const g=new _t;g.position.set(1.45+f*.34,1.86,-1.79);for(let x=0;x<5;x++)g.add(w(et(.085,1.73,.068,.03),U(x%2?9649464:12080712),{pos:[-f*(x+.5)*.066,-.86,0]}));g.userData.animate=x=>{const m=(1+Math.sin(1.7*x+f*.24))/2;g.rotation.x=-.16*m,g.scale.x=.96-.47*m},i.add(g)}const a=[15235996,15902822,16113008,10194656,14179670];for(let f=0;f<4;f++){const g=.05+f*.25;i.add(w(new Q(.095,.075,.19,14),U(4875864),{pos:[g,.78,-1.52]}));for(let x=0;x<2;x++)i.add(w(new Wt(.065,10,10),U(a[(f+x)%a.length]),{pos:[g+(x-.5)*.04,.94+x*.03,-1.52]}))}zt(i,3691339,[.65,.51,.92],[-1.48,.255,-1.31],.07),zt(i,14926496,[.7,.055,.98],[-1.48,.537,-1.31]);for(let f=0;f<3;f++)i.add(w(new Q(.166,.166,.068,24),U(f===1?11827269:14790247),{pos:[-1.37,.6+f*.071,-1.22]}));const l=Ye({sweaterColor:16051940,apronColor:4547413,pose:"standing"});l.root.position.set(-.84,0,-1.34),l.root.rotation.y=-1.34,l.leftArm.rotation.x=-1.12,i.add(l.root);const c=si([-1.37,.79,-1.22],6);i.add(c.group),i.add(w(et(1.55,.84,.24,.05),U(5385001,{roughness:.68}),{pos:[.28,.42,-.22]})),i.add(oi([.28,0,.58],{radius:.48,topColor:15130322,legColor:3880242,woodTex:!1})),i.add(w(new Q(.052,.052,.23,14),U(12863042),{pos:[.28,.69,.52]}),w(new Q(.042,.052,.055,12),U(14661736),{pos:[.28,.83,.52]}),w(new Q(.13,.13,.075,16),U(13608552),{pos:[.15,.61,.68]})),i.add(ze([-.38,0,.58],Math.PI/2,14054472,3879986),ze([.94,0,.58],-Math.PI/2,14054472,3879986));const h=hn({antonPos:[-.35,0,.58],dimaPos:[.91,0,.58],cupColor:16050392});i.add(h.group),i.add(Xn([1.72,0,1.48],{potColor:12742232,leafColor:5013082,scale:1.04}),Xn([1.72,0,-1.12],{potColor:6061164,scale:.85}));const u=new _t;u.position.set(.35,2.52,-.05),u.add(w(new Ae(.85,.032,10,36),jt(16774368,1.5),{rot:[Math.PI/2,0,0],scale:[1.35,.72,1]})),t.add(u);const d=un({outsideRoomOnly:!0,count:90});return i.add(d.group),fn({scene:i,couple:h,snow:d,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[f=>{c.update(f),l.rightArmGroup.rotation.x=-1.12+Math.sin(f*2.8)*.23,l.headGroup.rotation.y=Math.sin(f*1.6)*.36}]})}function za(i,t,e,n,s,r,o){zt(i,o,[s,.055,.25],[t,e,n]);const a=[3764323,11818044,15189378,5792375];for(let l=0;l<r;l++){const c=t+(l-(r-1)/2)*(s-.12)/r,h=.16+l%3*.038,u=U(a[l%a.length]);i.add(w(new Q(.046,.054,h,12),u,{pos:[c,e+.028+h/2,n]}),w(new Q(.021,.024,.078,10),u,{pos:[c,e+h+.062,n]})),zt(i,16772030,[.066,.075,.012],[c,e+.11,n+.047],.004)}}function Sx(){const i=document.createElement("canvas");i.width=768,i.height=320;const t=i.getContext("2d");t.fillStyle="#f7ebcc",t.fillRect(0,0,768,320),t.fillStyle="#dd7541",t.beginPath(),t.arc(538,90,49,0,Math.PI*2),t.fill(),["#cdcab2","#a5b1a0","#68877b","#365a55"].forEach((n,s)=>{t.fillStyle=n,t.beginPath(),t.moveTo(0,320);for(let r=0;r<=768;r+=3){const o=105+50*s+48*Math.sin(.014*r+s*2)+16*Math.cos(r*.044+s)+4*Math.sin(r*.29);t.lineTo(r,o)}t.lineTo(768,320),t.fill()});const e=new Jr(i);return e.colorSpace=Fe,U(16777215,{map:e})}function bx(){const{scene:i,setTarget:t,updateDetail:e,hearts:n}=dn("#474B3C",{warmColor:16765572,warmIntensity:1.75}),s=Vs({baseHex:"#b8b6ad",mottleHex:"#8d8c83",cornerHex:"#424438",warmSpots:[{u:.5,v:.65,r:.42,color:"#ffeaac",alpha:.25}]});cn(i,{floorColor:8289908,leftWallMap:s,rightWallMap:s,seamColor:6447704,cornerAOColor:"#3a3d32",trimColor:4935234});const r=U(16777215,{map:Qg(),roughness:.65}),o=new _t;o.position.set(-1.58,0,-1.48),o.add(w(et(.32,2.38,.32,.02),r,{pos:[-.22,1.19,0]}),w(new Q(.18,.18,.46,16),U(9210500),{pos:[.16,.23,.14]}),w(new Q(.14,.16,1.18,18),U(10467389,{roughness:.32}),{pos:[.16,1.05,.14]})),i.add(o);const a=U(12026449);zt(i,a,[.08,1.32,2.58],[-1.93,1.74,.36]);const l=w(new ln(2.47,1.21),Sx(),{pos:[-1.884,1.74,.36],rot:[0,Math.PI/2,0]});i.add(l),zt(i,8541747,[.5,.34,2.54],[-1.69,.17,.36]),zt(i,15055991,[.51,.11,2.54],[-1.69,.395,.36],.05);for(let M=0;M<9;M++)zt(i,13736021,[.15,.49,.27],[-1.88,.69,-.76+M*.28],.05);zt(i,jt(16766102,.95),[.12,.035,2.57],[-1.81,2.44,.36]),zt(i,4678732,[2.2,.51,.46],[.55,.255,-.86],.045),zt(i,15123607,[2.3,.067,.57],[.55,.54,-.86]);for(let M=0;M<18;M++)zt(i,10332510,[.052,.44,.04],[-.47+M*.12,.27,-.62]);za(i,.56,1.38,-1.83,2.33,10,a),za(i,.56,1.98,-1.83,2.33,8,a),zt(i,jt(16768915,1.15),[2.29,.034,.055],[.56,1.93,-1.75]);for(const M of[-.66,1.79])zt(i,r,[.12,2.42,.18],[M,1.21,-1.84]);for(const M of[-.24,1.31])i.add(Ve([M,.58,-.84],"buns",.145)),i.add(w(new Wt(.185,20,10,0,Math.PI*2,0,Math.PI/2),Tn(16773071,{opacity:.24}),{pos:[M,.59,-.84]}));const c=Ye({sweaterColor:3883068,apronColor:14670024,pose:"standing"});c.root.position.set(.04,0,-1.51),Js(c,1.05,.86),i.add(c.root,Xn([1.93,0,-.7],{potColor:12346939,scale:1.18})),i.add(Si([-.76,0,1.24],7961706,5262145),Si([-.04,0,-.16],7961706,5262145));const h=new _t;h.position.set(-.62,0,.42),he(h,1.25,1.25,.004,"circle",.6),h.add(w(new Q(.56,.54,.08,32),U(13620340,{roughness:.24}),{pos:[0,.54,0]}),w(new Q(.18,.22,.52,20),U(10131600),{pos:[0,.26,0]}),w(new Q(.18,.16,.14,18),U(12434354),{pos:[0,.64,0]}),w(new Q(.022,.03,.92,8),U(7230530),{pos:[0,1.1,0]}));for(let M=0;M<6;M++){const v=M/6*Math.PI*2;h.add(w(new Wt(.14,12,10),U(4617288),{pos:[Math.cos(v)*.14,1.32+M%2*.16,Math.sin(v)*.14],scale:[1.2,.4,.8]}))}i.add(h);const u=tx("ТОМ ЯМ • SANUK & SABAI • CHANG • "),d=new _t;d.position.set(-.62,2.26,.42),d.add(w(new Q(.72,.72,.21,42,1,!0),new an({map:u,side:Vn}),{cast:!1}),w(new Q(.712,.712,.21,42,1,!0),new an({color:1709852,side:Oe}),{cast:!1}),w(new Ae(.7,.022,8,36),jt(16772280,1.9),{pos:[0,-.07,0],rot:[Math.PI/2,0,0],cast:!1}));for(const M of[-.63,.63])zt(d,4341042,[.014,.72,.014],[M,.46,.33]);i.add(d);const f=new Ys(16750922,.7,2.35);d.add(f),d.userData.animate=M=>{f.position.set(.65*Math.sin(M*1.13),-.22,.65*Math.cos(M*1.13))};for(const M of[-.9,1.24])zt(i,5197122,[.065,.12,.54],[M,2.72,-1.73]);i.add(oi([.92,0,.85],{radius:.48,topColor:14071954,legColor:7362626})),i.add(Ve([.75,.59,.85],"tomyum",.135),Ve([1.09,.59,.85],"tomyum",.135),w(new Q(.042,.036,.11,14),Tn(9065164,{opacity:.88}),{pos:[.92,.63,1.02]}));const g=si([.75,.72,.85],4),x=si([1.09,.72,.85],4);i.add(g.group,x.group),i.add(ze([.28,0,.85],Math.PI/2,12101784,3882042),ze([1.56,0,.85],-Math.PI/2,12101784,3882042));const m=hn({antonPos:[.31,0,.85],dimaPos:[1.53,0,.85],cupColor:16771281});i.add(m.group),i.add(w(new Q(.11,.11,3.7,16),U(12107976,{metalness:.55,roughness:.35}),{pos:[-.15,2.72,-1.35],rot:[0,0,Math.PI/2]}));const p=un({outsideRoomOnly:!0,count:85});return i.add(p.group),fn({scene:i,couple:m,snow:p,hearts:n,updateDetail:e,setTarget:t,extraUpdates:[(M,v)=>{g.update(M),x.update(M+.5),u.offset.x=M*.18%1}]})}function wx(){const{scene:i,setTarget:t,updateDetail:e,hearts:n}=dn("#3A3646",{warmColor:16752776,warmIntensity:1.75,warmPos:[.4,1.85,-1.2]}),s=Kg({baseHex:"#2c2934",inkHex:"#f0ece4",cornerHex:"#15131a",warmSpots:[{u:.5,v:.48,r:.36,color:"#ff9c82",alpha:.25}]}),r=Vs({baseHex:"#5b5864",mottleHex:"#43404c",cornerHex:"#1d1b24",warmSpots:[{u:.52,v:.62,r:.38,color:"#ff9c82",alpha:.48}]});cn(i,{floorColor:6051940,leftWallMap:s,rightWallMap:r,seamColor:3091510,cornerAOColor:"#1a1820",trimColor:2499628}),i.add(Zs([.25,0,.62],1.15,["#4c485a","#c9c2ce","#7c768e"])),Ch(i,[.45,1.92,-1.96],0,1.65,"#ff8f7a",.68);const o=jt(16742536,2.15),a=jt(16764792,1.9);for(let x=0;x<3;x++){const m=new ps(Array.from({length:9},(M,v)=>new L(.29+x*.16+.033*Math.sin(v*.8),2.17+v*.048,-1.92))),p=w(new Ci(m,16,.021,6,!1),new an({color:16760212}),{cast:!1});p.userData.animate=M=>{const v=.5+.5*Math.sin(M*3.4-1.65*x);p.material.color.setRGB(.32+v,.04+.65*v,.06+.56*v)},i.add(p)}i.add(w(new Wt(.34,24,16,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o,{pos:[.45,2.04,-1.91],scale:[1,.85,.2],cast:!1}),w(et(.76,.05,.04,.02),a,{pos:[.45,2.07,-1.9],cast:!1}),qr([1.65,1.85,-1.98],0,.48,.64,2499628,"ramen_brush"));const l=U(2696755),c=U(12883044);zt(i,5788768,[2.84,.54,.53],[.18,.27,-.87],.045),zt(i,c,[2.94,.07,.61],[.18,.575,-.87]),zt(i,jt(16755812,.85),[2.72,.028,.04],[.18,.51,-.587]);for(let x=0;x<14;x++)zt(i,7620147,[.08,.42,.045],[-1.12+x*.2,.23,-.588]);za(i,.39,1.18,-1.83,2.56,10,l),zt(i,l,[.09,.09,2.76],[-1.47,2.78,.28]);for(const x of[-.91,1.32])zt(i,l,[.53,.065,.065],[-1.73,2.78,x]);for(let x=0;x<3;x++){const m=new _t;m.position.set(-1.47,2.76,-.75+x*1.01),zt(m,l,[.021,.34,.021],[0,-.17,0]),m.add(w(new Wt(.17,18,12),jt(x===1?16768924:15812904,.95),{pos:[0,-.55,0],scale:[1,1.48,1]}));for(const p of[-.31,-.79])m.add(w(new Q(.092,.092,.056,12),l,{pos:[0,p,0]}));m.userData.animate=p=>{m.rotation.x=Math.sin(2.4*p+x)*.12},i.add(m)}for(const x of[-.9,1.26]){for(let m=0;m<4;m++)i.add(w(new Q(.133,.084,.068,18),U(m%2?16244157:3361634),{pos:[x,.645+m*.046,-.89]}));i.add(Si([x,0,-.27],11747634,2367785))}const h=Ye({sweaterColor:3027260,apronColor:15459544,pose:"standing"});h.root.position.set(.53,0,-1.52),Js(h,-.84,1.14),i.add(h.root),i.add(w(new Q(.18,.16,.18,24),U(8884378,{metalness:.36}),{pos:[.08,.7,-.93]}));for(const x of[-1,1])zt(i,l,[.1,.044,.055],[.08+x*.2,.75,-.93]);const u=si([.08,.79,-.93],6);i.add(u.group),i.add(oi([.25,0,.62],{radius:.5,topColor:12883044,legColor:3881284})),i.add(Ve([.04,.59,.62],"ramen",.145),Ve([.46,.59,.62],"ramen",.145));const d=si([.25,.72,.62],5);i.add(d.group),i.add(Si([-.42,0,.62],4539472,2894642),Si([.92,0,.62],12084842,2894642));const f=hn({antonPos:[-.42,0,.62],dimaPos:[.92,0,.62],cupColor:3816520});i.add(f.group);for(const x of[.04,.46]){i.add(w(new Wt(.04,12,8),U(16773070),{pos:[x+.067,.682,.57],scale:[1,.43,1.25]}),w(new Wt(.022,10,8),U(16752422),{pos:[x+.067,.698,.57],scale:[1,.5,1]}));for(const m of[-.018,.018])zt(i,c,[.014,.014,.37],[x+m,.689,.62],.005).rotation.y=.32}const g=un({outsideRoomOnly:!0,count:90});return i.add(g.group),fn({scene:i,couple:f,snow:g,hearts:n,updateDetail:e,setTarget:t,extraUpdates:[x=>{u.update(x),d.update(x+.7),o.emissiveIntensity=1.9+Math.sin(x*3.1)*.35,h.rightArmGroup.rotation.x=-1.08+Math.sin(x*2.7)*.24}]})}function Ex(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=dn("#523035",{warmColor:16751964,warmIntensity:1.85,warmPos:[-.85,1.45,-.85]}),o=Gs({brickHex:"#5c2d34",mortarHex:"#2f161a",cornerHex:"#220f12",warmSpots:[{u:.62,v:.55,r:.38,color:"#ffbd78",alpha:.38}]});cn(i,{floorColor:8155496,leftWallMap:o,rightWallMap:o,seamColor:3873824,cornerAOColor:"#220f12",trimColor:4533288});const a=U(8156524,{roughness:.88}),l=new _t;l.position.set(-.62,0,-.45),he(l,.65,.65,.004,"rect",.6),l.add(w(et(.36,2.65,.36,.03),a,{pos:[0,1.32,0]}));for(let _=-1;_<=1;_++)l.add(w(new Wt(.025,8,8),U(16052200),{pos:[_*.085,1.28,.19]}));i.add(l),i.add(w(et(1.44,.24,.28,.02),a,{pos:[-1.28,2.52,-.45]}),w(et(.26,.24,1.62,.02),a,{pos:[-.62,2.52,-1.2]}));const c=U(16777215,{map:Sc("#4e7c58","#f4ede2"),roughness:.82});i.add(w(et(1.55,.72,.56,.06),U(2892838),{pos:[-1.18,.36,-1.48]}),w(et(.68,.42,.04,.01),c,{pos:[-.78,.34,-1.19]}),w(et(.58,.28,.04,.01),c,{pos:[-.88,1.68,-1.62]}));const h=U(13909302,{roughness:.38});for(const[_,T]of[[-.8,.78],[-.68,.78],[-.56,.78],[-.74,.89],[-.62,.89],[-.68,1]])i.add(w(new Q(.045,.045,.11,12),h,{pos:[_,T,-1.32]}));const u=new _t;u.position.set(1.38,0,-1.42),he(u,1.15,1.15,.004,"circle",.68),u.add(w(et(.95,.68,.82,.08),U(7230540),{pos:[0,.34,0]}),w(new Wt(.44,22,14,0,Math.PI*2,0,Math.PI*.52),U(12878446),{pos:[0,.68,0]}),w(new Q(.09,.1,1,12),U(4932164),{pos:[0,1.38,-.05]}));const d=w(et(.65,.39,.14,.07),U(3349272),{pos:[0,.76,.392]});u.add(d);const f=new Ys(16741671,.6,2.35);f.position.set(0,.82,.67),u.add(f);for(let _=0;_<5;_++){const T=w(new yn(.08,.22,12),jt(_%2?16757293:16733208,1.75),{cast:!1});T.geometry.translate(0,.11,0),T.position.set((_-2)*.105,.61,.47+_%2*.035),T.userData.animate=A=>{T.scale.y=.92+.33*Math.sin(A*6+_*2)+.2*Math.sin(A*11+_),T.rotation.z=.23*Math.cos(A*5+_)},u.add(T)}i.add(u);const g=new _t;g.position.set(.28,1.52,-1.98),g.add(w(et(1.18,.64,.05,.02),U(13935702,{roughness:.32,metalness:.55}),{pos:[0,0,0]}),w(et(1.06,.52,.03,.01),U(13349522,{roughness:.14,metalness:.72}),{pos:[0,0,.015],cast:!1})),i.add(g);const x=Ye({sweaterColor:2895412,apronColor:16050392,pose:"standing"});x.root.position.set(-1.12,0,-1.82),i.add(x.root);const m=U(16777215,{map:Sc("#c8443a","#f7efe4"),roughness:.8});i.add(oi([.28,0,.78],{radius:.52,topColor:12750695,legColor:3879472})),i.add(w(new Q(.55,.58,.16,28),m,{pos:[.28,.51,.78]})),i.add(Ve([.28,.6,.78],"pizza",.24)),i.add(w(new Q(.24,.22,.62,18),U(10185538,{roughness:.68}),{pos:[.35,.31,-.28]}),w(new Ae(.23,.015,8,20),U(3815484),{pos:[.35,.48,-.28],rot:[Math.PI/2,0,0]}),w(new Ae(.23,.015,8,20),U(3815484),{pos:[.35,.14,-.28],rot:[Math.PI/2,0,0]})),i.add(ze([-.42,0,.78],Math.PI/2,9259070,3879472),ze([.98,0,.78],-Math.PI/2,5401436,3879472));const p=hn({antonPos:[-.39,0,.78],dimaPos:[.95,0,.78],cupColor:16037462});i.add(p.group);const M=ms([[-1.9,2.35,1.1],[.1,2.15,.3],[1.9,2.35,-1.3]],16766340);e.add(M.group,Xn([1.72,0,1.55],{potColor:8144444,scale:.9}));const v=un({outsideRoomOnly:!0,count:90});return i.add(v.group),fn({scene:i,couple:p,snow:v,hearts:r,updateDetail:s,setTarget:n,extraUpdates:[_=>{M.update(_),t.warm.intensity=1.85+Math.sin(_*7.8)*.28,f.intensity=.68+.18*Math.sin(_*7)+.12*Math.sin(_*12),x.rightArmGroup.rotation.x=Math.sin(_*2)*.3}]})}function Tx(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=dn("#47413D",{warmColor:16762998,warmIntensity:1.85,warmPos:[.35,1.55,-1]}),o=Yg({upperHex:"#635f5b",tileHex:"#e7e0d4",groutHex:"#bfb6a8",splitV:.68,cornerHex:"#332f2b",warmSpots:[{u:.48,v:.54,r:.44,color:"#ffcf7d",alpha:.45}]});cn(i,{floorColor:7565162,leftWallMap:o,rightWallMap:o,seamColor:12367272,cornerAOColor:"#36312c",trimColor:3881013}),i.add(Zs([.2,0,.56],1.15,["#6b7562","#ddd4c4","#9aa48e"])),i.add(Xs({pos:[-1.96,1.5,.65],width:1.25,height:1.4,frameColor:2894638,vistaTheme:"spb_street"})),he(i,2.75,.62,.004,"rect",.65).position.set(.22,.004,-1.04);const a=U(12094296,{roughness:.58});i.add(w(et(2.65,.68,.42,.04),U(5917755,{roughness:.55,metalness:.28}),{pos:[.22,.34,-1.04]}),w(et(2.75,.08,.49,.03),U(10910802,{roughness:.52}),{pos:[.22,.71,-1.04]}),w(et(2.26,.42,.02,.005),jt(16765050,.72),{pos:[.22,1.38,-1.96],cast:!1}));for(const v of[1.14,1.4,1.66])i.add(w(et(2.38,.032,.2,.01),a,{pos:[.22,v,-1.87]}));for(const v of[-.95,-.36,.22,.8,1.39])i.add(w(et(.032,.54,.2,.01),a,{pos:[v,1.4,-1.87]}));const l=[13929284,6063462,13198418,15252838,8033907,12079690];[-.78,-.53,-.2,.06,.38,.64,.96,1.22].forEach((v,_)=>{i.add(w(new Q(.04,.042,.21,10),jt(l[_%l.length],.55),{pos:[v,1.26,-1.84]}))}),[-.65,-.07,.51].forEach((v,_)=>{i.add(w(new Q(.038,.04,.19,10),jt(l[(_+2)%l.length],.55),{pos:[v,1.51,-1.84]}))});const h=U(16052200,{roughness:.55});i.add(w(et(.12,.045,.12,.01),a,{pos:[1.12,1.44,-1.84]}),w(new Q(.048,.07,.085,12),h,{pos:[1.12,1.5,-1.84]}),w(new Wt(.052,12,10),h,{pos:[1.12,1.57,-1.84]}));for(let v=0;v<4;v++)i.add(Si([-.68+v*.58,0,-.54],2763054,2236452));const u=Ye({sweaterColor:3883068,apronColor:15459544,pose:"standing"});u.root.position.set(.28,0,-1.72),Js(u,.85,.91),u.root.name="Hroniki bartender";const d=w(new Q(.053,.04,.21,14),U(14476526,{metalness:.4,roughness:.25}),{pos:[.018,-.185,.18]});u.rightArmGroup.add(d),i.add(u.root);const f=new _t;f.position.set(1.52,0,.62),he(f,.68,.68,.004,"circle",.6);const g=U(2236966,{roughness:.35,metalness:.4});f.add(w(new Q(.32,.32,.05,22),U(11962456),{pos:[0,.72,0]}),w(new Ae(.26,.015,8,22),g,{pos:[0,.02,0],rot:[Math.PI/2,0,0]}));for(let v=0;v<10;v++){const _=v/10*Math.PI*2;f.add(w(new Q(.01,.01,.7,6),g,{pos:[Math.cos(_)*.25,.35,Math.sin(_)*.25]}))}i.add(f),i.add(oi([.12,0,.65],{radius:.48,topColor:11962456,legColor:2763052}));const x=w(new Wt(.042,12,10),jt(16763228,2.5),{pos:[.12,.72,.65],cast:!1});i.add(w(new Q(.028,.028,.11,10),U(16775660),{pos:[.12,.63,.65]}),x),i.add(w(new Q(.036,.016,.11,12),Tn(15907420,{opacity:.82}),{pos:[-.04,.62,.78]}),w(new Q(.036,.016,.11,12),Tn(15907420,{opacity:.82}),{pos:[.28,.62,.54]})),i.add(ze([-.52,0,.65],Math.PI/2,2763054,2236452),ze([.76,0,.65],-Math.PI/2,2763054,2236452));const m=hn({antonPos:[-.49,0,.65],dimaPos:[.73,0,.65],cupColor:14256980});i.add(m.group);const p=new _t;p.position.set(.25,2.54,-.85),p.add(w(et(2.6,.035,.04,.01),g,{pos:[0,0,0]}));for(let v=-1;v<=1;v+=.5)p.add(w(new Q(.032,.038,.09,10),g,{pos:[v,-.05,.02],rot:[.35,0,0]}),w(new Wt(.024,8,8),jt(16770208,1.8),{pos:[v,-.09,.04],cast:!1}));e.add(p,Ve([-.04,.59,.54],"buns",.1));const M=un({outsideRoomOnly:!0,count:85});return i.add(M.group),fn({scene:i,couple:m,snow:M,hearts:r,updateDetail:s,setTarget:n,extraUpdates:[v=>{t.warm.intensity=1.8+Math.sin(v*7.5)*.25,x.scale.setScalar(.9+Math.sin(v*10)*.16);const _=ds.smoothstep(Math.abs(Math.sin(v*.91)),.45,.88);u.rightArmGroup.rotation.x=-1.23-_*(.42+Math.sin(v*15)*.29),d.rotation.x=1.23+_*.76}]})}function Ax(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=dn("#453949",{warmColor:16762496,warmIntensity:1.8}),r=Jg({upperHex:"#96704c",lowerHex:"#232c3e",trimHex:"#6c4d35",splitV:.42,cornerHex:"#201822",warmSpots:[{u:.5,v:.65,r:.38,color:"#ffd898",alpha:.36}]});cn(i,{floorColor:7628380,woodFloorHex:"#8d6c54",woodLineHex:"#664a38",leftWallMap:r,rightWallMap:r,seamColor:4537154,cornerAOColor:"#221a22",trimColor:2501948}),i.add(Zs([.3,0,.56],1.2,["#944e64","#e8d8ce","#bd7a8e"])),i.add(qr([-1.98,1.86,.52],Math.PI/2,.5,.66,6177074,"la_dolce_vita"),qr([.12,1.92,-1.98],0,.48,.62,6177074,"jazz_sax"),w(et(.28,2.35,.14,.03),U(14662744,{roughness:.6}),{pos:[1.62,1.18,-1.92]}),w(et(.82,.51,.12,.035),U(3423048),{pos:[.87,1.68,-1.88]}));for(const g of[.68,1.06]){const x=new _t;x.position.set(g,1.72,-1.79),x.add(w(new Q(.167,.167,.036,28),U(14273967),{rot:[Math.PI/2,0,0]}));for(let m=0;m<3;m++){const p=m*Math.PI*2/3;x.add(w(new ii(.043,12),U(2695466),{pos:[.096*Math.cos(p),.096*Math.sin(p),.02],cast:!1}))}x.userData.animate=m=>{x.rotation.z=-2.3*m},i.add(x)}i.add(w(et(.56,.34,.05,.02),U(4928808),{pos:[-.92,1.88,-1.96]}),w(new Q(.015,.055,.36,12),U(14858338,{metalness:.55}),{pos:[-.92,1.88,-1.92],rot:[0,0,Math.PI/2-.15]})),he(i,1.65,.82,.004,"rect",.62),i.add(w(et(1.52,.72,.6,.06),U(5387312),{pos:[.92,.36,-1.48]}),w(et(.64,.1,.4,.03),U(14465150),{pos:[.82,.76,-1.48]}),w(new yn(.058,.12,12),U(13930056,{metalness:.5}),{pos:[.76,.86,-1.48]}));const o=si([.76,.94,-1.48],5);i.add(o.group);const a=new _t;a.position.set(-1.32,0,-1.48),a.rotation.y=Math.PI/5,he(a,1.2,.72,.004,"rect",.6),a.add(w(et(1.02,1.08,.45,.06),U(4927538),{pos:[0,.54,0]}),w(et(.92,.06,.22,.02),U(16117476),{pos:[0,.565,.22]})),i.add(a);const l=Ye({sweaterColor:9260130,pose:"seated"});l.root.position.set(0,0,.54),l.root.rotation.y=Math.PI,a.add(l.root);const c=new _t;c.position.z=l.root.position.z;const h=U(4927538);c.add(w(et(.56,.08,.31,.035),U(12351560),{pos:[0,.24,0]}),w(et(.52,.045,.28,.012),h,{pos:[0,.18,0]}));for(const g of[-.22,.22])for(const x of[-.1,.1])c.add(w(et(.048,.17,.048,.009),h,{pos:[g,.085,x]}));he(c,.66,.4,.004,"rect",.55),a.add(c),i.add(oi([.3,0,.56],{radius:.48,topColor:10251851,legColor:3877930})),i.add(Ve([.14,.59,.56],"latte",.11),w(new Q(.05,.022,.15,14),Tn(11024461,{opacity:.85}),{pos:[.46,.66,.56]})),i.add(ze([-.36,0,.56],Math.PI/2,9260130,3877930),ze([.96,0,.56],-Math.PI/2,12745320,3877930));const u=hn({antonPos:[-.33,0,.56],dimaPos:[.93,0,.56],cupColor:14261094});i.add(u.group);const d=hx([1.35,.76,-1.48]);i.add(d.group),t.add(Xn([1.72,0,1.48],{potColor:9260130,scale:.9}),$r([.3,2.38,.56],{shadeColor:12742778,glowColor:16766354}));const f=un({outsideRoomOnly:!0,count:85});return i.add(f.group),fn({scene:i,couple:u,snow:f,hearts:s,updateDetail:n,setTarget:e,extraUpdates:[(g,x)=>{o.update(g),d.disc.rotation.y=g*3.5,l.headGroup.rotation.x=.15+Math.sin(g*4)*.14,l.leftArm.rotation.z=.38*Math.sin(g*2.4),l.rightArmGroup.rotation.z=.35*Math.cos(g*3.2),l.headGroup.rotation.z=Math.sin(g*2)*.08,l.leftArm.rotation.x=-1.15+Math.sin(g*4)*.05,l.rightArmGroup.rotation.x=-1.02-Math.sin(g*4)*.05}]})}const Cx={solaris:mx,sevkabel:gx,newholland:xx,coffee22:_x,podpisnye:vx,berthold:Mx,tigerlily:yx,chang:bx,slurp:wx,camorra:Ex,hroniki:Tx,mkv:Ax};function Rx(i){const t=Cx[i];if(!t)throw new Error(`Unknown room id: ${i}`);return t()}class Px{constructor(){this.renderer=null,this.envTex=null,this.heroCanvas=null,this.rooms=new Map,this.cardCanvases=new Map,this.visibleIds=new Set,this.observer=null,this.modalRoomId=null,this.modalMount=null,this.defaultHalfH=4.08,this.modalHalfH=4.08,this.modalCamera=new Wr(-this.defaultHalfH*1.33,this.defaultHalfH*1.33,this.defaultHalfH,-this.defaultHalfH,.1,60),this.modalSpherical={azimuth:Math.PI/4,polar:.9553,radius:14},this.modalTargetSpherical={azimuth:Math.PI/4,polar:.9553,radius:14},this.modalTargetZoom=1.72,this.modalLook=new L(.04,1.32,.04),this.modalTargetLook=new L(.04,1.32,.04),this.modalCleanupDrag=null,this.resultCanvas=null,this.resultRoomId=null,this.gridCamera=new Wr(-this.defaultHalfH*4/3,this.defaultHalfH*4/3,this.defaultHalfH,-this.defaultHalfH,.1,60),this.offscreenW=680,this.offscreenH=510,this.rafId=null,this.lastTime=performance.now(),this.elapsed=0,this.lastGridDraw=0,this.snowEnabled=!0,this.ensureObserver()}ensureRenderer(){if(this.renderer)return this.renderer;const t=new Xg({alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});t.shadowMap.enabled=!0,t.shadowMap.type=Fc,t.toneMapping=Bc,t.toneMappingExposure=.96,t.outputColorSpace=Fe,t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),t.setSize(this.offscreenW,this.offscreenH,!1);const e=new Na(t);return this.envTex=e.fromScene(new $g,.04).texture,e.dispose(),this.renderer=t,t}ensureObserver(){typeof IntersectionObserver>"u"||(this.observer=new IntersectionObserver(t=>{for(const e of t){const n=e.target.dataset.roomId;n&&(e.isIntersecting?this.visibleIds.add(n):this.visibleIds.delete(n))}},{rootMargin:"160px 0px"}))}getOrBuildRoom(t){if(!this.rooms.has(t)){this.ensureRenderer();const e=Rx(t);this.envTex&&(e.scene.environment=this.envTex,e.scene.environmentIntensity=.24),e.setSnowVisible(this.snowEnabled),this.rooms.set(t,e)}return this.rooms.get(t)}start(){if(this.rafId)return;this.lastTime=performance.now();const t=e=>{this.rafId=requestAnimationFrame(t);const n=Math.min((e-this.lastTime)/1e3,.08);this.lastTime=e,this.elapsed+=n,this.renderFrame(e,n)};this.rafId=requestAnimationFrame(t)}setHeroCanvas(t){this.heroCanvas=t,t&&(this.ensureRenderer(),this.getOrBuildRoom("solaris").setDetailFactor(0)),this.start()}clearGallery(){if(this.observer)for(const t of this.cardCanvases.values())this.observer.unobserve(t);this.cardCanvases.clear(),this.visibleIds.clear()}registerCardCanvas(t,e){this.getOrBuildRoom(t),e.dataset.roomId=t,this.cardCanvases.set(t,e),this.visibleIds.add(t),this.observer&&this.observer.observe(e),this.start()}setResultCanvas(t,e){this.resultCanvas=t,this.resultRoomId=e,t&&e&&this.getOrBuildRoom(e),this.start()}setSnowVisible(t){this.snowEnabled=t;for(const e of this.rooms.values())e.setSnowVisible(t)}openModal(t,e){const n=this.ensureRenderer();this.modalRoomId=t,this.modalMount=e;const s=this.getOrBuildRoom(t);s.setDetailFactor(1);const r=s.cameraPresets.overview,o=s.cameraPresets.inside;this.modalSpherical={azimuth:r.azimuth,polar:r.polar,radius:r.radius??14},this.modalTargetSpherical={azimuth:o.azimuth,polar:o.polar,radius:o.radius??14},this.modalHalfH=o.halfH??this.defaultHalfH,this.modalCamera.zoom=r.zoom??1,this.modalTargetZoom=o.zoom??1.72,this.modalLook.set(...r.target),this.modalTargetLook.set(...o.target),e.innerHTML="";const a=n.domElement;a.style.width="100%",a.style.height="100%",a.style.display="block",e.appendChild(a),this.resizeModal(),this.attachDrag(e,s),this.start()}setModalPreset(t){if(!this.modalRoomId)return;const e=this.getOrBuildRoom(this.modalRoomId),n=e.cameraPresets[t]||e.cameraPresets.inside;this.modalTargetSpherical={azimuth:n.azimuth,polar:n.polar,radius:n.radius??14},this.modalTargetZoom=n.zoom??1.72,this.modalTargetLook.set(...n.target)}updateOrthoAspect(t,e,n){t.left=-e*n,t.right=e*n,t.top=e,t.bottom=-e,t.updateProjectionMatrix()}resizeModal(){if(!this.renderer||!this.modalMount)return;const t=Math.max(240,this.modalMount.clientWidth||520),e=Math.max(220,this.modalMount.clientHeight||420);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e,!1),this.updateOrthoAspect(this.modalCamera,this.modalHalfH||this.defaultHalfH,t/e)}attachDrag(t,e){this.modalCleanupDrag&&this.modalCleanupDrag();let n=!1,s=0,r=0,o=0;const a=u=>{var d;n=!0,s=u.clientX,r=u.clientY,o=0,(d=t.setPointerCapture)==null||d.call(t,u.pointerId)},l=u=>{if(!n)return;const d=u.clientX-s,f=u.clientY-r;s=u.clientX,r=u.clientY,o+=Math.hypot(d,f),this.modalTargetSpherical.azimuth=Math.max(-.25,Math.min(Math.PI/2+.25,this.modalTargetSpherical.azimuth-d*.0085)),this.modalTargetSpherical.polar=Math.max(.52,Math.min(1.32,this.modalTargetSpherical.polar-f*.0065))},c=u=>{var d;n&&(n=!1,(d=t.releasePointerCapture)==null||d.call(t,u.pointerId),o<7&&e.triggerTap())},h=u=>{u.preventDefault(),this.modalTargetZoom=Math.max(.85,Math.min(3.2,this.modalTargetZoom-u.deltaY*.0022))};t.addEventListener("pointerdown",a),window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c),t.addEventListener("wheel",h,{passive:!1}),this.modalCleanupDrag=()=>{t.removeEventListener("pointerdown",a),window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),t.removeEventListener("wheel",h)}}closeModal(){this.modalCleanupDrag&&(this.modalCleanupDrag(),this.modalCleanupDrag=null),this.modalRoomId&&this.rooms.has(this.modalRoomId)&&this.rooms.get(this.modalRoomId).setDetailFactor(0),this.renderer&&this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement),this.modalRoomId=null,this.modalMount=null,this.renderer&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(this.offscreenW,this.offscreenH,!1))}blitToCanvas(t){const e=this.renderer.domElement,n=Math.min(window.devicePixelRatio||1,2),s=Math.max(160,Math.round(t.clientWidth*n)),r=Math.max(120,Math.round(t.clientHeight*n));(t.width!==s||t.height!==r)&&(t.width=s,t.height=r);const o=t.getContext("2d");o&&(o.clearRect(0,0,t.width,t.height),o.drawImage(e,0,0,t.width,t.height))}positionCameraFromSpherical(t,e,n){const s=Math.sin(e.polar);t.position.set(n.x+e.radius*s*Math.sin(e.azimuth),n.y+e.radius*Math.cos(e.polar),n.z+e.radius*s*Math.cos(e.azimuth)),t.lookAt(n)}renderFrame(t,e){var a;const n=this.ensureRenderer();if(this.modalRoomId&&this.modalMount){this.resizeModal();const l=this.getOrBuildRoom(this.modalRoomId);l.update(this.elapsed,e);const c=Math.min(1,e*7.5);this.modalSpherical.azimuth+=(this.modalTargetSpherical.azimuth-this.modalSpherical.azimuth)*c,this.modalSpherical.polar+=(this.modalTargetSpherical.polar-this.modalSpherical.polar)*c,this.modalSpherical.radius+=(this.modalTargetSpherical.radius-this.modalSpherical.radius)*c,this.modalLook.lerp(this.modalTargetLook,c),Math.abs(this.modalCamera.zoom-this.modalTargetZoom)>.002&&(this.modalCamera.zoom+=(this.modalTargetZoom-this.modalCamera.zoom)*c,this.modalCamera.updateProjectionMatrix()),this.positionCameraFromSpherical(this.modalCamera,this.modalSpherical,this.modalLook),n.setClearColor(1577748,1),n.render(l.scene,this.modalCamera);return}if(t-this.lastGridDraw<30)return;const s=Math.max(e,.032);this.lastGridDraw=t;const r=(a=this.heroCanvas)==null?void 0:a.isConnected,o=r?this.heroCanvas:this.resultCanvas;if(o!=null&&o.isConnected&&(r||this.resultRoomId)){const l=o.clientWidth/Math.max(1,o.clientHeight),c=480,h=Math.max(1,Math.round(c*l));(n.domElement.width!==h||n.domElement.height!==c)&&(n.setPixelRatio(1),n.setSize(h,c,!1));const u=this.getOrBuildRoom(r?"solaris":this.resultRoomId);u.setDetailFactor(r?0:.8),u.update(this.elapsed,s);const d=u.cameraPresets.inside,f=d.azimuth+Math.sin(this.elapsed*.4)*.07;this.gridCamera.zoom=r?2.1:(d.zoom??1.72)*.84,this.updateOrthoAspect(this.gridCamera,d.halfH??this.defaultHalfH,l),this.positionCameraFromSpherical(this.gridCamera,{azimuth:f,polar:d.polar-.05,radius:d.radius??14},new L(...d.target)),n.setClearColor(1577748,1),n.render(u.scene,this.gridCamera),this.blitToCanvas(o);return}if(this.cardCanvases.size>0){(n.domElement.width!==this.offscreenW||n.domElement.height!==this.offscreenH)&&(n.setPixelRatio(1),n.setSize(this.offscreenW,this.offscreenH,!1)),n.setClearColor(1577748,1);for(const[l,c]of this.cardCanvases.entries()){if(!c.isConnected||!this.visibleIds.has(l))continue;const h=this.getOrBuildRoom(l);h.update(this.elapsed,s);const u=h.cameraPresets.overview,d=c.clientWidth&&c.clientHeight?c.clientWidth/c.clientHeight:4/3;this.gridCamera.zoom=u.zoom??1,this.updateOrthoAspect(this.gridCamera,u.halfH??this.defaultHalfH,d);const f=u.azimuth+Math.sin(this.elapsed*.35+l.length)*.032;this.positionCameraFromSpherical(this.gridCamera,{azimuth:f,polar:u.polar,radius:u.radius??14},new L(...u.target)),n.render(h.scene,this.gridCamera),this.blitToCanvas(c)}}}}const rn=new Px,Lh="sunday_1800_dima_v1",Ec="antitranq";function Ix(i){const t=JSON.stringify(i),e=new TextEncoder().encode(t);let n="";for(const s of e)n+=String.fromCharCode(s);return btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Lx(i){try{let t=i.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4;)t+="=";const e=atob(t),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);const s=JSON.parse(new TextDecoder().decode(n));return!s||!Array.isArray(s.s)||typeof s.r!="object"?null:s}catch{return null}}function Dx(){try{const i=localStorage.getItem(Lh);return i?JSON.parse(i)||{}:{}}catch{return{}}}function eo(i){try{localStorage.setItem(Lh,JSON.stringify({sliders:i.sliders,ratings:i.ratings,visited:i.visited,comment:i.comment}))}catch{}}const mi=Dx(),Ux=new URLSearchParams(window.location.search),Tc=Ux.get("res"),Ac=Tc?Lx(Tc):null;var Ic,Lc,Dc,Uc;const ft={screen:Ac?"shared":"hero",calibIndex:0,sliders:{food:((Ic=mi.sliders)==null?void 0:Ic.food)??3,drinks:((Lc=mi.sliders)==null?void 0:Lc.drinks)??3,indoor:((Dc=mi.sliders)==null?void 0:Dc.indoor)??3,lively:((Uc=mi.sliders)==null?void 0:Uc.lively)??3},filter:"match",ratings:mi.ratings||{},visited:mi.visited||{},comment:mi.comment||"",activeModalId:null,modalPreset:"inside",snowOn:!0,sharedPayload:Ac},no=document.getElementById("app"),Vo=document.getElementById("toast");let Cc=null;function Nx(i){Vo.textContent=i,Vo.classList.add("is-visible"),clearTimeout(Cc),Cc=setTimeout(()=>Vo.classList.remove("is-visible"),2500)}function Rc(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function sl(i){if(!i)return;const t=i.querySelector(".glass-sheen");let e=null;const n=7.5,s=(o,a)=>{e||(e=i.getBoundingClientRect());const l=Math.max(0,Math.min(1,(o-e.left)/Math.max(1,e.width))),c=Math.max(0,Math.min(1,(a-e.top)/Math.max(1,e.height))),h=(.5-c)*n*2,u=(l-.5)*n*2;i.classList.remove("is-resting"),i.style.transform=`rotateX(${h.toFixed(2)}deg) rotateY(${u.toFixed(2)}deg)`,t&&(t.style.setProperty("--mx",`${(l*100).toFixed(1)}%`),t.style.setProperty("--my",`${(c*100).toFixed(1)}%`))},r=()=>{e=null,i.classList.add("is-resting"),i.style.transform="rotateX(0deg) rotateY(0deg)"};i.addEventListener("pointerenter",()=>{e=i.getBoundingClientRect()}),i.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&s(o.clientX,o.clientY)}),i.addEventListener("pointerleave",r)}function Fx(){const i=document.getElementById("snow-bg-canvas");if(!i)return;const t=i.getContext("2d");let e=0,n=0;const s=()=>{const l=Math.min(window.devicePixelRatio||1,1.5);e=window.innerWidth,n=window.innerHeight,i.width=Math.round(e*l),i.height=Math.round(n*l),t.setTransform(l,0,0,l,0,0)};s(),window.addEventListener("resize",s);const r=Array.from({length:52},()=>({x:Math.random()*e,y:Math.random()*n,r:1.4+Math.random()*2.6,vy:16+Math.random()*24,phase:Math.random()*Math.PI*2,alpha:.25+Math.random()*.45}));let o=performance.now();const a=l=>{requestAnimationFrame(a);const c=Math.min((l-o)/1e3,.06);o=l,t.clearRect(0,0,e,n);for(const h of r)h.y+=h.vy*c,h.x+=Math.sin(l*.001+h.phase)*10*c,h.y>n+8&&(h.y=-8,h.x=Math.random()*e),t.beginPath(),t.arc(h.x,h.y,h.r,0,Math.PI*2),t.fillStyle=`rgba(255, 240, 224, ${h.alpha*.72})`,t.fill()};requestAnimationFrame(a)}function Dh(i=ft.sliders,t=ft.ratings,e=ft.filter){const n=Fs.map(s=>({...s,match:Yr(i,s)}));return e==="rated"?n.filter(s=>t[s.id]!=null).sort((s,r)=>(t[r.id]||0)-(t[s.id]||0)||r.match-s.match):e==="all"?n:[...n].sort((s,r)=>r.match-s.match)}function Ox(i=ft.ratings,t=ft.sliders){return Fs.map(e=>({...e,rating:i[e.id]??0,match:Yr(t,e)})).filter(e=>e.rating>0).sort((e,n)=>n.rating-e.rating||n.match-e.match).slice(0,3)}function Wo(i=ft.ratings,t=ft.sliders,e=ft.visited,n=ft.comment){const s={v:1,s:[t.food,t.drinks,t.indoor,t.lively],r:i,vis:Object.keys(e).filter(o=>e[o]),c:n.trim()};return`${window.location.origin+window.location.pathname}?res=${Ix(s)}`}function Rn(){rn.clearGallery(),rn.setHeroCanvas(null),rn.setResultCanvas(null,null),ft.screen==="hero"?Bx():ft.screen==="calib"?zx():ft.screen==="gallery"?kx():ft.screen==="result"?Pc(!1):ft.screen==="shared"&&Pc(!0),window.scrollTo({top:0,behavior:"instant"})}function Bx(){var e;const i=Object.keys(ft.ratings).length;no.innerHTML=`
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
              Собрал тут персонального мини-консьержа.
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
  `,sl(document.getElementById("hero-card"));const t=document.getElementById("hero-3d-canvas");rn.setHeroCanvas(t),document.getElementById("start-btn").addEventListener("click",()=>{ft.screen="calib",ft.calibIndex=0,Rn()}),(e=document.getElementById("resume-btn"))==null||e.addEventListener("click",()=>{ft.screen="gallery",Rn()})}function zx(){const i=ro[ft.calibIndex],t=ft.sliders[i.id],e=ft.calibIndex===ro.length-1;no.innerHTML=`
    <main class="screen">
      <div class="tilt-stage">
        <section class="glass-card calib-card" id="calib-card">
          <div class="glass-sheen"></div>
          <div class="calib-top">
            <span class="mono-pill">${i.stepLabel}</span>
            <div class="progress-dots">
              ${ro.map((a,l)=>`<span class="progress-dot ${l<ft.calibIndex?"is-done":""} ${l===ft.calibIndex?"is-active":""}"></span>`).join("")}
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
  `,sl(document.getElementById("calib-card"));const n=document.getElementById("calib-range"),s=document.getElementById("calib-reaction"),r=Array.from(document.querySelectorAll(".stop-pill")),o=a=>{const l=Math.max(1,Math.min(5,Number(a)));ft.sliders[i.id]=l,eo(ft),n.value=String(l),s.textContent=i.reactions[l];for(const c of r)c.classList.toggle("is-active",Number(c.dataset.stop)===l)};n.addEventListener("input",a=>o(a.target.value));for(const a of r)a.addEventListener("click",()=>o(a.dataset.stop));document.getElementById("calib-back").addEventListener("click",()=>{ft.calibIndex===0?ft.screen="hero":ft.calibIndex-=1,Rn()}),document.getElementById("calib-next").addEventListener("click",()=>{e?ft.screen="gallery":ft.calibIndex+=1,Rn()})}function Uh(i,t){return rs.map(e=>`
      <button
        type="button"
        class="rate-btn ${t===e.value?"is-selected":""}"
        data-rate-venue="${i}"
        data-rate-val="${e.value}"
        aria-pressed="${t===e.value?"true":"false"}"
      >
        <span class="rate-emoji">${e.emoji}</span>
        <span class="rate-text">${e.label}</span>
      </button>`).join("")}function kx(){const i=Dh(),t=Object.keys(ft.ratings).length;no.innerHTML=`
    <div class="screen screen-top">
      <header class="topbar">
        <div class="topbar-brand">
          <span class="topbar-title">Дима × Антон</span>
          <span class="mono-pill">Вс 18:00</span>
        </div>
        <div class="topbar-controls">
          <div class="filter-group" role="tablist">
            <button type="button" class="filter-btn ${ft.filter==="match"?"is-active":""}" data-filter="match">По совпадению</button>
            <button type="button" class="filter-btn ${ft.filter==="all"?"is-active":""}" data-filter="all">Все 12</button>
            <button type="button" class="filter-btn ${ft.filter==="rated"?"is-active":""}" data-filter="rated">Оценённые (<span id="rated-count-tab">${t}</span>)</button>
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
               </div>`:i.map(e=>{var r;const n=ft.ratings[e.id],s=(r=rs.find(o=>o.value===n))==null?void 0:r.label;return`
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
                        ${Uh(e.id,n)}
                      </div>
                    </div>
                  </article>`}).join("")}
      </section>
    </div>
  `;for(const e of i){const n=document.getElementById(`room-canvas-${e.id}`);n&&rn.registerCardCanvas(e.id,n)}document.querySelectorAll("[data-filter]").forEach(e=>{e.addEventListener("click",()=>{ft.filter=e.dataset.filter,Rn()})}),document.getElementById("edit-calib-btn").addEventListener("click",()=>{ft.screen="calib",ft.calibIndex=0,Rn()}),document.getElementById("go-result-btn").addEventListener("click",()=>{ft.screen="result",Rn()}),document.querySelectorAll("[data-open-room]").forEach(e=>{e.addEventListener("click",()=>ka(e.dataset.openRoom))}),document.getElementById("rooms-grid").addEventListener("click",e=>{const n=e.target.closest("[data-rate-venue]");if(!n)return;const s=n.dataset.rateVenue,r=Number(n.dataset.rateVal);Nh(s,r)})}function Nh(i,t){var c;ft.ratings[i]=t,eo(ft);const e=((c=rs.find(h=>h.value===t))==null?void 0:c.label)??"",n=Object.keys(ft.ratings).length,s=document.querySelector(`[data-card-id="${i}"]`);if(s){s.classList.add("is-rated");const h=document.getElementById(`rate-status-${i}`);h&&(h.textContent=`${t} / 5 · ${e}`),s.querySelectorAll(".rate-btn").forEach(u=>{const d=Number(u.dataset.rateVal)===t;u.classList.toggle("is-selected",d),u.setAttribute("aria-pressed",d?"true":"false")})}const r=document.getElementById("modal-rating-scale");if(r&&ft.activeModalId===i){const h=document.getElementById("modal-rate-status");h&&(h.textContent=`${t} / 5 · ${e}`),r.querySelectorAll(".rate-btn").forEach(u=>{const d=Number(u.dataset.rateVal)===t;u.classList.toggle("is-selected",d),u.setAttribute("aria-pressed",d?"true":"false")})}const o=document.getElementById("rated-counter");o&&(o.textContent=`Оценено: ${n} / 12`);const a=document.getElementById("rated-count-tab");a&&(a.textContent=String(n));const l=document.getElementById("go-result-btn");l&&(l.disabled=n===0)}function ka(i){var d;const t=Dh(ft.sliders,ft.ratings,ft.filter==="rated"?"match":ft.filter),e=t.find(f=>f.id===i)||Fs.find(f=>f.id===i);if(!e)return;ft.activeModalId=e.id,ft.modalPreset="inside";const n=document.getElementById("room-modal");n&&n.remove();const s=Yr(ft.sliders,e),r=ft.ratings[e.id],o=(d=rs.find(f=>f.value===r))==null?void 0:d.label,a=!!ft.visited[e.id],l=document.createElement("div");l.id="room-modal",l.className="modal-backdrop",l.innerHTML=`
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
          <button type="button" class="hud-btn ${ft.snowOn?"is-active":""}" id="modal-snow-btn">❄️ Снег</button>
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
            ${Uh(e.id,r)}
          </div>
        </div>

        <div class="modal-footer-nav">
          <button type="button" class="btn btn-glass btn-sm" id="modal-prev-btn">← Пред.</button>
          <button type="button" class="btn btn-primary btn-sm" id="modal-next-btn" style="width:auto;">Следующая комната →</button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(l),rn.openModal(e.id,document.getElementById("modal-3d-mount"));const c=()=>{rn.closeModal(),ft.activeModalId=null,l.remove(),window.removeEventListener("keydown",h)},h=f=>{f.key==="Escape"&&c()};window.addEventListener("keydown",h),l.addEventListener("click",f=>{f.target===l&&c()}),document.getElementById("modal-close-btn").addEventListener("click",c),l.querySelectorAll("[data-preset]").forEach(f=>{f.addEventListener("click",()=>{ft.modalPreset=f.dataset.preset,rn.setModalPreset(f.dataset.preset),l.querySelectorAll("[data-preset]").forEach(g=>g.classList.toggle("is-active",g===f))})}),document.getElementById("modal-snow-btn").addEventListener("click",f=>{ft.snowOn=!ft.snowOn,rn.setSnowVisible(ft.snowOn),f.currentTarget.classList.toggle("is-active",ft.snowOn)}),document.getElementById("modal-visited-btn").addEventListener("click",f=>{ft.visited[e.id]=!ft.visited[e.id],eo(ft);const g=!!ft.visited[e.id];f.currentTarget.classList.toggle("is-on",g),f.currentTarget.textContent=g?"✓ Уже был здесь":"+ Я уже был здесь"}),document.getElementById("modal-rating-scale").addEventListener("click",f=>{const g=f.target.closest("[data-rate-venue]");g&&Nh(e.id,Number(g.dataset.rateVal))});const u=t.findIndex(f=>f.id===e.id);document.getElementById("modal-prev-btn").addEventListener("click",()=>{const f=t[(u-1+t.length)%t.length];rn.closeModal(),ka(f.id)}),document.getElementById("modal-next-btn").addEventListener("click",()=>{const f=t[(u+1)%t.length];rn.closeModal(),ka(f.id)})}function Pc(i){const t=i?{food:ft.sharedPayload.s[0]??3,drinks:ft.sharedPayload.s[1]??3,indoor:ft.sharedPayload.s[2]??3,lively:ft.sharedPayload.s[3]??3}:ft.sliders,e=i?ft.sharedPayload.r:ft.ratings,n=i?Object.fromEntries((ft.sharedPayload.vis||[]).map(x=>[x,!0])):ft.visited,s=i?ft.sharedPayload.c||"":ft.comment,r=Ox(e,t),o=r[0]||Fs[0],a=Gh(t),l=Fs.map(x=>({...x,rating:e[x.id]??0,match:Yr(t,x)})).filter(x=>x.rating>0).sort((x,m)=>m.rating-x.rating||m.match-x.match),c=Wo(e,t,n,s),h=["Прошёл подбор места на воскресенье, 18:00:",...r.map((x,m)=>`${m+1}. ${x.name} · ${x.rating}/5`),s?`Комментарий: ${s}`:null,`Полные ответы: ${c}`].filter(Boolean),u=`https://t.me/${Ec}?text=${encodeURIComponent(h.join(`
`))}`;no.innerHTML=`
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
            ${r.map((x,m)=>{const p=rs.find(v=>v.value===x.rating),M=n[x.id]?" · уже был":"";return`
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
                    ${l.map(x=>{const m=rs.find(p=>p.value===x.rating);return`<div class="all-rating-row">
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
  `,sl(document.getElementById("result-card"));const d=document.getElementById("result-3d-canvas");if(rn.setResultCanvas(d,o.id),i){document.getElementById("retake-from-shared").addEventListener("click",()=>{window.history.replaceState({},"",window.location.pathname),ft.sharedPayload=null,ft.screen="hero",Rn()});return}const f=document.getElementById("result-comment"),g=document.getElementById("tg-share-btn");f.addEventListener("input",()=>{ft.comment=f.value,eo(ft);const x=Wo(),m=["Прошёл подбор места на воскресенье, 18:00:",...r.map((p,M)=>`${M+1}. ${p.name} · ${p.rating}/5`),ft.comment.trim()?`Комментарий: ${ft.comment.trim()}`:null,`Полные ответы: ${x}`].filter(Boolean);g.href=`https://t.me/${Ec}?text=${encodeURIComponent(m.join(`
`))}`}),document.getElementById("copy-link-btn").addEventListener("click",async()=>{const x=Wo();try{await navigator.clipboard.writeText(x),Nx("Ссылка с ответами скопирована")}catch{window.prompt("Скопируй ссылку:",x)}}),document.getElementById("back-to-rooms").addEventListener("click",()=>{ft.screen="gallery",Rn()})}Fx();Rn();
