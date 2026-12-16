(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Ur=[{id:"food",stepLabel:"01 / 04 · Аппетит",title:"Насколько хочется поесть в воскресенье к 18:00?",leftLabel:"Просто кофе и болтать",rightLabel:"Вкусно и плотно поесть",stops:[{value:1,label:"Только напитки"},{value:2,label:"Кофе + булочка"},{value:3,label:"Небольшие закуски"},{value:4,label:"Нормальный ужин"},{value:5,label:"Плотно поесть"}],reactions:{1:"Ок, идём по кофейной и барной программе без тяжёлых тарелок.",2:"Лёгкий режим: кофе, выпечка и максимум внимания к разговору.",3:"Золотая середина, чтобы можно было и поболтать, и что-то поклевать.",4:"К шести часам как раз проснётся ужин, подберём уютные бистро.",5:"Понял запрос: горячий рамен, том ям или пицца из печи на первом плане."}},{id:"drinks",stepLabel:"02 / 04 · Градус",title:"Что по напиткам на этот вечер?",leftLabel:"Кофе, какао, без алко",rightLabel:"Вино, коктейль или сидр",stops:[{value:1,label:"Строго без алко"},{value:2,label:"Скорее кофе/чай"},{value:3,label:"По настроению"},{value:4,label:"Бокал вина/сидра"},{value:5,label:"Давай в бар!"}],reactions:{1:"Безалкогольный маршрут: спешелти, какао, пряные чаи и десерты.",2:"Упор на вкусный кофе, а дальше уже как пойдёт вечер.",3:"Подойдут места, где есть и отличный кофе, и хороший бокал к вечеру.",4:"Бокал вина или крафтового сидра в непафосном месте звучит отлично.",5:"Поднимаем бары и места с настойками в верхнюю часть списка."}},{id:"indoor",stepLabel:"03 / 04 · Декабрьский фактор",title:"Прогулка по зимнему Питеру или сразу в тепло?",leftLabel:"Погулять в огоньках и у воды",rightLabel:"Сразу в уютное тепло",stops:[{value:1,label:"Хочу погулять"},{value:2,label:"Чуть пройтись и греться"},{value:3,label:"50 на 50"},{value:4,label:"Быстрее в тепло"},{value:5,label:"Сразу под крышу"}],reactions:{1:"Каток у залива, гирлянды, уличные очаги и горячий стаканчик в руках.",2:"Немного зимней открытки снаружи и тёплый корнер неподалёку.",3:"И дворик в огоньках, и тёплый зал в паре шагов.",4:"Минимальный забег от метро и сразу под уютный мягкий свет.",5:"В декабре это максимально здравый выбор: греемся с первой минуты."}},{id:"lively",stepLabel:"04 / 04 · Децибелы",title:"Какая атмосфера вокруг тебе ближе?",leftLabel:"Камерно и тихо",rightLabel:"Поживее: музыка, винил, люди",stops:[{value:1,label:"Тишина и камерность"},{value:2,label:"Спокойно"},{value:3,label:"Умеренный гул"},{value:4,label:"Живо и музыкально"},{value:5,label:"Движ и энергия"}],reactions:{1:"Укромный столик, свечи или крыша, где слышно каждое слово.",2:"Спокойный фон без толп, можно нормально поговорить.",3:"Живое городское место, но без необходимости перекрикивать музыку.",4:"Винил, живой фон или классный шум открытой кухни.",5:"Ставим повыше живые пространства с музыкой и вечерней суетой."}}],Xi=[{value:1,emoji:"😬",label:"Не очень"},{value:2,emoji:"🫤",label:"Ну такое"},{value:3,emoji:"🙂",label:"Можно"},{value:4,emoji:"✨",label:"Класс"},{value:5,emoji:"❤️‍🔥",label:"Да, хочу!"}],_s=[{id:"solaris",name:"Solaris Lab",category:"Кофейня под куполом",address:"Курляндская ул., 49",metro:"м. Нарвская",hours:"Вс 13:00–23:00",price:"~600–900 ₽",palette:"#5C3B3A",accent:"#E3A46F",tags:["круглые окна","старый кирпич","8-й этаж"],shortNote:"Кофейня на 8-м этаже старой солодовни: тёплый красный кирпич, круглые окна-иллюминаторы, бра, печка и крыши Питера под снегом.",insideHint:"Путь сюда сам по себе мини-квест через заводскую башню, а наверху тепло, тихо и горит печка.",vibe:{food:2,drinks:1,indoor:5,lively:2},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Solaris Lab Курляндская 49 Санкт-Петербург")},{id:"sevkabel",name:"Севкабель Порт",category:"Пространство у залива",address:"Кожевенная линия, 40Б",metro:"м. Горный институт",hours:"До 23:00",price:"~800–1 500 ₽",palette:"#354359",accent:"#E59B6B",tags:["каток у моря","деревянный мост","вид на ЗСД"],shortNote:"Каток у зимнего залива, гирлянды, ветер с моря и куча тёплых кафе и фудкортов в Цехе, чтобы согреться.",insideHint:"Если не замёрзнем на набережной, можно залипнуть у катка и потом уйти греться в Цех.",vibe:{food:3,drinks:3,indoor:1,lively:5},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Севкабель Порт Кожевенная линия 40Б Санкт-Петербург")},{id:"newholland",name:"Новая Голландия и «Бутылка»",category:"Остров и бистро",address:"наб. Адмиралтейского канала, 2",metro:"м. Адмиралтейская",hours:"Вс до 23:00",price:"~1 000–1 800 ₽",palette:"#593534",accent:"#F0B76E",tags:["круглая Бутылка","уличные очаги","ёлка и звёзды"],shortNote:"Остров в огоньках, уличные очаги во дворе круглой «Бутылки», глинтвейн и расслабленные бистро внутри.",insideHint:"Очень новогодняя картинка: походить у очагов во дворе, а потом занять столик внутри «Бутылки».",vibe:{food:4,drinks:3,indoor:2,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Новая Голландия Санкт-Петербург")},{id:"coffee22",name:"Coffee 22 / 22 Bistro",category:"Кофе, винил и вино",address:"Казанская ул., 22",metro:"м. Садовая / Невский",hours:"Вс 10:00–23:00",price:"~1 000–1 600 ₽",palette:"#5B4738",accent:"#D9A76E",tags:["деревянные панели","свечи и вино","уютные окна"],shortNote:"Камерное бистро на Казанской: тёплое дерево, старая штукатурка, мягкий свет ламп, кофе и бокал вина без капли пафоса.",insideHint:"Редкое место в центре, где кофе вечером плавно превращается в винил и бокал без лишнего официоза.",vibe:{food:3,drinks:4,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Coffee 22 Казанская 22 Санкт-Петербург")},{id:"podpisnye",name:"«Подписные издания» + «Джо»",category:"Книжный и кофейня",address:"Литейный пр., 57",metro:"м. Маяковская / Чернышевская",hours:"10:00–22:00",price:"~500–900 ₽",palette:"#4B3B3A",accent:"#E0A168",tags:["два этажа книг","ар-деко люстры","булочки"],shortNote:"Два этажа деревянных стеллажей, тёплые лампы, выбор странных книг друг другу и кофе с фирменными булочками.",insideHint:"Идеально, если хочется побродить вдоль полок, поспорить про обложки и осесть с кофе на балконе.",vibe:{food:2,drinks:1,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Подписные издания Литейный 57 Санкт-Петербург")},{id:"berthold",name:"Бертгольд Центр",category:"Двор-колодец и бары",address:"Гражданская ул., 13–15",metro:"м. Садовая / Сенная",hours:"До 00:00",price:"~700–1 300 ₽",palette:"#5F453B",accent:"#E8B86D",tags:["винтовая лестница","двор-колодец","гирлянды"],shortNote:"Питерский двор-колодец в гирляндах, винтовые лестницы, смотровая, маленькие кофейни и бары.",insideHint:"Настоящая петербургская шкатулка: зашёл с улицы в арку, а там гирлянды, лестницы и выбор маленьких мест.",vibe:{food:2,drinks:3,indoor:2,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Бертгольд Центр Гражданская 13 Санкт-Петербург")},{id:"tigerlily",name:"Tiger Lily",category:"Секретное азиатское бистро",address:"Итальянская ул., 19 (внутри «Пассажа»)",metro:"м. Невский / Гостиный двор",hours:"До 23:00",price:"~1 200–1 600 ₽",palette:"#3B4D45",accent:"#E09266",tags:["арочные окна","вход через цветы","чай в термосах"],shortNote:"Тайный вход через цветочную лавку, огромные окна-витражи, много зелени, дим-самы и чай в ретро-термосах.",insideHint:"Заходишь как будто в обычный цветочный магазин, а за дверью высокий светлый зал и вкусная Азия.",vibe:{food:5,drinks:3,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Tiger Lily Итальянская 19 Санкт-Петербург")},{id:"chang",name:"Chang",category:"Тайская кухня и том ям",address:"Большая Конюшенная ул., 9",metro:"м. Невский / Адмиралтейская",hours:"До 23:00",price:"~1 500–1 800 ₽",palette:"#474B3C",accent:"#D8C768",tags:["эталонный том ям","неоновое кольцо","без официоза"],shortNote:"Тайское бистро на Большой Конюшенной: знаменитый том ям, бегущая строка под потолком и расслабленный вечерний ритм.",insideHint:"Если за окном слякоть и минус, миска обжигающего том яма под старинными потолками решает всё.",vibe:{food:5,drinks:3,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Chang Большая Конюшенная 9 Санкт-Петербург")},{id:"slurp",name:"Slurp Ramen Bar",category:"Рамен-бар на Петроградке",address:"Большой пр. П.С., 65",metro:"м. Петроградская",hours:"До 23:00",price:"~800–1 100 ₽",palette:"#3A3646",accent:"#E88A7E",tags:["горячий рамен","каллиграфия","ноль пафоса"],shortNote:"Горячий наваристый рамен, бетон, неон, хип-хоп из колонок и ноль официоза: идеально для декабрьского вечера.",insideHint:"Максимально честный рамен-бар на Петроградке: сели, согрелись бульоном и пошли гулять дальше.",vibe:{food:5,drinks:2,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Slurp Ramen Bar Большой проспект ПС 65 Санкт-Петербург")},{id:"camorra",name:"Camorra Isola Grande",category:"Пицца из печи и сидр",address:"Кожевенная линия, 30 (Брусницын)",metro:"м. Горный институт",hours:"До 23:00",price:"~900–1 300 ₽",palette:"#523035",accent:"#E07D6A",tags:["клетчатые скатерти","пицца из печи","сидр и крафт"],shortNote:"Пиццерия от AF Brew в лофте Брусницын: тёмно-вишнёвый кирпич, клетчатые скатерти, пицца из печи, сидр и крафт.",insideHint:"Красно-белые скатерти, бетонные колонны, пахнет печью и тестом, можно разделить пиццу пополам и вообще не думать про дресс-код.",vibe:{food:5,drinks:5,indoor:5,lively:4},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Camorra Isola Grande Кожевенная линия 30 Санкт-Петербург")},{id:"hroniki",name:"«Хроники»",category:"Камерный сканди-бар",address:"ул. Некрасова, 26",metro:"м. Чернышевская / Маяковская",hours:"Вс до 01:00",price:"~1 000–1 600 ₽",palette:"#47413D",accent:"#DFB06E",tags:["белый кафель","настойки","свечи и беседы"],shortNote:"Культовый сканди-бар на Некрасова, 26: белый кафель, тёплый свет над полками с настойками, свечи и тихие разговоры.",insideHint:"В воскресенье вечером тут особенно спокойно: приглушённый свет, свечка на столе и никакой клубной суеты.",vibe:{food:3,drinks:5,indoor:5,lively:2},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Бар Хроники Некрасова 26 Санкт-Петербург")},{id:"mkv",name:"«Музыка Кофе и Вина»",category:"Кофе на песке и винил",address:"Невский пр., 60",metro:"м. Гостиный двор",hours:"До 23:00",price:"~1 000–1 700 ₽",palette:"#453949",accent:"#E2A66E",tags:["кофе на песке","сицилийский зал","живое пианино"],shortNote:"Ретро-салон во дворе на Невском: кофе на песке в турке, вино, винил и живая тёплая музыка.",insideHint:"Камерная смесь винтажной гостиной, кофе в турке на горячем песке и ненавязчивого музыкального фона.",vibe:{food:3,drinks:4,indoor:5,lively:3},mapUrl:"https://yandex.ru/maps/2/saint-petersburg/?text="+encodeURIComponent("Музыка Кофе и Вина Невский 60 Санкт-Петербург")}];function br(i,t){const e=(i.food??3)-t.vibe.food,n=(i.drinks??3)-t.vibe.drinks,s=(i.indoor??3)-t.vibe.indoor,r=(i.lively??3)-t.vibe.lively,a=99-Math.hypot(e,n,s,r)/8*44;return Math.max(55,Math.min(99,Math.round(a)))}function ld(i){const t=[];return t.push(i.food>=4?"С хорошим ужином":i.food<=2?"Налегке, без плотной еды":"С лёгкими закусками"),t.push(i.drinks>=4?"Вино / коктейль / сидр":i.drinks<=2?"Кофе, какао или чай":"Напиток по моменту"),t.push(i.indoor<=2?"Прогулка в зимних огоньках":i.indoor>=4?"Сразу в тёплое место":"Чуть пройтись и в тепло"),t.push(i.lively<=2?"Камерно и потише":i.lively>=4?"Живая музыка и энергия":"Спокойный городской фон"),t}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ma="174",cd=0,za=1,dd=2,ic=1,sc=2,Dn=3,zn=0,Ue=1,fn=2,Yn=0,Gi=1,Ha=2,Ga=3,ka=4,ud=5,pi=100,hd=101,fd=102,pd=103,md=104,gd=200,_d=201,xd=202,vd=203,yo=204,So=205,Md=206,yd=207,Sd=208,bd=209,Ed=210,wd=211,Td=212,Ad=213,Cd=214,bo=0,Eo=1,wo=2,$i=3,To=4,Ao=5,Co=6,Ro=7,rc=0,Rd=1,Pd=2,Zn=0,Id=1,Ld=2,Dd=3,oc=4,Ud=5,Nd=6,Fd=7,ac=300,qi=301,Yi=302,Po=303,Io=304,Er=306,xi=1e3,pe=1001,Lo=1002,gn=1003,Od=1004,Ns=1005,yn=1006,Nr=1007,gi=1008,Hn=1009,lc=1010,cc=1011,xs=1012,ga=1013,vi=1014,Nn=1015,Rs=1016,_a=1017,xa=1018,Zi=1020,dc=35902,uc=1021,hc=1022,mn=1023,fc=1024,pc=1025,ki=1026,Ji=1027,mc=1028,va=1029,gc=1030,Ma=1031,ya=1033,cr=33776,dr=33777,ur=33778,hr=33779,Do=35840,Uo=35841,No=35842,Fo=35843,Oo=36196,Bo=37492,zo=37496,Ho=37808,Go=37809,ko=37810,Vo=37811,Wo=37812,Xo=37813,$o=37814,qo=37815,Yo=37816,Zo=37817,Jo=37818,Ko=37819,jo=37820,Qo=37821,fr=36492,ta=36494,ea=36495,_c=36283,na=36284,ia=36285,sa=36286,Bd=3200,zd=3201,xc=0,Hd=1,Un="",ke="srgb",Ki="srgb-linear",mr="linear",ue="srgb",Ei=7680,Va=519,Gd=512,kd=513,Vd=514,vc=515,Wd=516,Xd=517,$d=518,qd=519,Wa=35044,Xa="300 es",Fn=2e3,gr=2001;class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fr=Math.PI/180,ra=180/Math.PI;function ns(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Yd(i,t){return(i%t+t)%t}function Or(i,t,e){return(1-e)*i+e*t}function os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class B{constructor(t=0,e=0){B.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,s,r,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],x=s[4],v=s[7],P=s[2],C=s[5],R=s[8];return r[0]=o*_+a*M+l*P,r[3]=o*m+a*x+l*C,r[6]=o*p+a*v+l*R,r[1]=c*_+d*M+u*P,r[4]=c*m+d*x+u*C,r[7]=c*p+d*v+u*R,r[2]=h*_+f*M+g*P,r[5]=h*m+f*x+g*C,r[8]=h*p+f*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=d*o-a*c,h=a*l-d*r,f=c*r-o*l,g=e*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-d*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(d*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Br.makeScale(t,e)),this}rotate(t){return this.premultiply(Br.makeRotation(-t)),this}translate(t,e){return this.premultiply(Br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new Wt;function Mc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){const i=_r("canvas");return i.style.display="block",i}const $a={};function ui(i){i in $a||($a[i]=!0,console.warn(i))}function Jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Kd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qa=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ya=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){const i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?mr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:qa,fromXYZ:Ya,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:qa,fromXYZ:Ya,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}const oe=Qd();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wi;class tu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{wi===void 0&&(wi=_r("canvas")),wi.width=t.width,wi.height=t.height;const n=wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=wi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let eu=0;class Sa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zr(s[o].image)):r.push(zr(s[o]))}else r=zr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nu=0;class ze extends es{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=pe,s=pe,r=yn,o=gi,a=mn,l=Hn,c=ze.DEFAULT_ANISOTROPY,d=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=ns(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case pe:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case pe:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=ac;ze.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,n=0,s=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,P=(p+1)/2,C=(d+h)/4,R=(u+_)/4,I=(g+m)/4;return x>v&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=C/n,r=R/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=C/s,r=I/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=I/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(h-d)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class iu extends es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sa(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends iu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class yc extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=pe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class su extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=pe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ps{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3];const h=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==h||c!==f||d!==g){let m=1-a;const p=l*h+c*f+d*g+u*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const P=Math.sqrt(x),C=Math.atan2(P,p*M);m=Math.sin(m*C)/P,a=Math.sin(a*C)/P}const v=a*M;if(l=l*m+h*v,c=c*m+f*v,d=d*m+g*v,u=u*m+_*v,m===1-a){const P=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=P,c*=P,d*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+d*u+l*f-c*h,t[e+1]=l*g+d*h+c*u-a*f,t[e+2]=c*g+d*f+a*h-l*u,t[e+3]=d*g-a*u-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),u=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-e)*d)/c,h=Math.sin(e*d)/c;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Za.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Za.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*d,this.y=n+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hr.copy(this).projectOnVector(t),this.sub(Hr)}reflect(t){return this.sub(Hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hr=new L,Za=new Ps;class Is{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),Os.subVectors(this.max,as),Ti.subVectors(t.a,as),Ai.subVectors(t.b,as),Ci.subVectors(t.c,as),Gn.subVectors(Ai,Ti),kn.subVectors(Ci,Ai),si.subVectors(Ti,Ci);let e=[0,-Gn.z,Gn.y,0,-kn.z,kn.y,0,-si.z,si.y,Gn.z,0,-Gn.x,kn.z,0,-kn.x,si.z,0,-si.x,-Gn.y,Gn.x,0,-kn.y,kn.x,0,-si.y,si.x,0];return!Gr(e,Ti,Ai,Ci,Os)||(e=[1,0,0,0,1,0,0,0,1],!Gr(e,Ti,Ai,Ci,Os))?!1:(Bs.crossVectors(Gn,kn),e=[Bs.x,Bs.y,Bs.z],Gr(e,Ti,Ai,Ci,Os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Cn=[new L,new L,new L,new L,new L,new L,new L,new L],dn=new L,Fs=new Is,Ti=new L,Ai=new L,Ci=new L,Gn=new L,kn=new L,si=new L,as=new L,Os=new L,Bs=new L,ri=new L;function Gr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ri.fromArray(i,r);const a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),d=n.dot(ri);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const ru=new Is,ls=new L,kr=new L;class wr{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ru.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);const e=ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(kr)),this.expandByPoint(ls.copy(t.center).sub(kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new L,Vr=new L,zs=new L,Vn=new L,Wr=new L,Hs=new L,Xr=new L;class Sc{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vr.copy(t).add(e).multiplyScalar(.5),zs.copy(e).sub(t).normalize(),Vn.copy(this.origin).sub(Vr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(zs),a=Vn.dot(this.direction),l=-Vn.dot(zs),c=Vn.lengthSq(),d=Math.abs(1-o*o);let u,h,f,g;if(d>0)if(u=o*l-a,h=o*a-l,g=r*d,u>=0)if(h>=-g)if(h<=g){const _=1/d;u*=_,h*=_,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Vr).addScaledVector(zs,h),f}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,n,s,r){Wr.subVectors(e,t),Hs.subVectors(n,t),Xr.crossVectors(Wr,Hs);let o=this.direction.dot(Xr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,t);const l=a*this.direction.dot(Hs.crossVectors(Vn,Hs));if(l<0)return null;const c=a*this.direction.dot(Wr.cross(Vn));if(c<0||l+c>o)return null;const d=-a*Vn.dot(Xr);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,r,o,a,l,c,d,u,h,f,g,_,m){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,u,h,f,g,_,m)}set(t,e,n,s,r,o,a,l,c,d,u,h,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),o=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=o*d,f=o*u,g=a*d,_=a*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*d,f=l*u,g=c*d,_=c*u;e[0]=h+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*d,e[9]=-a,e[2]=f*a-g,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*d,f=l*u,g=c*d,_=c*u;e[0]=h-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*d,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*d,f=o*u,g=a*d,_=a*u;e[0]=l*d,e[4]=g*c-f,e[8]=h*c+_,e[1]=l*u,e[5]=_*c+h,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-h*u,e[8]=g*u+f,e[1]=u,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*u+g,e[10]=h-_*u}else if(t.order==="XZY"){const h=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+_,e[5]=o*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ou,t,au)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Wn.crossVectors(n,qe),Wn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Wn.crossVectors(n,qe)),Wn.normalize(),Gs.crossVectors(qe,Wn),s[0]=Wn.x,s[4]=Gs.x,s[8]=qe.x,s[1]=Wn.y,s[5]=Gs.y,s[9]=qe.y,s[2]=Wn.z,s[6]=Gs.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],x=n[7],v=n[11],P=n[15],C=s[0],R=s[4],I=s[8],w=s[12],y=s[1],D=s[5],k=s[9],G=s[13],X=s[2],Z=s[6],H=s[10],Y=s[14],$=s[3],lt=s[7],_t=s[11],Et=s[15];return r[0]=o*C+a*y+l*X+c*$,r[4]=o*R+a*D+l*Z+c*lt,r[8]=o*I+a*k+l*H+c*_t,r[12]=o*w+a*G+l*Y+c*Et,r[1]=d*C+u*y+h*X+f*$,r[5]=d*R+u*D+h*Z+f*lt,r[9]=d*I+u*k+h*H+f*_t,r[13]=d*w+u*G+h*Y+f*Et,r[2]=g*C+_*y+m*X+p*$,r[6]=g*R+_*D+m*Z+p*lt,r[10]=g*I+_*k+m*H+p*_t,r[14]=g*w+_*G+m*Y+p*Et,r[3]=M*C+x*y+v*X+P*$,r[7]=M*R+x*D+v*Z+P*lt,r[11]=M*I+x*k+v*H+P*_t,r[15]=M*w+x*G+v*Y+P*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*h+n*c*h+s*a*f-n*l*f)+_*(+e*l*f-e*c*h+r*o*h-s*o*f+s*c*d-r*l*d)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*d-n*c*d)+p*(-s*a*d-e*l*u+e*a*h+s*o*u-n*o*h+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*c-_*h*c+_*l*f-a*m*f-u*l*p+a*h*p,x=g*h*c-d*m*c-g*l*f+o*m*f+d*l*p-o*h*p,v=d*_*c-g*u*c+g*a*f-o*_*f-d*a*p+o*u*p,P=g*u*l-d*_*l-g*a*h+o*_*h+d*a*m-o*u*m,C=e*M+n*x+s*v+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=M*R,t[1]=(_*h*r-u*m*r-_*s*f+n*m*f+u*s*p-n*h*p)*R,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*R,t[3]=(u*l*r-a*h*r-u*s*c+n*h*c+a*s*f-n*l*f)*R,t[4]=x*R,t[5]=(d*m*r-g*h*r+g*s*f-e*m*f-d*s*p+e*h*p)*R,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*R,t[7]=(o*h*r-d*l*r+d*s*c-e*h*c-o*s*f+e*l*f)*R,t[8]=v*R,t[9]=(g*u*r-d*_*r-g*n*f+e*_*f+d*n*p-e*u*p)*R,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*R,t[11]=(d*a*r-o*u*r-d*n*c+e*u*c+o*n*f-e*a*f)*R,t[12]=P*R,t[13]=(d*_*s-g*u*s+g*n*h-e*_*h-d*n*m+e*u*m)*R,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*R,t[15]=(o*u*s-d*a*s+d*n*l-e*u*l-o*n*h+e*a*h)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,u=a+a,h=r*c,f=r*d,g=r*u,_=o*d,m=o*u,p=a*u,M=l*c,x=l*d,v=l*u,P=n.x,C=n.y,R=n.z;return s[0]=(1-(_+p))*P,s[1]=(f+v)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(f-v)*C,s[5]=(1-(h+p))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(g+x)*R,s[9]=(m-M)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ri.set(s[0],s[1],s[2]).length();const o=Ri.set(s[4],s[5],s[6]).length(),a=Ri.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);const c=1/r,d=1/o,u=1/a;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=d,un.elements[5]*=d,un.elements[6]*=d,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,e.setFromRotationMatrix(un),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Fn){const l=this.elements,c=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s);let f,g;if(a===Fn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===gr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fn){const l=this.elements,c=1/(e-t),d=1/(n-s),u=1/(o-r),h=(e+t)*c,f=(n+s)*d;let g,_;if(a===Fn)g=(o+r)*u,_=-2*u;else if(a===gr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ri=new L,un=new me,ou=new L(0,0,0),au=new L(1,1,1),Wn=new L,Gs=new L,qe=new L,Ja=new me,Ka=new Ps;class En{constructor(t=0,e=0,n=0,s=En.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ja.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ja,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ka.setFromEuler(this),this.setFromQuaternion(Ka,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}En.DEFAULT_ORDER="XYZ";class bc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let lu=0;const ja=new L,Pi=new Ps,Pn=new me,ks=new L,cs=new L,cu=new L,du=new Ps,Qa=new L(1,0,0),tl=new L(0,1,0),el=new L(0,0,1),nl={type:"added"},uu={type:"removed"},Ii={type:"childadded",child:null},$r={type:"childremoved",child:null};class Ce extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new L,e=new En,n=new Ps,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Wt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(t,e){return Pi.setFromAxisAngle(t,e),this.quaternion.premultiply(Pi),this}rotateX(t){return this.rotateOnAxis(Qa,t)}rotateY(t){return this.rotateOnAxis(tl,t)}rotateZ(t){return this.rotateOnAxis(el,t)}translateOnAxis(t,e){return ja.copy(t).applyQuaternion(this.quaternion),this.position.add(ja.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qa,t)}translateY(t){return this.translateOnAxis(tl,t)}translateZ(t){return this.translateOnAxis(el,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ks.copy(t):ks.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(cs,ks,this.up):Pn.lookAt(ks,cs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uu),$r.child=t,this.dispatchEvent($r),$r.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nl),Ii.child=t,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,cu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),u=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new L(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new L,In=new L,qr=new L,Ln=new L,Li=new L,Di=new L,il=new L,Yr=new L,Zr=new L,Jr=new L,Kr=new he,jr=new he,Qr=new he;class pn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),In.subVectors(n,e),qr.subVectors(t,e);const o=hn.dot(hn),a=hn.dot(In),l=hn.dot(qr),c=In.dot(In),d=In.dot(qr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(c*l-a*d)*h,g=(o*d-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Kr.setScalar(0),jr.setScalar(0),Qr.setScalar(0),Kr.fromBufferAttribute(t,e),jr.fromBufferAttribute(t,n),Qr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kr,r.x),o.addScaledVector(jr,r.y),o.addScaledVector(Qr,r.z),o}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),In.subVectors(t,e),hn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),hn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Li.subVectors(s,n),Di.subVectors(r,n),Yr.subVectors(t,n);const l=Li.dot(Yr),c=Di.dot(Yr);if(l<=0&&c<=0)return e.copy(n);Zr.subVectors(t,s);const d=Li.dot(Zr),u=Di.dot(Zr);if(d>=0&&u<=d)return e.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Li,o);Jr.subVectors(t,r);const f=Li.dot(Jr),g=Di.dot(Jr);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Di,a);const m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return il.subVectors(r,s),a=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(il,a);const p=1/(m+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(Li,o).addScaledVector(Di,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function to(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Yd(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=to(o,r,t+1/3),this.g=to(o,r,t),this.b=to(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=Ec[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return oe.fromWorkingColorSpace(De.copy(this),t),Math.round(Zt(De.r*255,0,255))*65536+Math.round(Zt(De.g*255,0,255))*256+Math.round(Zt(De.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(De.copy(this),e);const n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=ke){oe.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,s=De.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Vs);const n=Or(Xn.h,Vs.h,e),s=Or(Xn.s,Vs.s,e),r=Or(Xn.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new te;te.NAMES=Ec;let hu=0;class is extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Gi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=So,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wn extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new L,Ws=new B;let fu=0;class en{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wa,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ws.fromBufferAttribute(this,e),Ws.applyMatrix3(t),this.setXY(e,Ws.x,Ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wa&&(t.usage=this.usage),t}}class wc extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tc extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pu=0;const Ke=new me,eo=new Ce,Ui=new L,Ye=new Is,ds=new Is,Ae=new L;class Re extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mc(t)?Tc:wc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return eo.lookAt(t),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors(Ye.min,ds.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,ds.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(ds.min),Ye.expandByPoint(ds.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Ae.fromBufferAttribute(a,c),l&&(Ui.fromBufferAttribute(t,c),Ae.add(Ui)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new L,l[I]=new L;const c=new L,d=new L,u=new L,h=new B,f=new B,g=new B,_=new L,m=new L;function p(I,w,y){c.fromBufferAttribute(n,I),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),h.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),d.sub(c),u.sub(c),f.sub(h),g.sub(h);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(D),a[I].add(_),a[w].add(_),a[y].add(_),l[I].add(m),l[w].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,w=M.length;I<w;++I){const y=M[I],D=y.start,k=y.count;for(let G=D,X=D+k;G<X;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const x=new L,v=new L,P=new L,C=new L;function R(I){P.fromBufferAttribute(s,I),C.copy(P);const w=a[I];x.copy(w),x.sub(P.multiplyScalar(P.dot(w))).normalize(),v.crossVectors(C,w);const D=v.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,D)}for(let I=0,w=M.length;I<w;++I){const y=M[I],D=y.start,k=y.count;for(let G=D,X=D+k;G<X;G+=3)R(t.getX(G+0)),R(t.getX(G+1)),R(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,d=new L,u=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let p=0;p<d;p++)h[g++]=c[f++]}return new en(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sl=new me,oi=new Sc,Xs=new wr,rl=new L,$s=new L,qs=new L,Ys=new L,no=new L,Zs=new L,ol=new L,Js=new L;class Qt extends Ce{constructor(t=new Re,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Zs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],u=r[l];d!==0&&(no.fromBufferAttribute(u,t),o?Zs.addScaledVector(no,d):Zs.addScaledVector(no.sub(e),d))}e.add(Zs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),oi.copy(t.ray).recast(t.near),!(Xs.containsPoint(oi.origin)===!1&&(oi.intersectSphere(Xs,rl)===null||oi.origin.distanceToSquared(rl)>(t.far-t.near)**2))&&(sl.copy(r).invert(),oi.copy(t.ray).applyMatrix4(sl),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,oi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,P=x;v<P;v+=3){const C=a.getX(v),R=a.getX(v+1),I=a.getX(v+2);s=Ks(this,p,t,n,c,d,u,C,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=Ks(this,o,t,n,c,d,u,M,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,P=x;v<P;v+=3){const C=v,R=v+1,I=v+2;s=Ks(this,p,t,n,c,d,u,C,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const M=m,x=m+1,v=m+2;s=Ks(this,o,t,n,c,d,u,M,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function mu(i,t,e,n,s,r,o,a){let l;if(t.side===Ue?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zn,a),l===null)return null;Js.copy(a),Js.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Js);return c<e.near||c>e.far?null:{distance:c,point:Js.clone(),object:i}}function Ks(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$s),i.getVertexPosition(l,qs),i.getVertexPosition(c,Ys);const d=mu(i,t,e,n,$s,qs,Ys,ol);if(d){const u=new L;pn.getBarycoord(ol,$s,qs,Ys,u),s&&(d.uv=pn.getInterpolatedAttribute(s,a,l,c,u,new B)),r&&(d.uv1=pn.getInterpolatedAttribute(r,a,l,c,u,new B)),o&&(d.normal=pn.getInterpolatedAttribute(o,a,l,c,u,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new L,materialIndex:0};pn.getNormal($s,qs,Ys,h.normal),d.face=h,d.barycoord=u}return d}class We extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(u,2));function g(_,m,p,M,x,v,P,C,R,I,w){const y=v/R,D=P/I,k=v/2,G=P/2,X=C/2,Z=R+1,H=I+1;let Y=0,$=0;const lt=new L;for(let _t=0;_t<H;_t++){const Et=_t*D-G;for(let Gt=0;Gt<Z;Gt++){const ee=Gt*y-k;lt[_]=ee*M,lt[m]=Et*x,lt[p]=X,c.push(lt.x,lt.y,lt.z),lt[_]=0,lt[m]=0,lt[p]=C>0?1:-1,d.push(lt.x,lt.y,lt.z),u.push(Gt/R),u.push(1-_t/I),Y+=1}}for(let _t=0;_t<I;_t++)for(let Et=0;Et<R;Et++){const Gt=h+Et+Z*_t,ee=h+Et+Z*(_t+1),K=h+(Et+1)+Z*(_t+1),ct=h+(Et+1)+Z*_t;l.push(Gt,ee,ct),l.push(ee,K,ct),$+=6}a.addGroup(f,$,w),f+=$,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ji(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=ji(i[e]);for(const s in n)t[s]=n[s]}return t}function gu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ac(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const _u={clone:ji,merge:Oe};var xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kn extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=gu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cc extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new L,al=new B,ll=new B;class Qe extends Cc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,al,ll),e.subVectors(ll,al)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ni=-90,Fi=1;class Mu extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qe(Ni,Fi,t,e);s.layers=this.layers,this.add(s);const r=new Qe(Ni,Fi,t,e);r.layers=this.layers,this.add(r);const o=new Qe(Ni,Fi,t,e);o.layers=this.layers,this.add(o);const a=new Qe(Ni,Fi,t,e);a.layers=this.layers,this.add(a);const l=new Qe(Ni,Fi,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Ni,Fi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rc extends ze{constructor(t,e,n,s,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yu extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Yn});r.uniforms.tEquirect.value=e;const o=new Qt(s,r),a=e.minFilter;return e.minFilter===gi&&(e.minFilter=yn),new Mu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Pt extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Su={type:"move"};class io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Su)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Pc extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const so=new L,bu=new L,Eu=new Wt;class hi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=so.subVectors(n,e).cross(bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(so),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Eu.getNormalMatrix(t),s=this.coplanarPoint(so).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new wr,js=new L;class ba{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],u=s[6],h=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],M=s[13],x=s[14],v=s[15];if(n[0].setComponents(l-r,h-c,m-f,v-p).normalize(),n[1].setComponents(l+r,h+c,m+f,v+p).normalize(),n[2].setComponents(l+o,h+d,m+g,v+M).normalize(),n[3].setComponents(l-o,h-d,m-g,v-M).normalize(),n[4].setComponents(l-a,h-u,m-_,v-x).normalize(),e===Fn)n[5].setComponents(l+a,h+u,m+_,v+x).normalize();else if(e===gr)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(js.x=s.normal.x>0?t.max.x:t.min.x,js.y=s.normal.y>0?t.max.y:t.min.y,js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ic extends is{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const cl=new me,oa=new Sc,Qs=new wr,tr=new L;class wu extends Ce{constructor(t=new Re,e=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(s),Qs.radius+=r,t.ray.intersectsSphere(Qs)===!1)return;cl.copy(s).invert(),oa.copy(t.ray).applyMatrix4(cl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,_=f;g<_;g++){const m=c.getX(g);tr.fromBufferAttribute(u,m),dl(tr,m,l,s,t,e,this)}}else{const h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,_=f;g<_;g++)tr.fromBufferAttribute(u,g),dl(tr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dl(i,t,e,n,s,r,o){const a=oa.distanceSqToPoint(i);if(a<e){const l=new L;oa.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Lc extends ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dc extends ze{constructor(t,e,n,s,r,o,a,l,c,d=ki){if(d!==ki&&d!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===ki&&(n=vi),n===void 0&&d===Ji&&(n=Zi),super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],h=n[s+1]-d,f=(o-d)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new B:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new L,s=[],r=[],o=[],a=new L,l=new me;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Zt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ea extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new B){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Tu extends Ea{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function wa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,u){let h=(o-r)/c-(a-r)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,f*=d,s(o,a,h,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const er=new L,ro=new wa,oo=new wa,ao=new wa;class vs extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(er.subVectors(s[0],s[1]).add(s[0]),c=er);const u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(er.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=er),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ro.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,_,m),oo.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,_,m),ao.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(ro.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),oo.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),ao.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(ro.calc(l),oo.calc(l),ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ul(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Au(i,t){const e=1-i;return e*e*t}function Cu(i,t){return 2*(1-i)*i*t}function Ru(i,t){return i*i*t}function ps(i,t,e,n){return Au(i,t)+Cu(i,e)+Ru(i,n)}function Pu(i,t){const e=1-i;return e*e*e*t}function Iu(i,t){const e=1-i;return 3*e*e*i*t}function Lu(i,t){return 3*(1-i)*i*i*t}function Du(i,t){return i*i*i*t}function ms(i,t,e,n,s){return Pu(i,t)+Iu(i,e)+Lu(i,n)+Du(i,s)}class Uc extends Tn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,s.x,r.x,o.x,a.x),ms(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Uu extends Tn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ms(t,s.x,r.x,o.x,a.x),ms(t,s.y,r.y,o.y,a.y),ms(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nc extends Tn{constructor(t=new B,e=new B){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new B){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nu extends Tn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fc extends Tn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,s.x,r.x,o.x),ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oc extends Tn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ps(t,s.x,r.x,o.x),ps(t,s.y,r.y,o.y),ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bc extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new B){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ul(a,l.x,c.x,d.x,u.x),ul(a,l.y,c.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this}}var xr=Object.freeze({__proto__:null,ArcCurve:Tu,CatmullRomCurve3:vs,CubicBezierCurve:Uc,CubicBezierCurve3:Uu,EllipseCurve:Ea,LineCurve:Nc,LineCurve3:Nu,QuadraticBezierCurve:Fc,QuadraticBezierCurve3:Oc,SplineCurve:Bc});class Fu extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new xr[s.type]().fromJSON(s))}return this}}class aa extends Fu{constructor(t){super(),this.type="Path",this.currentPoint=new B,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nc(this.currentPoint.clone(),new B(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Fc(this.currentPoint.clone(),new B(t,e),new B(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Uc(this.currentPoint.clone(),new B(t,e),new B(n,s),new B(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Ea(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Be extends Re{constructor(t=[new B(0,-.5),new B(.5,0),new B(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/e,u=new L,h=new B,f=new L,g=new L,_=new L;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){const x=n+M*d*s,v=Math.sin(x),P=Math.cos(x);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*v,u.y=t[C].y,u.z=t[C].x*P,o.push(u.x,u.y,u.z),h.x=M/e,h.y=C/(t.length-1),a.push(h.x,h.y);const R=l[3*C+0]*v,I=l[3*C+1],w=l[3*C+0]*P;c.push(R,I,w)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const v=x+M*t.length,P=v,C=v+t.length,R=v+t.length+1,I=v+1;r.push(P,C,I),r.push(R,I,C)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.points,t.segments,t.phiStart,t.phiLength)}}class Wi extends Be{constructor(t=1,e=1,n=4,s=8){const r=new aa;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Wi(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ms extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new L,d=new B;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/t+1)/2,d.y=(o[h+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class et extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],f=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function M(){const v=new L,P=new L;let C=0;const R=(e-t)/n;for(let I=0;I<=r;I++){const w=[],y=I/r,D=y*(e-t)+t;for(let k=0;k<=s;k++){const G=k/s,X=G*l+a,Z=Math.sin(X),H=Math.cos(X);P.x=D*Z,P.y=-y*n+m,P.z=D*H,u.push(P.x,P.y,P.z),v.set(Z,R,H).normalize(),h.push(v.x,v.y,v.z),f.push(G,1-y),w.push(g++)}_.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){const y=_[w][I],D=_[w+1][I],k=_[w+1][I+1],G=_[w][I+1];(t>0||w!==0)&&(d.push(y,D,G),C+=3),(e>0||w!==r-1)&&(d.push(D,k,G),C+=3)}c.addGroup(p,C,0),p+=C}function x(v){const P=g,C=new B,R=new L;let I=0;const w=v===!0?t:e,y=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*y,0),h.push(0,y,0),f.push(.5,.5),g++;const D=g;for(let k=0;k<=s;k++){const X=k/s*l+a,Z=Math.cos(X),H=Math.sin(X);R.x=w*H,R.y=m*y,R.z=w*Z,u.push(R.x,R.y,R.z),h.push(0,y,0),C.x=Z*.5+.5,C.y=H*.5*y+.5,f.push(C.x,C.y),g++}for(let k=0;k<s;k++){const G=P+k,X=D+k;v===!0?d.push(X,X+1,G):d.push(X+1,X,G),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new et(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mn extends et{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Mn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ta extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new L,v=new L,P=new L;for(let C=0;C<e.length;C+=3)f(e[C+0],x),f(e[C+1],v),f(e[C+2],P),l(x,v,P,M)}function l(M,x,v,P){const C=P+1,R=[];for(let I=0;I<=C;I++){R[I]=[];const w=M.clone().lerp(v,I/C),y=x.clone().lerp(v,I/C),D=C-I;for(let k=0;k<=D;k++)k===0&&I===C?R[I][k]=w:R[I][k]=w.clone().lerp(y,k/D)}for(let I=0;I<C;I++)for(let w=0;w<2*(C-I)-1;w++){const y=Math.floor(w/2);w%2===0?(h(R[I][y+1]),h(R[I+1][y]),h(R[I][y])):(h(R[I][y+1]),h(R[I+1][y+1]),h(R[I+1][y]))}}function c(M){const x=new L;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(M),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function d(){const M=new L;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const v=m(M)/2/Math.PI+.5,P=p(M)/Math.PI+.5;o.push(v,1-P)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const x=o[M+0],v=o[M+2],P=o[M+4],C=Math.max(x,v,P),R=Math.min(x,v,P);C>.9&&R<.1&&(x<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),P<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,x){const v=M*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const M=new L,x=new L,v=new L,P=new L,C=new B,R=new B,I=new B;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),C.set(o[y+0],o[y+1]),R.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),P.copy(M).add(x).add(v).divideScalar(3);const D=m(P);_(C,y+0,M,D),_(R,y+2,x,D),_(I,y+4,v,D)}}function _(M,x,v,P){P<0&&M.x===1&&(o[x]=M.x-1),v.x===0&&v.z===0&&(o[x]=P/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.vertices,t.indices,t.radius,t.details)}}class Tr extends aa{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}}class Ou{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=zc(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,d,u,h,f,g;if(s&&(o=ku(t,e,o,n)),t.length>80*n){l=d=t[0],c=u=t[1];for(let _=n;_<r;_+=n)h=t[_],f=t[_+1],h<l&&(l=h),f<c&&(c=f),h>d&&(d=h),f>u&&(u=f);g=Math.max(d-l,u-c),g=g!==0?32767/g:0}return ys(o,a,n,l,c,g,0),a}}function zc(i,t,e,n,s){let r,o;if(s===Qu(i,t,e,n)>0)for(r=t;r<e;r+=n)o=hl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=hl(r,i[r],i[r+1],o);return o&&Ar(o,o.next)&&(bs(o),o=o.next),o}function yi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ar(e,e.next)||_e(e.prev,e,e.next)===0)){if(bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ys(i,t,e,n,s,r,o){if(!i)return;!o&&r&&qu(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?zu(i,n,s,r):Bu(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),bs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hu(yi(i),t,e),ys(i,t,e,n,s,r,2)):o===2&&Gu(i,t,e,n,s,r):ys(yi(i),t,e,n,s,r,1);break}}}function Bu(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,d=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,h=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&zi(s,a,r,l,o,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zu(i,t,e,n){const s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,d=s.y,u=r.y,h=o.y,f=a<l?a<c?a:c:l<c?l:c,g=d<u?d<h?d:h:u<h?u:h,_=a>l?a>c?a:c:l>c?l:c,m=d>u?d>h?d:h:u>h?u:h,p=la(f,g,t,e,n),M=la(_,m,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&zi(a,d,l,u,c,h,x.x,x.y)&&_e(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&zi(a,d,l,u,c,h,v.x,v.y)&&_e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&zi(a,d,l,u,c,h,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&zi(a,d,l,u,c,h,v.x,v.y)&&_e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hu(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Ar(s,r)&&Hc(s,n,n.next,r)&&Ss(s,r)&&Ss(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),bs(n),bs(n.next),n=i=r),n=n.next}while(n!==i);return yi(n)}function Gu(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ju(o,a)){let l=Gc(o,a);o=yi(o,o.next),l=yi(l,l.next),ys(o,t,e,n,s,r,0),ys(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ku(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=zc(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Zu(c));for(s.sort(Vu),r=0;r<s.length;r++)e=Wu(s[r],e);return e}function Vu(i,t){return i.x-t.x}function Wu(i,t){const e=Xu(i,t);if(!e)return t;const n=Gc(e,i);return yi(n,n.next),yi(e,e.next)}function Xu(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const h=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,s=e.x<e.next.x?e:e.next,h===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let d=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&zi(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ss(e,i)&&(u<d||u===d&&(e.x>s.x||e.x===s.x&&$u(s,e)))&&(s=e,d=u)),e=e.next;while(e!==a);return s}function $u(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function qu(i,t,e,n){let s=i;do s.z===0&&(s.z=la(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yu(s)}function Yu(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function la(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zu(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ju(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ku(i,t)&&(Ss(i,t)&&Ss(t,i)&&ju(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||Ar(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ar(i,t){return i.x===t.x&&i.y===t.y}function Hc(i,t,e,n){const s=ir(_e(i,t,e)),r=ir(_e(i,t,n)),o=ir(_e(e,n,i)),a=ir(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&nr(i,e,t)||r===0&&nr(i,n,t)||o===0&&nr(e,i,n)||a===0&&nr(e,t,n))}function nr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ir(i){return i>0?1:i<0?-1:0}function Ku(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ss(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function ju(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gc(i,t){const e=new ca(i.i,i.x,i.y),n=new ca(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hl(i,t,e,n){const s=new ca(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ca(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qu(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Jn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Jn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];fl(t),pl(n,t);let o=t.length;e.forEach(fl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,pl(n,e[l]);const a=Ou.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function fl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function pl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class gs extends Re{constructor(t=new Tr([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:th;let x,v=!1,P,C,R,I;p&&(x=p.getSpacedPoints(d),v=!0,h=!1,P=p.computeFrenetFrames(d,!1),C=new L,R=new L,I=new L),h||(m=0,f=0,g=0,_=0);const w=a.extractPoints(c);let y=w.shape;const D=w.holes;if(!Jn.isClockWise(y)){y=y.reverse();for(let st=0,it=D.length;st<it;st++){const A=D[st];Jn.isClockWise(A)&&(D[st]=A.reverse())}}const G=Jn.triangulateShape(y,D),X=y;for(let st=0,it=D.length;st<it;st++){const A=D[st];y=y.concat(A)}function Z(st,it,A){return it||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(it,A)}const H=y.length,Y=G.length;function $(st,it,A){let Dt,rt,St;const ut=st.x-it.x,Ot=st.y-it.y,xt=A.x-st.x,T=A.y-st.y,S=ut*ut+Ot*Ot,z=ut*T-Ot*xt;if(Math.abs(z)>Number.EPSILON){const J=Math.sqrt(S),nt=Math.sqrt(xt*xt+T*T),j=it.x-Ot/J,Lt=it.y+ut/J,pt=A.x-T/nt,yt=A.y+xt/nt,Jt=((pt-j)*T-(yt-Lt)*xt)/(ut*T-Ot*xt);Dt=j+ut*Jt-st.x,rt=Lt+Ot*Jt-st.y;const at=Dt*Dt+rt*rt;if(at<=2)return new B(Dt,rt);St=Math.sqrt(at/2)}else{let J=!1;ut>Number.EPSILON?xt>Number.EPSILON&&(J=!0):ut<-Number.EPSILON?xt<-Number.EPSILON&&(J=!0):Math.sign(Ot)===Math.sign(T)&&(J=!0),J?(Dt=-Ot,rt=ut,St=Math.sqrt(S)):(Dt=ut,rt=Ot,St=Math.sqrt(S/2))}return new B(Dt/St,rt/St)}const lt=[];for(let st=0,it=X.length,A=it-1,Dt=st+1;st<it;st++,A++,Dt++)A===it&&(A=0),Dt===it&&(Dt=0),lt[st]=$(X[st],X[A],X[Dt]);const _t=[];let Et,Gt=lt.concat();for(let st=0,it=D.length;st<it;st++){const A=D[st];Et=[];for(let Dt=0,rt=A.length,St=rt-1,ut=Dt+1;Dt<rt;Dt++,St++,ut++)St===rt&&(St=0),ut===rt&&(ut=0),Et[Dt]=$(A[Dt],A[St],A[ut]);_t.push(Et),Gt=Gt.concat(Et)}for(let st=0;st<m;st++){const it=st/m,A=f*Math.cos(it*Math.PI/2),Dt=g*Math.sin(it*Math.PI/2)+_;for(let rt=0,St=X.length;rt<St;rt++){const ut=Z(X[rt],lt[rt],Dt);dt(ut.x,ut.y,-A)}for(let rt=0,St=D.length;rt<St;rt++){const ut=D[rt];Et=_t[rt];for(let Ot=0,xt=ut.length;Ot<xt;Ot++){const T=Z(ut[Ot],Et[Ot],Dt);dt(T.x,T.y,-A)}}}const ee=g+_;for(let st=0;st<H;st++){const it=h?Z(y[st],Gt[st],ee):y[st];v?(R.copy(P.normals[0]).multiplyScalar(it.x),C.copy(P.binormals[0]).multiplyScalar(it.y),I.copy(x[0]).add(R).add(C),dt(I.x,I.y,I.z)):dt(it.x,it.y,0)}for(let st=1;st<=d;st++)for(let it=0;it<H;it++){const A=h?Z(y[it],Gt[it],ee):y[it];v?(R.copy(P.normals[st]).multiplyScalar(A.x),C.copy(P.binormals[st]).multiplyScalar(A.y),I.copy(x[st]).add(R).add(C),dt(I.x,I.y,I.z)):dt(A.x,A.y,u/d*st)}for(let st=m-1;st>=0;st--){const it=st/m,A=f*Math.cos(it*Math.PI/2),Dt=g*Math.sin(it*Math.PI/2)+_;for(let rt=0,St=X.length;rt<St;rt++){const ut=Z(X[rt],lt[rt],Dt);dt(ut.x,ut.y,u+A)}for(let rt=0,St=D.length;rt<St;rt++){const ut=D[rt];Et=_t[rt];for(let Ot=0,xt=ut.length;Ot<xt;Ot++){const T=Z(ut[Ot],Et[Ot],Dt);v?dt(T.x,T.y+x[d-1].y,x[d-1].x+A):dt(T.x,T.y,u+A)}}}K(),ct();function K(){const st=s.length/3;if(h){let it=0,A=H*it;for(let Dt=0;Dt<Y;Dt++){const rt=G[Dt];Ut(rt[2]+A,rt[1]+A,rt[0]+A)}it=d+m*2,A=H*it;for(let Dt=0;Dt<Y;Dt++){const rt=G[Dt];Ut(rt[0]+A,rt[1]+A,rt[2]+A)}}else{for(let it=0;it<Y;it++){const A=G[it];Ut(A[2],A[1],A[0])}for(let it=0;it<Y;it++){const A=G[it];Ut(A[0]+H*d,A[1]+H*d,A[2]+H*d)}}n.addGroup(st,s.length/3-st,0)}function ct(){const st=s.length/3;let it=0;wt(X,it),it+=X.length;for(let A=0,Dt=D.length;A<Dt;A++){const rt=D[A];wt(rt,it),it+=rt.length}n.addGroup(st,s.length/3-st,1)}function wt(st,it){let A=st.length;for(;--A>=0;){const Dt=A;let rt=A-1;rt<0&&(rt=st.length-1);for(let St=0,ut=d+m*2;St<ut;St++){const Ot=H*St,xt=H*(St+1),T=it+Dt+Ot,S=it+rt+Ot,z=it+rt+xt,J=it+Dt+xt;Yt(T,S,z,J)}}}function dt(st,it,A){l.push(st),l.push(it),l.push(A)}function Ut(st,it,A){It(st),It(it),It(A);const Dt=s.length/3,rt=M.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);Kt(rt[0]),Kt(rt[1]),Kt(rt[2])}function Yt(st,it,A,Dt){It(st),It(it),It(Dt),It(it),It(A),It(Dt);const rt=s.length/3,St=M.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Kt(St[0]),Kt(St[1]),Kt(St[3]),Kt(St[1]),Kt(St[2]),Kt(St[3])}function It(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Kt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return eh(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xr[s.type]().fromJSON(s)),new gs(n,t.options)}}const th={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new B(r,o),new B(a,l),new B(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],u=t[n*3+2],h=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new B(o,1-l),new B(c,1-u),new B(h,1-g),new B(_,1-p)]:[new B(a,1-l),new B(d,1-u),new B(f,1-g),new B(m,1-p)]}};function eh(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Cr extends Ta{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Cr(t.radius,t.detail)}}class _n extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,u=t/a,h=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const M=p*h-o;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-M,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const x=M+c*p,v=M+c*(p+1),P=M+1+c*(p+1),C=M+1+c*p;f.push(x,v,C),f.push(v,P,C)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.widthSegments,t.heightSegments)}}class Aa extends Re{constructor(t=new Tr([new B(0,.5),new B(-.5,-.5),new B(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function c(d){const u=s.length/3,h=d.extractPoints(e);let f=h.shape;const g=h.holes;Jn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];Jn.isClockWise(M)===!0&&(g[m]=M.reverse())}const _=Jn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];f=f.concat(M)}for(let m=0,p=f.length;m<p;m++){const M=f[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,p=_.length;m<p;m++){const M=_[m],x=M[0]+u,v=M[1]+u,P=M[2]+u;n.push(x,v,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return nh(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Aa(n,t.curveSegments)}}function nh(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class qt extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],u=new L,h=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){const C=P/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(C+v,1-x),M.push(c++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=d[p][M+1],v=d[p][M],P=d[p+1][M],C=d[p+1][M+1];(p!==0||o>0)&&f.push(x,v,C),(p!==n-1||l<Math.PI)&&f.push(v,P,C)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ee extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],d=new L,u=new L,h=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qi extends Re{constructor(t=new Oc(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,l=new L,c=new B;let d=new L;const u=[],h=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),p()}function m(x){d=t.getPointAt(x/e,d);const v=o.normals[x],P=o.binormals[x];for(let C=0;C<=s;C++){const R=C/s*Math.PI*2,I=Math.sin(R),w=-Math.cos(R);l.x=w*v.x+I*P.x,l.y=w*v.y+I*P.y,l.z=w*v.z+I*P.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const P=(s+1)*(x-1)+(v-1),C=(s+1)*x+(v-1),R=(s+1)*x+v,I=(s+1)*(x-1)+v;g.push(P,C,I),g.push(C,R,I)}}function M(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)c.x=x/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qi(new xr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class xn extends is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ih extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class sh extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ca extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class rh extends Ca{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const lo=new me,ml=new L,gl=new L;class kc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ml.setFromMatrixPosition(t.matrixWorld),e.position.copy(ml),gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gl),e.updateMatrixWorld(),lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(lo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const _l=new me,us=new L,co=new L;class oh extends kc{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new B(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),us.setFromMatrixPosition(t.matrixWorld),n.position.copy(us),co.copy(n.position),co.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(co),n.updateMatrixWorld(),s.makeTranslation(-us.x,-us.y,-us.z),_l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l)}}class Vc extends Ca{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vr extends Cc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ah extends kc{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xl extends Ca{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lh extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}function vl(i,t,e,n){const s=ch(n);switch(e){case uc:return i*t;case fc:return i*t;case pc:return i*t*2;case mc:return i*t/s.components*s.byteLength;case va:return i*t/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case Ma:return i*t*2/s.components*s.byteLength;case hc:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case ya:return i*t*4/s.components*s.byteLength;case cr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:case Fo:return Math.max(i,16)*Math.max(t,8)/4;case Do:case No:return Math.max(i,8)*Math.max(t,8)/2;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fr:case ta:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ia:case sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ch(i){switch(i){case Hn:case lc:return{byteLength:1,components:1};case xs:case cc:case Rs:return{byteLength:2,components:1};case _a:case xa:return{byteLength:2,components:4};case vi:case ga:case Nn:return{byteLength:4,components:1};case dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ma);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dh(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hh=`#ifdef USE_ALPHAHASH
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
#endif`,fh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_h=`#ifdef USE_AOMAP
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
#endif`,xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vh=`#ifdef USE_BATCHING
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
#endif`,Mh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eh=`#ifdef USE_IRIDESCENCE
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
#endif`,wh=`#ifdef USE_BUMPMAP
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
#endif`,Th=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ph=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uh=`#define PI 3.141592653589793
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
} // validated`,Nh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fh=`vec3 transformedNormal = objectNormal;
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
#endif`,Oh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gh="gl_FragColor = linearToOutputTexel( gl_FragColor );",kh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xh=`#ifdef USE_ENVMAP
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
#endif`,$h=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qh=`#ifdef USE_ENVMAP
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
#endif`,Yh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jh=`#ifdef USE_GRADIENTMAP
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
}`,Qh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,df=`struct PhysicalMaterial {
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
}`,uf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jf=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,v0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,I0=`#define NORMAL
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
}`,L0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,N0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,B0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,k0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:uh,alphahash_pars_fragment:hh,alphamap_fragment:fh,alphamap_pars_fragment:ph,alphatest_fragment:mh,alphatest_pars_fragment:gh,aomap_fragment:_h,aomap_pars_fragment:xh,batching_pars_vertex:vh,batching_vertex:Mh,begin_vertex:yh,beginnormal_vertex:Sh,bsdfs:bh,iridescence_fragment:Eh,bumpmap_pars_fragment:wh,clipping_planes_fragment:Th,clipping_planes_pars_fragment:Ah,clipping_planes_pars_vertex:Ch,clipping_planes_vertex:Rh,color_fragment:Ph,color_pars_fragment:Ih,color_pars_vertex:Lh,color_vertex:Dh,common:Uh,cube_uv_reflection_fragment:Nh,defaultnormal_vertex:Fh,displacementmap_pars_vertex:Oh,displacementmap_vertex:Bh,emissivemap_fragment:zh,emissivemap_pars_fragment:Hh,colorspace_fragment:Gh,colorspace_pars_fragment:kh,envmap_fragment:Vh,envmap_common_pars_fragment:Wh,envmap_pars_fragment:Xh,envmap_pars_vertex:$h,envmap_physical_pars_fragment:sf,envmap_vertex:qh,fog_vertex:Yh,fog_pars_vertex:Zh,fog_fragment:Jh,fog_pars_fragment:Kh,gradientmap_pars_fragment:jh,lightmap_pars_fragment:Qh,lights_lambert_fragment:tf,lights_lambert_pars_fragment:ef,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:of,lights_phong_fragment:af,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:df,lights_fragment_begin:uf,lights_fragment_maps:hf,lights_fragment_end:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:_f,map_fragment:xf,map_pars_fragment:vf,map_particle_fragment:Mf,map_particle_pars_fragment:yf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:bf,morphinstance_vertex:Ef,morphcolor_vertex:wf,morphnormal_vertex:Tf,morphtarget_pars_vertex:Af,morphtarget_vertex:Cf,normal_fragment_begin:Rf,normal_fragment_maps:Pf,normal_pars_fragment:If,normal_pars_vertex:Lf,normal_vertex:Df,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Ff,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Bf,opaque_fragment:zf,packing:Hf,premultiplied_alpha_fragment:Gf,project_vertex:kf,dithering_fragment:Vf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:$f,shadowmap_pars_fragment:qf,shadowmap_pars_vertex:Yf,shadowmap_vertex:Zf,shadowmask_pars_fragment:Jf,skinbase_vertex:Kf,skinning_pars_vertex:jf,skinning_vertex:Qf,skinnormal_vertex:t0,specularmap_fragment:e0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:s0,transmission_fragment:r0,transmission_pars_fragment:o0,uv_pars_fragment:a0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:d0,background_vert:u0,background_frag:h0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:_0,depth_frag:x0,distanceRGBA_vert:v0,distanceRGBA_frag:M0,equirect_vert:y0,equirect_frag:S0,linedashed_vert:b0,linedashed_frag:E0,meshbasic_vert:w0,meshbasic_frag:T0,meshlambert_vert:A0,meshlambert_frag:C0,meshmatcap_vert:R0,meshmatcap_frag:P0,meshnormal_vert:I0,meshnormal_frag:L0,meshphong_vert:D0,meshphong_frag:U0,meshphysical_vert:N0,meshphysical_frag:F0,meshtoon_vert:O0,meshtoon_frag:B0,points_vert:z0,points_frag:H0,shadow_vert:G0,shadow_frag:k0,sprite_vert:V0,sprite_frag:W0},ft={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},vn={basic:{uniforms:Oe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Oe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new te(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Oe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Oe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Oe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new te(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Oe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Oe([ft.points,ft.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Oe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Oe([ft.common,ft.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Oe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Oe([ft.sprite,ft.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Oe([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Oe([ft.lights,ft.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};vn.physical={uniforms:Oe([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const sr={r:0,b:0,g:0},li=new En,X0=new me;function $0(i,t,e,n,s,r,o){const a=new te(0);let l=r===!0?0:1,c,d,u=null,h=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const P=g(x);P===null?p(a,l):P&&P.isColor&&(p(P,1),v=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const P=g(v);P&&(P.isCubeTexture||P.mapping===Er)?(d===void 0&&(d=new Qt(new We(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:ji(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),li.copy(v.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(li)),d.material.toneMapped=oe.getTransfer(P.colorSpace)!==ue,(u!==P||h!==P.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=P,h=P.version,f=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Qt(new _n(2,2),new Kn({name:"BackgroundMaterial",uniforms:ji(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(P.colorSpace)!==ue,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||h!==P.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,h=P.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(sr,Ac(i)),n.buffers.color.setClear(sr.r,sr.g,sr.b,v,o)}function M(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:M}}function q0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(y,D,k,G,X){let Z=!1;const H=u(G,k,D);r!==H&&(r=H,c(r.object)),Z=f(y,G,k,X),Z&&g(y,G,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(y,D,k,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function u(y,D,k){const G=k.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let Z=X[D.id];Z===void 0&&(Z={},X[D.id]=Z);let H=Z[G];return H===void 0&&(H=h(l()),Z[G]=H),H}function h(y){const D=[],k=[],G=[];for(let X=0;X<e;X++)D[X]=0,k[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:G,object:y,attributes:{},index:null}}function f(y,D,k,G){const X=r.attributes,Z=D.attributes;let H=0;const Y=k.getAttributes();for(const $ in Y)if(Y[$].location>=0){const _t=X[$];let Et=Z[$];if(Et===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(Et=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(Et=y.instanceColor)),_t===void 0||_t.attribute!==Et||Et&&_t.data!==Et.data)return!0;H++}return r.attributesNum!==H||r.index!==G}function g(y,D,k,G){const X={},Z=D.attributes;let H=0;const Y=k.getAttributes();for(const $ in Y)if(Y[$].location>=0){let _t=Z[$];_t===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor));const Et={};Et.attribute=_t,_t&&_t.data&&(Et.data=_t.data),X[$]=Et,H++}r.attributes=X,r.attributesNum=H,r.index=G}function _(){const y=r.newAttributes;for(let D=0,k=y.length;D<k;D++)y[D]=0}function m(y){p(y,0)}function p(y,D){const k=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;k[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),X[y]!==D&&(i.vertexAttribDivisor(y,D),X[y]=D)}function M(){const y=r.newAttributes,D=r.enabledAttributes;for(let k=0,G=D.length;k<G;k++)D[k]!==y[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function x(y,D,k,G,X,Z,H){H===!0?i.vertexAttribIPointer(y,D,k,X,Z):i.vertexAttribPointer(y,D,k,G,X,Z)}function v(y,D,k,G){_();const X=G.attributes,Z=k.getAttributes(),H=D.defaultAttributeValues;for(const Y in Z){const $=Z[Y];if($.location>=0){let lt=X[Y];if(lt===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(lt=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(lt=y.instanceColor)),lt!==void 0){const _t=lt.normalized,Et=lt.itemSize,Gt=t.get(lt);if(Gt===void 0)continue;const ee=Gt.buffer,K=Gt.type,ct=Gt.bytesPerElement,wt=K===i.INT||K===i.UNSIGNED_INT||lt.gpuType===ga;if(lt.isInterleavedBufferAttribute){const dt=lt.data,Ut=dt.stride,Yt=lt.offset;if(dt.isInstancedInterleavedBuffer){for(let It=0;It<$.locationSize;It++)p($.location+It,dt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let It=0;It<$.locationSize;It++)m($.location+It);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let It=0;It<$.locationSize;It++)x($.location+It,Et/$.locationSize,K,_t,Ut*ct,(Yt+Et/$.locationSize*It)*ct,wt)}else{if(lt.isInstancedBufferAttribute){for(let dt=0;dt<$.locationSize;dt++)p($.location+dt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let dt=0;dt<$.locationSize;dt++)m($.location+dt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let dt=0;dt<$.locationSize;dt++)x($.location+dt,Et/$.locationSize,K,_t,Et*ct,Et/$.locationSize*dt*ct,wt)}}else if(H!==void 0){const _t=H[Y];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv($.location,_t);break;case 3:i.vertexAttrib3fv($.location,_t);break;case 4:i.vertexAttrib4fv($.location,_t);break;default:i.vertexAttrib1fv($.location,_t)}}}}M()}function P(){I();for(const y in n){const D=n[y];for(const k in D){const G=D[k];for(const X in G)d(G[X].object),delete G[X];delete D[k]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const k in D){const G=D[k];for(const X in G)d(G[X].object),delete G[X];delete D[k]}delete n[y.id]}function R(y){for(const D in n){const k=n[D];if(k[y.id]===void 0)continue;const G=k[y.id];for(const X in G)d(G[X].object),delete G[X];delete k[y.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Y0(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),e.update(d,n,u))}function a(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function l(c,d,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_]*h[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Z0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==mn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const I=R===Rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Hn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Nn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:P,maxSamples:C}}function J0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new hi,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{const M=r?0:n,x=M*4;let v=p.clippingState||null;l.value=v,v=d(g,h,x,f);for(let P=0;P!==x;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function K0(i){let t=new WeakMap;function e(o,a){return a===Po?o.mapping=qi:a===Io&&(o.mapping=Yi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Po||a===Io)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new yu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Hi=4,Ml=[.125,.215,.35,.446,.526,.582],mi=20,uo=new vr,yl=new te;let ho=null,fo=0,po=0,mo=!1;const fi=(1+Math.sqrt(5))/2,Oi=1/fi,Sl=[new L(-fi,Oi,0),new L(fi,Oi,0),new L(-Oi,0,fi),new L(Oi,0,fi),new L(0,fi,-Oi),new L(0,fi,Oi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],j0=new L;class da{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=j0}=r;ho=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ho,fo,po),this._renderer.xr.enabled=mo,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ho=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Rs,format:mn,colorSpace:Ki,depthBuffer:!1},s=bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(r)),this._blurMaterial=tp(r,t,e)}return s}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,uo)}_sceneToCubeUV(t,e,n,s,r){const l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(yl),u.toneMapping=Zn,u.autoClear=!1;const g=new wn({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),_=new Qt(new We,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(yl),m=!0);for(let M=0;M<6;M++){const x=M%3;x===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[M],r.y,r.z)):x===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[M]));const v=this._cubeSize;rr(s,x*v,M>2?v:0,v,v),u.setRenderTarget(s),m&&u.render(_,l),u.render(t,l)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===qi||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=El());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,uo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Sl[(s-r-1)%Sl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new Qt(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*mi-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):mi;m>mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);const p=[];let M=0;for(let R=0;R<mi;++R){const I=R/_,w=Math.exp(-I*I/2);p.push(w),R===0?M+=w:R<m&&(M+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;const v=this._sizeLods[s],P=3*v*(s>x-Hi?s-x+Hi:0),C=4*(this._cubeSize-v);rr(e,P,C,3*v,2*v),l.setRenderTarget(e),l.render(u,uo)}}function Q0(i){const t=[],e=[],n=[];let s=i;const r=i-Hi+1+Ml.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Hi?l=Ml[o-i+Hi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){const R=C%3*2/3-1,I=C>2?0:-1,w=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];M.set(w,_*g*C),x.set(h,m*g*C);const y=[C,C,C,C,C,C];v.set(y,p*g*C)}const P=new Re;P.setAttribute("position",new en(M,_)),P.setAttribute("uv",new en(x,m)),P.setAttribute("faceIndex",new en(v,p)),t.push(P),s>Hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bl(i,t,e){const n=new Mi(i,t,e);return n.texture.mapping=Er,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tp(i,t,e){const n=new Float32Array(mi),s=new L(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function El(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ra(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function wl(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ra(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ra(){return`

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
	`}function ep(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Po||l===Io,d=l===qi||l===Yi;if(c||d){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new da(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new da(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function np(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ui("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ip(i,t,e,n){const s={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(u){const h=u.attributes;for(const f in h)t.update(h[f],i.ARRAY_BUFFER)}function c(u){const h=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const P=M[x+0],C=M[x+1],R=M[x+2];h.push(P,C,C,R,R,P)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const P=x+0,C=x+1,R=x+2;h.push(P,C,C,R,R,P)}}else return;const m=new(Mc(h)?Tc:wc)(h,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function d(u){const h=r.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function sp(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),e.update(f,n,g))}function d(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(h,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function rp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function op(i,t,e){const n=new WeakMap,s=new he;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let P=a.attributes.position.count*v,C=1;P>t.maxTextureSize&&(C=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*C*4*u),I=new yc(R,P,C,u);I.type=Nn,I.needsUpdate=!0;const w=v*4;for(let D=0;D<u;D++){const k=p[D],G=M[D],X=x[D],Z=P*C*4*D;for(let H=0;H<k.count;H++){const Y=H*w;g===!0&&(s.fromBufferAttribute(k,H),R[Z+Y+0]=s.x,R[Z+Y+1]=s.y,R[Z+Y+2]=s.z,R[Z+Y+3]=0),_===!0&&(s.fromBufferAttribute(G,H),R[Z+Y+4]=s.x,R[Z+Y+5]=s.y,R[Z+Y+6]=s.z,R[Z+Y+7]=0),m===!0&&(s.fromBufferAttribute(X,H),R[Z+Y+8]=s.x,R[Z+Y+9]=s.y,R[Z+Y+10]=s.z,R[Z+Y+11]=X.itemSize===4?s.w:1)}}h={count:u,texture:I,size:new B(P,C)},n.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ap(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,u=t.get(l,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Xc=new ze,Tl=new Dc(1,1),$c=new yc,qc=new su,Yc=new Rc,Al=[],Cl=[],Rl=new Float32Array(16),Pl=new Float32Array(9),Il=new Float32Array(4);function ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Al[s];if(r===void 0&&(r=new Float32Array(s),Al[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rr(i,t){let e=Cl[t];e===void 0&&(e=new Int32Array(t),Cl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function hp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Il.set(n),i.uniformMatrix2fv(this.addr,!1,Il),Te(e,n)}}function fp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Pl.set(n),i.uniformMatrix3fv(this.addr,!1,Pl),Te(e,n)}}function pp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Rl.set(n),i.uniformMatrix4fv(this.addr,!1,Rl),Te(e,n)}}function mp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function _p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function vp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function Sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function bp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tl.compareFunction=vc,r=Tl):r=Xc,e.setTexture2D(t||r,s)}function Ep(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qc,s)}function wp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yc,s)}function Tp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$c,s)}function Ap(i){switch(i){case 5126:return lp;case 35664:return cp;case 35665:return dp;case 35666:return up;case 35674:return hp;case 35675:return fp;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return gp;case 35668:case 35672:return _p;case 35669:case 35673:return xp;case 5125:return vp;case 36294:return Mp;case 36295:return yp;case 36296:return Sp;case 35678:case 36198:case 36298:case 36306:case 35682:return bp;case 35679:case 36299:case 36307:return Ep;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Tp}}function Cp(i,t){i.uniform1fv(this.addr,t)}function Rp(i,t){const e=ss(t,this.size,2);i.uniform2fv(this.addr,e)}function Pp(i,t){const e=ss(t,this.size,3);i.uniform3fv(this.addr,e)}function Ip(i,t){const e=ss(t,this.size,4);i.uniform4fv(this.addr,e)}function Lp(i,t){const e=ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dp(i,t){const e=ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Up(i,t){const e=ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Np(i,t){i.uniform1iv(this.addr,t)}function Fp(i,t){i.uniform2iv(this.addr,t)}function Op(i,t){i.uniform3iv(this.addr,t)}function Bp(i,t){i.uniform4iv(this.addr,t)}function zp(i,t){i.uniform1uiv(this.addr,t)}function Hp(i,t){i.uniform2uiv(this.addr,t)}function Gp(i,t){i.uniform3uiv(this.addr,t)}function kp(i,t){i.uniform4uiv(this.addr,t)}function Vp(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Xc,r[o])}function Wp(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qc,r[o])}function Xp(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yc,r[o])}function $p(i,t,e){const n=this.cache,s=t.length,r=Rr(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$c,r[o])}function qp(i){switch(i){case 5126:return Cp;case 35664:return Rp;case 35665:return Pp;case 35666:return Ip;case 35674:return Lp;case 35675:return Dp;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return Fp;case 35668:case 35672:return Op;case 35669:case 35673:return Bp;case 5125:return zp;case 36294:return Hp;case 36295:return Gp;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return $p}}class Yp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ap(e.type)}}class Zp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qp(e.type)}}class Jp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const go=/(\w+)(\])?(\[|\.)?/g;function Ll(i,t){i.seq.push(t),i.map[t.id]=t}function Kp(i,t,e){const n=i.name,s=n.length;for(go.lastIndex=0;;){const r=go.exec(n),o=go.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ll(e,c===void 0?new Yp(a,i,t):new Zp(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Jp(a),Ll(e,u)),e=u}}}class pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Kp(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Dl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jp=37297;let Qp=0;function tm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ul=new Wt;function em(i){oe._getMatrix(Ul,oe.workingColorSpace,i);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+tm(i.getShaderSource(t),o)}else return s}function nm(i,t){const e=em(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function im(i,t){let e;switch(t){case Id:e="Linear";break;case Ld:e="Reinhard";break;case Dd:e="Cineon";break;case oc:e="ACESFilmic";break;case Nd:e="AgX";break;case Fd:e="Neutral";break;case Ud:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const or=new L;function sm(){oe.getLuminanceCoefficients(or);const i=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function om(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function am(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function fs(i){return i!==""}function Fl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ol(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(i){return i.replace(lm,dm)}const cm=new Map;function dm(i,t){let e=$t[t];if(e===void 0){const n=cm.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ua(e)}const um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bl(i){return i.replace(um,hm)}function hm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function fm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function pm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:t="ENVMAP_TYPE_CUBE";break;case Er:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function gm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rc:t="ENVMAP_BLENDING_MULTIPLY";break;case Rd:t="ENVMAP_BLENDING_MIX";break;case Pd:t="ENVMAP_BLENDING_ADD";break}return t}function _m(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=fm(e),c=pm(e),d=mm(e),u=gm(e),h=_m(e),f=rm(e),g=om(r),_=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fs).join(`
`),p.length>0&&(p+=`
`)):(m=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),p=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Zn?im("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,nm("linearToOutputTexel",e.outputColorSpace),sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=ua(o),o=Fl(o,e),o=Ol(o,e),a=ua(a),a=Fl(a,e),a=Ol(a,e),o=Bl(o),a=Bl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,v=M+p+a,P=Dl(s,s.VERTEX_SHADER,x),C=Dl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(D){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),G=s.getShaderInfoLog(P).trim(),X=s.getShaderInfoLog(C).trim();let Z=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,C);else{const Y=Nl(s,P,"vertex"),$=Nl(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+k+`
`+Y+`
`+$)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||X==="")&&(H=!1);H&&(D.diagnostics={runnable:Z,programLog:k,vertexShader:{log:G,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(P),s.deleteShader(C),I=new pr(s,_),w=am(s,_)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,jp)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=C,this}let vm=0;class Mm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ym(t),e.set(t,n)),n}}class ym{constructor(t){this.id=vm++,this.code=t,this.usedTimes=0}}function Sm(i,t,e,n,s,r,o){const a=new bc,l=new Mm,c=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,D,k,G){const X=k.fog,Z=G.geometry,H=w.isMeshStandardMaterial?k.environment:null,Y=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),$=Y&&Y.mapping===Er?Y.image.height:null,lt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const _t=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Et=_t!==void 0?_t.length:0;let Gt=0;Z.morphAttributes.position!==void 0&&(Gt=1),Z.morphAttributes.normal!==void 0&&(Gt=2),Z.morphAttributes.color!==void 0&&(Gt=3);let ee,K,ct,wt;if(lt){const de=vn[lt];ee=de.vertexShader,K=de.fragmentShader}else ee=w.vertexShader,K=w.fragmentShader,l.update(w),ct=l.getVertexShaderID(w),wt=l.getFragmentShaderID(w);const dt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Yt=G.isInstancedMesh===!0,It=G.isBatchedMesh===!0,Kt=!!w.map,st=!!w.matcap,it=!!Y,A=!!w.aoMap,Dt=!!w.lightMap,rt=!!w.bumpMap,St=!!w.normalMap,ut=!!w.displacementMap,Ot=!!w.emissiveMap,xt=!!w.metalnessMap,T=!!w.roughnessMap,S=w.anisotropy>0,z=w.clearcoat>0,J=w.dispersion>0,nt=w.iridescence>0,j=w.sheen>0,Lt=w.transmission>0,pt=S&&!!w.anisotropyMap,yt=z&&!!w.clearcoatMap,Jt=z&&!!w.clearcoatNormalMap,at=z&&!!w.clearcoatRoughnessMap,Tt=nt&&!!w.iridescenceMap,Bt=nt&&!!w.iridescenceThicknessMap,zt=j&&!!w.sheenColorMap,At=j&&!!w.sheenRoughnessMap,jt=!!w.specularMap,Xt=!!w.specularColorMap,fe=!!w.specularIntensityMap,U=Lt&&!!w.transmissionMap,mt=Lt&&!!w.thicknessMap,q=!!w.gradientMap,tt=!!w.alphaMap,Mt=w.alphaTest>0,vt=!!w.alphaHash,Vt=!!w.extensions;let xe=Zn;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Ie={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:K,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:wt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:It,batchingColor:It&&G._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&G.instanceColor!==null,instancingMorph:Yt&&G.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ki,alphaToCoverage:!!w.alphaToCoverage,map:Kt,matcap:st,envMap:it,envMapMode:it&&Y.mapping,envMapCubeUVHeight:$,aoMap:A,lightMap:Dt,bumpMap:rt,normalMap:St,displacementMap:h&&ut,emissiveMap:Ot,normalMapObjectSpace:St&&w.normalMapType===Hd,normalMapTangentSpace:St&&w.normalMapType===xc,metalnessMap:xt,roughnessMap:T,anisotropy:S,anisotropyMap:pt,clearcoat:z,clearcoatMap:yt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:at,dispersion:J,iridescence:nt,iridescenceMap:Tt,iridescenceThicknessMap:Bt,sheen:j,sheenColorMap:zt,sheenRoughnessMap:At,specularMap:jt,specularColorMap:Xt,specularIntensityMap:fe,transmission:Lt,transmissionMap:U,thicknessMap:mt,gradientMap:q,opaque:w.transparent===!1&&w.blending===Gi&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:Mt,alphaHash:vt,combine:w.combine,mapUv:Kt&&_(w.map.channel),aoMapUv:A&&_(w.aoMap.channel),lightMapUv:Dt&&_(w.lightMap.channel),bumpMapUv:rt&&_(w.bumpMap.channel),normalMapUv:St&&_(w.normalMap.channel),displacementMapUv:ut&&_(w.displacementMap.channel),emissiveMapUv:Ot&&_(w.emissiveMap.channel),metalnessMapUv:xt&&_(w.metalnessMap.channel),roughnessMapUv:T&&_(w.roughnessMap.channel),anisotropyMapUv:pt&&_(w.anisotropyMap.channel),clearcoatMapUv:yt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:At&&_(w.sheenRoughnessMap.channel),specularMapUv:jt&&_(w.specularMap.channel),specularColorMapUv:Xt&&_(w.specularColorMap.channel),specularIntensityMapUv:fe&&_(w.specularIntensityMap.channel),transmissionMapUv:U&&_(w.transmissionMap.channel),thicknessMapUv:mt&&_(w.thicknessMap.channel),alphaMapUv:tt&&_(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(St||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(Kt||tt),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Gt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Kt&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:Ot&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===fn,flipSided:w.side===Ue,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Vt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&w.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)y.push(D),y.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(M(y,w),x(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){const y=g[w.type];let D;if(y){const k=vn[y];D=_u.clone(k.uniforms)}else D=w.uniforms;return D}function P(w,y){let D;for(let k=0,G=d.length;k<G;k++){const X=d[k];if(X.cacheKey===y){D=X,++D.usedTimes;break}}return D===void 0&&(D=new xm(i,y,w,r),d.push(D)),D}function C(w){if(--w.usedTimes===0){const y=d.indexOf(w);d[y]=d[d.length-1],d.pop(),w.destroy()}}function R(w){l.remove(w)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:P,releaseProgram:C,releaseShaderCache:R,programs:d,dispose:I}}function bm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Em(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,h,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,h,f,g,_,m){const p=o(u,h,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,h,f,g,_,m){const p=o(u,h,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,h){e.length>1&&e.sort(u||Em),n.length>1&&n.sort(h||Hl),s.length>1&&s.sort(h||Hl)}function d(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function wm(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Gl,i.set(n,[o])):s>=r.length?(o=new Gl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new te};break;case"SpotLight":e={position:new L,direction:new L,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Am(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cm=0;function Rm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Pm(i){const t=new Tm,e=Am(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new me,o=new me;function a(c){let d=0,u=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,x=0,v=0,P=0,C=0,R=0;c.sort(Rm);for(let w=0,y=c.length;w<y;w++){const D=c[w],k=D.color,G=D.intensity,X=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=k.r*G,u+=k.g*G,h+=k.b*G;else if(D.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(D.sh.coefficients[H],G);R++}else if(D.isDirectionalLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Y=D.shadow,$=e.get(D);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=H,f++}else if(D.isSpotLight){const H=t.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(k).multiplyScalar(G),H.distance=X,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[_]=H;const Y=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,Y.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=Y.matrix,D.castShadow){const $=e.get(D);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=Z,v++}_++}else if(D.isRectAreaLight){const H=t.get(D);H.color.copy(k).multiplyScalar(G),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=H,m++}else if(D.isPointLight){const H=t.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const Y=D.shadow,$=e.get(D);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=H,g++}else if(D.isHemisphereLight){const H=t.get(D);H.skyColor.copy(D.color).multiplyScalar(G),H.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==x||I.numSpotShadows!==v||I.numSpotMaps!==P||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=x,I.numSpotShadows=v,I.numSpotMaps=P,I.numLightProbes=R,n.version=Cm++)}function l(c,d){let u=0,h=0,f=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function kl(i){const t=new Pm(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Im(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new kl(i),t.set(s,[a])):r>=o.length?(a=new kl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dm=`uniform sampler2D shadow_pass;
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
}`;function Um(i,t,e){let n=new ba;const s=new B,r=new B,o=new he,a=new ih({depthPacking:zd}),l=new sh,c={},d=e.maxTextureSize,u={[zn]:Ue,[Ue]:zn,[fn]:fn},h=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:Lm,fragmentShader:Dm}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let p=this.type;this.render=function(C,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Yn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const G=p!==Dn&&this.type===Dn,X=p===Dn&&this.type!==Dn;for(let Z=0,H=C.length;Z<H;Z++){const Y=C[Z],$=Y.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const lt=$.getFrameExtents();if(s.multiply(lt),r.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/lt.x),s.x=r.x*lt.x,$.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/lt.y),s.y=r.y*lt.y,$.mapSize.y=r.y)),$.map===null||G===!0||X===!0){const Et=this.type!==Dn?{minFilter:gn,magFilter:gn}:{};$.map!==null&&$.map.dispose(),$.map=new Mi(s.x,s.y,Et),$.map.texture.name=Y.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const _t=$.getViewportCount();for(let Et=0;Et<_t;Et++){const Gt=$.getViewport(Et);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),k.viewport(o),$.updateMatrices(Y,Et),n=$.getFrustum(),v(R,I,$.camera,Y,this.type)}$.isPointLightShadow!==!0&&this.type===Dn&&M($,I),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,D)};function M(C,R){const I=t.update(_);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Mi(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,I,h,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,I,f,_,null)}function x(C,R,I,w){let y=null;const D=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)y=D;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const k=y.uuid,G=R.uuid;let X=c[k];X===void 0&&(X={},c[k]=X);let Z=X[G];Z===void 0&&(Z=y.clone(),X[G]=Z,R.addEventListener("dispose",P)),y=Z}if(y.visible=R.visible,y.wireframe=R.wireframe,w===Dn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=i.properties.get(y);k.light=I}return y}function v(C,R,I,w,y){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===Dn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const G=t.update(C),X=C.material;if(Array.isArray(X)){const Z=G.groups;for(let H=0,Y=Z.length;H<Y;H++){const $=Z[H],lt=X[$.materialIndex];if(lt&&lt.visible){const _t=x(C,lt,w,y);C.onBeforeShadow(i,C,R,I,G,_t,$),i.renderBufferDirect(I,null,G,_t,C,$),C.onAfterShadow(i,C,R,I,G,_t,$)}}}else if(X.visible){const Z=x(C,X,w,y);C.onBeforeShadow(i,C,R,I,G,Z,null),i.renderBufferDirect(I,null,G,Z,C,null),C.onAfterShadow(i,C,R,I,G,Z,null)}}const k=C.children;for(let G=0,X=k.length;G<X;G++)v(k[G],R,I,w,y)}function P(C){C.target.removeEventListener("dispose",P);for(const I in c){const w=c[I],y=C.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Nm={[bo]:Eo,[wo]:Co,[To]:Ro,[$i]:Ao,[Eo]:bo,[Co]:wo,[Ro]:To,[Ao]:$i};function Fm(i,t){function e(){let U=!1;const mt=new he;let q=null;const tt=new he(0,0,0,0);return{setMask:function(Mt){q!==Mt&&!U&&(i.colorMask(Mt,Mt,Mt,Mt),q=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,vt,Vt,xe,Ie){Ie===!0&&(Mt*=xe,vt*=xe,Vt*=xe),mt.set(Mt,vt,Vt,xe),tt.equals(mt)===!1&&(i.clearColor(Mt,vt,Vt,xe),tt.copy(mt))},reset:function(){U=!1,q=null,tt.set(-1,0,0,0)}}}function n(){let U=!1,mt=!1,q=null,tt=null,Mt=null;return{setReversed:function(vt){if(mt!==vt){const Vt=t.get("EXT_clip_control");mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const xe=Mt;Mt=null,this.setClear(xe)}mt=vt},getReversed:function(){return mt},setTest:function(vt){vt?dt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(vt){q!==vt&&!U&&(i.depthMask(vt),q=vt)},setFunc:function(vt){if(mt&&(vt=Nm[vt]),tt!==vt){switch(vt){case bo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case wo:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=vt}},setLocked:function(vt){U=vt},setClear:function(vt){Mt!==vt&&(mt&&(vt=1-vt),i.clearDepth(vt),Mt=vt)},reset:function(){U=!1,q=null,tt=null,Mt=null,mt=!1}}}function s(){let U=!1,mt=null,q=null,tt=null,Mt=null,vt=null,Vt=null,xe=null,Ie=null;return{setTest:function(de){U||(de?dt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(de){mt!==de&&!U&&(i.stencilMask(de),mt=de)},setFunc:function(de,ln,An){(q!==de||tt!==ln||Mt!==An)&&(i.stencilFunc(de,ln,An),q=de,tt=ln,Mt=An)},setOp:function(de,ln,An){(vt!==de||Vt!==ln||xe!==An)&&(i.stencilOp(de,ln,An),vt=de,Vt=ln,xe=An)},setLocked:function(de){U=de},setClear:function(de){Ie!==de&&(i.clearStencil(de),Ie=de)},reset:function(){U=!1,mt=null,q=null,tt=null,Mt=null,vt=null,Vt=null,xe=null,Ie=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,P=null,C=null,R=new te(0,0,0),I=0,w=!1,y=null,D=null,k=null,G=null,X=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Y=0;const $=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),H=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=Y>=2);let lt=null,_t={};const Et=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),ee=new he().fromArray(Et),K=new he().fromArray(Gt);function ct(U,mt,q,tt){const Mt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(U,vt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<q;Vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(mt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return vt}const wt={};wt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc($i),rt(!1),St(za),dt(i.CULL_FACE),A(Yn);function dt(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function Ut(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Yt(U,mt){return u[U]!==mt?(i.bindFramebuffer(U,mt),u[U]=mt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function It(U,mt){let q=f,tt=!1;if(U){q=h.get(mt),q===void 0&&(q=[],h.set(mt,q));const Mt=U.textures;if(q.length!==Mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Vt=Mt.length;vt<Vt;vt++)q[vt]=i.COLOR_ATTACHMENT0+vt;q.length=Mt.length,tt=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,tt=!0);tt&&i.drawBuffers(q)}function Kt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const st={[pi]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[fd]:i.FUNC_REVERSE_SUBTRACT};st[pd]=i.MIN,st[md]=i.MAX;const it={[gd]:i.ZERO,[_d]:i.ONE,[xd]:i.SRC_COLOR,[yo]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Td]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[Cd]:i.ONE_MINUS_CONSTANT_ALPHA};function A(U,mt,q,tt,Mt,vt,Vt,xe,Ie,de){if(U===Yn){_===!0&&(Ut(i.BLEND),_=!1);return}if(_===!1&&(dt(i.BLEND),_=!0),U!==ud){if(U!==m||de!==w){if((p!==pi||v!==pi)&&(i.blendEquation(i.FUNC_ADD),p=pi,v=pi),de)switch(U){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ha:i.blendFunc(i.ONE,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ka:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ha:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ga:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ka:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,x=null,P=null,C=null,R.set(0,0,0),I=0,m=U,w=de}return}Mt=Mt||mt,vt=vt||q,Vt=Vt||tt,(mt!==p||Mt!==v)&&(i.blendEquationSeparate(st[mt],st[Mt]),p=mt,v=Mt),(q!==M||tt!==x||vt!==P||Vt!==C)&&(i.blendFuncSeparate(it[q],it[tt],it[vt],it[Vt]),M=q,x=tt,P=vt,C=Vt),(xe.equals(R)===!1||Ie!==I)&&(i.blendColor(xe.r,xe.g,xe.b,Ie),R.copy(xe),I=Ie),m=U,w=!1}function Dt(U,mt){U.side===fn?Ut(i.CULL_FACE):dt(i.CULL_FACE);let q=U.side===Ue;mt&&(q=!q),rt(q),U.blending===Gi&&U.transparent===!1?A(Yn):A(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const tt=U.stencilWrite;a.setTest(tt),tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function St(U){U!==cd?(dt(i.CULL_FACE),U!==D&&(U===za?i.cullFace(i.BACK):U===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),D=U}function ut(U){U!==k&&(H&&i.lineWidth(U),k=U)}function Ot(U,mt,q){U?(dt(i.POLYGON_OFFSET_FILL),(G!==mt||X!==q)&&(i.polygonOffset(mt,q),G=mt,X=q)):Ut(i.POLYGON_OFFSET_FILL)}function xt(U){U?dt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function T(U){U===void 0&&(U=i.TEXTURE0+Z-1),lt!==U&&(i.activeTexture(U),lt=U)}function S(U,mt,q){q===void 0&&(lt===null?q=i.TEXTURE0+Z-1:q=lt);let tt=_t[q];tt===void 0&&(tt={type:void 0,texture:void 0},_t[q]=tt),(tt.type!==U||tt.texture!==mt)&&(lt!==q&&(i.activeTexture(q),lt=q),i.bindTexture(U,mt||wt[U]),tt.type=U,tt.texture=mt)}function z(){const U=_t[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function zt(U){ee.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function At(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function jt(U,mt){let q=c.get(mt);q===void 0&&(q=new WeakMap,c.set(mt,q));let tt=q.get(U);tt===void 0&&(tt=i.getUniformBlockIndex(mt,U.name),q.set(U,tt))}function Xt(U,mt){const tt=c.get(mt).get(U);l.get(mt)!==tt&&(i.uniformBlockBinding(mt,tt,U.__bindingPointIndex),l.set(mt,tt))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},lt=null,_t={},u={},h=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,x=null,v=null,P=null,C=null,R=new te(0,0,0),I=0,w=!1,y=null,D=null,k=null,G=null,X=null,ee.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Ut,bindFramebuffer:Yt,drawBuffers:It,useProgram:Kt,setBlending:A,setMaterial:Dt,setFlipSided:rt,setCullFace:St,setLineWidth:ut,setPolygonOffset:Ot,setScissorTest:xt,activeTexture:T,bindTexture:S,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:nt,texImage2D:Tt,texImage3D:Bt,updateUBOMapping:jt,uniformBlockBinding:Xt,texStorage2D:Jt,texStorage3D:at,texSubImage2D:j,texSubImage3D:Lt,compressedTexSubImage2D:pt,compressedTexSubImage3D:yt,scissor:zt,viewport:At,reset:fe}}function Om(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new B,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return f?new OffscreenCanvas(T,S):_r("canvas")}function _(T,S,z){let J=1;const nt=xt(T);if((nt.width>z||nt.height>z)&&(J=z/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor(J*nt.width),Lt=Math.floor(J*nt.height);u===void 0&&(u=g(j,Lt));const pt=S?g(j,Lt):u;return pt.width=j,pt.height=Lt,pt.getContext("2d").drawImage(T,0,0,j,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+Lt+")."),pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(T,S,z,J,nt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=S;if(S===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),S===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RG8UI),z===i.UNSIGNED_SHORT&&(j=i.RG16UI),z===i.UNSIGNED_INT&&(j=i.RG32UI),z===i.BYTE&&(j=i.RG8I),z===i.SHORT&&(j=i.RG16I),z===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),z===i.UNSIGNED_INT&&(j=i.RGB32UI),z===i.BYTE&&(j=i.RGB8I),z===i.SHORT&&(j=i.RGB16I),z===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),z===i.UNSIGNED_INT&&(j=i.RGBA32UI),z===i.BYTE&&(j=i.RGBA8I),z===i.SHORT&&(j=i.RGBA16I),z===i.INT&&(j=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),S===i.RGBA){const Lt=nt?mr:oe.getTransfer(J);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=Lt===ue?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(T,S){let z;return T?S===null||S===vi||S===Zi?z=i.DEPTH24_STENCIL8:S===Nn?z=i.DEPTH32F_STENCIL8:S===xs&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vi||S===Zi?z=i.DEPTH_COMPONENT24:S===Nn?z=i.DEPTH_COMPONENT32F:S===xs&&(z=i.DEPTH_COMPONENT16),z}function P(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==gn&&T.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function C(T){const S=T.target;S.removeEventListener("dispose",C),I(S),S.isVideoTexture&&d.delete(S)}function R(T){const S=T.target;S.removeEventListener("dispose",R),y(S)}function I(T){const S=n.get(T);if(S.__webglInit===void 0)return;const z=T.source,J=h.get(z);if(J){const nt=J[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(T),Object.keys(J).length===0&&h.delete(z)}n.remove(T)}function w(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const z=T.source,J=h.get(z);delete J[S.__cacheKey],o.memory.textures--}function y(T){const S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let nt=0;nt<S.__webglFramebuffer[J].length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[J][nt]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=T.textures;for(let J=0,nt=z.length;J<nt;J++){const j=n.get(z[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(T)}let D=0;function k(){D=0}function G(){const T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function X(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function Z(T,S){const z=n.get(T);if(T.isVideoTexture&&ut(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,T,S);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function H(T,S){const z=n.get(T);if(T.version>0&&z.__version!==T.version){K(z,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Y(T,S){const z=n.get(T);if(T.version>0&&z.__version!==T.version){K(z,T,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function $(T,S){const z=n.get(T);if(T.version>0&&z.__version!==T.version){ct(z,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const lt={[xi]:i.REPEAT,[pe]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},_t={[gn]:i.NEAREST,[Od]:i.NEAREST_MIPMAP_NEAREST,[Ns]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Et={[Gd]:i.NEVER,[qd]:i.ALWAYS,[kd]:i.LESS,[vc]:i.LEQUAL,[Vd]:i.EQUAL,[$d]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function Gt(T,S){if(S.type===Nn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===yn||S.magFilter===Nr||S.magFilter===Ns||S.magFilter===gi||S.minFilter===yn||S.minFilter===Nr||S.minFilter===Ns||S.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,lt[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,lt[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,lt[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,_t[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,_t[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===gn||S.minFilter!==Ns&&S.minFilter!==gi||S.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ee(T,S){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",C));const J=S.source;let nt=h.get(J);nt===void 0&&(nt={},h.set(J,nt));const j=X(S);if(j!==T.__cacheKey){nt[j]===void 0&&(nt[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),nt[j].usedTimes++;const Lt=nt[T.__cacheKey];Lt!==void 0&&(nt[T.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(S)),T.__cacheKey=j,T.__webglTexture=nt[j].texture}return z}function K(T,S,z){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);const nt=ee(T,S),j=S.source;e.bindTexture(J,T.__webglTexture,i.TEXTURE0+z);const Lt=n.get(j);if(j.version!==Lt.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);const pt=oe.getPrimaries(oe.workingColorSpace),yt=S.colorSpace===Un?null:oe.getPrimaries(S.colorSpace),Jt=S.colorSpace===Un||pt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let at=_(S.image,!1,s.maxTextureSize);at=Ot(S,at);const Tt=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type);let zt=x(S.internalFormat,Tt,Bt,S.colorSpace,S.isVideoTexture);Gt(J,S);let At;const jt=S.mipmaps,Xt=S.isVideoTexture!==!0,fe=Lt.__version===void 0||nt===!0,U=j.dataReady,mt=P(S,at);if(S.isDepthTexture)zt=v(S.format===Ji,S.type),fe&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,zt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,zt,at.width,at.height,0,Tt,Bt,null));else if(S.isDataTexture)if(jt.length>0){Xt&&fe&&e.texStorage2D(i.TEXTURE_2D,mt,zt,jt[0].width,jt[0].height);for(let q=0,tt=jt.length;q<tt;q++)At=jt[q],Xt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,At.width,At.height,Tt,Bt,At.data):e.texImage2D(i.TEXTURE_2D,q,zt,At.width,At.height,0,Tt,Bt,At.data);S.generateMipmaps=!1}else Xt?(fe&&e.texStorage2D(i.TEXTURE_2D,mt,zt,at.width,at.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Tt,Bt,at.data)):e.texImage2D(i.TEXTURE_2D,0,zt,at.width,at.height,0,Tt,Bt,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,zt,jt[0].width,jt[0].height,at.depth);for(let q=0,tt=jt.length;q<tt;q++)if(At=jt[q],S.format!==mn)if(Tt!==null)if(Xt){if(U)if(S.layerUpdates.size>0){const Mt=vl(At.width,At.height,S.format,S.type);for(const vt of S.layerUpdates){const Vt=At.data.subarray(vt*Mt/At.data.BYTES_PER_ELEMENT,(vt+1)*Mt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,vt,At.width,At.height,1,Tt,Vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,At.width,At.height,at.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,zt,At.width,At.height,at.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,At.width,At.height,at.depth,Tt,Bt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,zt,At.width,At.height,at.depth,0,Tt,Bt,At.data)}else{Xt&&fe&&e.texStorage2D(i.TEXTURE_2D,mt,zt,jt[0].width,jt[0].height);for(let q=0,tt=jt.length;q<tt;q++)At=jt[q],S.format!==mn?Tt!==null?Xt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,q,zt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,At.width,At.height,Tt,Bt,At.data):e.texImage2D(i.TEXTURE_2D,q,zt,At.width,At.height,0,Tt,Bt,At.data)}else if(S.isDataArrayTexture)if(Xt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,zt,at.width,at.height,at.depth),U)if(S.layerUpdates.size>0){const q=vl(at.width,at.height,S.format,S.type);for(const tt of S.layerUpdates){const Mt=at.data.subarray(tt*q/at.data.BYTES_PER_ELEMENT,(tt+1)*q/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,Tt,Bt,Mt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Tt,Bt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,at.width,at.height,at.depth,0,Tt,Bt,at.data);else if(S.isData3DTexture)Xt?(fe&&e.texStorage3D(i.TEXTURE_3D,mt,zt,at.width,at.height,at.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Tt,Bt,at.data)):e.texImage3D(i.TEXTURE_3D,0,zt,at.width,at.height,at.depth,0,Tt,Bt,at.data);else if(S.isFramebufferTexture){if(fe)if(Xt)e.texStorage2D(i.TEXTURE_2D,mt,zt,at.width,at.height);else{let q=at.width,tt=at.height;for(let Mt=0;Mt<mt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,zt,q,tt,0,Tt,Bt,null),q>>=1,tt>>=1}}else if(jt.length>0){if(Xt&&fe){const q=xt(jt[0]);e.texStorage2D(i.TEXTURE_2D,mt,zt,q.width,q.height)}for(let q=0,tt=jt.length;q<tt;q++)At=jt[q],Xt?U&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Tt,Bt,At):e.texImage2D(i.TEXTURE_2D,q,zt,Tt,Bt,At);S.generateMipmaps=!1}else if(Xt){if(fe){const q=xt(at);e.texStorage2D(i.TEXTURE_2D,mt,zt,q.width,q.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Bt,at)}else e.texImage2D(i.TEXTURE_2D,0,zt,Tt,Bt,at);m(S)&&p(J),Lt.__version=j.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ct(T,S,z){if(S.image.length!==6)return;const J=ee(T,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);const j=n.get(nt);if(nt.version!==j.__version||J===!0){e.activeTexture(i.TEXTURE0+z);const Lt=oe.getPrimaries(oe.workingColorSpace),pt=S.colorSpace===Un?null:oe.getPrimaries(S.colorSpace),yt=S.colorSpace===Un||Lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Jt=S.isCompressedTexture||S.image[0].isCompressedTexture,at=S.image[0]&&S.image[0].isDataTexture,Tt=[];for(let tt=0;tt<6;tt++)!Jt&&!at?Tt[tt]=_(S.image[tt],!0,s.maxCubemapSize):Tt[tt]=at?S.image[tt].image:S.image[tt],Tt[tt]=Ot(S,Tt[tt]);const Bt=Tt[0],zt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),jt=x(S.internalFormat,zt,At,S.colorSpace),Xt=S.isVideoTexture!==!0,fe=j.__version===void 0||J===!0,U=nt.dataReady;let mt=P(S,Bt);Gt(i.TEXTURE_CUBE_MAP,S);let q;if(Jt){Xt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,jt,Bt.width,Bt.height);for(let tt=0;tt<6;tt++){q=Tt[tt].mipmaps;for(let Mt=0;Mt<q.length;Mt++){const vt=q[Mt];S.format!==mn?zt!==null?Xt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,vt.width,vt.height,zt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,jt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,0,0,vt.width,vt.height,zt,At,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt,jt,vt.width,vt.height,0,zt,At,vt.data)}}}else{if(q=S.mipmaps,Xt&&fe){q.length>0&&mt++;const tt=xt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,jt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Tt[tt].width,Tt[tt].height,zt,At,Tt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,jt,Tt[tt].width,Tt[tt].height,0,zt,At,Tt[tt].data);for(let Mt=0;Mt<q.length;Mt++){const Vt=q[Mt].image[tt].image;Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,Vt.width,Vt.height,zt,At,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,jt,Vt.width,Vt.height,0,zt,At,Vt.data)}}else{Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,zt,At,Tt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,jt,zt,At,Tt[tt]);for(let Mt=0;Mt<q.length;Mt++){const vt=q[Mt];Xt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,0,0,zt,At,vt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Mt+1,jt,zt,At,vt.image[tt])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=nt.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function wt(T,S,z,J,nt,j){const Lt=r.convert(z.format,z.colorSpace),pt=r.convert(z.type),yt=x(z.internalFormat,Lt,pt,z.colorSpace),Jt=n.get(S),at=n.get(z);if(at.__renderTarget=S,!Jt.__hasExternalTextures){const Tt=Math.max(1,S.width>>j),Bt=Math.max(1,S.height>>j);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,yt,Tt,Bt,S.depth,0,Lt,pt,null):e.texImage2D(nt,j,yt,Tt,Bt,0,Lt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,nt,at.__webglTexture,0,rt(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,nt,at.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(T,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const J=S.depthTexture,nt=J&&J.isDepthTexture?J.type:null,j=v(S.stencilBuffer,nt),Lt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=rt(S);St(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,j,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,T)}else{const J=S.textures;for(let nt=0;nt<J.length;nt++){const j=J[nt],Lt=r.convert(j.format,j.colorSpace),pt=r.convert(j.type),yt=x(j.internalFormat,Lt,pt,j.colorSpace),Jt=rt(S);z&&St(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,yt,S.width,S.height):St(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const nt=J.__webglTexture,j=rt(S);if(S.depthTexture.format===ki)St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Ji)St(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Yt(T){const S=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const J=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){const nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=J}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,T)}else if(z){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),dt(S.__webglDepthbuffer[J],T,!1);else{const nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),dt(S.__webglDepthbuffer,T,!1);else{const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(T,S,z){const J=n.get(T);S!==void 0&&wt(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Yt(T)}function Kt(T){const S=T.texture,z=n.get(T),J=n.get(S);T.addEventListener("dispose",R);const nt=T.textures,j=T.isWebGLCubeRenderTarget===!0,Lt=nt.length>1;if(Lt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,o.memory.textures++),j){z.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[pt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)z.__webglFramebuffer[pt][yt]=i.createFramebuffer()}else z.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)z.__webglFramebuffer[pt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let pt=0,yt=nt.length;pt<yt;pt++){const Jt=n.get(nt[pt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&St(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pt=0;pt<nt.length;pt++){const yt=nt[pt];z.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[pt]);const Jt=r.convert(yt.format,yt.colorSpace),at=r.convert(yt.type),Tt=x(yt.internalFormat,Jt,at,yt.colorSpace,T.isXRRenderTarget===!0),Bt=rt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,z.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)wt(z.__webglFramebuffer[pt][yt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else wt(z.__webglFramebuffer[pt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let pt=0,yt=nt.length;pt<yt;pt++){const Jt=nt[pt],at=n.get(Jt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Gt(i.TEXTURE_2D,Jt),wt(z.__webglFramebuffer,T,Jt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),Gt(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)wt(z.__webglFramebuffer[yt],T,S,i.COLOR_ATTACHMENT0,pt,yt);else wt(z.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,pt,0);m(S)&&p(pt),e.unbindTexture()}T.depthBuffer&&Yt(T)}function st(T){const S=T.textures;for(let z=0,J=S.length;z<J;z++){const nt=S[z];if(m(nt)){const j=M(T),Lt=n.get(nt).__webglTexture;e.bindTexture(j,Lt),p(j),e.unbindTexture()}}}const it=[],A=[];function Dt(T){if(T.samples>0){if(St(T)===!1){const S=T.textures,z=T.width,J=T.height;let nt=i.COLOR_BUFFER_BIT;const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(T),pt=S.length>1;if(pt)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[yt]);const Jt=n.get(S[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,nt,i.NEAREST),l===!0&&(it.length=0,A.length=0,it.push(i.COLOR_ATTACHMENT0+yt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(it.push(j),A.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[yt]);const Jt=n.get(S[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(T){return Math.min(s.maxSamples,T.samples)}function St(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ut(T){const S=o.render.frame;d.get(T)!==S&&(d.set(T,S),T.update())}function Ot(T,S){const z=T.colorSpace,J=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Ki&&z!==Un&&(oe.getTransfer(z)===ue?(J!==mn||nt!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function xt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=$,this.rebindTextures=It,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=St}function Bm(i,t){function e(n,s=Un){let r;const o=oe.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===xs)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Rs)return i.HALF_FLOAT;if(n===uc)return i.ALPHA;if(n===hc)return i.RGB;if(n===mn)return i.RGBA;if(n===fc)return i.LUMINANCE;if(n===pc)return i.LUMINANCE_ALPHA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===va)return i.RED_INTEGER;if(n===gc)return i.RG;if(n===Ma)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===cr||n===dr||n===ur||n===hr)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===Uo||n===No||n===Fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ho||n===Go||n===ko||n===Vo||n===Wo||n===Xo||n===$o||n===qo||n===Yo||n===Zo||n===Jo||n===Ko||n===jo||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ko)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===ta||n===ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===na||n===ia||n===sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hm=`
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

}`;class Gm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Kn({vertexShader:zm,fragmentShader:Hm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class km extends es{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null;const _=new Gm,m=e.getContextAttributes();let p=null,M=null;const x=[],v=[],P=new B;let C=null;const R=new Qe;R.viewport=new he;const I=new Qe;I.viewport=new he;const w=[R,I],y=new lh;let D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ct=x[K];return ct===void 0&&(ct=new io,x[K]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(K){let ct=x[K];return ct===void 0&&(ct=new io,x[K]=ct),ct.getGripSpace()},this.getHand=function(K){let ct=x[K];return ct===void 0&&(ct=new io,x[K]=ct),ct.getHandSpace()};function G(K){const ct=v.indexOf(K.inputSource);if(ct===-1)return;const wt=x[ct];wt!==void 0&&(wt.update(K.inputSource,K.frame,c||o),wt.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<x.length;K++){const ct=v[K];ct!==null&&(v[K]=null,x[K].disconnect(ct))}D=null,k=null,_.reset(),t.setRenderTarget(p),f=null,h=null,u=null,s=null,M=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,dt=null,Ut=null;m.depth&&(Ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=m.stencil?Ji:ki,dt=m.stencil?Zi:vi);const Yt={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(Yt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Mi(h.textureWidth,h.textureHeight,{format:mn,type:Hn,depthTexture:new Dc(h.textureWidth,h.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const wt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mi(f.framebufferWidth,f.framebufferHeight,{format:mn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(K){for(let ct=0;ct<K.removed.length;ct++){const wt=K.removed[ct],dt=v.indexOf(wt);dt>=0&&(v[dt]=null,x[dt].disconnect(wt))}for(let ct=0;ct<K.added.length;ct++){const wt=K.added[ct];let dt=v.indexOf(wt);if(dt===-1){for(let Yt=0;Yt<x.length;Yt++)if(Yt>=v.length){v.push(wt),dt=Yt;break}else if(v[Yt]===null){v[Yt]=wt,dt=Yt;break}if(dt===-1)break}const Ut=x[dt];Ut&&Ut.connect(wt)}}const H=new L,Y=new L;function $(K,ct,wt){H.setFromMatrixPosition(ct.matrixWorld),Y.setFromMatrixPosition(wt.matrixWorld);const dt=H.distanceTo(Y),Ut=ct.projectionMatrix.elements,Yt=wt.projectionMatrix.elements,It=Ut[14]/(Ut[10]-1),Kt=Ut[14]/(Ut[10]+1),st=(Ut[9]+1)/Ut[5],it=(Ut[9]-1)/Ut[5],A=(Ut[8]-1)/Ut[0],Dt=(Yt[8]+1)/Yt[0],rt=It*A,St=It*Dt,ut=dt/(-A+Dt),Ot=ut*-A;if(ct.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ot),K.translateZ(ut),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ut[10]===-1)K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const xt=It+ut,T=Kt+ut,S=rt-Ot,z=St+(dt-Ot),J=st*Kt/T*xt,nt=it*Kt/T*xt;K.projectionMatrix.makePerspective(S,z,J,nt,xt,T),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function lt(K,ct){ct===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ct.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ct=K.near,wt=K.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),y.near=I.near=R.near=ct,y.far=I.far=R.far=wt,(D!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,k=y.far),R.layers.mask=K.layers.mask|2,I.layers.mask=K.layers.mask|4,y.layers.mask=R.layers.mask|I.layers.mask;const dt=K.parent,Ut=y.cameras;lt(y,dt);for(let Yt=0;Yt<Ut.length;Yt++)lt(Ut[Yt],dt);Ut.length===2?$(y,R,I):y.projectionMatrix.copy(R.projectionMatrix),_t(K,y,dt)};function _t(K,ct,wt){wt===null?K.matrix.copy(ct.matrixWorld):(K.matrix.copy(wt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ct.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ct.projectionMatrix),K.projectionMatrixInverse.copy(ct.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ra*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Et=null;function Gt(K,ct){if(d=ct.getViewerPose(c||o),g=ct,d!==null){const wt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let dt=!1;wt.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let It=0;It<wt.length;It++){const Kt=wt[It];let st=null;if(f!==null)st=f.getViewport(Kt);else{const A=u.getViewSubImage(h,Kt);st=A.viewport,It===0&&(t.setRenderTargetTextures(M,A.colorTexture,h.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(M))}let it=w[It];it===void 0&&(it=new Qe,it.layers.enable(It),it.viewport=new he,w[It]=it),it.matrix.fromArray(Kt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Kt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(st.x,st.y,st.width,st.height),It===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(it)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const It=u.getDepthInformation(wt[0]);It&&It.isValid&&It.texture&&_.init(t,It,s.renderState)}}for(let wt=0;wt<x.length;wt++){const dt=v[wt],Ut=x[wt];dt!==null&&Ut!==void 0&&Ut.update(dt,ct,c||o)}Et&&Et(K,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const ee=new Wc;ee.setAnimationLoop(Gt),this.setAnimationLoop=function(K){Et=K},this.dispose=function(){}}}const ci=new En,Vm=new me;function Wm(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ac(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,ci.copy(v),ci.x*=-1,ci.y*=-1,ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),m.envMapRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(ci)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function c(M,x){let v=s[M.id];v===void 0&&(g(M),v=d(M),s[M.id]=v,M.addEventListener("dispose",m));const P=x.program;n.updateUBOMapping(M,P);const C=t.render.frame;r[M.id]!==C&&(h(M),r[M.id]=C)}function d(M){const x=u();M.__bindingPointIndex=x;const v=i.createBuffer(),P=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const x=s[M.id],v=M.uniforms,P=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let C=0,R=v.length;C<R;C++){const I=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,y=I.length;w<y;w++){const D=I[w];if(f(D,C,w,P)===!0){const k=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let X=0;for(let Z=0;Z<G.length;Z++){const H=G[Z],Y=_(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+X,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,X),X+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,x,v,P){const C=M.value,R=x+"_"+v;if(P[R]===void 0)return typeof C=="number"||typeof C=="boolean"?P[R]=C:P[R]=C.clone(),!0;{const I=P[R];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return P[R]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(M){const x=M.uniforms;let v=0;const P=16;for(let R=0,I=x.length;R<I;R++){const w=Array.isArray(x[R])?x[R]:[x[R]];for(let y=0,D=w.length;y<D;y++){const k=w[y],G=Array.isArray(k.value)?k.value:[k.value];for(let X=0,Z=G.length;X<Z;X++){const H=G[X],Y=_(H),$=v%P,lt=$%Y.boundary,_t=$+lt;v+=lt,_t!==0&&P-_t<Y.storage&&(v+=P-_t),k.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=Y.storage}}}const C=v%P;return C>0&&(v+=P-C),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class $m{constructor(t={}){const{canvas:e=Zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Zn,this.toneMappingExposure=1;const v=this;let P=!1,C=0,R=0,I=null,w=-1,y=null;const D=new he,k=new he;let G=null;const X=new te(0);let Z=0,H=e.width,Y=e.height,$=1,lt=null,_t=null;const Et=new he(0,0,H,Y),Gt=new he(0,0,H,Y);let ee=!1;const K=new ba;let ct=!1,wt=!1;this.transmissionResolutionScale=1;const dt=new me,Ut=new me,Yt=new L,It=new he,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function it(){return I===null?$:1}let A=n;function Dt(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ma}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),A===null){const N="webgl2";if(A=Dt(N,b),A===null)throw Dt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let rt,St,ut,Ot,xt,T,S,z,J,nt,j,Lt,pt,yt,Jt,at,Tt,Bt,zt,At,jt,Xt,fe,U;function mt(){rt=new np(A),rt.init(),Xt=new Bm(A,rt),St=new Z0(A,rt,t,Xt),ut=new Fm(A,rt),St.reverseDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),Ot=new rp(A),xt=new bm,T=new Om(A,rt,ut,xt,St,Xt,Ot),S=new K0(v),z=new ep(v),J=new dh(A),fe=new q0(A,J),nt=new ip(A,J,Ot,fe),j=new ap(A,nt,J,Ot),zt=new op(A,St,T),at=new J0(xt),Lt=new Sm(v,S,z,rt,St,fe,at),pt=new Wm(v,xt),yt=new wm,Jt=new Im(rt),Bt=new $0(v,S,z,ut,j,f,l),Tt=new Um(v,j,St),U=new Xm(A,Ot,St,ut),At=new Y0(A,rt,Ot),jt=new sp(A,rt,Ot),Ot.programs=Lt.programs,v.capabilities=St,v.extensions=rt,v.properties=xt,v.renderLists=yt,v.shadowMap=Tt,v.state=ut,v.info=Ot}mt();const q=new km(v,A);this.xr=q,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(b){b!==void 0&&($=b,this.setSize(H,Y,!1))},this.getSize=function(b){return b.set(H,Y)},this.setSize=function(b,N,V=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,Y=N,e.width=Math.floor(b*$),e.height=Math.floor(N*$),V===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(H*$,Y*$).floor()},this.setDrawingBufferSize=function(b,N,V){H=b,Y=N,$=V,e.width=Math.floor(b*V),e.height=Math.floor(N*V),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(Et)},this.setViewport=function(b,N,V,W){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,N,V,W),ut.viewport(D.copy(Et).multiplyScalar($).round())},this.getScissor=function(b){return b.copy(Gt)},this.setScissor=function(b,N,V,W){b.isVector4?Gt.set(b.x,b.y,b.z,b.w):Gt.set(b,N,V,W),ut.scissor(k.copy(Gt).multiplyScalar($).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(b){ut.setScissorTest(ee=b)},this.setOpaqueSort=function(b){lt=b},this.setTransparentSort=function(b){_t=b},this.getClearColor=function(b){return b.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,V=!0){let W=0;if(b){let O=!1;if(I!==null){const ot=I.texture.format;O=ot===ya||ot===Ma||ot===va}if(O){const ot=I.texture.type,gt=ot===Hn||ot===vi||ot===xs||ot===Zi||ot===_a||ot===xa,bt=Bt.getClearColor(),Ct=Bt.getClearAlpha(),Ht=bt.r,kt=bt.g,Nt=bt.b;gt?(g[0]=Ht,g[1]=kt,g[2]=Nt,g[3]=Ct,A.clearBufferuiv(A.COLOR,0,g)):(_[0]=Ht,_[1]=kt,_[2]=Nt,_[3]=Ct,A.clearBufferiv(A.COLOR,0,_))}else W|=A.COLOR_BUFFER_BIT}N&&(W|=A.DEPTH_BUFFER_BIT),V&&(W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Bt.dispose(),yt.dispose(),Jt.dispose(),xt.dispose(),S.dispose(),z.dispose(),j.dispose(),fe.dispose(),U.dispose(),Lt.dispose(),q.dispose(),q.removeEventListener("sessionstart",La),q.removeEventListener("sessionend",Da),ni.stop()};function tt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=Ot.autoReset,N=Tt.enabled,V=Tt.autoUpdate,W=Tt.needsUpdate,O=Tt.type;mt(),Ot.autoReset=b,Tt.enabled=N,Tt.autoUpdate=V,Tt.needsUpdate=W,Tt.type=O}function vt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Vt(b){const N=b.target;N.removeEventListener("dispose",Vt),xe(N)}function xe(b){Ie(b),xt.remove(b)}function Ie(b){const N=xt.get(b).programs;N!==void 0&&(N.forEach(function(V){Lt.releaseProgram(V)}),b.isShaderMaterial&&Lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,V,W,O,ot){N===null&&(N=Kt);const gt=O.isMesh&&O.matrixWorld.determinant()<0,bt=nd(b,N,V,W,O);ut.setMaterial(W,gt);let Ct=V.index,Ht=1;if(W.wireframe===!0){if(Ct=nt.getWireframeAttribute(V),Ct===void 0)return;Ht=2}const kt=V.drawRange,Nt=V.attributes.position;let ne=kt.start*Ht,ae=(kt.start+kt.count)*Ht;ot!==null&&(ne=Math.max(ne,ot.start*Ht),ae=Math.min(ae,(ot.start+ot.count)*Ht)),Ct!==null?(ne=Math.max(ne,0),ae=Math.min(ae,Ct.count)):Nt!=null&&(ne=Math.max(ne,0),ae=Math.min(ae,Nt.count));const Se=ae-ne;if(Se<0||Se===1/0)return;fe.setup(O,W,bt,V,Ct);let ve,re=At;if(Ct!==null&&(ve=J.get(Ct),re=jt,re.setIndex(ve)),O.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*it()),re.setMode(A.LINES)):re.setMode(A.TRIANGLES);else if(O.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),ut.setLineWidth(Ft*it()),O.isLineSegments?re.setMode(A.LINES):O.isLineLoop?re.setMode(A.LINE_LOOP):re.setMode(A.LINE_STRIP)}else O.isPoints?re.setMode(A.POINTS):O.isSprite&&re.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Ft=O._multiDrawStarts,Pe=O._multiDrawCounts,le=O._multiDrawCount,cn=Ct?J.get(Ct).bytesPerElement:1,bi=xt.get(W).currentProgram.getUniforms();for(let $e=0;$e<le;$e++)bi.setValue(A,"_gl_DrawID",$e),re.render(Ft[$e]/cn,Pe[$e])}else if(O.isInstancedMesh)re.renderInstances(ne,Se,O.count);else if(V.isInstancedBufferGeometry){const Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Pe=Math.min(V.instanceCount,Ft);re.renderInstances(ne,Se,Pe)}else re.render(ne,Se)};function de(b,N,V){b.transparent===!0&&b.side===fn&&b.forceSinglePass===!1?(b.side=Ue,b.needsUpdate=!0,Us(b,N,V),b.side=zn,b.needsUpdate=!0,Us(b,N,V),b.side=fn):Us(b,N,V)}this.compile=function(b,N,V=null){V===null&&(V=b),p=Jt.get(V),p.init(N),x.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==V&&b.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const W=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ot=O.material;if(ot)if(Array.isArray(ot))for(let gt=0;gt<ot.length;gt++){const bt=ot[gt];de(bt,V,O),W.add(bt)}else de(ot,V,O),W.add(ot)}),p=x.pop(),W},this.compileAsync=function(b,N,V=null){const W=this.compile(b,N,V);return new Promise(O=>{function ot(){if(W.forEach(function(gt){xt.get(gt).currentProgram.isReady()&&W.delete(gt)}),W.size===0){O(b);return}setTimeout(ot,10)}rt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ln=null;function An(b){ln&&ln(b)}function La(){ni.stop()}function Da(){ni.start()}const ni=new Wc;ni.setAnimationLoop(An),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(b){ln=b,q.setAnimationLoop(b),b===null?ni.stop():ni.start()},q.addEventListener("sessionstart",La),q.addEventListener("sessionend",Da),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(N),N=q.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,N,I),p=Jt.get(b,x.length),p.init(N),x.push(p),Ut.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Ut),wt=this.localClippingEnabled,ct=at.init(this.clippingPlanes,wt),m=yt.get(b,M.length),m.init(),M.push(m),q.enabled===!0&&q.isPresenting===!0){const ot=v.xr.getDepthSensingMesh();ot!==null&&Lr(ot,N,-1/0,v.sortObjects)}Lr(b,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(lt,_t),st=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,st&&Bt.addToRenderList(m,b),this.info.render.frame++,ct===!0&&at.beginShadows();const V=p.state.shadowsArray;Tt.render(V,b,N),ct===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const ot=N.cameras;if(O.length>0)for(let gt=0,bt=ot.length;gt<bt;gt++){const Ct=ot[gt];Na(W,O,b,Ct)}st&&Bt.render(b);for(let gt=0,bt=ot.length;gt<bt;gt++){const Ct=ot[gt];Ua(m,b,Ct,Ct.viewport)}}else O.length>0&&Na(W,O,b,N),st&&Bt.render(b),Ua(m,b,N);I!==null&&R===0&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(v,b,N),fe.resetDefaultState(),w=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],ct===!0&&at.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Lr(b,N,V,W){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||K.intersectsSprite(b)){W&&It.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ut);const gt=j.update(b),bt=b.material;bt.visible&&m.push(b,gt,bt,V,It.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||K.intersectsObject(b))){const gt=j.update(b),bt=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),It.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),It.copy(gt.boundingSphere.center)),It.applyMatrix4(b.matrixWorld).applyMatrix4(Ut)),Array.isArray(bt)){const Ct=gt.groups;for(let Ht=0,kt=Ct.length;Ht<kt;Ht++){const Nt=Ct[Ht],ne=bt[Nt.materialIndex];ne&&ne.visible&&m.push(b,gt,ne,V,It.z,Nt)}}else bt.visible&&m.push(b,gt,bt,V,It.z,null)}}const ot=b.children;for(let gt=0,bt=ot.length;gt<bt;gt++)Lr(ot[gt],N,V,W)}function Ua(b,N,V,W){const O=b.opaque,ot=b.transmissive,gt=b.transparent;p.setupLightsView(V),ct===!0&&at.setGlobalState(v.clippingPlanes,V),W&&ut.viewport(D.copy(W)),O.length>0&&Ds(O,N,V),ot.length>0&&Ds(ot,N,V),gt.length>0&&Ds(gt,N,V),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Na(b,N,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Mi(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Rs:Hn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ot=p.state.transmissionRenderTarget[W.id],gt=W.viewport||D;ot.setSize(gt.z*v.transmissionResolutionScale,gt.w*v.transmissionResolutionScale);const bt=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(X),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),st&&Bt.render(V);const Ct=v.toneMapping;v.toneMapping=Zn;const Ht=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ct===!0&&at.setGlobalState(v.clippingPlanes,W),Ds(b,V,W),T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot),rt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Nt=0,ne=N.length;Nt<ne;Nt++){const ae=N[Nt],Se=ae.object,ve=ae.geometry,re=ae.material,Ft=ae.group;if(re.side===fn&&Se.layers.test(W.layers)){const Pe=re.side;re.side=Ue,re.needsUpdate=!0,Fa(Se,V,W,ve,re,Ft),re.side=Pe,re.needsUpdate=!0,kt=!0}}kt===!0&&(T.updateMultisampleRenderTarget(ot),T.updateRenderTargetMipmap(ot))}v.setRenderTarget(bt),v.setClearColor(X,Z),Ht!==void 0&&(W.viewport=Ht),v.toneMapping=Ct}function Ds(b,N,V){const W=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ot=b.length;O<ot;O++){const gt=b[O],bt=gt.object,Ct=gt.geometry,Ht=W===null?gt.material:W,kt=gt.group;bt.layers.test(V.layers)&&Fa(bt,N,V,Ct,Ht,kt)}}function Fa(b,N,V,W,O,ot){b.onBeforeRender(v,N,V,W,O,ot),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(v,N,V,W,b,ot),O.transparent===!0&&O.side===fn&&O.forceSinglePass===!1?(O.side=Ue,O.needsUpdate=!0,v.renderBufferDirect(V,N,W,O,b,ot),O.side=zn,O.needsUpdate=!0,v.renderBufferDirect(V,N,W,O,b,ot),O.side=fn):v.renderBufferDirect(V,N,W,O,b,ot),b.onAfterRender(v,N,V,W,O,ot)}function Us(b,N,V){N.isScene!==!0&&(N=Kt);const W=xt.get(b),O=p.state.lights,ot=p.state.shadowsArray,gt=O.state.version,bt=Lt.getParameters(b,O.state,ot,N,V),Ct=Lt.getProgramCacheKey(bt);let Ht=W.programs;W.environment=b.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(b.isMeshStandardMaterial?z:S).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ht===void 0&&(b.addEventListener("dispose",Vt),Ht=new Map,W.programs=Ht);let kt=Ht.get(Ct);if(kt!==void 0){if(W.currentProgram===kt&&W.lightsStateVersion===gt)return Ba(b,bt),kt}else bt.uniforms=Lt.getUniforms(b),b.onBeforeCompile(bt,v),kt=Lt.acquireProgram(bt,Ct),Ht.set(Ct,kt),W.uniforms=bt.uniforms;const Nt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=at.uniform),Ba(b,bt),W.needsLights=sd(b),W.lightsStateVersion=gt,W.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=kt,W.uniformsList=null,kt}function Oa(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=pr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Ba(b,N){const V=xt.get(b);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function nd(b,N,V,W,O){N.isScene!==!0&&(N=Kt),T.resetTextureUnits();const ot=N.fog,gt=W.isMeshStandardMaterial?N.environment:null,bt=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ki,Ct=(W.isMeshStandardMaterial?z:S).get(W.envMap||gt),Ht=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,kt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!V.morphAttributes.position,ne=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color;let Se=Zn;W.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=v.toneMapping);const ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,re=ve!==void 0?ve.length:0,Ft=xt.get(W),Pe=p.state.lights;if(ct===!0&&(wt===!0||b!==y)){const Fe=b===y&&W.id===w;at.setState(W,b,Fe)}let le=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Pe.state.version||Ft.outputColorSpace!==bt||O.isBatchedMesh&&Ft.batching===!1||!O.isBatchedMesh&&Ft.batching===!0||O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ft.instancing===!1||!O.isInstancedMesh&&Ft.instancing===!0||O.isSkinnedMesh&&Ft.skinning===!1||!O.isSkinnedMesh&&Ft.skinning===!0||O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null||Ft.envMap!==Ct||W.fog===!0&&Ft.fog!==ot||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==at.numPlanes||Ft.numIntersection!==at.numIntersection)||Ft.vertexAlphas!==Ht||Ft.vertexTangents!==kt||Ft.morphTargets!==Nt||Ft.morphNormals!==ne||Ft.morphColors!==ae||Ft.toneMapping!==Se||Ft.morphTargetsCount!==re)&&(le=!0):(le=!0,Ft.__version=W.version);let cn=Ft.currentProgram;le===!0&&(cn=Us(W,N,O));let bi=!1,$e=!1,rs=!1;const ge=cn.getUniforms(),Ze=Ft.uniforms;if(ut.useProgram(cn.program)&&(bi=!0,$e=!0,rs=!0),W.id!==w&&(w=W.id,$e=!0),bi||y!==b){ut.buffers.depth.getReversed()?(dt.copy(b.projectionMatrix),Kd(dt),jd(dt),ge.setValue(A,"projectionMatrix",dt)):ge.setValue(A,"projectionMatrix",b.projectionMatrix),ge.setValue(A,"viewMatrix",b.matrixWorldInverse);const He=ge.map.cameraPosition;He!==void 0&&He.setValue(A,Yt.setFromMatrixPosition(b.matrixWorld)),St.logarithmicDepthBuffer&&ge.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ge.setValue(A,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,$e=!0,rs=!0)}if(O.isSkinnedMesh){ge.setOptional(A,O,"bindMatrix"),ge.setOptional(A,O,"bindMatrixInverse");const Fe=O.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ge.setValue(A,"boneTexture",Fe.boneTexture,T))}O.isBatchedMesh&&(ge.setOptional(A,O,"batchingTexture"),ge.setValue(A,"batchingTexture",O._matricesTexture,T),ge.setOptional(A,O,"batchingIdTexture"),ge.setValue(A,"batchingIdTexture",O._indirectTexture,T),ge.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(A,"batchingColorTexture",O._colorsTexture,T));const Je=V.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&zt.update(O,V,cn),($e||Ft.receiveShadow!==O.receiveShadow)&&(Ft.receiveShadow=O.receiveShadow,ge.setValue(A,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Ze.envMap.value=Ct,Ze.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),$e&&(ge.setValue(A,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&id(Ze,rs),ot&&W.fog===!0&&pt.refreshFogUniforms(Ze,ot),pt.refreshMaterialUniforms(Ze,W,$,Y,p.state.transmissionRenderTarget[b.id]),pr.upload(A,Oa(Ft),Ze,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(pr.upload(A,Oa(Ft),Ze,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ge.setValue(A,"center",O.center),ge.setValue(A,"modelViewMatrix",O.modelViewMatrix),ge.setValue(A,"normalMatrix",O.normalMatrix),ge.setValue(A,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Fe=W.uniformsGroups;for(let He=0,Dr=Fe.length;He<Dr;He++){const ii=Fe[He];U.update(ii,cn),U.bind(ii,cn)}}return cn}function id(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function sd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,N,V){xt.get(b.texture).__webglTexture=N,xt.get(b.depthTexture).__webglTexture=V;const W=xt.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const V=xt.get(b);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const rd=A.createFramebuffer();this.setRenderTarget=function(b,N=0,V=0){I=b,C=N,R=V;let W=!0,O=null,ot=!1,gt=!1;if(b){const Ct=xt.get(b);if(Ct.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(Ct.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(Ct.__hasExternalTextures)T.rebindTextures(b,xt.get(b.texture).__webglTexture,xt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Nt=b.depthTexture;if(Ct.__boundDepthTexture!==Nt){if(Nt!==null&&xt.has(Nt)&&(b.width!==Nt.image.width||b.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}const Ht=b.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(gt=!0);const kt=xt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?O=kt[N][V]:O=kt[N],ot=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?O=xt.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?O=kt[V]:O=kt,D.copy(b.viewport),k.copy(b.scissor),G=b.scissorTest}else D.copy(Et).multiplyScalar($).floor(),k.copy(Gt).multiplyScalar($).floor(),G=ee;if(V!==0&&(O=rd),ut.bindFramebuffer(A.FRAMEBUFFER,O)&&W&&ut.drawBuffers(b,O),ut.viewport(D),ut.scissor(k),ut.setScissorTest(G),ot){const Ct=xt.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ct.__webglTexture,V)}else if(gt){const Ct=xt.get(b.texture),Ht=N;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ct.__webglTexture,V,Ht)}else if(b!==null&&V!==0){const Ct=xt.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ct.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(b,N,V,W,O,ot,gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=xt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){ut.bindFramebuffer(A.FRAMEBUFFER,bt);try{const Ct=b.texture,Ht=Ct.format,kt=Ct.type;if(!St.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-W&&V>=0&&V<=b.height-O&&A.readPixels(N,V,W,O,Xt.convert(Ht),Xt.convert(kt),ot)}finally{const Ct=I!==null?xt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(A.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(b,N,V,W,O,ot,gt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=xt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){const Ct=b.texture,Ht=Ct.format,kt=Ct.type;if(!St.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-W&&V>=0&&V<=b.height-O){ut.bindFramebuffer(A.FRAMEBUFFER,bt);const Nt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.bufferData(A.PIXEL_PACK_BUFFER,ot.byteLength,A.STREAM_READ),A.readPixels(N,V,W,O,Xt.convert(Ht),Xt.convert(kt),0);const ne=I!==null?xt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(A.FRAMEBUFFER,ne);const ae=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Jd(A,ae,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Nt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ot),A.deleteBuffer(Nt),A.deleteSync(ae),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,V=0){b.isTexture!==!0&&(ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-V),O=Math.floor(b.image.width*W),ot=Math.floor(b.image.height*W),gt=N!==null?N.x:0,bt=N!==null?N.y:0;T.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,V,0,0,gt,bt,O,ot),ut.unbindTexture()};const od=A.createFramebuffer(),ad=A.createFramebuffer();this.copyTextureToTexture=function(b,N,V=null,W=null,O=0,ot=null){b.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],N=arguments[2],ot=arguments[3]||0,V=null),ot===null&&(O!==0?(ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=O,O=0):ot=0);let gt,bt,Ct,Ht,kt,Nt,ne,ae,Se;const ve=b.isCompressedTexture?b.mipmaps[ot]:b.image;if(V!==null)gt=V.max.x-V.min.x,bt=V.max.y-V.min.y,Ct=V.isBox3?V.max.z-V.min.z:1,Ht=V.min.x,kt=V.min.y,Nt=V.isBox3?V.min.z:0;else{const Je=Math.pow(2,-O);gt=Math.floor(ve.width*Je),bt=Math.floor(ve.height*Je),b.isDataArrayTexture?Ct=ve.depth:b.isData3DTexture?Ct=Math.floor(ve.depth*Je):Ct=1,Ht=0,kt=0,Nt=0}W!==null?(ne=W.x,ae=W.y,Se=W.z):(ne=0,ae=0,Se=0);const re=Xt.convert(N.format),Ft=Xt.convert(N.type);let Pe;N.isData3DTexture?(T.setTexture3D(N,0),Pe=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Pe=A.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Pe=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const le=A.getParameter(A.UNPACK_ROW_LENGTH),cn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),bi=A.getParameter(A.UNPACK_SKIP_PIXELS),$e=A.getParameter(A.UNPACK_SKIP_ROWS),rs=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ve.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ve.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ht),A.pixelStorei(A.UNPACK_SKIP_ROWS,kt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Nt);const ge=b.isDataArrayTexture||b.isData3DTexture,Ze=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Je=xt.get(b),Fe=xt.get(N),He=xt.get(Je.__renderTarget),Dr=xt.get(Fe.__renderTarget);ut.bindFramebuffer(A.READ_FRAMEBUFFER,He.__webglFramebuffer),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,Dr.__webglFramebuffer);for(let ii=0;ii<Ct;ii++)ge&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(b).__webglTexture,O,Nt+ii),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,xt.get(N).__webglTexture,ot,Se+ii)),A.blitFramebuffer(Ht,kt,gt,bt,ne,ae,gt,bt,A.DEPTH_BUFFER_BIT,A.NEAREST);ut.bindFramebuffer(A.READ_FRAMEBUFFER,null),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(O!==0||b.isRenderTargetTexture||xt.has(b)){const Je=xt.get(b),Fe=xt.get(N);ut.bindFramebuffer(A.READ_FRAMEBUFFER,od),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,ad);for(let He=0;He<Ct;He++)ge?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Je.__webglTexture,O,Nt+He):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Je.__webglTexture,O),Ze?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Fe.__webglTexture,ot,Se+He):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Fe.__webglTexture,ot),O!==0?A.blitFramebuffer(Ht,kt,gt,bt,ne,ae,gt,bt,A.COLOR_BUFFER_BIT,A.NEAREST):Ze?A.copyTexSubImage3D(Pe,ot,ne,ae,Se+He,Ht,kt,gt,bt):A.copyTexSubImage2D(Pe,ot,ne,ae,Ht,kt,gt,bt);ut.bindFramebuffer(A.READ_FRAMEBUFFER,null),ut.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ze?b.isDataTexture||b.isData3DTexture?A.texSubImage3D(Pe,ot,ne,ae,Se,gt,bt,Ct,re,Ft,ve.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(Pe,ot,ne,ae,Se,gt,bt,Ct,re,ve.data):A.texSubImage3D(Pe,ot,ne,ae,Se,gt,bt,Ct,re,Ft,ve):b.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ot,ne,ae,gt,bt,re,Ft,ve.data):b.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ot,ne,ae,ve.width,ve.height,re,ve.data):A.texSubImage2D(A.TEXTURE_2D,ot,ne,ae,gt,bt,re,Ft,ve);A.pixelStorei(A.UNPACK_ROW_LENGTH,le),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,cn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,bi),A.pixelStorei(A.UNPACK_SKIP_ROWS,$e),A.pixelStorei(A.UNPACK_SKIP_IMAGES,rs),ot===0&&N.generateMipmaps&&A.generateMipmap(Pe),ut.unbindTexture()},this.copyTextureToTexture3D=function(b,N,V=null,W=null,O=0){return b.isTexture!==!0&&(ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,b=arguments[2],N=arguments[3],O=arguments[4]||0),ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,V,W,O)},this.initRenderTarget=function(b){xt.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){C=0,R=0,I=null,ut.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}class qm extends Pc{constructor(){super();const t=new We;t.deleteAttribute("uv");const e=new xn({side:Ue}),n=new xn,s=new Vc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Qt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Qt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Qt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Qt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const d=new Qt(t,n);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);const u=new Qt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const h=new Qt(t,Bi(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const f=new Qt(t,Bi(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const g=new Qt(t,Bi(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Qt(t,Bi(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const m=new Qt(t,Bi(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Qt(t,Bi(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Bi(i){const t=new wn;return t.color.setScalar(i),t}const hs=new L;function je(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;hs.copy(t),hs[n]=0,hs.normalize();const c=.5*o/(o+a),d=1-hs.angleTo(i)/l;return Math.sign(hs[e])===1?d*c:a/(o+a)+c+c*(1-d)}class Ym extends We{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,f=d.length/6,g=new L,_=.5/s;for(let m=0,p=0;m<d.length;m+=3,p+=2)switch(a.fromArray(d,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),d[m+0]=c.x*Math.sign(a.x)+l.x*r,d[m+1]=c.y*Math.sign(a.y)+l.y*r,d[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),h[p+0]=je(g,l,"z","y",r,n),h[p+1]=1-je(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),h[p+0]=1-je(g,l,"z","y",r,n),h[p+1]=1-je(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),h[p+0]=1-je(g,l,"x","z",r,t),h[p+1]=je(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),h[p+0]=1-je(g,l,"x","z",r,t),h[p+1]=1-je(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),h[p+0]=1-je(g,l,"x","y",r,t),h[p+1]=1-je(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),h[p+0]=je(g,l,"x","y",r,t),h[p+1]=1-je(g,l,"y","x",r,e);break}}}const Rt=new Map;function Me(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function ye(i,t=!0){const e=new Lc(i);return e.colorSpace=t?ke:Un,e.anisotropy=4,e.needsUpdate=!0,e}function Sn(i){const t=i.replace("#",""),e=parseInt(t,16);return[e>>16&255,e>>8&255,e&255]}function Pa(i="circle"){const t=`shadow:v2:${i}`;if(Rt.has(t))return Rt.get(t);const[e,n]=Me(256,256);if(i==="rect"){const r=n.createRadialGradient(128,128,38,128,128,126);r.addColorStop(0,"rgba(38, 22, 36, 0.42)"),r.addColorStop(.55,"rgba(38, 22, 36, 0.2)"),r.addColorStop(1,"rgba(38, 22, 36, 0)"),n.fillStyle=r,n.beginPath(),n.roundRect(12,12,232,232,48),n.fill()}else{const r=n.createRadialGradient(128,128,10,128,128,122);r.addColorStop(0,"rgba(38, 22, 36, 0.46)"),r.addColorStop(.45,"rgba(38, 22, 36, 0.24)"),r.addColorStop(1,"rgba(38, 22, 36, 0)"),n.fillStyle=r,n.fillRect(0,0,256,256)}const s=ye(e,!1);return Rt.set(t,s),s}function ti(i,t,e,n=17,s=3200){let r=n;const o=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let a=0;a<s;a++){const l=o()*t,c=o()*e,d=.6+o()*1.4;i.fillStyle=o()>.5?"rgba(255, 255, 255, 0.022)":"rgba(42, 24, 38, 0.024)",i.fillRect(l,c,d,d)}}function Si(i,t,e,{cornerHex:n="#52302c",floorHex:s="#482824",cornerSide:r="left",warmSpots:o=[]}={}){const[a,l,c]=Sn(n),d=r==="right"?i.createLinearGradient(t,0,t*.56,0):i.createLinearGradient(0,0,t*.44,0);d.addColorStop(0,`rgba(${a},${l},${c},0.52)`),d.addColorStop(.22,`rgba(${a},${l},${c},0.31)`),d.addColorStop(.55,`rgba(${a},${l},${c},0.1)`),d.addColorStop(1,`rgba(${a},${l},${c},0)`),i.fillStyle=d,i.fillRect(0,0,t,e);const[u,h,f]=Sn(s),g=i.createLinearGradient(0,e,0,e*.56);g.addColorStop(0,`rgba(${u},${h},${f},0.4)`),g.addColorStop(.25,`rgba(${u},${h},${f},0.18)`),g.addColorStop(.6,`rgba(${u},${h},${f},0.05)`),g.addColorStop(1,`rgba(${u},${h},${f},0)`),i.fillStyle=g,i.fillRect(0,0,t,e);const _=i.createLinearGradient(0,0,0,26);_.addColorStop(0,"rgba(255, 244, 232, 0.08)"),_.addColorStop(1,"rgba(255, 244, 232, 0)"),i.fillStyle=_,i.fillRect(0,0,t,26);for(const m of o){const p=m.u*t,M=(1-m.v)*e,x=(m.r??.28)*t,[v,P,C]=Sn(m.color??"#ffcf88"),R=m.alpha??.36,I=i.createRadialGradient(p,M,4,p,M,x);I.addColorStop(0,`rgba(${v},${P},${C},${R})`),I.addColorStop(.45,`rgba(${v},${P},${C},${R*.42})`),I.addColorStop(1,`rgba(${v},${P},${C},0)`),i.fillStyle=I,i.fillRect(0,0,t,e)}}function Vl({baseHex:i="#dfb6bf",cornerHex:t="#8d5d6b",floorHex:e="#865865",cornerSide:n="left",warmSpots:s=[]}={}){const r=s.map(h=>`${h.u},${h.v},${h.r},${h.color},${h.alpha??.36}`).join("|"),o=`wallAO:${i}:${t}:${e}:${n}:${r}`;if(Rt.has(o))return Rt.get(o);const a=512,l=512,[c,d]=Me(a,l);d.fillStyle=i,d.fillRect(0,0,a,l),ti(d,a,l,101,3400),Si(d,a,l,{cornerHex:t,floorHex:e,cornerSide:n,warmSpots:s});const u=ye(c,!0);return u.wrapS=pe,u.wrapT=pe,Rt.set(o,u),u}function Es({brickHex:i="#9a523c",mortarHex:t="#52342c",cornerHex:e="#3a1f1c",cornerSide:n="left",warmSpots:s=[]}={}){const r=s.map(v=>`${v.u},${v.v},${v.r},${v.color},${v.alpha??.4}`).join("|"),o=`brickWall:${i}:${t}:${e}:${n}:${r}`;if(Rt.has(o))return Rt.get(o);const a=512,l=512,[c,d]=Me(a,l);d.fillStyle=t,d.fillRect(0,0,a,l);const[u,h,f]=Sn(i),g=16,_=l/g,m=64;let p=421;const M=()=>(p=p*1664525+1013904223>>>0,p/4294967296);for(let v=0;v<g;v++){const P=v%2*(m/2);for(let C=-m;C<a+m;C+=m){const R=(M()-.5)*32,I=Math.max(0,Math.min(255,Math.round(u+R))),w=Math.max(0,Math.min(255,Math.round(h+R*.72))),y=Math.max(0,Math.min(255,Math.round(f+R*.6)));d.fillStyle=`rgb(${I},${w},${y})`,d.beginPath(),d.roundRect(C+P+2.5,v*_+2.5,m-5,_-5,3),d.fill()}}ti(d,a,l,513,3e3),Si(d,a,l,{cornerHex:e,floorHex:e,cornerSide:n,warmSpots:s});const x=ye(c,!0);return x.wrapS=pe,x.wrapT=pe,Rt.set(o,x),x}function Zm({upperHex:i="#6c6864",tileHex:t="#e9e3d8",groutHex:e="#c5bdb0",splitV:n=.62,cornerHex:s="#3a3430",warmSpots:r=[]}={}){const o=r.map(m=>`${m.u},${m.v},${m.r},${m.color},${m.alpha??.36}`).join("|"),a=`subwayWall:${i}:${t}:${e}:${n}:${s}:${o}`;if(Rt.has(a))return Rt.get(a);const l=512,c=512,[d,u]=Me(l,c),h=Math.round((1-n)*c);u.fillStyle=i,u.fillRect(0,0,l,h),u.fillStyle=e,u.fillRect(0,h,l,c-h);const f=22,g=46;for(let m=h+3,p=0;m<c;m+=f,p++){const M=p%2*(g/2);for(let x=-g;x<l+g;x+=g)u.fillStyle=t,u.beginPath(),u.roundRect(x+M+1.5,m+1.5,g-3,f-3,2),u.fill()}u.fillStyle="#d6cfc3",u.fillRect(0,h-4,l,6),ti(u,l,c,619,2200),Si(u,l,c,{cornerHex:s,floorHex:s,cornerSide:"left",warmSpots:r});const _=ye(d,!0);return _.wrapS=pe,_.wrapT=pe,Rt.set(a,_),_}function Jm({woodHex:i="#9c6b3b",seamHex:t="#613e1e",cornerHex:e="#3a2210",warmSpots:n=[]}={}){const s=n.map(h=>`${h.u},${h.v},${h.r},${h.color},${h.alpha??.42}`).join("|"),r=`woodWall:${i}:${t}:${e}:${s}`;if(Rt.has(r))return Rt.get(r);const o=512,a=512,[l,c]=Me(o,a);c.fillStyle=i,c.fillRect(0,0,o,a);const d=128;for(let h=0;h<o;h+=d)c.fillStyle=h/d%2===0?"rgba(255,220,168,0.05)":"rgba(42,20,6,0.06)",c.fillRect(h,0,d,a),c.fillStyle=t,c.fillRect(h,0,3,a),c.fillStyle="rgba(218, 174, 112, 0.28)",c.fillRect(h+3,0,2,a);c.fillStyle=t,c.fillRect(0,0,o,72),ti(c,o,a,733,2400),Si(c,o,a,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:n});const u=ye(l,!0);return u.wrapS=pe,u.wrapT=pe,Rt.set(r,u),u}function ws({baseHex:i="#8c7e6a",mottleHex:t="#6b5e4d",cornerHex:e="#3a3128",warmSpots:n=[]}={}){const s=n.map(m=>`${m.u},${m.v},${m.r},${m.color},${m.alpha??.35}`).join("|"),r=`concreteWall:${i}:${t}:${e}:${s}`;if(Rt.has(r))return Rt.get(r);const o=512,a=512,[l,c]=Me(o,a);c.fillStyle=i,c.fillRect(0,0,o,a);const[d,u,h]=Sn(t);let f=881;const g=()=>(f=f*1664525+1013904223>>>0,f/4294967296);for(let m=0;m<65;m++){const p=g()*o,M=g()*a,x=34+g()*88,v=c.createRadialGradient(p,M,4,p,M,x);v.addColorStop(0,`rgba(${d},${u},${h},0.22)`),v.addColorStop(1,`rgba(${d},${u},${h},0)`),c.fillStyle=v,c.fillRect(p-x,M-x,x*2,x*2)}ti(c,o,a,887,3800),Si(c,o,a,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:n});const _=ye(l,!0);return _.wrapS=pe,_.wrapT=pe,Rt.set(r,_),_}function Km({upperHex:i="#9c7852",lowerHex:t="#2a3347",trimHex:e="#75563b",splitV:n=.42,cornerHex:s="#241c24",warmSpots:r=[]}={}){const o=r.map(g=>`${g.u},${g.v},${g.r},${g.color},${g.alpha??.36}`).join("|"),a=`wainscot:${i}:${t}:${e}:${n}:${s}:${o}`;if(Rt.has(a))return Rt.get(a);const l=512,c=512,[d,u]=Me(l,c),h=Math.round((1-n)*c);u.fillStyle=i,u.fillRect(0,0,l,h),u.fillStyle=t,u.fillRect(0,h,l,c-h);for(let g=24;g<l-24;g+=96)u.strokeStyle="rgba(255, 224, 186, 0.08)",u.lineWidth=3,u.strokeRect(g,h+24,72,c-h-46);u.fillStyle=e,u.fillRect(0,h-12,l,18),ti(u,l,c,941,2400),Si(u,l,c,{cornerHex:s,floorHex:s,cornerSide:"left",warmSpots:r});const f=ye(d,!0);return f.wrapS=pe,f.wrapT=pe,Rt.set(a,f),f}function jm({baseHex:i="#34313c",inkHex:t="#ede8e0",cornerHex:e="#1a1820",flipTextX:n=!0,warmSpots:s=[]}={}){const r=s.map(h=>`${h.u},${h.v},${h.r},${h.color},${h.alpha??.35}`).join("|"),o=`kanji:${i}:${t}:${e}:${n}:${r}`;if(Rt.has(o))return Rt.get(o);const a=512,l=512,[c,d]=Me(a,l);d.fillStyle=i,d.fillRect(0,0,a,l),ti(d,a,l,991,3200),d.save(),d.translate(a*.56,0),n&&d.scale(-1,1),d.strokeStyle=t,d.fillStyle=t,d.globalAlpha=.88,d.font="bold 126px serif",d.textAlign="center",d.fillText("ぎる",0,l*.44),d.font="bold 34px sans-serif",d.globalAlpha=.48,d.fillText("SLURP · RAMEN",0,l*.56),d.restore(),Si(d,a,l,{cornerHex:e,floorHex:e,cornerSide:"left",warmSpots:s});const u=ye(c,!0);return u.wrapS=pe,u.wrapT=pe,Rt.set(o,u),u}function Qm({lightHex:i="#e6dac8",darkHex:t="#38343a",cornerHex:e="#2a2222"}={}){const n=`checker:${i}:${t}:${e}`;if(Rt.has(n))return Rt.get(n);const s=512,r=512,[o,a]=Me(s,r);a.fillStyle=i,a.fillRect(0,0,s,r);const l=48;a.save(),a.translate(s/2,r/2),a.rotate(Math.PI/4);for(let _=-12;_<=12;_++)for(let m=-12;m<=12;m++)(_+m)%2===0&&(a.fillStyle=t,a.fillRect(_*l,m*l,l-1,l-1));a.restore();const[c,d,u]=Sn(e),h=a.createLinearGradient(0,0,s*.36,0);h.addColorStop(0,`rgba(${c},${d},${u},0.46)`),h.addColorStop(.4,`rgba(${c},${d},${u},0.16)`),h.addColorStop(1,`rgba(${c},${d},${u},0)`),a.fillStyle=h,a.fillRect(0,0,s,r);const f=a.createLinearGradient(0,0,0,r*.36);f.addColorStop(0,`rgba(${c},${d},${u},0.46)`),f.addColorStop(.4,`rgba(${c},${d},${u},0.16)`),f.addColorStop(1,`rgba(${c},${d},${u},0)`),a.fillStyle=f,a.fillRect(0,0,s,r);const g=ye(o,!0);return g.wrapS=pe,g.wrapT=pe,Rt.set(n,g),g}function Wl(i="#c9453c",t="#f7efe4"){const e=`gingham:${i}:${t}`;if(Rt.has(e))return Rt.get(e);const[n,s]=Me(128,128),[r,o,a]=Sn(i);s.fillStyle=t,s.fillRect(0,0,128,128),s.fillStyle=`rgba(${r},${o},${a},0.48)`;for(let c=0;c<128;c+=32)s.fillRect(c,0,16,128),s.fillRect(0,c,128,16);const l=ye(n,!0);return l.wrapS=l.wrapT=xi,l.repeat.set(3.5,3.5),Rt.set(e,l),l}function tg(){const i="zebraPly";if(Rt.has(i))return Rt.get(i);const[t,e]=Me(256,256);e.fillStyle="#e8dfd1",e.fillRect(0,0,256,256),e.strokeStyle="#252624",e.lineWidth=7;for(let s=-20;s<280;s+=22){e.beginPath();for(let r=0;r<=256;r+=16){const o=s+Math.sin(r*.045+s*.08)*14;r===0?e.moveTo(o,r):e.lineTo(o,r)}e.stroke()}const n=ye(t,!0);return n.wrapS=n.wrapT=xi,n.repeat.set(1.5,2.5),Rt.set(i,n),n}function eg(i="ТОМ ЯМ • SANUK & SABAI • CHANG • "){const t=`led:${i}`;if(Rt.has(t))return Rt.get(t);const[e,n]=Me(1024,128);n.fillStyle="#181a18",n.fillRect(0,0,1024,128),n.fillStyle="#fff8ea",n.font="bold 54px monospace",n.textBaseline="middle",n.fillText(i+i,16,66),n.fillStyle="rgba(24, 26, 24, 0.35)";for(let r=0;r<1024;r+=8)n.fillRect(r,0,2,128);for(let r=0;r<128;r+=8)n.fillRect(0,r,1024,2);const s=ye(e,!0);return s.wrapS=xi,s.wrapT=pe,Rt.set(t,s),s}function ng({baseHex:i="#e6c8d0",cornerHex:t="#8d5d6b"}={}){const e=`floorAO:${i}:${t}`;if(Rt.has(e))return Rt.get(e);const n=512,s=512,[r,o]=Me(n,s);o.fillStyle=i,o.fillRect(0,0,n,s),ti(o,n,s,307,3600);const[a,l,c]=Sn(t),d=o.createLinearGradient(0,0,n*.38,0);d.addColorStop(0,`rgba(${a},${l},${c},0.34)`),d.addColorStop(.28,`rgba(${a},${l},${c},0.16)`),d.addColorStop(.65,`rgba(${a},${l},${c},0.04)`),d.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=d,o.fillRect(0,0,n,s);const u=o.createLinearGradient(0,0,0,s*.38);u.addColorStop(0,`rgba(${a},${l},${c},0.34)`),u.addColorStop(.28,`rgba(${a},${l},${c},0.16)`),u.addColorStop(.65,`rgba(${a},${l},${c},0.04)`),u.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=u,o.fillRect(0,0,n,s);const h=o.createRadialGradient(24,24,6,24,24,225);h.addColorStop(0,`rgba(${a},${l},${c},0.28)`),h.addColorStop(.45,`rgba(${a},${l},${c},0.1)`),h.addColorStop(1,`rgba(${a},${l},${c},0)`),o.fillStyle=h,o.fillRect(0,0,n,s);const f=ye(r,!0);return f.wrapS=pe,f.wrapT=pe,Rt.set(e,f),f}function ig({skinHex:i="#f5d2be",eyeHex:t="#2c2023",blushHex:e="#eb9aa0"}={}){const n=`face:${i}:${t}:${e}`;if(Rt.has(n))return Rt.get(n);const s=512,r=256,[o,a]=Me(s,r);a.fillStyle=i,a.fillRect(0,0,s,r);const l=s*.25,c=r*.5,[d,u,h]=Sn(e);for(const g of[-33,33]){const _=a.createRadialGradient(l+g,c+12,1,l+g,c+12,15);_.addColorStop(0,`rgba(${d},${u},${h},0.5)`),_.addColorStop(.6,`rgba(${d},${u},${h},0.17)`),_.addColorStop(1,`rgba(${d},${u},${h},0)`),a.fillStyle=_,a.fillRect(l+g-18,c-6,36,36)}a.fillStyle=t;for(const g of[-21,21])a.beginPath(),a.ellipse(l+g,c+2,4.2,5.8,0,0,Math.PI*2),a.fill(),a.fillStyle="rgba(255,255,255,0.88)",a.beginPath(),a.arc(l+g-1.2,c-.2,1.4,0,Math.PI*2),a.fill(),a.fillStyle=t;a.strokeStyle="rgba(84, 56, 52, 0.56)",a.lineWidth=2.2,a.lineCap="round";for(const g of[-1,1])a.beginPath(),a.arc(l+g*21,c-8,6.8,Math.PI*1.18,Math.PI*1.82),a.stroke();a.strokeStyle="rgba(136, 70, 68, 0.72)",a.lineWidth=2.2,a.beginPath(),a.arc(l,c+11.5,7.2,.18*Math.PI,.82*Math.PI),a.stroke();const f=ye(o,!0);return Rt.set(n,f),f}function sg(){const i="cornerAO";if(Rt.has(i))return Rt.get(i);const[t,e]=Me(64,128),n=e.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(45, 28, 42, 0.24)"),n.addColorStop(.35,"rgba(45, 28, 42, 0.09)"),n.addColorStop(1,"rgba(45, 28, 42, 0)"),e.fillStyle=n,e.fillRect(0,0,64,128);const s=ye(t,!1);return Rt.set(i,s),s}function rg(i="#ffd89a"){const t=`glow:${i}`;if(Rt.has(t))return Rt.get(t);const[e,n]=Me(256,256),[s,r,o]=Sn(i),a=n.createRadialGradient(128,128,6,128,128,124);a.addColorStop(0,`rgba(${s},${r},${o},0.62)`),a.addColorStop(.42,`rgba(${s},${r},${o},0.25)`),a.addColorStop(1,`rgba(${s},${r},${o},0)`),n.fillStyle=a,n.fillRect(0,0,256,256);const l=ye(e,!0);return Rt.set(t,l),l}function og(i="#e6c57a",t="#f5e4bc",e="#edd299"){const n=`rug:${i}:${t}:${e}`;if(Rt.has(n))return Rt.get(n);const[s,r]=Me(512,512);r.fillStyle=i,r.fillRect(0,0,512,512);const o=[{r:248,col:i},{r:215,col:t},{r:162,col:e},{r:102,col:t},{r:55,col:i}];for(const l of o)r.beginPath(),r.arc(256,256,l.r,0,Math.PI*2),r.fillStyle=l.col,r.fill();r.strokeStyle="rgba(255, 255, 255, 0.32)",r.lineWidth=3,r.setLineDash([8,8]);for(const l of[232,186,132])r.beginPath(),r.arc(256,256,l,0,Math.PI*2),r.stroke();r.setLineDash([]);const a=ye(s,!0);return Rt.set(n,a),a}function Zc(i="#edd5b5",t="#dfc19c"){const e=`wood:${i}:${t}`;if(Rt.has(e))return Rt.get(e);const[n,s]=Me(512,512);s.fillStyle=i,s.fillRect(0,0,512,512);const r=64;s.strokeStyle=t,s.lineWidth=2;for(let a=0;a<512;a+=r)s.fillStyle=a/r%2===0?"rgba(255,255,255,0.06)":"rgba(90,55,30,0.03)",s.fillRect(0,a,512,r),s.beginPath(),s.moveTo(0,a),s.lineTo(512,a),s.stroke(),s.strokeStyle="rgba(130, 92, 60, 0.08)",s.beginPath(),s.moveTo(0,a+22),s.bezierCurveTo(150,a+14,340,a+32,512,a+20),s.stroke(),s.strokeStyle=t;const o=ye(n,!0);return o.wrapS=o.wrapT=xi,o.repeat.set(1.5,1.5),Rt.set(e,o),o}function Mr(i="spb_street"){const t=`vista:${i}`;if(Rt.has(t))return Rt.get(t);const[e,n]=Me(256,320),s=n.createLinearGradient(0,0,0,320);i==="stained_glass"?(s.addColorStop(0,"#729bb2"),s.addColorStop(.6,"#b7d4d9"),s.addColorStop(1,"#dcebe6")):i==="gulf_ice"?(s.addColorStop(0,"#30486d"),s.addColorStop(.58,"#6688b5"),s.addColorStop(1,"#b8d1eb")):(s.addColorStop(0,"#1f2844"),s.addColorStop(.55,"#424e73"),s.addColorStop(1,"#8c7a94")),n.fillStyle=s,n.fillRect(0,0,256,320),n.fillStyle="rgba(255, 232, 184, 0.92)",n.beginPath(),n.arc(185,58,20,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255,255,255,0.75)";for(const[o,a,l]of[[38,42,2],[75,28,1.5],[115,62,2.2],[52,88,1.4],[140,36,1.8],[220,92,1.5]])n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill();if(i==="dome_roofs"){n.fillStyle="#2d324c",n.beginPath(),n.arc(88,228,42,Math.PI,0),n.lineTo(130,320),n.lineTo(46,320),n.fill(),n.fillRect(85,168,6,20),n.fillStyle="#3d3f5a",n.fillRect(168,155,24,165),n.fillRect(0,232,256,88),n.fillStyle="#e8ecf6",n.fillRect(0,230,256,7),n.fillRect(166,152,28,5),n.fillStyle="#ffcf7a";for(const[o,a]of[[24,252],[68,258],[138,252],[212,260]])n.fillRect(o,a,14,18)}else if(i==="stained_glass"){n.fillStyle="rgba(72, 128, 102, 0.55)";for(const[o,a,l]of[[50,240,48],[130,255,58],[210,235,44]])n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill()}else{n.fillStyle="#474f72",n.fillRect(10,175,110,145),n.fillRect(136,155,112,165),n.fillStyle="#eef3fc",n.fillRect(8,172,114,7),n.fillRect(134,152,116,7),n.fillStyle="#ffda8e";for(const[o,a]of[[30,198],[72,198],[30,242],[156,182],[198,182],[198,228]])n.beginPath(),n.roundRect(o,a,20,28,3),n.fill()}n.fillStyle="rgba(255, 255, 255, 0.85)";for(let o=0;o<24;o++)n.beginPath(),n.arc((o*47+19)%246+5,(o*61+13)%290+10,1.8+o%3*.8,0,Math.PI*2),n.fill();const r=ye(e,!0);return Rt.set(t,r),r}function ag(i="starry_spb"){const t=`art:${i}`;if(Rt.has(t))return Rt.get(t);const[e,n]=Me(256,320);if(i==="botanical"){n.fillStyle="#f7efe3",n.fillRect(0,0,256,320),n.fillStyle="#e7cbbd",n.beginPath(),n.arc(128,145,76,0,Math.PI*2),n.fill(),n.fillStyle="#4f7f64";for(const[r,o,a,l,c]of[[128,155,26,68,0],[92,180,20,52,-.5],[164,178,20,52,.5]])n.save(),n.translate(r,o),n.rotate(c),n.beginPath(),n.ellipse(0,0,a,l,0,0,Math.PI*2),n.fill(),n.restore();n.fillStyle="#d47c5d",n.fillRect(88,232,80,54)}else if(i==="coffee_print")n.fillStyle="#f6ece0",n.fillRect(0,0,256,320),n.fillStyle="#d98a6c",n.beginPath(),n.arc(128,130,68,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.roundRect(76,136,104,82,[10,10,44,44]),n.fill(),n.strokeStyle="#ffffff",n.lineWidth=10,n.beginPath(),n.arc(182,172,18,-Math.PI/2,Math.PI/2),n.stroke(),n.fillStyle="#4a3d39",n.font="bold 26px sans-serif",n.textAlign="center",n.fillText("SPB · 18:00",128,274);else if(i==="vinyl_cover")n.fillStyle="#eed7de",n.fillRect(0,0,256,320),n.fillStyle="#e07a5f",n.beginPath(),n.arc(128,148,86,0,Math.PI*2),n.fill(),n.fillStyle="#2d3142",n.beginPath(),n.arc(128,148,56,0,Math.PI*2),n.fill(),n.fillStyle="#f4d35e",n.beginPath(),n.arc(128,148,18,0,Math.PI*2),n.fill();else if(i==="ramen_poster")n.fillStyle="#f5e7dc",n.fillRect(0,0,256,320),n.fillStyle="#ee6c6c",n.beginPath(),n.arc(128,128,64,0,Math.PI*2),n.fill(),n.fillStyle="#334257",n.beginPath(),n.arc(128,175,76,0,Math.PI),n.fill(),n.strokeStyle="#334257",n.lineWidth=8,n.beginPath(),n.moveTo(155,86),n.lineTo(205,165),n.moveTo(175,82),n.lineTo(220,165),n.stroke();else if(i==="pizza_print"){n.fillStyle="#f8eedf",n.fillRect(0,0,256,320),n.fillStyle="#e3b05d",n.beginPath(),n.moveTo(128,56),n.lineTo(212,248),n.lineTo(44,248),n.closePath(),n.fill(),n.fillStyle="#d45a44";for(const[r,o]of[[128,145],[104,200],[150,208]])n.beginPath(),n.arc(r,o,16,0,Math.PI*2),n.fill()}else if(i==="jazz_sax")n.fillStyle="#f1dce3",n.fillRect(0,0,256,320),n.fillStyle="#9c4a66",n.fillRect(28,28,200,264),n.fillStyle="#f6c86e",n.beginPath(),n.arc(128,130,52,0,Math.PI*2),n.fill(),n.fillStyle="#3f2a35",n.fillRect(92,160,72,110);else if(i==="la_dolce_vita")n.fillStyle="#f2e4ce",n.fillRect(0,0,256,320),n.fillStyle="#b93f32",n.fillRect(18,22,220,208),n.fillStyle="#f5cb78",n.beginPath(),n.arc(128,128,62,0,Math.PI*2),n.fill(),n.fillStyle="#252126",n.beginPath(),n.arc(128,122,34,0,Math.PI*2),n.fill(),n.font="bold 24px serif",n.textAlign="center",n.fillText("LA DOLCE VITA",128,272);else if(i==="ramen_brush")n.fillStyle="#2a2832",n.fillRect(0,0,256,320),n.strokeStyle="#f4efe6",n.lineWidth=14,n.lineCap="round",n.beginPath(),n.moveTo(64,92),n.lineTo(192,92),n.moveTo(128,60),n.lineTo(116,224),n.moveTo(74,156),n.lineTo(186,148),n.stroke(),n.fillStyle="#e56e5c",n.fillRect(168,218,42,42);else{const r=n.createLinearGradient(0,0,0,320);r.addColorStop(0,"#3a5b88"),r.addColorStop(.65,"#729ac6"),r.addColorStop(1,"#4c7b5c"),n.fillStyle=r,n.fillRect(0,0,256,320),n.fillStyle="#f7e58b",n.beginPath(),n.arc(185,78,26,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(240, 246, 255, 0.72)",n.lineWidth=10,n.beginPath(),n.arc(92,118,34,.2,Math.PI*1.45),n.stroke(),n.fillStyle="#5a8f6a",n.beginPath(),n.moveTo(0,250),n.quadraticCurveTo(90,195,256,240),n.lineTo(256,320),n.lineTo(0,320),n.fill()}const s=ye(e,!0);return Rt.set(t,s),s}function lg(i="latte"){const t=`food:${i}`;if(Rt.has(t))return Rt.get(t);const[e,n]=Me(256,256);if(i==="latte")n.fillStyle="#a8744e",n.fillRect(0,0,256,256),n.fillStyle="#fff5ea",n.beginPath(),n.arc(105,112,34,0,Math.PI*2),n.arc(151,112,34,0,Math.PI*2),n.moveTo(73,125),n.lineTo(128,192),n.lineTo(183,125),n.fill();else if(i==="tomyum"){n.fillStyle="#e55f38",n.fillRect(0,0,256,256),n.strokeStyle="rgba(255, 232, 206, 0.75)",n.lineWidth=14,n.beginPath(),n.arc(128,128,58,.4,4.2),n.stroke(),n.strokeStyle="#ff9d7a",n.lineWidth=22,n.lineCap="round",n.beginPath(),n.arc(108,118,28,.3,3.8),n.stroke(),n.fillStyle="#7bbd5c",n.beginPath(),n.arc(165,152,24,0,Math.PI),n.fill(),n.fillStyle="#3c8c4c";for(const[r,o]of[[86,165],[148,86],[134,132]])n.beginPath(),n.arc(r,o,8,0,Math.PI*2),n.fill()}else if(i==="ramen"){n.fillStyle="#e6b268",n.fillRect(0,0,256,256),n.strokeStyle="#f8dea0",n.lineWidth=10;for(let r=0;r<4;r++)n.beginPath(),n.arc(128,145,34+r*14,.2,Math.PI-.2),n.stroke();n.fillStyle="#fff9f0",n.beginPath(),n.ellipse(90,96,28,36,-.3,0,Math.PI*2),n.fill(),n.fillStyle="#ff9933",n.beginPath(),n.arc(92,100,14,0,Math.PI*2),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.arc(164,112,22,0,Math.PI*2),n.fill(),n.strokeStyle="#f07f9c",n.lineWidth=5,n.beginPath(),n.arc(164,112,10,0,Math.PI*1.7),n.stroke(),n.fillStyle="#2d4034",n.fillRect(142,48,44,34)}else if(i==="pizza"){n.fillStyle="#e8be7d",n.fillRect(0,0,256,256),n.fillStyle="#de6349",n.beginPath(),n.arc(128,128,106,0,Math.PI*2),n.fill(),n.fillStyle="#fff4d8";for(const[r,o]of[[92,92],[164,96],[128,132],[88,164],[162,164]])n.beginPath(),n.arc(r,o,22,0,Math.PI*2),n.fill();n.fillStyle="#c43e33";for(const[r,o]of[[126,78],[80,128],[174,130],[126,178],[104,114],[150,150]])n.beginPath(),n.arc(r,o,14,0,Math.PI*2),n.fill();n.fillStyle="#538a57";for(const[r,o]of[[128,128],[108,165],[148,92]])n.beginPath(),n.ellipse(r,o,10,5,.4,0,Math.PI*2),n.fill()}else n.fillStyle="#d9985b",n.fillRect(0,0,256,256),n.strokeStyle="#9c5a2d",n.lineWidth=14,n.beginPath(),n.arc(128,128,66,0,Math.PI*2),n.stroke(),n.strokeStyle="#fff4e4",n.lineWidth=12,n.beginPath(),n.arc(128,128,36,0,Math.PI*1.6),n.stroke();const s=ye(e,!0);return Rt.set(t,s),s}function qn(i){return typeof i=="string"?i.startsWith("#")?i:`#${i}`:`#${Number(i).toString(16).padStart(6,"0")}`}function Ts(i,t,e=.35){const n=f=>{const g=parseInt(qn(f).slice(1),16);return[g>>16&255,g>>8&255,g&255]},[s,r,o]=n(i),[a,l,c]=n(t),d=Math.round(s+(a-s)*e),u=Math.round(r+(l-r)*e),h=Math.round(o+(c-o)*e);return`#${((1<<24)+(d<<16)+(u<<8)+h).toString(16).slice(1)}`}function ar(i,t,e,n,s){const r=i.attributes.position,o=new Float32Array(r.count*2);for(let a=0;a<r.count;a++){const l=Math.max(0,Math.min(1,(r.getX(a)-t)/e)),c=Math.max(0,Math.min(1,(r.getY(a)-n)/s));o[a*2]=l,o[a*2+1]=c}i.setAttribute("uv",new en(o,2))}function F(i,t={}){return new xn({color:i,roughness:t.roughness??.68,metalness:t.metalness??.03,...t})}function On(i=14413567,t={}){return new xn({color:i,roughness:t.roughness??.14,metalness:t.metalness??.12,transparent:!0,opacity:t.opacity??.34,...t})}function ie(i,t=1.35,e={}){return new xn({color:i,emissive:i,emissiveIntensity:t,roughness:.35,metalness:.04,...e})}function Q(i,t,e,n=.08,s=3){return new Ym(i,t,e,s,Math.min(n,i*.46,t*.46,e*.46))}function E(i,t,{pos:e=[0,0,0],rot:n=[0,0,0],scale:s=[1,1,1],cast:r=!0,receive:o=!0}={}){const a=new Qt(i,t);return a.position.set(...e),a.rotation.set(...n),a.scale.set(...s),a.castShadow=r,a.receiveShadow=o,a}function ce(i,t=1,e=1,n=.004,s="circle",r=.72){const o=new wn({map:Pa(s),transparent:!0,opacity:r,depthWrite:!1}),a=new Qt(new _n(t,e),o);return a.rotation.x=-Math.PI/2,a.position.y=n,a.renderOrder=1,i.add(a),a}function Jc(i,t,e,n=1.5,s="#ffd89a",r=.78){const o=new wn({map:rg(s),transparent:!0,opacity:r,depthWrite:!1}),a=new Qt(new _n(n,n),o);return a.position.set(...t),a.rotation.y=e,i.add(a),a}function cg(i,t,e={}){i.background=new te(t);const n=new rh(e.skyColor??16772054,e.groundColor??5453884,e.hemiIntensity??.48);i.add(n);const s=new xl(e.keyColor??16771276,e.keyIntensity??1.6);s.position.set(...e.keyPos??[-1.4,8.6,7.8]),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.camera.near=2,s.shadow.camera.far=24,s.shadow.camera.left=-4.4,s.shadow.camera.right=4.4,s.shadow.camera.top=4.4,s.shadow.camera.bottom=-4.4,s.shadow.bias=-4e-4,s.shadow.normalBias=.015,s.shadow.radius=5,i.add(s);const r=new xl(e.rimColor??14465186,e.rimIntensity??.28);r.position.set(5.4,4.2,-3.6),i.add(r);const o=new Vc(e.warmColor??16758888,e.warmIntensity??1.75,10,1.45);return o.position.set(...e.warmPos??[.65,1.85,-.85]),i.add(o),{hemi:n,key:s,rim:r,warm:o}}function Xl(i,t){const e=new Tr,n=i/2,s=Math.min(t,n*.8);return e.moveTo(-n+s,-n),e.lineTo(n-s,-n),e.quadraticCurveTo(n,-n,n,-n+s),e.lineTo(n,n-s),e.quadraticCurveTo(n,n,n-s,n),e.lineTo(-n+s,n),e.quadraticCurveTo(-n,n,-n,n-s),e.lineTo(-n,-n+s),e.quadraticCurveTo(-n,-n,-n+s,-n),e}function dg(i,t,e=.82){const n=new Tr,s=i/2,r=Math.min(e,i*.4,t*.48);return n.moveTo(-s,0),n.lineTo(s,0),n.lineTo(s,t-r),n.quadraticCurveTo(s,t,s-r,t),n.lineTo(-s,t),n.closePath(),n}function nn(i,{floorColor:t=15124688,floorMap:e=null,woodFloorHex:n=null,woodLineHex:s=null,leftWallColor:r=14067378,rightWallColor:o=14727104,leftWallMap:a=null,rightWallMap:l=null,seamColor:c=null,cornerAOColor:d=null,trimColor:u=null,wallHeight:h=3.1,size:f=4.7,outdoor:g=!1,pebbleColors:_=[15045029,15912574,10463464],leftWarmSpots:m=[],rightWarmSpots:p=[]}={}){const M=new Pt,x=f/2,v=qn(d??Ts(o,"#3b1e20",.45));ce(M,f+1.85,f+1.85,-.45,"rect",.65);const P=.08,C=Xl(f,.56),R=new gs(C,{depth:.24,bevelEnabled:!0,bevelThickness:P,bevelSize:P,bevelSegments:6,curveSegments:20});ar(R,-x-P,f+P*2,-x-P,f+P*2);const I=e||ng({baseHex:qn(t),cornerHex:v}),w=F(16777215,{map:I,roughness:g?.68:.78}),y=E(R,w,{pos:[0,-.32,0],rot:[-Math.PI/2,0,0],cast:!0,receive:!0});if(M.add(y),n){const H=Xl(f-.14,.48),Y=new Aa(H,16);ar(Y,-x+.07,f-.14,-x+.07,f-.14);const $=F(16777215,{map:Zc(n,s||"#d4b795"),roughness:.72}),lt=new Qt(Y,$);lt.rotation.x=-Math.PI/2,lt.position.y=.002,lt.receiveShadow=!0,M.add(lt)}if(!g){const $=dg(f,h,.82),lt={depth:.26,bevelEnabled:!0,bevelThickness:.06,bevelSize:.06,bevelSegments:5,curveSegments:20},_t=new gs($,lt);ar(_t,-x-.06,f+.06*2,0,h+.06);const Et=a||Vl({baseHex:qn(r),cornerHex:v,floorHex:v,cornerSide:"left",warmSpots:m}),Gt=E(_t,F(16777215,{map:Et,roughness:.8}),{pos:[-x+.26+.04,-.02,0],rot:[0,-Math.PI/2,0]}),ee=new gs($,lt);ar(ee,-x-.06,f+.06*2,0,h+.06);const K=l||Vl({baseHex:qn(o),cornerHex:v,floorHex:v,cornerSide:"left",warmSpots:p}),ct=E(ee,F(16777215,{map:K,roughness:.8}),{pos:[0,-.02,-x+.04],rot:[0,0,0]}),wt=c?qn(c):Ts(qn(r),v,.44),dt=E(new et(.15,.15,h+.02,18),F(wt,{roughness:.8}),{pos:[-x+.26+.03,h/2-.01,-x+.26+.03]});M.add(Gt,ct,dt);const Ut=new wn({map:sg(),transparent:!0,opacity:.72,depthWrite:!1}),Yt=new Qt(new _n(f-.65,.34),Ut);Yt.rotation.order="YXZ",Yt.rotation.set(-Math.PI/2,Math.PI/2,0),Yt.position.set(-x+.26+.24,.004,.12);const It=new Qt(new _n(f-.65,.34),Ut);if(It.rotation.set(-Math.PI/2,0,0),It.position.set(.12,.004,-x+.26+.24),M.add(Yt,It),u){const Kt=F(u,{roughness:.65});M.add(E(Q(.055,.11,f-.36,.024),Kt,{pos:[-x+.26+.08,.055,.08],cast:!1}),E(Q(f-.36,.11,.055,.024),Kt,{pos:[.08,.055,-x+.26+.08],cast:!1}))}}const D=[new B(0,-.042),new B(.11,-.042),new B(.165,-.015),new B(.165,.015),new B(.11,.042),new B(0,.042)],k=new Be(D,24),G=[];[[1.82,-.34,2.86],[2.3,-.35,2.58],[2.72,-.33,2.22]].forEach((H,Y)=>{const $=E(k,F(_[Y%_.length],{roughness:.38,metalness:.04}),{pos:H}),lt=new Qt(new _n(.46,.46),new wn({map:Pa("circle"),transparent:!0,opacity:.56,depthWrite:!1}));lt.rotation.x=-Math.PI/2,lt.position.set(H[0],-.44,H[2]),M.add($,lt),G.push({mesh:$,baseY:H[1],phase:Y*1.4})}),i.add(M);function Z(H){for(const Y of G)Y.mesh.position.y=Y.baseY+Math.sin(H*1.7+Y.phase)*.032}return{root:M,update:Z}}function Ls(i=[0,0,0],t=1.25,e=["#e6c57a","#f6e7c3","#edd299"]){const n=new Pt;n.position.set(...i),ce(n,t*2.15,t*2.15,.003,"circle",.55);const s=F(e[0],{roughness:.88}),r=F(16777215,{map:og(e[0],e[1],e[2]||e[0]),roughness:.9}),o=new Qt(new et(t,t*1.01,.042,42),[s,r,s]);return o.position.y=.022,o.receiveShadow=!0,n.add(o),n}function Ne(i=[0,0,0],t=0,e=15244456,n=14267529){const s=new Pt;s.position.set(...i),s.rotation.y=t,ce(s,.76,.76,.004,"circle",.72);const r=F(e,{roughness:.84}),o=F(n,{roughness:.54});s.add(E(Q(.48,.115,.48,.055,4),r,{pos:[0,.34,0]})),s.add(E(Q(.49,.38,.115,.055,4),r,{pos:[0,.55,-.195]}),E(Q(.36,.24,.075,.036,3),F(Ts(e,"#ffffff",.18),{roughness:.88}),{pos:[0,.51,-.135],rot:[-.08,0,0]}),E(Q(.105,.23,.42,.05,4),r,{pos:[-.215,.46,-.02]}),E(Q(.105,.23,.42,.05,4),r,{pos:[.215,.46,-.02]}));const a=new et(.028,.018,.34,12);for(const[l,c,d,u]of[[-.16,-.16,-.1,.1],[.16,-.16,-.1,-.1],[-.16,.16,.1,.1],[.16,.16,.1,-.1]])s.add(E(a,o,{pos:[l,.16,c],rot:[d,0,u]}));return s}function yr(i=[0,0,0],t=15244200,e=14465423){const n=new Pt;n.position.set(...i),ce(n,.54,.54,.004,"circle",.68);const s=F(e,{roughness:.55}),r=[new B(0,0),new B(.19,0),new B(.21,.032),new B(.19,.068),new B(0,.072)];n.add(E(new Be(r,28),F(t,{roughness:.76}),{pos:[0,.305,0]}));const o=new et(.025,.016,.34,12);for(let a=0;a<3;a++){const l=a/3*Math.PI*2;n.add(E(o,s,{pos:[Math.cos(l)*.11,.16,Math.sin(l)*.11],rot:[Math.sin(l)*.14,0,-Math.cos(l)*.14]}))}return n}function ei(i=[0,0,0],{radius:t=.52,height:e=.56,topColor:n=16049098,legColor:s=14069892,woodTex:r=!0}={}){const o=new Pt;o.position.set(...i),ce(o,t*2.25,t*2.25,.004,"circle",.76);const a=r?F(n,{map:Zc("#f4e2c7","#e5cba8"),roughness:.56}):F(n,{roughness:.52}),l=[new B(0,0),new B(t*.94,0),new B(t,.028),new B(t*.96,.064),new B(0,.064)],c=E(new Be(l,36),a,{pos:[0,e-.032,0]});o.add(c);const d=F(s,{roughness:.48}),u=[new B(0,0),new B(.25,0),new B(.24,.025),new B(.085,.055),new B(.048,e*.52),new B(.085,e-.03),new B(0,e-.03)];return o.add(E(new Be(u,28),d,{pos:[0,0,0]})),o}function As(i=[0,2.45,0],{shadeColor:t=16042116,glowColor:e=16771258,cordLen:n=.6}={}){const s=new Pt;s.position.set(...i);const r=[new B(0,.19),new B(.045,.185),new B(.11,.135),new B(.205,0),new B(.185,0),new B(.095,.12),new B(0,.165)];return s.add(E(new et(.012,.012,n,8),F(7234156),{pos:[0,.18+n/2,0],cast:!1}),E(new Be(r,28),F(t,{roughness:.42,side:fn}),{pos:[0,-.02,0]}),E(new qt(.066,14,12),ie(e,1.85),{pos:[0,-.01,0],cast:!1})),s}function Sr(i=[0,1.6,-2],t=0,e=.65,n=.82,s=10252888,r="starry_spb"){const o=new Pt;o.position.set(...i),o.rotation.y=t;const a=new Qt(new _n(e+.14,n+.14),new wn({map:Pa("rect"),transparent:!0,opacity:.4,depthWrite:!1}));a.position.set(.01,-.02,.005),o.add(a),o.add(E(Q(e,n,.055,.025),F(s,{roughness:.55}),{pos:[0,0,.03]}));const l=new xn({map:ag(r),roughness:.62,metalness:.02});return o.add(E(new _n(e-.1,n-.1),l,{pos:[0,0,.062],cast:!1})),o}function Cs({pos:i=[-2.05,1.55,.3],rotY:t=0,width:e=1.4,height:n=1.45,frameColor:s=16050146,vistaTheme:r="spb_street",arched:o=!1}={}){const a=new Pt;a.position.set(...i),a.rotation.y=t;const l=F(s,{roughness:.58}),c=new xn({map:Mr(r),emissive:16777215,emissiveMap:Mr(r),emissiveIntensity:.42,roughness:.25});return a.add(E(Q(.12,n,e,.05),l,{pos:[0,0,0]})),a.add(E(Q(.24,.075,e+.14,.03),l,{pos:[.06,-n/2,0]})),a.add(E(new We(.03,n-.18,e-.18),c,{pos:[.052,0,0],cast:!1})),o&&a.add(E(new et(e/2,e/2,.12,26),l,{pos:[0,n/2,0],rot:[0,0,Math.PI/2]}),E(new et((e-.18)/2,(e-.18)/2,.03,24),c,{pos:[.052,n/2,0],rot:[0,0,Math.PI/2],cast:!1})),a.add(E(Q(.05,n-.12,.04,.015),l,{pos:[.06,0,0],cast:!1}),E(Q(.05,.04,e-.12,.015),l,{pos:[.06,.12,0],cast:!1})),a.add(E(new et(.065,.048,.09,12),F(15047812),{pos:[.1,-n/2+.08,e*.25]}),E(new qt(.058,10,10),F(6921074),{pos:[.1,-n/2+.14,e*.25],scale:[1,1.3,1]})),a}function jn(i=[0,0,0],{potColor:t=15246482,leafColor:e=6067302,scale:n=1}={}){const s=new Pt;s.position.set(...i),s.scale.setScalar(n),ce(s,.64,.64,.004,"circle",.68);const r=F(t,{roughness:.66}),o=[new B(0,0),new B(.135,0),new B(.165,.12),new B(.195,.28),new B(.21,.34),new B(.185,.34),new B(.168,.29),new B(0,.29)];s.add(E(new Be(o,28),r,{pos:[0,0,0]}),E(new et(.17,.17,.03,18),F(6572606),{pos:[0,.31,0],cast:!1}));const a=new et(.016,.012,.28,8);for(let h=0;h<12;h++){const f=h/12*Math.PI*2;s.add(E(a,r,{pos:[Math.cos(f)*.172,.16,Math.sin(f)*.172],rot:[Math.sin(f)*.14,0,-Math.cos(f)*.14],cast:!1}))}const l=F(Ts(e,"#3f6e49",.22),{roughness:.6}),c=F(e,{roughness:.56}),d=F(Ts(e,"#a7d68d",.28),{roughness:.54}),u=new Wi(.044,.22,5,10);for(let h=0;h<9;h++){const f=h/9*Math.PI*2+h%2*.14,g=.44+h%3*.13,_=.16+h%3*.07,m=new vs([new L(Math.cos(f)*.03,.31,Math.sin(f)*.03),new L(Math.cos(f)*(_*.55),.31+g*.68,Math.sin(f)*(_*.55)),new L(Math.cos(f)*_,.31+g,Math.sin(f)*_)]);s.add(E(new Qi(m,12,.013,6,!1),l,{cast:!0}));const p=m.getPoint(.86);s.add(E(u,h%3===0?d:c,{pos:[p.x+Math.cos(f)*.04,p.y+.05,p.z+Math.sin(f)*.04],rot:[Math.sin(f)*.65,-f,-Math.cos(f)*.65],scale:[1.35,1,.26]}))}return s}function Kc(i=[0,.78,-1.5],t=16049116){const e=new Pt;e.position.set(...i);const n=F(t,{roughness:.42,metalness:.1}),s=F(14476011,{roughness:.22,metalness:.72}),r=F(9329730,{roughness:.55}),o=[new B(0,0),new B(.03,0),new B(.042,.072),new B(.034,.072),new B(.025,.012),new B(0,.012)],a=new Be(o,16);return e.add(E(Q(.56,.36,.36,.06,4),n,{pos:[0,.18,0]}),E(Q(.52,.022,.32,.01),s,{pos:[0,.37,0]}),E(new et(.034,.034,.02,16),s,{pos:[0,.28,.185],rot:[Math.PI/2,0,0]}),E(Q(.48,.052,.17,.02),s,{pos:[0,.026,.185]}),E(new et(.044,.044,.06,14),s,{pos:[-.12,.21,.2]}),E(new et(.014,.012,.11,8),r,{pos:[-.12,.18,.27],rot:[Math.PI/2+.12,0,0]}),E(new et(.044,.044,.06,14),s,{pos:[.12,.21,.2]}),E(new et(.014,.012,.11,8),r,{pos:[.12,.18,.27],rot:[Math.PI/2+.12,0,0]}),E(new et(.008,.008,.13,8),s,{pos:[.22,.18,.18],rot:[.2,0,-.25]}),E(new et(.038,.046,.082,14),s,{pos:[.2,.09,.21]}),E(a,F(16777215),{pos:[-.15,.38,-.02]}),E(a,F(16107704),{pos:[-.03,.38,-.02]}),E(a,F(16777215),{pos:[-.09,.45,-.02]})),e}function ha(i=[0,0,0],t=6,e=[13923947,7113912,14857059,7052922,11043514]){const n=new Pt;n.position.set(...i);for(let s=0;s<t;s++){const r=.22+s%3*.035;n.add(E(Q(.055,r,.18,.012),F(e[s%e.length],{roughness:.65}),{pos:[s*.062,r/2,0],rot:s===t-1?[0,0,.16]:[0,0,0]}))}return n}function Ve(i=[0,.6,0],t="latte",e=.14){const n=new Pt;n.position.set(...i);const s=F(16775924,{roughness:.34}),r=new xn({map:lg(t),roughness:.35});if(t==="pizza")n.add(E(new et(e+.04,e+.03,.022,24),F(13608315),{pos:[0,.011,0]}),E(new et(e,e,.018,24),r,{pos:[0,.025,0],cast:!1}));else if(t==="buns"){const o=[new B(0,0),new B(e*.72,0),new B(e*1.15,.026),new B(e*1.05,.032),new B(e*.65,.012),new B(0,.012)];n.add(E(new Be(o,24),s,{pos:[0,0,0]}),E(new et(e*.78,e*.72,.045,22),r,{pos:[0,.035,0]}))}else if(t==="latte"||t==="coffee"||t==="tea"||t==="wine"){const o=[new B(0,0),new B(e*.72,0),new B(e*1.24,.026),new B(e*1.16,.032),new B(e*.68,.012),new B(0,.012)],a=[new B(0,.012),new B(e*.56,.012),new B(e*.78,.048),new B(e*.88,.1),new B(e*.79,.1),new B(e*.66,.03),new B(0,.03)];n.add(E(new Be(o,26),s,{pos:[0,0,0]}),E(new Be(a,26),s,{pos:[0,0,0]}),E(new Ee(e*.28,.012,8,16),s,{pos:[e*.88,.062,0],cast:!1}),E(new Ms(e*.78,22),r,{pos:[0,.095,0],rot:[-Math.PI/2,0,0],cast:!1}))}else{const o=[new B(0,0),new B(e*.58,0),new B(e*.94,.045),new B(e*1.02,.092),new B(e*.92,.092),new B(e*.52,.018),new B(0,.018)];n.add(E(new Be(o,24),s,{pos:[0,0,0]}),E(new Ms(e*.9,22),r,{pos:[0,.088,0],rot:[-Math.PI/2,0,0],cast:!1}))}return n}function Xe({sweaterColor:i=14910566,collarColor:t=16248808,pantsColor:e=4541022,shoeColor:n=16117994,hairColor:s=2827050,skinColor:r=16109496,scarfColor:o=null,beanieColor:a=null,apronColor:l=null,glasses:c=!1,hairStyle:d="wavy",pose:u="seated",cupColor:h=null}={}){const f=new Pt,g=F(i,{roughness:.78}),_=F(e,{roughness:.78}),m=F(n,{roughness:.52}),p=F(r,{roughness:.56}),M=F(s,{roughness:.7});ce(f,.54,.54,.005,"circle",.5);const x=new Pt;f.add(x);const v=u==="seated"?.34:.4,P=[new B(0,0),new B(.165,0),new B(.172,.06),new B(.155,.16),new B(.125,.25),new B(.082,.295),new B(0,.3)];x.add(E(new Be(P,24),g,{pos:[0,v,0],scale:[1.05,1,.9]}),E(new Ee(.086,.032,12,20),F(t,{roughness:.8}),{pos:[0,v+.295,0],rot:[Math.PI/2,0,0]})),l&&x.add(E(Q(.24,.28,.045,.022),F(l,{roughness:.82}),{pos:[0,v+.11,.142]}));const C=new Wi(.056,.15,6,14),R=new Wi(.05,.16,6,14),I=Q(.095,.062,.145,.03);if(u==="seated")for(const H of[-.075,.075])x.add(E(C,_,{pos:[H,.33,.11],rot:[Math.PI/2-.08,0,0]}),E(R,_,{pos:[H,.17,.22]}),E(I,m,{pos:[H,.045,.25]}));else{const H=new Wi(.056,.24,6,14);for(const Y of[-.075,.075])x.add(E(H,_,{pos:[Y,.22,0]}),E(I,m,{pos:[Y,.045,.03]})),u==="skating"&&x.add(E(new We(.022,.032,.18),F(15068920,{metalness:.72,roughness:.2}),{pos:[Y,.016,.03]}))}const w=new qt(.044,14,12),y=new Pt;y.position.set(-.145,v+.23,.01);const D=new vs([new L(.01,0,0),new L(-.045,-.09,.035),new L(-.02,-.17,.11)]);y.add(E(new Qi(D,14,.044,10,!1),g),E(w,p,{pos:[-.02,-.175,.12]}));const k=new Pt;k.position.set(.145,v+.23,.01);const G=new vs([new L(-.01,0,0),new L(.048,-.085,.05),new L(.02,-.155,.145)]);if(k.add(E(new Qi(G,14,.044,10,!1),g),E(w,p,{pos:[.02,-.16,.155]})),h&&k.add(E(new et(.044,.034,.085,16),F(h,{roughness:.34}),{pos:[.02,-.165,.205]})),x.add(y,k),o){const H=F(o,{roughness:.86});x.add(E(new Ee(.115,.046,12,22),H,{pos:[0,v+.32,0],rot:[Math.PI/2,0,0]}),E(Q(.075,.18,.04,.02),H,{pos:[.05,v+.21,.13],rot:[0,0,-.16]}))}const X=new Pt;X.position.set(0,v+.455,0),x.add(X);const Z=new xn({map:ig({skinHex:qn(r),blushHex:"#eb9aa0"}),roughness:.56,metalness:.02});if(X.add(E(new qt(.168,28,22),Z,{pos:[0,0,0],scale:[1,1.02,.96]})),X.add(E(new qt(.032,12,10),p,{pos:[-.16,-.01,0],scale:[.65,1,.8]}),E(new qt(.032,12,10),p,{pos:[.16,-.01,0],scale:[.65,1,.8]}),E(new qt(.019,10,10),p,{pos:[0,-.018,.161],scale:[1.1,.9,.7]})),a){X.add(E(new qt(.174,24,12,0,Math.PI*2,1.12,.87),M,{pos:[0,.012,-.015],rot:[-.53,0,0]}));const H=F(a,{roughness:.88});X.add(E(new qt(.175,22,16,0,Math.PI*2,0,Math.PI*.56),H,{pos:[0,.028,-.01],rot:[-.18,0,0]}),E(new Ee(.158,.034,12,24),H,{pos:[0,.064,-.01],rot:[Math.PI/2-.18,0,0]}),E(new qt(.054,14,12),H,{pos:[0,.205,-.04]}))}else X.add(E(new qt(.178,24,18,0,Math.PI*2,0,Math.PI*.63),M,{pos:[0,.018,-.022],rot:[-.28,0,0]})),d==="wavy"?X.add(E(new qt(.072,14,12),M,{pos:[-.052,.125,.095],scale:[1.12,.72,.85]}),E(new qt(.074,14,12),M,{pos:[.038,.134,.09],scale:[1.16,.74,.85]}),E(new qt(.056,12,10),M,{pos:[.104,.098,.065],scale:[.9,.85,.85]})):X.add(E(new qt(.076,14,12),M,{pos:[-.062,.12,.088],scale:[1.22,.65,.82]}),E(new qt(.068,14,12),M,{pos:[.066,.12,.088],scale:[1.12,.65,.82]}));if(c){const H=F(3815234,{roughness:.28,metalness:.52}),Y=new Ee(.032,.0045,8,22);X.add(E(Y,H,{pos:[-.043,-.004,.163],rot:[0,-.22,0],cast:!1}),E(Y,H,{pos:[.043,-.004,.163],rot:[0,.22,0],cast:!1}),E(new We(.024,.005,.005),H,{pos:[0,-.002,.167],cast:!1}))}return{root:f,bodyGroup:x,headGroup:X,rightArmGroup:k,leftArm:y}}function sn({antonPos:i=[-.56,0,.25],antonRotY:t=1.42,dimaPos:e=[.56,0,.25],dimaRotY:n=-1.42,pose:s="seated",outdoor:r=!1,cupColor:o=16777215}={}){const a=new Pt,l=Xe({sweaterColor:14912109,collarColor:16314344,pantsColor:4541020,hairColor:2761256,hairStyle:"wavy",scarfColor:r?15912842:null,beanieColor:r?14253412:null,glasses:!1,pose:s,cupColor:o});l.root.position.set(...i),l.root.rotation.y=t;const c=Xe({sweaterColor:7768258,collarColor:16119290,pantsColor:4146262,hairColor:15717010,hairStyle:"parted",scarfColor:r?13293812:null,beanieColor:r?6781365:null,glasses:!0,pose:s,cupColor:o});c.root.position.set(...e),c.root.rotation.y=n,a.add(l.root,c.root);const d=(i[0]+e[0])*.5,u=(i[2]+e[2])*.5;function h(f){l.bodyGroup.position.y=Math.sin(f*2.1)*.01,l.headGroup.rotation.y=Math.sin(f*1.1)*.14,l.headGroup.rotation.x=Math.sin(f*1.9)*.055,l.rightArmGroup.rotation.x=Math.sin(f*1.3)*.15,c.bodyGroup.position.y=Math.sin(f*2.1+1.2)*.01,c.headGroup.rotation.y=-Math.sin(f*1.05+.6)*.14,c.headGroup.rotation.x=Math.sin(f*1.7+.9)*.055,c.rightArmGroup.rotation.x=Math.sin(f*1.25+1.8)*.15}return{group:a,anton:l,dima:c,midPos:new L(d,1.18,u),update:h}}function ts(i,t=16768150){const e=new Pt,n=[],s=F(5393238,{roughness:.78}),r=new vs(i.map(c=>new L(...c)));e.add(new Qt(new Qi(r,24,.012,6,!1),s));const o=9,a=new qt(.044,10,10);for(let c=1;c<o;c++){const d=r.getPoint(c/o),u=ie(t,1.5),h=E(a,u,{pos:[d.x,d.y-.032,d.z],cast:!1,receive:!1});e.add(h),n.push({mat:u,phase:c*.85})}function l(c){for(const d of n)d.mat.emissiveIntensity=1.15+Math.sin(c*2.5+d.phase)*.42}return{group:e,update:l}}let lr=null;function ug(){if(lr)return lr;const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,30);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.72)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),lr=new Lc(i),lr}function rn({count:i=95,xRange:t=[-3.6,3.6],yRange:e=[.05,4.2],zRange:n=[-3.6,3.6],outsideRoomOnly:s=!1,roomHalf:r=2.38}={}){const o=new Float32Array(i*3),a=new Float32Array(i),l=new Float32Array(i),c=f=>{const g=f%3;if(g===0)return[-r-.2-Math.random()*1.4,e[0]+Math.random()*(e[1]-e[0]),n[0]+Math.random()*(n[1]-n[0])];if(g===1)return[t[0]+Math.random()*(t[1]-t[0]),e[0]+Math.random()*(e[1]-e[0]),-r-.2-Math.random()*1.4];const _=Math.random()<.5?2.55+Math.random()*1.1:t[0]+Math.random()*(t[1]-t[0]),m=_>2.5?n[0]+Math.random()*(n[1]-n[0]):2.55+Math.random()*1.1;return[_,e[0]+Math.random()*(e[1]-e[0]),m]};for(let f=0;f<i;f++){const[g,_,m]=s?c(f):[t[0]+Math.random()*(t[1]-t[0]),e[0]+Math.random()*(e[1]-e[0]),n[0]+Math.random()*(n[1]-n[0])];o[f*3]=g,o[f*3+1]=_,o[f*3+2]=m,a[f]=.4+Math.random()*.45,l[f]=Math.random()*Math.PI*2}const d=new Re;d.setAttribute("position",new en(o,3));const u=new wu(d,new Ic({color:16777215,size:.14,map:ug(),transparent:!0,opacity:.85,depthWrite:!1}));function h(f,g){if(!u.visible)return;const _=d.attributes.position,m=_.array,p=Math.min(g,.08);for(let M=0;M<i;M++){const x=M*3;m[x+1]-=a[M]*p,m[x]+=Math.sin(f*1.4+l[M])*.15*p,m[x+1]<e[0]&&(m[x+1]=e[1])}_.needsUpdate=!0}return{group:u,update:h}}function Qn(i=[0,.72,0],t=6){const e=new Pt;e.position.set(...i);const n=[],s=new qt(.052,10,10);for(let o=0;o<t;o++){const a=new xn({color:16777215,roughness:.9,transparent:!0,opacity:.45,depthWrite:!1}),l=new Qt(s,a);e.add(l),n.push({mesh:l,mat:a,offset:o/t,wobble:o*1.7})}function r(o){for(const a of n){const l=(o*.45+a.offset)%1;a.mesh.position.set(Math.sin(o*2.1+a.wobble)*.055,l*.58,Math.cos(o*1.8+a.wobble)*.045),a.mesh.scale.setScalar(.5+l*1.1),a.mat.opacity=(1-l)*.45}}return{group:e,update:r}}function hg(i=[0,.75,0]){const t=new Pt;t.position.set(...i),t.add(E(Q(.46,.07,.36,.025),F(14463108),{pos:[0,0,0]}));const e=new Pt;return e.position.set(-.04,.045,0),e.add(E(new et(.14,.14,.015,24),F(3290174,{roughness:.32}),{cast:!1}),E(new et(.045,.045,.018,16),F(15039076),{cast:!1})),t.add(e),t.add(E(new We(.14,.015,.018),F(14212584,{metalness:.55}),{pos:[.15,.05,-.06],rot:[0,.45,0]})),{group:t,disc:e}}function fg(i){const t=new Pt;i.add(t);const e=[],n=new Cr(.072,0),s=[16744115,16751990,10194175,16765286];function r(a){for(let l=0;l<9;l++){const c=ie(s[l%s.length],1.2,{transparent:!0,opacity:.95}),d=new Qt(n,c),u=l/9*Math.PI*2+Math.random()*.4;d.position.copy(a),t.add(d),e.push({mesh:d,mat:c,vx:Math.cos(u)*(.32+Math.random()*.32),vy:.85+Math.random()*.65,vz:Math.sin(u)*(.32+Math.random()*.32),age:0,life:1.15+Math.random()*.35})}}function o(a){const l=Math.min(a,.08);for(let c=e.length-1;c>=0;c--){const d=e[c];d.age+=l;const u=d.age/d.life;if(u>=1){t.remove(d.mesh),d.mat.dispose(),e.splice(c,1);continue}d.mesh.position.x+=d.vx*l,d.mesh.position.y+=d.vy*l,d.mesh.position.z+=d.vz*l,d.mesh.rotation.y+=l*3.2,d.mesh.rotation.x+=l*2.1,d.mesh.scale.setScalar(1-u*.65),d.mat.opacity=1-u}}return{trigger:r,update:o}}function pg(i){const t=new Pt;t.scale.setScalar(.001),t.visible=!1,i.add(t);let e=0,n=0;function s(o){n=o}function r(o){const a=n-e;Math.abs(a)>.002?e+=a*Math.min(1,o*8.5):e=n,e<=.01?(t.visible=!1,t.scale.setScalar(.001)):(t.visible=!0,t.scale.setScalar(e))}return{detailGroup:t,setTarget:s,update:r}}const mg=Math.acos(1/Math.sqrt(3));function _o({pos:i=[0,1.56,-1.96],rotY:t=0,radius:e=.54,frameColor:n=3877930,vistaTheme:s="dome_roofs"}={}){const r=new Pt;r.position.set(...i),r.rotation.y=t;const o=F(n,{roughness:.55}),a=new xn({map:Mr(s),emissive:16777215,emissiveMap:Mr(s),emissiveIntensity:.55,roughness:.25});return r.add(E(new Ee(e,.068,16,36),o,{pos:[0,0,.04]}),E(new et(e-.04,e-.04,.08,32,1,!0),o,{pos:[0,0,.02],rot:[Math.PI/2,0,0]}),E(new Ms(e-.045,32),a,{pos:[0,0,.026],cast:!1})),r}function gg(i=[0,1.56,-1.95],t=0){const e=new Pt;e.position.set(...i),e.rotation.y=t;const n=F(14332525,{metalness:.45,roughness:.35}),s=F(16770749,{emissive:16764797,emissiveIntensity:.92,roughness:.42,side:fn});return Jc(e,[0,.04,.008],0,1.15,"#ffcf86",.8),e.add(E(new et(.055,.055,.025,16),n,{pos:[0,-.02,.014],rot:[Math.PI/2,0,0]}),E(new et(.015,.015,.09,10),n,{pos:[0,-.02,.055],rot:[Math.PI/2,0,0]}),E(Q(.24,.022,.022,.01),n,{pos:[0,-.02,.095]}),E(new et(.042,.075,.125,18),s,{pos:[-.11,.06,.095]}),E(new et(.042,.075,.125,18),s,{pos:[.11,.06,.095]})),e}function $l(i=[0,2.45,0],t=.45){const e=new Pt;e.position.set(...i);const n=F(4997690,{roughness:.4,metalness:.35}),s=ie(16770749,1.15,{roughness:.42});e.add(E(new et(.015,.015,t,8),n,{pos:[0,.2+t/2,0],cast:!1}),E(new et(.12,.285,.03,8),n,{pos:[0,.22,0],cast:!1}),E(new Ee(.285,.014,8,8),n,{pos:[0,.205,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}),E(new et(.28,.28,.13,8),s,{pos:[0,.14,0]}),E(new et(.285,.425,.024,8),n,{pos:[0,.072,0],cast:!1}),E(new et(.42,.42,.14,8),s,{pos:[0,0,0]}),E(new Ee(.42,.015,8,8),n,{pos:[0,.07,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}),E(new Ee(.42,.015,8,8),n,{pos:[0,-.07,0],rot:[Math.PI/2,0,Math.PI/8],cast:!1}));for(let r=0;r<8;r++){const o=r*Math.PI/4,a=Math.sin(o),l=Math.cos(o);e.add(E(new We(.018,.135,.018),n,{pos:[.282*a,.14,.282*l],rot:[0,o,0],cast:!1}),E(new We(.02,.145,.02),n,{pos:[.422*a,0,.422*l],rot:[0,o,0],cast:!1}))}return e}function _i(i=[0,2.2,0],t=.16,e=16770208){const n=new Pt;n.position.set(...i);const s=ie(e,1.45),r=new Cr(t,0);return n.add(E(r,s,{scale:[1.55,.34,.34],cast:!1}),E(r,s,{scale:[.34,1.55,.34],cast:!1}),E(r,s,{scale:[.34,.34,1.55],cast:!1})),n}function fa(i=[0,2.35,0],t=1.15,e=0){const n=new Pt;n.position.set(...i),n.rotation.y=e;const s=F(2631211,{roughness:.42,metalness:.35}),r=F(5393488);return n.add(E(new et(.008,.008,.5,6),r,{pos:[-t*.36,.25,0],cast:!1}),E(new et(.008,.008,.5,6),r,{pos:[t*.36,.25,0],cast:!1}),E(Q(t,.055,.072,.018),s,{pos:[0,0,0]}),E(new We(t-.04,.016,.048),ie(16771258,1.75),{pos:[0,-.028,0],cast:!1})),n}const xo={overview:{azimuth:Math.PI/4,polar:mg,radius:14,halfH:4.08,zoom:1,target:[.05,1.28,.05]},inside:{azimuth:Math.PI/4+.06,polar:1.06,radius:14,halfH:4.08,zoom:1.72,target:[.04,.96,.08]},table:{azimuth:Math.PI/4-.12,polar:1.13,radius:14,halfH:4.08,zoom:2.3,target:[.16,.72,.28]}};function on(i,t={}){const e=new Pc,n=cg(e,i,t),{detailGroup:s,setTarget:r,update:o}=pg(e),a=fg(e);return{scene:e,lights:n,detailGroup:s,setTarget:r,updateDetail:o,hearts:a}}function an({scene:i,couple:t,snow:e,hearts:n,updateDetail:s,setTarget:r,shellUpdate:o=null,extraUpdates:a=[],cameraPresets:l={}}){return{scene:i,snow:e,cameraPresets:{overview:{...xo.overview,...l.overview},inside:{...xo.inside,...l.inside},table:{...xo.table,target:[t.midPos.x,t.midPos.y-.36,t.midPos.z],...l.table}},setDetailFactor(c){r(c)},setSnowVisible(c){e.group.visible=c},triggerTap(){n.trigger(t.midPos)},update(c,d){t.update(c),e.update(c,d),n.update(d),s(d),o&&o(c);for(const u of a)u(c,d)}}}function _g(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=on("#5C3B3A",{warmColor:16757608,warmIntensity:1.85,warmPos:[.1,1.75,-1.2]}),o=Es({brickHex:"#8d4838",mortarHex:"#462822",cornerHex:"#281412",warmSpots:[{u:.52,v:.45,r:.34,color:"#ffbd74",alpha:.34}]}),a=Es({brickHex:"#9c523e",mortarHex:"#4d2c25",cornerHex:"#281412",warmSpots:[{u:.5,v:.52,r:.42,color:"#ffd088",alpha:.52}]}),l=nn(i,{floorColor:7097413,woodFloorHex:"#7d5642",woodLineHex:"#59392a",leftWallMap:o,rightWallMap:a,seamColor:4924961,cornerAOColor:"#281412",trimColor:3876643,pebbleColors:[14257770,15251576,12088444]});i.add(Ls([.22,0,.58],1.22,["#9e5b42","#e8ccb0","#c7885a"])),i.add(_o({pos:[-.82,1.58,-1.96],rotY:0,radius:.48,frameColor:2891806,vistaTheme:"dome_roofs"}),_o({pos:[.82,1.58,-1.96],rotY:0,radius:.48,frameColor:2891806,vistaTheme:"dome_roofs"}),gg([0,1.6,-1.95],0)),i.add(_o({pos:[-1.96,1.58,.52],rotY:Math.PI/2,radius:.44,frameColor:2891806,vistaTheme:"dome_roofs"}),_i([-.55,2.25,-1.15],.14,16770208));const c=new Pt;c.position.set(-1.46,0,-1.42),ce(c,.96,.92,.004,"circle",.78);const d=F(3814459,{roughness:.56,metalness:.25}),u=F(7227960,{roughness:.82});c.add(E(Q(.8,.07,.74,.03),F(8155243,{roughness:.8}),{pos:[0,.035,0]}),E(Q(.54,.74,.48,.09),d,{pos:[0,.44,0]}),E(new et(.1,.1,.05,16),F(14332525,{metalness:.45}),{pos:[0,.83,0]}),E(new et(.074,.074,.92,14),d,{pos:[0,1.3,0]}),E(new qt(.08,12,12),d,{pos:[0,1.76,0]}),E(new et(.074,.074,.54,14),d,{pos:[-.26,1.76,0],rot:[0,0,Math.PI/2]}),E(new et(.05,.05,.32,10),u,{pos:[-.14,.12,.5],rot:[0,0,Math.PI/2]}),E(new et(.05,.05,.32,10),u,{pos:[-.14,.12,.62],rot:[0,0,Math.PI/2]}));const h=ie(16748103,2.25);c.add(E(Q(.28,.2,.06,.04),h,{pos:[.05,.42,.23],cast:!1})),i.add(c);const f=new Pt;f.position.set(-1.35,0,1.56),f.rotation.y=.78,ce(f,.58,.58,.004,"circle",.6);const g=F(7689796);f.add(E(new et(.022,.016,.9,10),g,{pos:[0,.44,.13],rot:[-.24,0,0]}),E(new et(.022,.016,.9,10),g,{pos:[-.12,.44,-.09],rot:[.2,0,-.22]}),E(new et(.022,.016,.9,10),g,{pos:[.12,.44,-.09],rot:[.2,0,.22]}),E(new et(.075,.05,.76,16),F(14332002,{roughness:.3,metalness:.55}),{pos:[0,.95,0],rot:[0,0,Math.PI/2-.36]})),i.add(f);const _=new Pt;_.position.set(.32,0,-1.28),ce(_,3,.86,.004,"rect",.72),_.add(E(Q(2.92,.72,.58,.05),F(4534311,{roughness:.72}),{pos:[0,.36,0]}),E(Q(3,.065,.66,.028),F(9199685,{roughness:.56}),{pos:[0,.74,0]})),i.add(_),i.add(Kc([-.05,.775,-1.26],2959661));const m=new Pt;m.position.set(1.42,.775,-1.26);const p=F(16052200,{roughness:.42});m.add(E(new et(.035,.08,.18,14),p,{pos:[0,.09,0]}),E(Q(.22,.02,.03,.01),p,{pos:[0,.17,0]}),E(new et(.016,.016,.1,8),p,{pos:[-.09,.22,0]}),E(new et(.016,.016,.12,8),p,{pos:[0,.24,0]}),E(new et(.016,.016,.1,8),p,{pos:[.09,.22,0]}),E(new qt(.018,8,8),ie(16765562,2.2),{pos:[-.09,.28,0],cast:!1}),E(new qt(.018,8,8),ie(16765562,2.2),{pos:[0,.31,0],cast:!1}),E(new qt(.018,8,8),ie(16765562,2.2),{pos:[.09,.28,0],cast:!1})),i.add(m),i.add(ha([-1.06,.775,-1.25],5));const M=Xe({sweaterColor:5204056,apronColor:14668742,pose:"standing",cupColor:14084838});M.root.position.set(.55,0,-1.76),M.root.rotation.y=.08,i.add(M.root);const x=Qn([-.03,1.22,-1.2],5);i.add(x.group),i.add(ei([.22,0,.58],{radius:.48,height:.54,topColor:14267276,legColor:7227960})),i.add(Ve([.04,.57,.58],"latte",.115),Ve([.4,.57,.58],"latte",.115),Ve([.22,.57,.76],"buns",.105)),i.add(Ne([-.44,0,.58],Math.PI/2-.08,12082776,7227960),Ne([.88,0,.58],-Math.PI/2+.08,5927065,7227960),yr([.22,0,1.38],13204328,7227960));const v=sn({antonPos:[-.41,0,.58],antonRotY:1.48,dimaPos:[.85,0,.58],dimaRotY:-1.48,cupColor:16246484});i.add(v.group),i.add(jn([1.76,0,1.56],{potColor:12742752,leafColor:5211225,scale:1.04}));const P=fa([-.72,2.52,.36],1.1,.12),C=fa([.85,2.52,.36],1.1,-.12),R=new Pt;R.position.set(1.08,2.55,.62);const I=E(new qt(.14,18,16),ie(16107668,.65),{pos:[0,0,0]}),w=E(new Ee(.23,.024,10,24),F(16245716),{pos:[0,0,0],rot:[1.2,.3,0]});R.add(I,w),e.add(P,C,R);const y=rn({outsideRoomOnly:!0,count:95});return i.add(y.group),an({scene:i,couple:v,snow:y,hearts:r,updateDetail:s,setTarget:n,shellUpdate:l.update,extraUpdates:[D=>{x.update(D),t.warm.intensity=1.75+Math.sin(D*7)*.22,h.emissiveIntensity=1.9+Math.sin(D*6.5)*.35,M.rightArmGroup.rotation.x=Math.sin(D*2.2)*.28,w.rotation.z=D*.45}]})}function xg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=on("#354359",{skyColor:12571890,groundColor:2503236,warmColor:16754288,warmIntensity:1.65,warmPos:[.4,1.5,-.8]}),r=nn(i,{floorColor:4543339,outdoor:!0,pebbleColors:[15047531,9350870,13930140]});i.add(E(Q(3.4,.05,3.55,.24),F(11980774,{roughness:.16,metalness:.14}),{pos:[.45,.025,.38]}),E(Q(.92,.05,4.35,.12),F(2504788,{roughness:.24}),{pos:[-1.74,.02,0]}));const o=F(14849960,{emissive:14253458,emissiveIntensity:.28,roughness:.2});for(const[M,x]of[[-.2,1.15],[.9,1.4],[1.2,.2],[.25,-.25]])i.add(E(new et(.14,.14,.01,14),o,{pos:[M,.052,x],cast:!1}));const a=F(8148028);i.add(E(Q(.08,.07,4.05,.025),a,{pos:[-1.3,.42,0]}));for(let M=-1.75;M<=1.75;M+=.87)i.add(E(Q(.075,.44,.075,.02),a,{pos:[-1.3,.22,M]}));const l=F(14673650,{roughness:.55});i.add(E(Q(.68,.48,.44,.04),F(8949659,{roughness:.78}),{pos:[-1.76,.24,-1.78]}),E(new et(.04,.065,2.25,8),l,{pos:[-1.96,1.12,-1.78],rot:[0,0,-.1]}),E(new et(.04,.065,2.25,8),l,{pos:[-1.58,1.12,-1.78],rot:[0,0,.1]}),E(Q(.32,.06,.06,.02),l,{pos:[-1.77,1.7,-1.78]}),E(Q(1.45,.06,.08,.02),F(9347256),{pos:[-1.62,.48,-1.88]}));const c=F(13134395,{roughness:.72}),d=F(10768938,{roughness:.75}),u=new Pt;u.position.set(.1,0,-1.62),u.add(E(Q(.92,.88,.58,.04),d,{pos:[-1.1,.44,0]}),E(Q(.92,.88,.58,.04),d,{pos:[1.1,.44,0]}),E(Q(3.15,.34,.56,.04),d,{pos:[0,.84,0]}));for(let M=0;M<5;M++){const x=.72+M*.1;u.add(E(Q(3.18,.045,.04,.01),c,{pos:[0,x,.295]}))}u.add(E(Q(.86,.09,.04,.02),ie(16022162,1.85),{pos:[0,.72,.32],cast:!1})),i.add(u),i.add(E(Q(1.55,2.05,.48,.08),F(6054770,{roughness:.78}),{pos:[1.55,1.02,-1.92]}),E(Q(.45,.82,.05,.02),ie(16765572,1.35),{pos:[1.22,1.15,-1.67],cast:!1}),E(Q(.45,.82,.05,.02),ie(16765572,1.35),{pos:[1.85,1.15,-1.67],cast:!1}));const h=new Pt;h.position.set(-.62,.05,-.32),ce(h,.86,.86,.004,"circle",.45),h.add(E(new et(.38,.32,.32,8),c,{pos:[0,.16,0]}),E(new et(.05,.07,1.48,10),F(5916218),{pos:[0,.9,0]}),E(new et(.02,.03,.56,8),F(5916218),{pos:[.16,1.35,.06],rot:[.2,0,-.65]}),E(new et(.02,.03,.52,8),F(5916218),{pos:[-.15,1.25,-.05],rot:[-.2,0,.62]}),_i([.28,1.48,.12],.11,16769162),_i([-.24,1.38,-.08],.1,16769162)),i.add(h);const f=ts([[-1.3,1.88,-1.1],[.05,1.62,-1.2],[1.65,1.92,-1.55]],16765572),g=ts([[-1.3,1.82,1.4],[.25,1.58,.35],[1.65,1.88,-1.2]],16765572);i.add(f.group,g.group);const _=sn({antonPos:[-.3,.05,0],dimaPos:[.3,.05,0],antonRotY:.22,dimaRotY:-.22,pose:"skating",outdoor:!0,cupColor:16169337});i.add(_.group);const m=Xe({sweaterColor:14847654,scarfColor:16248804,beanieColor:7768248,pose:"skating"});i.add(m.root),t.add(E(Q(.95,.28,.32,.05),a,{pos:[-.88,.14,1.56]}),E(Q(.92,.68,.45,.07),d,{pos:[1.52,.34,1.42],rot:[0,-.45,0]}),E(Q(.32,.14,.18,.04),ie(16769186,1.3),{pos:[1.52,.8,1.42],rot:[0,-.45,0]}));const p=rn({count:120,xRange:[-2.4,2.4],yRange:[.08,3.4],zRange:[-2.4,2.4]});return i.add(p.group),an({scene:i,couple:_,snow:p,hearts:s,updateDetail:n,setTarget:e,shellUpdate:r.update,extraUpdates:[M=>{f.update(M),g.update(M+1.2);const x=M*.44;_.group.position.set(.45+Math.cos(x)*.58,0,.68+Math.sin(x)*.48),_.group.rotation.y=-x,_.midPos.set(_.group.position.x,1.18,_.group.position.z);const v=-M*.58+2.1;m.root.position.set(.48+Math.cos(v)*.98,.05,.65+Math.sin(v)*.85),m.root.rotation.y=v}]})}function vg(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=on("#593534",{warmColor:16752724,warmIntensity:1.9,warmPos:[.15,1.35,.45]}),o=nn(i,{floorColor:4931396,outdoor:!0,pebbleColors:[14256748,15775598,10780822]});i.add(E(new et(1.88,1.94,.04,36),F(14081256,{roughness:.9}),{pos:[.1,.02,.2]}));const a=F(16777215,{map:Es({brickHex:"#9c4c3a",mortarHex:"#522c26",cornerHex:"#2f1916"}),roughness:.82}),l=ie(16765562,1.55),c=F(6122365,{roughness:.55}),d=F(15397114,{roughness:.88});for(let v=0;v<5;v++){const P=new Pt,C=(v-2)*.24;P.position.set(-1.68+v*.86,0,-1.78+Math.abs(v-2)*.22),P.rotation.y=C,P.add(E(Q(.86,1.92,.34,.06),a,{pos:[0,.96,0]}),E(Q(.94,.24,.46,.04),c,{pos:[0,2.02,-.02],rot:[.22,0,0]}),E(Q(.96,.06,.46,.02),d,{pos:[0,2.15,-.02],rot:[.22,0,0]}),E(Q(.32,.52,.05,.03),l,{pos:[0,.62,.165],cast:!1}),E(Q(.32,.46,.05,.03),l,{pos:[0,1.38,.165],cast:!1})),i.add(P)}for(const[v,P,C]of[[-1.12,-1.18,.38],[1.22,-1.1,-.38]]){const R=new Pt;R.position.set(v,0,P),R.rotation.y=C,ce(R,.78,.56,.004,"rect",.5),R.add(E(Q(.68,.56,.42,.04),F(8936514),{pos:[0,.28,0]}),E(Q(.56,.26,.04,.02),ie(16769178,1.45),{pos:[0,.68,.16],cast:!1}),E(Q(.76,.1,.52,.03),d,{pos:[0,.92,0],rot:[.16,0,0]})),i.add(R)}const u=new Pt;u.position.set(.08,.04,-.22),ce(u,1.35,1.35,.004,"circle",.6),u.add(E(new et(.64,.66,.06,26),d,{pos:[0,.03,0]}),E(new Ee(.62,.025,8,28),F(2895928),{pos:[0,.14,0],rot:[Math.PI/2,0,0]}),E(new Mn(.54,1.05,18),F(3828301),{pos:[0,.68,0]}),E(new Mn(.4,.85,18),F(4881758),{pos:[0,1.22,0]}),E(new Mn(.24,.6,16),F(5934446),{pos:[0,1.65,0]}),_i([0,2.02,0],.14,16770206)),i.add(u);const h=[];for(let v=0;v<5;v++){const P=-1.6+v*.82,C=ts([[.08,1.85,-.22],[(P+.08)*.5,1.72,-.95],[P,1.98,-1.68]],16766338);i.add(C.group),h.push(C)}const f=new Pt;f.position.set(.15,.04,1.08),ce(f,1,1,.006,"circle",.65),f.add(E(new Ee(.36,.095,14,24),F(7169644,{roughness:.84}),{pos:[0,.1,0],rot:[Math.PI/2,0,0]}),E(new et(.3,.3,.06,18),ie(16739125,1.45),{pos:[0,.07,0],cast:!1}));const g=E(new Mn(.14,.38,12),ie(16751426,2.2),{pos:[0,.28,0],cast:!1}),_=E(new Mn(.1,.28,12),ie(16769139,2.4),{pos:[.05,.24,-.04],cast:!1});f.add(g,_),i.add(f);const m=sn({antonPos:[-.46,.04,1.25],antonRotY:.82,dimaPos:[.76,.04,1.25],dimaRotY:-.82,pose:"standing",outdoor:!0,cupColor:13194581});i.add(m.group);const p=new Pt;p.position.set(1.42,0,1.45),p.rotation.y=-.58;const M=F(2961462);p.add(E(new et(.03,.03,1.55,8),M,{pos:[-.46,.78,0]}),E(new et(.03,.03,1.55,8),M,{pos:[.46,.78,0]}),E(Q(1.06,.34,.05,.02),M,{pos:[0,1.52,0]}),E(new Ee(.15,.018,8,22),ie(16771248,1.85),{pos:[0,1.52,.03],cast:!1}),_i([-1.25,2.08,-.45],.13,16770208),_i([1.35,2.04,-.4],.13,16770208)),e.add(p);const x=rn({count:115,xRange:[-2.4,2.4],yRange:[.08,3.4],zRange:[-2.4,2.4]});return i.add(x.group),an({scene:i,couple:m,snow:x,hearts:r,updateDetail:s,setTarget:n,shellUpdate:o.update,extraUpdates:[v=>{for(const P of h)P.update(v);t.warm.intensity=1.9+Math.sin(v*8.5)*.3,g.scale.set(1+Math.sin(v*9)*.12,1+Math.cos(v*11)*.18,1),_.scale.set(1+Math.cos(v*10)*.14,1+Math.sin(v*12)*.2,1)}]})}function Mg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=on("#5B4738",{warmColor:16762498,warmIntensity:1.8,warmPos:[.55,1.75,-.95]}),r=ws({baseHex:"#8d7d67",mottleHex:"#6a5d4b",cornerHex:"#35281c",warmSpots:[{u:.48,v:.45,r:.34,color:"#ffe0a2",alpha:.28}]}),o=Jm({woodHex:"#9a6838",seamHex:"#59371a",cornerHex:"#352212",warmSpots:[{u:.26,v:.62,r:.26,color:"#ffdf9a",alpha:.45},{u:.72,v:.62,r:.26,color:"#ffdf9a",alpha:.45}]}),a=nn(i,{floorColor:8088930,leftWallMap:r,rightWallMap:o,seamColor:5652012,cornerAOColor:"#34241a",trimColor:4535595,pebbleColors:[14264174,8559484,12745576]});for(const _ of[-.62,1.02])i.add(Cs({pos:[-1.96,1.54,_],rotY:0,width:1.08,height:1.44,frameColor:2500138,vistaTheme:"spb_street"}),E(Q(.14,.54,.96,.02),F(11379864,{roughness:.7}),{pos:[-1.88,.34,_]}));for(const _ of[-1.05,.28])i.add(E(new qt(.12,16,14),ie(16773590,1.9),{pos:[_,1.78,-1.91],cast:!1}));const l=new Pt;l.position.set(-.68,0,-1.68),ce(l,1.95,.68,.004,"rect",.62),l.add(E(Q(1.88,.36,.56,.04),F(8936498),{pos:[0,.18,0]}),E(Q(1.84,.12,.52,.04),F(6253398,{roughness:.88}),{pos:[0,.41,.02]}),E(Q(1.84,.38,.12,.04),F(6253398,{roughness:.88}),{pos:[0,.62,-.2]})),i.add(l),ce(i,1.52,.78,.004,"rect",.65),i.add(E(Q(1.42,.74,.6,.06),F(9198642,{roughness:.62}),{pos:[1.32,.37,-1.36]}),E(Q(1.38,.05,.24,.02),F(10185534),{pos:[1.32,1.56,-1.88]}),E(Q(1.38,.05,.24,.02),F(10185534),{pos:[1.32,1.94,-1.88]}),Kc([1,.74,-1.34],3091762),fa([1.32,1.72,-1.42],1.18,0));for(let _=0;_<4;_++)i.add(E(new et(.036,.038,.19,10),On(13932116,{opacity:.75}),{pos:[.85+_*.28,1.68,-1.88]}));const c=Xe({sweaterColor:4541766,apronColor:15458516,pose:"standing"});c.root.position.set(1.32,0,-1.8),i.add(c.root);const d=Qn([1.02,1.18,-1.28],5);i.add(d.group);const u=new Pt;u.position.set(.25,0,.56),ce(u,1.28,1.28,.004,"circle",.72);const h=F(14668738,{roughness:.52});u.add(E(new et(.54,.52,.06,32),h,{pos:[0,.55,0]})),u.add(E(new et(.21,.22,.52,24),h,{pos:[0,.26,0]}));for(let _=0;_<12;_++){const m=_/12*Math.PI*2;u.add(E(new et(.025,.025,.5,8),h,{pos:[Math.cos(m)*.21,.26,Math.sin(m)*.21]}))}u.add(E(new et(.055,.048,.14,14),On(16777215,{opacity:.45}),{pos:[0,.65,0]}),E(new qt(.085,10,10),F(15247514),{pos:[-.03,.78,.02],scale:[1,.8,1]}),E(new qt(.075,10,10),F(7246956),{pos:[.04,.77,-.02],scale:[1,.85,1]})),i.add(u),i.add(Ve([.04,.58,.56],"latte",.11),E(new et(.05,.022,.15,14),On(11024461,{opacity:.85}),{pos:[.46,.66,.56]})),i.add(Ne([-.46,0,.56],Math.PI/2,13212770,2499624),Ne([.96,0,.56],-Math.PI/2,13212770,2499624));const f=sn({antonPos:[-.43,0,.56],dimaPos:[.93,0,.56],cupColor:16050394});i.add(f.group),i.add(As([.25,2.38,.56],{shadeColor:15261392,glowColor:16770218}),jn([1.76,0,1.54],{potColor:9071958,leafColor:5407320})),t.add(E(new qt(.16,20,14,0,Math.PI*2,0,Math.PI*.52),On(14477034,{opacity:.42}),{pos:[1.56,.74,-1.28]}),Sr([-1.98,1.98,.2],Math.PI/2,.44,.56,3880240,"coffee_print"));const g=rn({outsideRoomOnly:!0,count:85});return i.add(g.group),an({scene:i,couple:f,snow:g,hearts:s,updateDetail:n,setTarget:e,shellUpdate:a.update,extraUpdates:[_=>{d.update(_),c.rightArmGroup.rotation.x=Math.sin(_*2.4)*.32}]})}function yg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=on("#4B3B3A",{warmColor:16763524,warmIntensity:1.8}),r=nn(i,{floorMap:Qm({lightHex:"#dfd3c1",darkHex:"#35323a",cornerHex:"#22181a"}),leftWallColor:9209213,rightWallColor:10590607,seamColor:6445652,cornerAOColor:"#2c2220",trimColor:3552312,pebbleColors:[10897990,14264168,4021365],leftWarmSpots:[{u:.5,v:.65,r:.4,color:"#ffd996",alpha:.32}],rightWarmSpots:[{u:.45,v:.65,r:.4,color:"#ffd996",alpha:.36}]}),o=F(2961976,{roughness:.68}),a=[13198426,6062250,14657878,6196589,10187176,15456702];function l(_,m,p=1.65){const M=new Pt;M.position.set(..._),M.rotation.y=m,ce(M,p+.25,.55,.004,"rect",.6),M.add(E(Q(p,2.38,.3,.05),o,{pos:[0,1.19,0]}));for(let x=0;x<4;x++)M.add(ha([-p*.38,.32+x*.5,.09],9,a));i.add(M)}l([-1.82,0,-.25],Math.PI/2,1.68),i.add(E(Q(.55,.09,2.25,.03),o,{pos:[-1.72,1.68,-.4]}),E(Q(.045,2.05,.045,.015),o,{pos:[-1.42,.96,-.95],rot:[0,0,-.22]}),E(Q(.045,2.05,.045,.015),o,{pos:[-1.42,.96,-.65],rot:[0,0,-.22]}));const c=new Pt;c.position.set(-.78,0,-1.68),ce(c,1.25,.65,.004,"rect",.65),c.add(E(Q(1.06,2.26,.46,.05),F(9716286,{roughness:.72}),{pos:[0,1.13,0]}),E(Q(.56,1.48,.04,.02),F(3813934,{metalness:.4}),{pos:[0,.74,.23]}),E(Q(.68,.36,.05,.02),F(13937250,{metalness:.45}),{pos:[0,1.84,.23]})),i.add(c),i.add(Cs({pos:[.85,1.54,-1.96],rotY:-Math.PI/2,width:1.75,height:1.42,frameColor:3552828,vistaTheme:"spb_street"}));const d=new Pt;d.position.set(1.08,0,-.95),ce(d,1.65,.78,.004,"rect",.65),d.add(E(Q(1.52,.72,.56,.14),F(3100002,{roughness:.52}),{pos:[0,.36,0]}),E(Q(1.58,.06,.62,.03),F(12356700,{roughness:.56}),{pos:[0,.74,0]}),ha([-.48,.77,.08],6,a)),i.add(d),i.add(Ve([1.48,.77,-.92],"buns",.12),E(new qt(.16,18,12,0,Math.PI*2,0,Math.PI*.5),On(16777215,{opacity:.36}),{pos:[1.48,.77,-.92]}));const u=Xe({sweaterColor:4549462,apronColor:16050392,pose:"standing"});u.root.position.set(1.22,0,-1.48),i.add(u.root),i.add($l([-.55,2.38,.15],.35),$l([.75,2.38,-.15],.35)),i.add(ei([.2,0,.72],{radius:.48,height:.54,topColor:14268562,legColor:6046260})),i.add(Ve([.04,.57,.72],"latte",.11)),i.add(Ne([-.46,0,.72],Math.PI/2,5140576,3879986),Ne([.86,0,.72],-Math.PI/2,11031886,3879986));const h=sn({antonPos:[-.43,0,.72],dimaPos:[.83,0,.72],cupColor:16181980});i.add(h.group);const f=Xe({sweaterColor:11956836,pose:"standing"});f.root.position.set(-1.18,0,.65),f.root.rotation.y=-Math.PI/2,i.add(f.root),t.add(E(Q(.26,.04,.19,.012),F(16116184),{pos:[.22,.6,.7],rot:[0,.25,0]}),E(Q(.22,.036,.16,.012),F(3890296),{pos:[.29,.59,.56],rot:[0,-.3,0]}),jn([1.72,0,1.56],{potColor:12087384,scale:.9}));const g=rn({outsideRoomOnly:!0,count:85});return i.add(g.group),an({scene:i,couple:h,snow:g,hearts:s,updateDetail:n,setTarget:e,shellUpdate:r.update,extraUpdates:[_=>{u.headGroup.rotation.y=Math.sin(_*1.2)*.2,f.headGroup.rotation.x=-.14+Math.sin(_*1.4)*.08}]})}function Sg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=on("#5F453B",{warmColor:16764024,warmIntensity:1.8,warmPos:[0,1.85,.15]}),r=Es({brickHex:"#9c5242",mortarHex:"#5a3832",cornerHex:"#2f1c18",warmSpots:[{u:.45,v:.5,r:.35,color:"#ffcf88",alpha:.3}]}),o=nn(i,{floorColor:6445652,leftWallMap:r,rightWallColor:12759194,seamColor:7362634,cornerAOColor:"#362720",trimColor:4538686,wallHeight:3.1,pebbleColors:[14261078,13071460,9348828]}),a=ie(16769436,1.25);for(const x of[-1.05,.12,1.25])i.add(E(Q(.06,.68,.46,.025),a,{pos:[-1.96,.96,x],cast:!1}),E(Q(.06,.62,.46,.025),a,{pos:[-1.96,2.02,x],cast:!1}));for(const x of[-1.1,.15,1.35])i.add(E(Q(.46,.72,.06,.025),a,{pos:[x,.65,-1.96],cast:!1}),E(Q(.46,.64,.06,.025),a,{pos:[x,2.02,-1.96],cast:!1}));const l=F(3290168,{roughness:.55,metalness:.35}),c=F(9069638);i.add(E(Q(3.45,.08,.66,.02),c,{pos:[.35,1.38,-1.66]}),E(Q(3.45,.04,.04,.01),l,{pos:[.35,1.72,-1.35]}));for(let x=-1.25;x<=1.95;x+=.35)i.add(E(new et(.02,.02,.35,8),l,{pos:[x,1.56,-1.35]}));for(const x of[-1.2,.35,1.9])i.add(E(new et(.036,.036,1.38,10),l,{pos:[x,.69,-1.36]}));const d=[13917002,15252818,5669542,6066024,15044710];for(let x=0;x<8;x++)i.add(E(new Mn(.065,.15,3),F(d[x%d.length]),{pos:[-.85+x*.36,1.62,-1.32],rot:[Math.PI,0,0]}));const u=new Pt;u.position.set(-1.35,0,-1.25),u.add(E(new et(.05,.05,1.55,10),l,{pos:[0,.78,0]}));for(let x=0;x<8;x++){const v=x*.65;u.add(E(Q(.36,.045,.16,.015),c,{pos:[Math.cos(v)*.2,.16+x*.17,Math.sin(v)*.2],rot:[0,-v,0]}))}i.add(u);const h=new Pt;h.position.set(-1.12,0,.85),ce(h,1.4,1.4,.004,"circle",.5),h.add(E(new et(.035,.04,1.72,10),F(8149056),{pos:[0,.86,0]}),E(new Mn(.88,.34,14),F(14075048,{roughness:.78}),{pos:[0,1.72,0],rot:[.06,0,-.08]})),i.add(h),i.add(E(Q(.88,.42,.46,.04),c,{pos:[-.95,.21,.65]}));const f=ts([[-1.94,2.48,-.5],[0,2.15,-.8],[1.94,2.48,-1.6]],16766340),g=ts([[-1.94,2.45,1.1],[.1,2.12,.35],[1.9,2.45,-.25]],16766340),_=E(new qt(.14,18,14),F(14410474,{roughness:.14,metalness:.88}),{pos:[-.55,2.22,-.45]});i.add(f.group,g.group,_,_i([.55,2.28,-.45],.13,16770208));const m=sn({antonPos:[-.15,0,.55],antonRotY:.72,dimaPos:[.68,0,.68],dimaRotY:-.72,pose:"standing",outdoor:!0,cupColor:16770244});i.add(m.group);const p=Xe({sweaterColor:8282002,scarfColor:15911033,beanieColor:13923934,pose:"standing"});i.add(p.root),t.add(jn([1.68,0,1.48],{potColor:8022620,leafColor:5209432}),Ve([-.95,.42,.65],"latte",.1));const M=rn({count:105,xRange:[-2.1,2.1],yRange:[.08,3.3],zRange:[-2.1,2.1]});return i.add(M.group),an({scene:i,couple:m,snow:M,hearts:s,updateDetail:n,setTarget:e,shellUpdate:o.update,extraUpdates:[(x,v)=>{f.update(x),g.update(x+1.4),_.rotation.y+=v*.9,p.root.position.set(.3+Math.sin(x*.45)*.65,0,-.45+Math.cos(x*.45)*.3),p.root.rotation.y=x*.45}]})}function bg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=on("#3B4D45",{warmColor:16765586,warmIntensity:1.75}),r=ws({baseHex:"#baae9c",mottleHex:"#948878",cornerHex:"#3c4038",warmSpots:[{u:.45,v:.55,r:.38,color:"#ffe0aa",alpha:.28}]}),o=ws({baseHex:"#c8bcac",mottleHex:"#a39787",cornerHex:"#3c4038",warmSpots:[{u:.65,v:.55,r:.38,color:"#ffe0aa",alpha:.34}]}),a=nn(i,{floorColor:9275006,leftWallMap:r,rightWallMap:o,seamColor:7498594,cornerAOColor:"#353a34",trimColor:3885120,pebbleColors:[14717542,6067834,15912836]});i.add(Ls([.28,0,.55],1.18,["#4e7865","#e4d8c8","#7ba692"])),i.add(Cs({pos:[-1.96,1.48,-.42],rotY:0,width:1.05,height:1.38,frameColor:2500910,vistaTheme:"stained_glass",arched:!0}),Cs({pos:[-1.96,1.48,.98],rotY:0,width:1.05,height:1.38,frameColor:2500910,vistaTheme:"stained_glass",arched:!0}),As([-1.36,2.25,-.42],{shadeColor:15722976,glowColor:16770218,cordLen:.45}),As([-1.36,2.25,.98],{shadeColor:15722976,glowColor:16770218,cordLen:.45})),ce(i,1.75,.85,.004,"rect",.55),i.add(E(Q(.75,1.95,.14,.04),F(4862262,{roughness:.85}),{pos:[1.45,.98,-1.92]}),E(Q(.95,.68,.58,.06),F(8217938),{pos:[.45,.34,-1.55]}));const l=[15235996,15902822,16113008,10194656,14179670];for(let g=0;g<4;g++){const _=.05+g*.25;i.add(E(new et(.095,.075,.19,14),F(4875864),{pos:[_,.78,-1.52]}));for(let m=0;m<2;m++)i.add(E(new qt(.065,10,10),F(l[(g+m)%l.length]),{pos:[_+(m-.5)*.04,.94+m*.03,-1.52]}))}i.add(E(Q(.65,.72,1.15,.07),F(4150346),{pos:[-1.42,.36,-1.35]}));const c=Xe({sweaterColor:16051940,apronColor:4547413,pose:"standing"});c.root.position.set(-1.38,0,-1.8),i.add(c.root);const d=Qn([-1.32,.82,-1.12],6);i.add(d.group),i.add(E(Q(1.55,.84,.24,.05),F(5385001,{roughness:.68}),{pos:[.28,.42,-.22]})),i.add(ei([.28,0,.58],{radius:.48,topColor:15130322,legColor:3880242,woodTex:!1})),i.add(E(new et(.052,.052,.23,14),F(12863042),{pos:[.28,.69,.52]}),E(new et(.042,.052,.055,12),F(14661736),{pos:[.28,.83,.52]}),E(new et(.13,.13,.075,16),F(13608552),{pos:[.15,.61,.68]})),i.add(Ne([-.38,0,.58],Math.PI/2,14054472,3879986),Ne([.94,0,.58],-Math.PI/2,14054472,3879986));const u=sn({antonPos:[-.35,0,.58],dimaPos:[.91,0,.58],cupColor:16050392});i.add(u.group),i.add(jn([1.72,0,1.48],{potColor:12742232,leafColor:5013082,scale:1.04}),jn([1.72,0,-1.12],{potColor:6061164,scale:.85}));const h=new Pt;h.position.set(.35,2.52,-.05),h.add(E(new Ee(.85,.032,10,36),ie(16774368,1.5),{rot:[Math.PI/2,0,0],scale:[1.35,.72,1]})),t.add(h);const f=rn({outsideRoomOnly:!0,count:90});return i.add(f.group),an({scene:i,couple:u,snow:f,hearts:s,updateDetail:n,setTarget:e,shellUpdate:a.update,extraUpdates:[g=>{d.update(g),c.rightArmGroup.rotation.x=Math.sin(g*2.8)*.34}]})}function Eg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=on("#474B3C",{warmColor:16765572,warmIntensity:1.75}),r=ws({baseHex:"#b8b6ad",mottleHex:"#8d8c83",cornerHex:"#424438",warmSpots:[{u:.5,v:.65,r:.42,color:"#ffeaac",alpha:.25}]}),o=nn(i,{floorColor:8289908,leftWallMap:r,rightWallMap:r,seamColor:6447704,cornerAOColor:"#3a3d32",trimColor:4935234,pebbleColors:[13292648,15235926,9137320]}),a=F(16777215,{map:tg(),roughness:.65}),l=new Pt;l.position.set(-1.58,0,-1.48),l.add(E(Q(.32,2.38,.32,.02),a,{pos:[-.22,1.19,0]}),E(new et(.18,.18,.46,16),F(9210500),{pos:[.16,.23,.14]}),E(new et(.14,.16,1.18,18),F(10467389,{roughness:.32}),{pos:[.16,1.05,.14]})),i.add(l),i.add(E(Q(1.45,.72,.56,.06),F(12634485,{roughness:.45}),{pos:[.85,.36,-1.58]}),E(Q(.95,1.45,.06,.02),F(12886644,{roughness:.72}),{pos:[-.25,.72,-1.78]}));const c=Xe({sweaterColor:3883068,apronColor:14670024,pose:"standing"});c.root.position.set(.85,0,-1.9),i.add(c.root);const d=new Pt;d.position.set(-.62,0,.42),ce(d,1.25,1.25,.004,"circle",.6),d.add(E(new et(.56,.54,.08,32),F(13620340,{roughness:.24}),{pos:[0,.54,0]}),E(new et(.18,.22,.52,20),F(10131600),{pos:[0,.26,0]}),E(new et(.18,.16,.14,18),F(12434354),{pos:[0,.64,0]}),E(new et(.022,.03,.92,8),F(7230530),{pos:[0,1.1,0]}));for(let p=0;p<6;p++){const M=p/6*Math.PI*2;d.add(E(new qt(.14,12,10),F(4617288),{pos:[Math.cos(M)*.14,1.32+p%2*.16,Math.sin(M)*.14],scale:[1.2,.4,.8]}))}i.add(d);const u=eg("ТОМ ЯМ • SANUK & SABAI • CHANG • "),h=new Pt;h.position.set(-.35,2.26,.15),h.add(E(new et(.72,.72,.14,42,1,!0),new wn({map:u,side:zn}),{cast:!1}),E(new et(.712,.712,.14,42,1,!0),new wn({color:1709852,side:Ue}),{cast:!1}),E(new Ee(.7,.022,8,36),ie(16772280,1.9),{pos:[0,-.07,0],rot:[Math.PI/2,0,0],cast:!1})),i.add(h),i.add(ei([.92,0,.85],{radius:.48,topColor:14071954,legColor:7362626})),i.add(Ve([.75,.59,.85],"tomyum",.135),Ve([1.09,.59,.85],"tomyum",.135),E(new et(.042,.036,.11,14),On(9065164,{opacity:.88}),{pos:[.92,.63,1.02]}));const f=Qn([.75,.72,.85],4),g=Qn([1.09,.72,.85],4);i.add(f.group,g.group),i.add(Ne([.28,0,.85],Math.PI/2,12101784,3882042),Ne([1.56,0,.85],-Math.PI/2,12101784,3882042));const _=sn({antonPos:[.31,0,.85],dimaPos:[1.53,0,.85],cupColor:16771281});i.add(_.group),t.add(E(new et(.11,.11,3.2,16),F(12107976,{metalness:.55,roughness:.35}),{pos:[.15,2.72,-1.35],rot:[0,0,Math.PI/2]}));const m=rn({outsideRoomOnly:!0,count:85});return i.add(m.group),an({scene:i,couple:_,snow:m,hearts:s,updateDetail:n,setTarget:e,shellUpdate:o.update,extraUpdates:[(p,M)=>{f.update(p),g.update(p+.5),u.offset.x+=M*.12}]})}function wg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=on("#3A3646",{warmColor:16752776,warmIntensity:1.75,warmPos:[.4,1.85,-1.2]}),r=jm({baseHex:"#2c2934",inkHex:"#f0ece4",cornerHex:"#15131a",warmSpots:[{u:.5,v:.48,r:.36,color:"#ff9c82",alpha:.25}]}),o=ws({baseHex:"#5b5864",mottleHex:"#43404c",cornerHex:"#1d1b24",warmSpots:[{u:.52,v:.62,r:.38,color:"#ff9c82",alpha:.48}]}),a=nn(i,{floorColor:6051940,leftWallMap:r,rightWallMap:o,seamColor:3091510,cornerAOColor:"#1a1820",trimColor:2499628,pebbleColors:[15239806,14198894,7378616]});i.add(Ls([.25,0,.62],1.15,["#4c485a","#c9c2ce","#7c768e"])),Jc(i,[.45,1.92,-1.96],0,1.65,"#ff8f7a",.68);const l=ie(16742536,2.15),c=ie(16764792,1.9);i.add(E(new qt(.24,20,14,0,Math.PI*2,Math.PI*.45,Math.PI*.55),l,{pos:[.45,1.9,-1.93],cast:!1}),E(Q(.46,.045,.04,.02),c,{pos:[.45,2.2,-1.93],rot:[0,0,.24],cast:!1}),Sr([1.65,1.85,-1.98],0,.48,.64,2499628,"ramen_brush")),ce(i,2.55,.85,.004,"rect",.62),i.add(E(Q(2.45,.66,.62,.06),F(6710380,{roughness:.82}),{pos:[.25,.33,-1.25]}),E(Q(2.52,.07,.68,.03),F(12883044,{roughness:.58}),{pos:[.25,.69,-1.25]}));const d=Xe({sweaterColor:3027260,apronColor:15459544,pose:"standing"});d.root.position.set(.3,0,-1.78),i.add(d.root);const u=Qn([.08,.86,-1.2],6);i.add(u.group),i.add(ei([.25,0,.62],{radius:.5,topColor:12883044,legColor:3881284})),i.add(Ve([.04,.59,.62],"ramen",.145),Ve([.46,.59,.62],"ramen",.145));const h=Qn([.25,.72,.62],5);i.add(h.group),i.add(yr([-.42,0,.62],4539472,2894642),yr([.92,0,.62],12084842,2894642));const f=sn({antonPos:[-.42,0,.62],dimaPos:[.92,0,.62],cupColor:3816520});i.add(f.group),t.add(E(Q(1.38,.055,.24,.02),F(8938050),{pos:[.45,1.44,-1.86]}),E(new et(.045,.045,.2,10),F(5408880),{pos:[.08,1.56,-1.84]}),E(new et(.045,.045,.22,10),F(14712414),{pos:[.24,1.57,-1.84]}),As([.25,2.38,.62],{shadeColor:3881540,glowColor:16762536}));const g=rn({outsideRoomOnly:!0,count:90});return i.add(g.group),an({scene:i,couple:f,snow:g,hearts:s,updateDetail:n,setTarget:e,shellUpdate:a.update,extraUpdates:[_=>{u.update(_),h.update(_+.7),l.emissiveIntensity=1.9+Math.sin(_*3.1)*.35,d.rightArmGroup.rotation.x=Math.sin(_*2.7)*.34}]})}function Tg(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=on("#523035",{warmColor:16751964,warmIntensity:1.85,warmPos:[-.85,1.45,-.85]}),o=Es({brickHex:"#5c2d34",mortarHex:"#2f161a",cornerHex:"#220f12",warmSpots:[{u:.62,v:.55,r:.38,color:"#ffbd78",alpha:.38}]}),a=nn(i,{floorColor:8155496,leftWallMap:o,rightWallMap:o,seamColor:3873824,cornerAOColor:"#220f12",trimColor:4533288,pebbleColors:[14245714,15912836,6065256]}),l=F(8156524,{roughness:.88}),c=new Pt;c.position.set(-.62,0,-.45),ce(c,.65,.65,.004,"rect",.6),c.add(E(Q(.36,2.65,.36,.03),l,{pos:[0,1.32,0]}));for(let v=-1;v<=1;v++)c.add(E(new qt(.025,8,8),F(16052200),{pos:[v*.085,1.28,.19]}));i.add(c),i.add(E(Q(1.44,.24,.28,.02),l,{pos:[-1.28,2.52,-.45]}),E(Q(.26,.24,1.62,.02),l,{pos:[-.62,2.52,-1.2]}));const d=F(16777215,{map:Wl("#4e7c58","#f4ede2"),roughness:.82});i.add(E(Q(1.55,.72,.56,.06),F(2892838),{pos:[-1.18,.36,-1.48]}),E(Q(.68,.42,.04,.01),d,{pos:[-.78,.34,-1.19]}),E(Q(.58,.28,.04,.01),d,{pos:[-.88,1.68,-1.62]}));const u=F(13909302,{roughness:.38});for(const[v,P]of[[-.8,.78],[-.68,.78],[-.56,.78],[-.74,.89],[-.62,.89],[-.68,1]])i.add(E(new et(.045,.045,.11,12),u,{pos:[v,P,-1.32]}));const h=new Pt;h.position.set(1.38,0,-1.42),ce(h,1.15,1.15,.004,"circle",.68),h.add(E(Q(.95,.68,.82,.08),F(7230540),{pos:[0,.34,0]}),E(new qt(.44,22,14,0,Math.PI*2,0,Math.PI*.52),F(12878446),{pos:[0,.68,0]}),E(new et(.09,.1,1,12),F(4932164),{pos:[0,1.38,-.05]}));const f=E(new qt(.18,12,10),ie(16742203,2.25),{pos:[0,.78,.34],cast:!1});h.add(f),i.add(h);const g=new Pt;g.position.set(.28,1.52,-1.98),g.add(E(Q(1.18,.64,.05,.02),F(13935702,{roughness:.32,metalness:.55}),{pos:[0,0,0]}),E(Q(1.06,.52,.03,.01),F(13349522,{roughness:.14,metalness:.72}),{pos:[0,0,.015],cast:!1})),i.add(g);const _=Xe({sweaterColor:2895412,apronColor:16050392,pose:"standing"});_.root.position.set(-1.12,0,-1.82),i.add(_.root);const m=F(16777215,{map:Wl("#c8443a","#f7efe4"),roughness:.8});i.add(ei([.28,0,.78],{radius:.52,topColor:12750695,legColor:3879472})),i.add(E(new et(.55,.58,.16,28),m,{pos:[.28,.51,.78]})),i.add(Ve([.28,.6,.78],"pizza",.24)),i.add(E(new et(.24,.22,.62,18),F(10185538,{roughness:.68}),{pos:[.35,.31,-.28]}),E(new Ee(.23,.015,8,20),F(3815484),{pos:[.35,.48,-.28],rot:[Math.PI/2,0,0]}),E(new Ee(.23,.015,8,20),F(3815484),{pos:[.35,.14,-.28],rot:[Math.PI/2,0,0]})),i.add(Ne([-.42,0,.78],Math.PI/2,9259070,3879472),Ne([.98,0,.78],-Math.PI/2,5401436,3879472));const p=sn({antonPos:[-.39,0,.78],dimaPos:[.95,0,.78],cupColor:16037462});i.add(p.group);const M=ts([[-1.9,2.35,1.1],[.1,2.15,.3],[1.9,2.35,-1.3]],16766340);e.add(M.group,jn([1.72,0,1.55],{potColor:8144444,scale:.9}));const x=rn({outsideRoomOnly:!0,count:90});return i.add(x.group),an({scene:i,couple:p,snow:x,hearts:r,updateDetail:s,setTarget:n,shellUpdate:a.update,extraUpdates:[v=>{M.update(v),t.warm.intensity=1.85+Math.sin(v*7.8)*.28,f.scale.setScalar(1+Math.sin(v*8.5)*.12),_.rightArmGroup.rotation.x=Math.sin(v*2)*.3}]})}function Ag(){const{scene:i,lights:t,detailGroup:e,setTarget:n,updateDetail:s,hearts:r}=on("#47413D",{warmColor:16762998,warmIntensity:1.85,warmPos:[.35,1.55,-1]}),o=Zm({upperHex:"#635f5b",tileHex:"#e7e0d4",groutHex:"#bfb6a8",splitV:.68,cornerHex:"#332f2b",warmSpots:[{u:.48,v:.54,r:.44,color:"#ffcf7d",alpha:.45}]}),a=nn(i,{floorColor:7565162,leftWallMap:o,rightWallMap:o,seamColor:12367272,cornerAOColor:"#36312c",trimColor:3881013,pebbleColors:[14659694,13925732,8032122]});i.add(Ls([.2,0,.56],1.15,["#6b7562","#ddd4c4","#9aa48e"])),i.add(Cs({pos:[-1.96,1.5,.65],width:1.25,height:1.4,frameColor:2894638,vistaTheme:"spb_street"})),ce(i,2.75,.85,.004,"rect",.65);const l=F(12094296,{roughness:.58});i.add(E(Q(2.65,.68,.58,.04),F(5917755,{roughness:.55,metalness:.28}),{pos:[.22,.34,-1.28]}),E(Q(2.75,.08,.68,.03),F(10910802,{roughness:.52}),{pos:[.22,.71,-1.28]}),E(Q(2.26,.42,.02,.005),ie(16765050,.72),{pos:[.22,1.38,-1.96],cast:!1}));for(const x of[1.14,1.4,1.66])i.add(E(Q(2.38,.032,.2,.01),l,{pos:[.22,x,-1.87]}));for(const x of[-.95,-.36,.22,.8,1.39])i.add(E(Q(.032,.54,.2,.01),l,{pos:[x,1.4,-1.87]}));const c=[13929284,6063462,13198418,15252838,8033907,12079690];[-.78,-.53,-.2,.06,.38,.64,.96,1.22].forEach((x,v)=>{i.add(E(new et(.04,.042,.21,10),ie(c[v%c.length],.55),{pos:[x,1.26,-1.84]}))}),[-.65,-.07,.51].forEach((x,v)=>{i.add(E(new et(.038,.04,.19,10),ie(c[(v+2)%c.length],.55),{pos:[x,1.51,-1.84]}))});const u=F(16052200,{roughness:.55});i.add(E(Q(.12,.045,.12,.01),l,{pos:[1.12,1.44,-1.84]}),E(new et(.048,.07,.085,12),u,{pos:[1.12,1.5,-1.84]}),E(new qt(.052,12,10),u,{pos:[1.12,1.57,-1.84]}));for(let x=0;x<4;x++)i.add(yr([-.68+x*.58,0,-.82],2763054,2236452));const h=Xe({sweaterColor:3883068,apronColor:15459544,pose:"standing"});h.root.position.set(.28,0,-1.72),i.add(h.root);const f=new Pt;f.position.set(1.52,0,.62),ce(f,.68,.68,.004,"circle",.6);const g=F(2236966,{roughness:.35,metalness:.4});f.add(E(new et(.32,.32,.05,22),F(11962456),{pos:[0,.72,0]}),E(new Ee(.26,.015,8,22),g,{pos:[0,.02,0],rot:[Math.PI/2,0,0]}));for(let x=0;x<10;x++){const v=x/10*Math.PI*2;f.add(E(new et(.01,.01,.7,6),g,{pos:[Math.cos(v)*.25,.35,Math.sin(v)*.25]}))}i.add(f),i.add(ei([.12,0,.65],{radius:.48,topColor:11962456,legColor:2763052}));const _=E(new qt(.042,12,10),ie(16763228,2.5),{pos:[.12,.72,.65],cast:!1});i.add(E(new et(.028,.028,.11,10),F(16775660),{pos:[.12,.63,.65]}),_),i.add(E(new et(.036,.016,.11,12),On(15907420,{opacity:.82}),{pos:[-.04,.62,.78]}),E(new et(.036,.016,.11,12),On(15907420,{opacity:.82}),{pos:[.28,.62,.54]})),i.add(Ne([-.52,0,.65],Math.PI/2,2763054,2236452),Ne([.76,0,.65],-Math.PI/2,2763054,2236452));const m=sn({antonPos:[-.49,0,.65],dimaPos:[.73,0,.65],cupColor:14256980});i.add(m.group);const p=new Pt;p.position.set(.25,2.54,-.85),p.add(E(Q(2.6,.035,.04,.01),g,{pos:[0,0,0]}));for(let x=-1;x<=1;x+=.5)p.add(E(new et(.032,.038,.09,10),g,{pos:[x,-.05,.02],rot:[.35,0,0]}),E(new qt(.024,8,8),ie(16770208,1.8),{pos:[x,-.09,.04],cast:!1}));e.add(p,Ve([-.04,.59,.54],"buns",.1));const M=rn({outsideRoomOnly:!0,count:85});return i.add(M.group),an({scene:i,couple:m,snow:M,hearts:r,updateDetail:s,setTarget:n,shellUpdate:a.update,extraUpdates:[x=>{t.warm.intensity=1.8+Math.sin(x*7.5)*.25,_.scale.setScalar(.9+Math.sin(x*10)*.16),h.rightArmGroup.rotation.x=Math.sin(x*2.1)*.3}]})}function Cg(){const{scene:i,detailGroup:t,setTarget:e,updateDetail:n,hearts:s}=on("#453949",{warmColor:16762496,warmIntensity:1.8}),r=Km({upperHex:"#96704c",lowerHex:"#232c3e",trimHex:"#6c4d35",splitV:.42,cornerHex:"#201822",warmSpots:[{u:.5,v:.65,r:.38,color:"#ffd898",alpha:.36}]}),o=nn(i,{floorColor:7628380,woodFloorHex:"#8d6c54",woodLineHex:"#664a38",leftWallMap:r,rightWallMap:r,seamColor:4537154,cornerAOColor:"#221a22",trimColor:2501948,pebbleColors:[14853742,13069438,6058646]});i.add(Ls([.3,0,.56],1.2,["#944e64","#e8d8ce","#bd7a8e"])),i.add(Sr([-1.98,1.86,.52],Math.PI/2,.5,.66,6177074,"la_dolce_vita"),Sr([.12,1.92,-1.98],0,.48,.62,6177074,"jazz_sax"),E(Q(.28,2.35,.14,.03),F(14662744,{roughness:.6}),{pos:[1.62,1.18,-1.92]}),E(Q(.26,.22,.12,.02),F(4871522),{pos:[.85,1.38,-1.88]}),E(new et(.055,.055,.03,14),F(14673130),{pos:[.79,1.4,-1.81],rot:[Math.PI/2,0,0]}),E(new et(.055,.055,.03,14),F(14673130),{pos:[.91,1.4,-1.81],rot:[Math.PI/2,0,0]})),i.add(E(Q(.56,.34,.05,.02),F(4928808),{pos:[-.92,1.88,-1.96]}),E(new et(.015,.055,.36,12),F(14858338,{metalness:.55}),{pos:[-.92,1.88,-1.92],rot:[0,0,Math.PI/2-.15]})),ce(i,1.65,.82,.004,"rect",.62),i.add(E(Q(1.52,.72,.6,.06),F(5387312),{pos:[.92,.36,-1.48]}),E(Q(.64,.1,.4,.03),F(14465150),{pos:[.82,.76,-1.48]}),E(new Mn(.058,.12,12),F(13930056,{metalness:.5}),{pos:[.76,.86,-1.48]}));const a=Qn([.76,.94,-1.48],5);i.add(a.group);const l=new Pt;l.position.set(-1.32,0,-1.48),l.rotation.y=Math.PI/5,ce(l,1.2,.72,.004,"rect",.6),l.add(E(Q(1.02,1.08,.45,.06),F(4927538),{pos:[0,.54,0]}),E(Q(.92,.06,.22,.02),F(16117476),{pos:[0,.72,.22]})),i.add(l);const c=Xe({sweaterColor:9260130,pose:"seated"});c.root.position.set(-1.05,0,-1.1),c.root.rotation.y=Math.PI+Math.PI/5,i.add(c.root),i.add(ei([.3,0,.56],{radius:.48,topColor:10251851,legColor:3877930})),i.add(Ve([.14,.59,.56],"latte",.11),E(new et(.05,.022,.15,14),On(11024461,{opacity:.85}),{pos:[.46,.66,.56]})),i.add(Ne([-.36,0,.56],Math.PI/2,9260130,3877930),Ne([.96,0,.56],-Math.PI/2,12745320,3877930));const d=sn({antonPos:[-.33,0,.56],dimaPos:[.93,0,.56],cupColor:14261094});i.add(d.group);const u=hg([1.35,.76,-1.48]);t.add(u.group,jn([1.72,0,1.48],{potColor:9260130,scale:.9}),As([.3,2.38,.56],{shadeColor:12742778,glowColor:16766354}));const h=rn({outsideRoomOnly:!0,count:85});return i.add(h.group),an({scene:i,couple:d,snow:h,hearts:s,updateDetail:n,setTarget:e,shellUpdate:o.update,extraUpdates:[(f,g)=>{a.update(f),u.disc.rotation.y+=g*2.2,c.bodyGroup.rotation.z=Math.sin(f*2)*.08,c.rightArmGroup.rotation.x=-.3+Math.sin(f*4)*.16}]})}const Rg={solaris:_g,sevkabel:xg,newholland:vg,coffee22:Mg,podpisnye:yg,berthold:Sg,tigerlily:bg,chang:Eg,slurp:wg,camorra:Tg,hroniki:Ag,mkv:Cg};function Pg(i){const t=Rg[i];if(!t)throw new Error(`Unknown room id: ${i}`);return t()}class Ig{constructor(){this.renderer=null,this.envTex=null,this.heroCanvas=null,this.rooms=new Map,this.cardCanvases=new Map,this.visibleIds=new Set,this.observer=null,this.modalRoomId=null,this.modalMount=null,this.defaultHalfH=4.08,this.modalHalfH=4.08,this.modalCamera=new vr(-this.defaultHalfH*1.33,this.defaultHalfH*1.33,this.defaultHalfH,-this.defaultHalfH,.1,60),this.modalSpherical={azimuth:Math.PI/4,polar:.9553,radius:14},this.modalTargetSpherical={azimuth:Math.PI/4,polar:.9553,radius:14},this.modalTargetZoom=1.72,this.modalLook=new L(.04,1.32,.04),this.modalTargetLook=new L(.04,1.32,.04),this.modalCleanupDrag=null,this.resultCanvas=null,this.resultRoomId=null,this.gridCamera=new vr(-this.defaultHalfH*4/3,this.defaultHalfH*4/3,this.defaultHalfH,-this.defaultHalfH,.1,60),this.offscreenW=680,this.offscreenH=510,this.rafId=null,this.lastTime=performance.now(),this.elapsed=0,this.lastGridDraw=0,this.snowEnabled=!0,this.ensureObserver()}ensureRenderer(){if(this.renderer)return this.renderer;const t=new $m({alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});t.shadowMap.enabled=!0,t.shadowMap.type=sc,t.toneMapping=oc,t.toneMappingExposure=.96,t.outputColorSpace=ke,t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),t.setSize(this.offscreenW,this.offscreenH,!1);const e=new da(t);return this.envTex=e.fromScene(new qm,.04).texture,e.dispose(),this.renderer=t,t}ensureObserver(){typeof IntersectionObserver>"u"||(this.observer=new IntersectionObserver(t=>{for(const e of t){const n=e.target.dataset.roomId;n&&(e.isIntersecting?this.visibleIds.add(n):this.visibleIds.delete(n))}},{rootMargin:"160px 0px"}))}getOrBuildRoom(t){if(!this.rooms.has(t)){this.ensureRenderer();const e=Pg(t);this.envTex&&(e.scene.environment=this.envTex,e.scene.environmentIntensity=.24),e.setSnowVisible(this.snowEnabled),this.rooms.set(t,e)}return this.rooms.get(t)}start(){if(this.rafId)return;this.lastTime=performance.now();const t=e=>{this.rafId=requestAnimationFrame(t);const n=Math.min((e-this.lastTime)/1e3,.08);this.lastTime=e,this.elapsed+=n,this.renderFrame(e,n)};this.rafId=requestAnimationFrame(t)}setHeroCanvas(t){this.heroCanvas=t,t&&(this.ensureRenderer(),this.getOrBuildRoom("solaris").setDetailFactor(0)),this.start()}clearGallery(){if(this.observer)for(const t of this.cardCanvases.values())this.observer.unobserve(t);this.cardCanvases.clear(),this.visibleIds.clear()}registerCardCanvas(t,e){this.getOrBuildRoom(t),e.dataset.roomId=t,this.cardCanvases.set(t,e),this.visibleIds.add(t),this.observer&&this.observer.observe(e),this.start()}setResultCanvas(t,e){this.resultCanvas=t,this.resultRoomId=e,t&&e&&this.getOrBuildRoom(e),this.start()}setSnowVisible(t){this.snowEnabled=t;for(const e of this.rooms.values())e.setSnowVisible(t)}openModal(t,e){const n=this.ensureRenderer();this.modalRoomId=t,this.modalMount=e;const s=this.getOrBuildRoom(t);s.setDetailFactor(1);const r=s.cameraPresets.overview,o=s.cameraPresets.inside;this.modalSpherical={azimuth:r.azimuth,polar:r.polar,radius:r.radius??14},this.modalTargetSpherical={azimuth:o.azimuth,polar:o.polar,radius:o.radius??14},this.modalHalfH=o.halfH??this.defaultHalfH,this.modalCamera.zoom=r.zoom??1,this.modalTargetZoom=o.zoom??1.72,this.modalLook.set(...r.target),this.modalTargetLook.set(...o.target),e.innerHTML="";const a=n.domElement;a.style.width="100%",a.style.height="100%",a.style.display="block",e.appendChild(a),this.resizeModal(),this.attachDrag(e,s),this.start()}setModalPreset(t){if(!this.modalRoomId)return;const e=this.getOrBuildRoom(this.modalRoomId),n=e.cameraPresets[t]||e.cameraPresets.inside;this.modalTargetSpherical={azimuth:n.azimuth,polar:n.polar,radius:n.radius??14},this.modalTargetZoom=n.zoom??1.72,this.modalTargetLook.set(...n.target)}updateOrthoAspect(t,e,n){t.left=-e*n,t.right=e*n,t.top=e,t.bottom=-e,t.updateProjectionMatrix()}resizeModal(){if(!this.renderer||!this.modalMount)return;const t=Math.max(240,this.modalMount.clientWidth||520),e=Math.max(220,this.modalMount.clientHeight||420);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,e,!1),this.updateOrthoAspect(this.modalCamera,this.modalHalfH||this.defaultHalfH,t/e)}attachDrag(t,e){this.modalCleanupDrag&&this.modalCleanupDrag();let n=!1,s=0,r=0,o=0;const a=u=>{var h;n=!0,s=u.clientX,r=u.clientY,o=0,(h=t.setPointerCapture)==null||h.call(t,u.pointerId)},l=u=>{if(!n)return;const h=u.clientX-s,f=u.clientY-r;s=u.clientX,r=u.clientY,o+=Math.hypot(h,f),this.modalTargetSpherical.azimuth=Math.max(-.25,Math.min(Math.PI/2+.25,this.modalTargetSpherical.azimuth-h*.0085)),this.modalTargetSpherical.polar=Math.max(.52,Math.min(1.32,this.modalTargetSpherical.polar-f*.0065))},c=u=>{var h;n&&(n=!1,(h=t.releasePointerCapture)==null||h.call(t,u.pointerId),o<7&&e.triggerTap())},d=u=>{u.preventDefault(),this.modalTargetZoom=Math.max(.85,Math.min(3.2,this.modalTargetZoom-u.deltaY*.0022))};t.addEventListener("pointerdown",a),window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c),t.addEventListener("wheel",d,{passive:!1}),this.modalCleanupDrag=()=>{t.removeEventListener("pointerdown",a),window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),t.removeEventListener("wheel",d)}}closeModal(){this.modalCleanupDrag&&(this.modalCleanupDrag(),this.modalCleanupDrag=null),this.modalRoomId&&this.rooms.has(this.modalRoomId)&&this.rooms.get(this.modalRoomId).setDetailFactor(0),this.renderer&&this.renderer.domElement.parentNode&&this.renderer.domElement.parentNode.removeChild(this.renderer.domElement),this.modalRoomId=null,this.modalMount=null,this.renderer&&(this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(this.offscreenW,this.offscreenH,!1))}blitToCanvas(t){const e=this.renderer.domElement,n=Math.min(window.devicePixelRatio||1,2),s=Math.max(160,Math.round(t.clientWidth*n)),r=Math.max(120,Math.round(t.clientHeight*n));(t.width!==s||t.height!==r)&&(t.width=s,t.height=r);const o=t.getContext("2d");o&&(o.clearRect(0,0,t.width,t.height),o.drawImage(e,0,0,t.width,t.height))}positionCameraFromSpherical(t,e,n){const s=Math.sin(e.polar);t.position.set(n.x+e.radius*s*Math.sin(e.azimuth),n.y+e.radius*Math.cos(e.polar),n.z+e.radius*s*Math.cos(e.azimuth)),t.lookAt(n)}renderFrame(t,e){var a;const n=this.ensureRenderer();if(this.modalRoomId&&this.modalMount){this.resizeModal();const l=this.getOrBuildRoom(this.modalRoomId);l.update(this.elapsed,e);const c=Math.min(1,e*7.5);this.modalSpherical.azimuth+=(this.modalTargetSpherical.azimuth-this.modalSpherical.azimuth)*c,this.modalSpherical.polar+=(this.modalTargetSpherical.polar-this.modalSpherical.polar)*c,this.modalSpherical.radius+=(this.modalTargetSpherical.radius-this.modalSpherical.radius)*c,this.modalLook.lerp(this.modalTargetLook,c),Math.abs(this.modalCamera.zoom-this.modalTargetZoom)>.002&&(this.modalCamera.zoom+=(this.modalTargetZoom-this.modalCamera.zoom)*c,this.modalCamera.updateProjectionMatrix()),this.positionCameraFromSpherical(this.modalCamera,this.modalSpherical,this.modalLook),n.setClearColor(1577748,1),n.render(l.scene,this.modalCamera);return}if(t-this.lastGridDraw<30)return;const s=Math.max(e,.032);this.lastGridDraw=t;const r=(a=this.heroCanvas)==null?void 0:a.isConnected,o=r?this.heroCanvas:this.resultCanvas;if(o!=null&&o.isConnected&&(r||this.resultRoomId)){const l=o.clientWidth/Math.max(1,o.clientHeight),c=480,d=Math.max(1,Math.round(c*l));(n.domElement.width!==d||n.domElement.height!==c)&&(n.setPixelRatio(1),n.setSize(d,c,!1));const u=this.getOrBuildRoom(r?"solaris":this.resultRoomId);u.setDetailFactor(r?0:.8),u.update(this.elapsed,s);const h=u.cameraPresets.inside,f=h.azimuth+Math.sin(this.elapsed*.4)*.07;this.gridCamera.zoom=r?2.1:(h.zoom??1.72)*.84,this.updateOrthoAspect(this.gridCamera,h.halfH??this.defaultHalfH,l),this.positionCameraFromSpherical(this.gridCamera,{azimuth:f,polar:h.polar-.05,radius:h.radius??14},new L(...h.target)),n.setClearColor(1577748,1),n.render(u.scene,this.gridCamera),this.blitToCanvas(o);return}if(this.cardCanvases.size>0){(n.domElement.width!==this.offscreenW||n.domElement.height!==this.offscreenH)&&(n.setPixelRatio(1),n.setSize(this.offscreenW,this.offscreenH,!1)),n.setClearColor(1577748,1);for(const[l,c]of this.cardCanvases.entries()){if(!c.isConnected||!this.visibleIds.has(l))continue;const d=this.getOrBuildRoom(l);d.update(this.elapsed,s);const u=d.cameraPresets.overview,h=c.clientWidth&&c.clientHeight?c.clientWidth/c.clientHeight:4/3;this.gridCamera.zoom=u.zoom??1,this.updateOrthoAspect(this.gridCamera,u.halfH??this.defaultHalfH,h);const f=u.azimuth+Math.sin(this.elapsed*.35+l.length)*.032;this.positionCameraFromSpherical(this.gridCamera,{azimuth:f,polar:u.polar,radius:u.radius??14},new L(...u.target)),n.render(d.scene,this.gridCamera),this.blitToCanvas(c)}}}}const tn=new Ig,jc="sunday_1800_dima_v1",ql="antitranq";function Lg(i){const t=JSON.stringify(i),e=new TextEncoder().encode(t);let n="";for(const s of e)n+=String.fromCharCode(s);return btoa(n).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Dg(i){try{let t=i.replace(/-/g,"+").replace(/_/g,"/");for(;t.length%4;)t+="=";const e=atob(t),n=new Uint8Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r);const s=JSON.parse(new TextDecoder().decode(n));return!s||!Array.isArray(s.s)||typeof s.r!="object"?null:s}catch{return null}}function Ug(){try{const i=localStorage.getItem(jc);return i?JSON.parse(i)||{}:{}}catch{return{}}}function Pr(i){try{localStorage.setItem(jc,JSON.stringify({sliders:i.sliders,ratings:i.ratings,visited:i.visited,comment:i.comment}))}catch{}}const di=Ug(),Ng=new URLSearchParams(window.location.search),Yl=Ng.get("res"),Zl=Yl?Dg(Yl):null;var Ql,tc,ec,nc;const ht={screen:Zl?"shared":"hero",calibIndex:0,sliders:{food:((Ql=di.sliders)==null?void 0:Ql.food)??3,drinks:((tc=di.sliders)==null?void 0:tc.drinks)??3,indoor:((ec=di.sliders)==null?void 0:ec.indoor)??3,lively:((nc=di.sliders)==null?void 0:nc.lively)??3},filter:"match",ratings:di.ratings||{},visited:di.visited||{},comment:di.comment||"",activeModalId:null,modalPreset:"inside",snowOn:!0,sharedPayload:Zl},Ir=document.getElementById("app"),vo=document.getElementById("toast");let Jl=null;function Fg(i){vo.textContent=i,vo.classList.add("is-visible"),clearTimeout(Jl),Jl=setTimeout(()=>vo.classList.remove("is-visible"),2500)}function Kl(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ia(i){if(!i)return;const t=i.querySelector(".glass-sheen");let e=null;const n=7.5,s=(o,a)=>{e||(e=i.getBoundingClientRect());const l=Math.max(0,Math.min(1,(o-e.left)/Math.max(1,e.width))),c=Math.max(0,Math.min(1,(a-e.top)/Math.max(1,e.height))),d=(.5-c)*n*2,u=(l-.5)*n*2;i.classList.remove("is-resting"),i.style.transform=`rotateX(${d.toFixed(2)}deg) rotateY(${u.toFixed(2)}deg)`,t&&(t.style.setProperty("--mx",`${(l*100).toFixed(1)}%`),t.style.setProperty("--my",`${(c*100).toFixed(1)}%`))},r=()=>{e=null,i.classList.add("is-resting"),i.style.transform="rotateX(0deg) rotateY(0deg)"};i.addEventListener("pointerenter",()=>{e=i.getBoundingClientRect()}),i.addEventListener("pointermove",o=>{o.pointerType==="mouse"&&s(o.clientX,o.clientY)}),i.addEventListener("pointerleave",r)}function Og(){const i=document.getElementById("snow-bg-canvas");if(!i)return;const t=i.getContext("2d");let e=0,n=0;const s=()=>{const l=Math.min(window.devicePixelRatio||1,1.5);e=window.innerWidth,n=window.innerHeight,i.width=Math.round(e*l),i.height=Math.round(n*l),t.setTransform(l,0,0,l,0,0)};s(),window.addEventListener("resize",s);const r=Array.from({length:52},()=>({x:Math.random()*e,y:Math.random()*n,r:1.4+Math.random()*2.6,vy:16+Math.random()*24,phase:Math.random()*Math.PI*2,alpha:.25+Math.random()*.45}));let o=performance.now();const a=l=>{requestAnimationFrame(a);const c=Math.min((l-o)/1e3,.06);o=l,t.clearRect(0,0,e,n);for(const d of r)d.y+=d.vy*c,d.x+=Math.sin(l*.001+d.phase)*10*c,d.y>n+8&&(d.y=-8,d.x=Math.random()*e),t.beginPath(),t.arc(d.x,d.y,d.r,0,Math.PI*2),t.fillStyle=`rgba(255, 240, 224, ${d.alpha*.72})`,t.fill()};requestAnimationFrame(a)}function Qc(i=ht.sliders,t=ht.ratings,e=ht.filter){const n=_s.map(s=>({...s,match:br(i,s)}));return e==="rated"?n.filter(s=>t[s.id]!=null).sort((s,r)=>(t[r.id]||0)-(t[s.id]||0)||r.match-s.match):e==="all"?n:[...n].sort((s,r)=>r.match-s.match)}function Bg(i=ht.ratings,t=ht.sliders){return _s.map(e=>({...e,rating:i[e.id]??0,match:br(t,e)})).filter(e=>e.rating>0).sort((e,n)=>n.rating-e.rating||n.match-e.match).slice(0,3)}function Mo(i=ht.ratings,t=ht.sliders,e=ht.visited,n=ht.comment){const s={v:1,s:[t.food,t.drinks,t.indoor,t.lively],r:i,vis:Object.keys(e).filter(o=>e[o]),c:n.trim()};return`${window.location.origin+window.location.pathname}?res=${Lg(s)}`}function bn(){tn.clearGallery(),tn.setHeroCanvas(null),tn.setResultCanvas(null,null),ht.screen==="hero"?zg():ht.screen==="calib"?Hg():ht.screen==="gallery"?Gg():ht.screen==="result"?jl(!1):ht.screen==="shared"&&jl(!0),window.scrollTo({top:0,behavior:"instant"})}function zg(){var e;const i=Object.keys(ht.ratings).length;Ir.innerHTML=`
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
      <p class="hero-hint">Поводи мышкой по карточке или жми «Начать подбор»</p>
    </main>
  `,Ia(document.getElementById("hero-card"));const t=document.getElementById("hero-3d-canvas");tn.setHeroCanvas(t),document.getElementById("start-btn").addEventListener("click",()=>{ht.screen="calib",ht.calibIndex=0,bn()}),(e=document.getElementById("resume-btn"))==null||e.addEventListener("click",()=>{ht.screen="gallery",bn()})}function Hg(){const i=Ur[ht.calibIndex],t=ht.sliders[i.id],e=ht.calibIndex===Ur.length-1;Ir.innerHTML=`
    <main class="screen">
      <div class="tilt-stage">
        <section class="glass-card calib-card" id="calib-card">
          <div class="glass-sheen"></div>
          <div class="calib-top">
            <span class="mono-pill">${i.stepLabel}</span>
            <div class="progress-dots">
              ${Ur.map((a,l)=>`<span class="progress-dot ${l<ht.calibIndex?"is-done":""} ${l===ht.calibIndex?"is-active":""}"></span>`).join("")}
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
  `,Ia(document.getElementById("calib-card"));const n=document.getElementById("calib-range"),s=document.getElementById("calib-reaction"),r=Array.from(document.querySelectorAll(".stop-pill")),o=a=>{const l=Math.max(1,Math.min(5,Number(a)));ht.sliders[i.id]=l,Pr(ht),n.value=String(l),s.textContent=i.reactions[l];for(const c of r)c.classList.toggle("is-active",Number(c.dataset.stop)===l)};n.addEventListener("input",a=>o(a.target.value));for(const a of r)a.addEventListener("click",()=>o(a.dataset.stop));document.getElementById("calib-back").addEventListener("click",()=>{ht.calibIndex===0?ht.screen="hero":ht.calibIndex-=1,bn()}),document.getElementById("calib-next").addEventListener("click",()=>{e?ht.screen="gallery":ht.calibIndex+=1,bn()})}function td(i,t){return Xi.map(e=>`
      <button
        type="button"
        class="rate-btn ${t===e.value?"is-selected":""}"
        data-rate-venue="${i}"
        data-rate-val="${e.value}"
        aria-pressed="${t===e.value?"true":"false"}"
      >
        <span class="rate-emoji">${e.emoji}</span>
        <span class="rate-text">${e.label}</span>
      </button>`).join("")}function Gg(){const i=Qc(),t=Object.keys(ht.ratings).length;Ir.innerHTML=`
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
               </div>`:i.map(e=>{var r;const n=ht.ratings[e.id],s=(r=Xi.find(o=>o.value===n))==null?void 0:r.label;return`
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
                        ${td(e.id,n)}
                      </div>
                    </div>
                  </article>`}).join("")}
      </section>
    </div>
  `;for(const e of i){const n=document.getElementById(`room-canvas-${e.id}`);n&&tn.registerCardCanvas(e.id,n)}document.querySelectorAll("[data-filter]").forEach(e=>{e.addEventListener("click",()=>{ht.filter=e.dataset.filter,bn()})}),document.getElementById("edit-calib-btn").addEventListener("click",()=>{ht.screen="calib",ht.calibIndex=0,bn()}),document.getElementById("go-result-btn").addEventListener("click",()=>{ht.screen="result",bn()}),document.querySelectorAll("[data-open-room]").forEach(e=>{e.addEventListener("click",()=>pa(e.dataset.openRoom))}),document.getElementById("rooms-grid").addEventListener("click",e=>{const n=e.target.closest("[data-rate-venue]");if(!n)return;const s=n.dataset.rateVenue,r=Number(n.dataset.rateVal);ed(s,r)})}function ed(i,t){var c;ht.ratings[i]=t,Pr(ht);const e=((c=Xi.find(d=>d.value===t))==null?void 0:c.label)??"",n=Object.keys(ht.ratings).length,s=document.querySelector(`[data-card-id="${i}"]`);if(s){s.classList.add("is-rated");const d=document.getElementById(`rate-status-${i}`);d&&(d.textContent=`${t} / 5 · ${e}`),s.querySelectorAll(".rate-btn").forEach(u=>{const h=Number(u.dataset.rateVal)===t;u.classList.toggle("is-selected",h),u.setAttribute("aria-pressed",h?"true":"false")})}const r=document.getElementById("modal-rating-scale");if(r&&ht.activeModalId===i){const d=document.getElementById("modal-rate-status");d&&(d.textContent=`${t} / 5 · ${e}`),r.querySelectorAll(".rate-btn").forEach(u=>{const h=Number(u.dataset.rateVal)===t;u.classList.toggle("is-selected",h),u.setAttribute("aria-pressed",h?"true":"false")})}const o=document.getElementById("rated-counter");o&&(o.textContent=`Оценено: ${n} / 12`);const a=document.getElementById("rated-count-tab");a&&(a.textContent=String(n));const l=document.getElementById("go-result-btn");l&&(l.disabled=n===0)}function pa(i){var h;const t=Qc(ht.sliders,ht.ratings,ht.filter==="rated"?"match":ht.filter),e=t.find(f=>f.id===i)||_s.find(f=>f.id===i);if(!e)return;ht.activeModalId=e.id,ht.modalPreset="inside";const n=document.getElementById("room-modal");n&&n.remove();const s=br(ht.sliders,e),r=ht.ratings[e.id],o=(h=Xi.find(f=>f.value===r))==null?void 0:h.label,a=!!ht.visited[e.id],l=document.createElement("div");l.id="room-modal",l.className="modal-backdrop",l.innerHTML=`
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
            ${td(e.id,r)}
          </div>
        </div>

        <div class="modal-footer-nav">
          <button type="button" class="btn btn-glass btn-sm" id="modal-prev-btn">← Пред.</button>
          <button type="button" class="btn btn-primary btn-sm" id="modal-next-btn" style="width:auto;">Следующая комната →</button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(l),tn.openModal(e.id,document.getElementById("modal-3d-mount"));const c=()=>{tn.closeModal(),ht.activeModalId=null,l.remove(),window.removeEventListener("keydown",d)},d=f=>{f.key==="Escape"&&c()};window.addEventListener("keydown",d),l.addEventListener("click",f=>{f.target===l&&c()}),document.getElementById("modal-close-btn").addEventListener("click",c),l.querySelectorAll("[data-preset]").forEach(f=>{f.addEventListener("click",()=>{ht.modalPreset=f.dataset.preset,tn.setModalPreset(f.dataset.preset),l.querySelectorAll("[data-preset]").forEach(g=>g.classList.toggle("is-active",g===f))})}),document.getElementById("modal-snow-btn").addEventListener("click",f=>{ht.snowOn=!ht.snowOn,tn.setSnowVisible(ht.snowOn),f.currentTarget.classList.toggle("is-active",ht.snowOn)}),document.getElementById("modal-visited-btn").addEventListener("click",f=>{ht.visited[e.id]=!ht.visited[e.id],Pr(ht);const g=!!ht.visited[e.id];f.currentTarget.classList.toggle("is-on",g),f.currentTarget.textContent=g?"✓ Уже был здесь":"+ Я уже был здесь"}),document.getElementById("modal-rating-scale").addEventListener("click",f=>{const g=f.target.closest("[data-rate-venue]");g&&ed(e.id,Number(g.dataset.rateVal))});const u=t.findIndex(f=>f.id===e.id);document.getElementById("modal-prev-btn").addEventListener("click",()=>{const f=t[(u-1+t.length)%t.length];tn.closeModal(),pa(f.id)}),document.getElementById("modal-next-btn").addEventListener("click",()=>{const f=t[(u+1)%t.length];tn.closeModal(),pa(f.id)})}function jl(i){const t=i?{food:ht.sharedPayload.s[0]??3,drinks:ht.sharedPayload.s[1]??3,indoor:ht.sharedPayload.s[2]??3,lively:ht.sharedPayload.s[3]??3}:ht.sliders,e=i?ht.sharedPayload.r:ht.ratings,n=i?Object.fromEntries((ht.sharedPayload.vis||[]).map(_=>[_,!0])):ht.visited,s=i?ht.sharedPayload.c||"":ht.comment,r=Bg(e,t),o=r[0]||_s[0],a=ld(t),l=_s.map(_=>({..._,rating:e[_.id]??0,match:br(t,_)})).filter(_=>_.rating>0).sort((_,m)=>m.rating-_.rating||m.match-_.match),c=Mo(e,t,n,s),d=["Прошёл подбор места на воскресенье, 18:00:",...r.map((_,m)=>`${m+1}. ${_.name} · ${_.rating}/5`),s?`Комментарий: ${s}`:null,`Полные ответы: ${c}`].filter(Boolean),u=`https://t.me/${ql}?text=${encodeURIComponent(d.join(`
`))}`;Ir.innerHTML=`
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
            ${r.map((_,m)=>{const p=Xi.find(x=>x.value===_.rating),M=n[_.id]?" · уже был":"";return`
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

          ${i?`${s?`<div class="hero-promise" style="margin-bottom:14px;"><strong>Комментарий:</strong> ${Kl(s)}</div>`:""}
                <details open style="margin-bottom:18px;">
                  <summary style="cursor:pointer;font-weight:600;font-size:13.5px;">Все оценённые места (${l.length})</summary>
                  <div class="all-ratings-grid">
                    ${l.map(_=>{const m=Xi.find(p=>p.value===_.rating);return`<div class="all-rating-row">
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
                <textarea class="comment-input" id="result-comment" placeholder="Например: хочу именно на Петроградку, или без сладкого...">${Kl(s)}</textarea>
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
  `,Ia(document.getElementById("result-card"));const h=document.getElementById("result-3d-canvas");if(tn.setResultCanvas(h,o.id),i){document.getElementById("retake-from-shared").addEventListener("click",()=>{window.history.replaceState({},"",window.location.pathname),ht.sharedPayload=null,ht.screen="hero",bn()});return}const f=document.getElementById("result-comment"),g=document.getElementById("tg-share-btn");f.addEventListener("input",()=>{ht.comment=f.value,Pr(ht);const _=Mo(),m=["Прошёл подбор места на воскресенье, 18:00:",...r.map((p,M)=>`${M+1}. ${p.name} · ${p.rating}/5`),ht.comment.trim()?`Комментарий: ${ht.comment.trim()}`:null,`Полные ответы: ${_}`].filter(Boolean);g.href=`https://t.me/${ql}?text=${encodeURIComponent(m.join(`
`))}`}),document.getElementById("copy-link-btn").addEventListener("click",async()=>{const _=Mo();try{await navigator.clipboard.writeText(_),Fg("Ссылка с ответами скопирована")}catch{window.prompt("Скопируй ссылку:",_)}}),document.getElementById("back-to-rooms").addEventListener("click",()=>{ht.screen="gallery",bn()})}Og();bn();
