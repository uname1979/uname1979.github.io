
// Copyright (c) 2026 Sergey Moskalew
// Licensed under the MIT License. See LICENSE file in the project root.

//------------------------------------------- ОБУЧЕНИЕ: ШАГИ ----------------------------------------
// screen: map shop ware jmap jshop jware   shop, ware: номера   modal: id окна
// el: id или селектор того, что поднять над подложкой   x y w: место и ширина диалога в q
// done: условие из TUTDONE (если уже выполнено - повторно не нажимаем)   set: значения степперов
// click:false - только показать, не нажимать

const TUTSTEPS0=[
{"screen":"start","x":24,"y":55,"w":60,"text":"За краем всех карт лежит остров,<br>\nчто сам выбирает своих гостей.<br>\nНезримая стена не позволяет<br>\nсойти на берег мужчинам.<br>\nИ он стал лакомым местечком<br>\nдля отчаянных авантюристок.<br>\nСюда стекаются со всего света:<br>\nвоительницы, чародейки, жрицы.<br>\nЗа сокровищами, совершенно<br>\nнедоступными нигде более.","click":false},
{"screen":"help","x":24,"y":59,"w":60,"text":"Но судьба любит шутить.<br>\nТвой корабль разбился о рифы.<br>\nИ остров принял тебя!<br>\nВпрочем, не спеши радоваться.<br>\nНи клинок, ни заклятье, ни лук<br>\nне покорятся твоей руке.<br>\nЗато тебе дан дар,<br>\nчто острее стали —<br>\nдар торговца.","click":false},
{"screen":"torg","x":24,"y":65,"w":60,"text":"Больших магазинов здесь пока нет,<br>\nзато вокруг — десятки<br>\nочаровательных покупательниц,<br>\nизнывающих без привычного<br>\nматерикового ассортимента.<br>\nА что ещё нужно тому,<br>\nкто умеет продавать мечту?","click":false},
{"screen":"clear","x":24,"y":55,"w":60,"text":"Добро пожаловать в город.<br>\nЗдесь сходятся дороги и<br>\nсудьбы самых разных людей.<br>\nКто-то возвращается<br>\nиз опасного похода,<br>\nкто-то только собирается<br>\nв него отправиться.<br>\nА пока они здесь —<br>\nим нужно есть, пить и<br>\nпокупать всякую всячину.","click":false},
{"screen":"clear","x":24,"y":72,"w":60,"text":"Кто знает, быть может,<br>\nоднажды весь остров<br>\nбудет покупать<br>\nВСЕ товары исключительно<br>\nу тебя?","click":false},
{"screen":"map","x":18,"y":9,"w":50,"text":"Это твой КАПИТАЛ —<br>\nтвои личные средства.<br>\nЗапомни одну важную вещь:<br>\nденьги у тебя и<br>\nденьги торговых точек —<br>\nне одно и то же.","el":"mapplayer","click":false},
{"screen":"map","x":54,"y":36,"w":60,"text":"Вот она,<br>\nтвоя первая торговая точка<br>\nотмечена на карте.<br>\nВсего лишь небольшая пекарня.<br>\nС неё и начнём.","el":"#mapgrid [onclick=\"alShop(1);\"]"},
{"screen":"shop","shop":1,"x":24,"y":49,"w":60,"text":"Твоя пекарня.<br>\nНеказистая, зато собственная.<br>\nПокупатели приходят сами.<br>\nТвоя задача — сделать так,<br>\nчтобы им было что купить.","click":false},
{"screen":"shop","shop":1,"x":14,"y":16,"w":60,"text":"КАССА — деньги самого заведения.<br>\nСюда поступает выручка,<br>\nотсюда оплачиваются закупки.<br>\nБогатый хозяин с пустой кассой —<br>\nне самый успешный торговец.\n","el":"shopcash","click":false},
{"screen":"shop","shop":1,"el":"shopbtninvest","x":5,"y":63,"w":60,"click":false,"text":"Если кассы не хватает для закупок,<br>пополни её из личного капитала.<br>Вложение — это перевод <br>твоих денег в распоряжение<br>торговой точки."},
{"screen":"shop","shop":1,"x":12,"y":26,"w":60,"text":"СКЛАД торговой точки —<br>это запас всех товаров,<br>доступных для продажи.<br>Его вместимость ограничена:<br>следи за остатками и оставляй<br>место для новых поставок.","el":"shopstock","click":false},
{"screen":"shopbuy","shop":1,"x":24,"y":49,"w":60,"text":"А вот и первые покупатели!<br>\nУ каждого свои желания.<br>\nЕсли нужный товар найдётся на<br>\nскладе, состоится продажа:<br>\nтовар покинет СКЛАД,<br>\nа деньги поступят в КАССУ.","click":false},
{"screen":"shop","shop":1,"x":24,"y":40,"w":60,"text":"Если полка пуста —<br>\nпокупатель уйдёт ни с чем.<br>\nИ, что особенно обидно,<br>\nэтот покупатель отныне<br>\nбудет искать этот товар у<br>\nболее расторопного торговца.<br>\nСПРОС на товар падает!!!","el":"shop-card-1","click":false},
{"screen":"shop","shop":1,"x":31,"y":30,"w":60,"text":"В левом нижнем углу товара<br>\nуказаны<br>Текущий/Базовый СПРОС.<br>\nТекущий СПРОС — сколько товара<br>\nготовы приобрести сейчас.<br>\nБазовый СПРОС — сколько товара<br>\nпокупают обычно.","el":"shop-card-1-d","click":false},
{"screen":"shop","shop":1,"el":"shop-card-1-q","x":40,"y":35,"w":60,"text":"В правом нижнем углу товара<br>\nуказан его ОСТАТОК на СКЛАДЕ.<br>\nПосмотрим,<br>как пополнить<br>запасы хлеба."},
{"screen":"ware","shop":1,"ware":1,"el":".xware[onclick=\"alBuyOnce();\"]","x":34,"y":75,"w":60,"text":"Товар на исходе?<br>\nПора пополнить запасы."},
{"screen":"ware","shop":1,"ware":1,"modal":"mbuyonce","set":{"mbuyoncestepper":10},"el":"#mbuyonce [onclick=\"btnBuyOnce();\"]","x":4,"y":77,"w":60,"text":"Укажи количество<br>\nи подтверди покупку.<br>\nСтоимость будет списана из<br>\nКАССЫ торговой точки."},
{"screen":"ware","shop":1,"ware":1,"el":"warebtnperiodic","x":27,"y":40,"w":60,"text":"Необязательно оформлять<br>\nкаждую закупку вручную.<br>\nЗаключи КОНТРАКТ —<br>\nи товар будет поступать<br>\nрегулярно в течение<br>\nнескольких дней."},
{"screen":"ware","shop":1,"ware":1,"modal":"mperiodic","set":{"mperiodicqtystepper":5,"mperiodicdaysstepper":3},"el":"#mperiodic [onclick=\"btnPeriodicSave();\"]","x":-5,"y":80,"w":60,"text":"Укажи количество товара<br>\nв одной поставке<br>\nи срок действия контракта."},
{"screen":"ware","shop":1,"ware":1,"set":{"mperiodicqtystepper":5,"mperiodicdaysstepper":3},"x":25,"y":49,"w":60,"text":"Не хочешь следить<br>\nза остатками вручную?<br>\nКонтракты ненадежны?<br>\nДоверь закупки автоматике<br>\nПусть система сама<br>\nследит за запасами<br>\nи оформляет закупки.","el":"warebtnauto"},
{"screen":"ware","shop":1,"ware":1,"x":21,"y":54,"w":65,"click":false,"text":"Но торговля<br>не всегда идёт по плану!<br>Если в кассе не хватит денег<br>или на складе не останется места,<br>поставка не состоится.<br>Контракт и автоматическая закупка<br>не смогут обойти эти ограничения."},
{"screen":"ware","shop":1,"ware":1,"el":"[onclick=\"alAd();\"]","x":24,"y":61,"w":60,"click":false,"text":"Покупатели стали реже<br>заглядывать за товаром?<br>Запусти рекламу!<br>Она вернёт Текущий СПРОС <br>к Базовому. Правда, за рекламу<br>придётся заплатить из КАССЫ."},
{"screen":"shop","shop":1,"el":".xshop[onclick=\"alJshop();\"]","x":24,"y":9,"w":60,"text":"Здесь записана вся история<br>\nторговой точки:<br>\nпродажи, закупки и даже<br> неудачные попытки сделок.<br>\nПо журналу можно проследить,<br>\nкуда ушли деньги<br>\nи откуда взялась выручка."},
{"screen":"jshop","shop":1,"el":".xjshop[onclick=\"alShop();\"]","x":20,"y":54,"w":60,"text":"Изучай записи,<br>\nпроверяй результаты<br>\nи ищи, где теряешь деньги.<br>\nХороший торговец<br>\nполагается не только на чутьё,<br>\nно и на точный расчёт.<br><br>\nВернёмся в пекарню."},
{"screen":"shop","shop":1,"el":"shopbtnwithdraw","x":24,"y":57,"w":60,"click":false,"text":"В кассе скопились<br>свободные средства?<br>Часть можно забрать себе.<br>Изъятие переводит деньги<br>обратно в твой личный КАПИТАЛ,<br>а вложение позволяет пополнить<br>КАССУ из КАПИТАЛА."},
{"screen":"shop","shop":1,"el":".xshop[onclick=\"alMap();\"]","x":24,"y":78,"w":60,"text":"Вернемся на карту!"},
{"screen":"map","el":".xmap[onclick=\"changeDay(-1);\"]","x":24,"y":50,"w":60,"text":"Время не стоит на месте!<br>\nПеремотай день вперёд<br>\nи посмотри, как идут дела.<br>\nУтром выполнятся поставки,<br>\nа в течение дня покупатели<br>\nпродолжат совершать покупки.<br>\nМожно перематывать и назад.<br>\nТак что не бойся<br>\nэкспериментировать.","click":false},
{"screen":"map","el":"#mapgrid .skhall:nth-child(4)","x":41,"y":18,"w":60,"text":"Пекарня — только начало!<br>На карте есть и<br>другие торговые точки.<br>Выбирай подходящую по<br>ассортименту и ценам."},
{"screen":"shop","shop":4,"el":"shopbtnbuy","x":24,"y":71,"w":60,"text":"Это Кондитерская.<br>Для приобретения понадобятся<br>твои личные средства."},
{"screen":"shop","shop":4,"modal":"mbuy","el":"#mbuy [onclick=\"btnBuy();\"]","done":"owned","x":4,"y":69,"w":60,"text":"Подтверди покупку<br>и у тебя появится ещё одна<br>торговая точка.<br>Часть стоимости станет<br>её оборотными средствами."},
{"screen":"map","shop":4,"x":40,"y":23,"w":60,"click":false,"text":"Поздравляю!<br>Теперь у тебя два заведения.<br>У каждого своя касса, склад,<br>ассортимент и история операций.<br>А впереди ещё целый остров!<br>За сколько дней<br>ты справишься?"}
];

const TUTDONE={
	owned:    function(st){ return ST.shop[st.shop]!==false; },
	stock:    function(st){ return ST.ware[st.ware]>0; },
	contract: function(st){ return WRE.items[st.ware].periodic.on; }
};

const TUTSCREENS=['map','shop','shopbuy','ware','jmap','jshop','jware','start','help','torg','clear'];

const TUTMODALS={'':null, mbuy:function(){alBuy();}, msell:function(){alSell();}, minvest:function(){alInvest();}, mwithdraw:function(){alWithdraw();},	mbuyonce:function(){alBuyOnce();}, madvert:function(){alAd();}, mperiodic:function(){alPeriodic();}, mauto:function(){alAutomation();}, modalblackmarket:function(){alBlackMarket();}};

//------------------------------------------- ОБУЧЕНИЕ: ЛОГИКА ----------------------------------------

var TUTSTEPS=[];
var TUT={ step:-1, edit:false, time:0, box:null, msg:null, copy:'', html:'', note:'' };

function tutInit(){
	TUTSTEPS=ls.TUTSTEPS || JSON.parse(JSON.stringify(TUTSTEPS0));
	const c=byId('tutcontainer');
	TUT.box=byId('tutbox');
	TUT.msg=byId('tutmsg');
	TUT.box.onclick=tutNext;
	TUT.msg.onclick=function(e){
		const act=e.target.getAttribute('data-tut');
		if(act=='next') tutNext();
		if(act=='back') tutGo(TUT.step-1);
	};
	TUT.msg.onpointerdown=tutDrag;
	const step=(typeof ls.TUT==='number')? ls.TUT : 0;
	if(step>=0) tutGo(step);
}


function tutStart(){ tutGo(0); }// сброс из черного рынка

function tutGo(step){
	if(step<0 || step>=TUTSTEPS.length) return tutEnd();
	TUT.step=step;
	TUT.note='';
	TUT.copy='';
	TUT.time=0;
	if(!TUT.edit) ls.TUT=step;
	tutOpen(TUTSTEPS[step]);
	mr('tutback')
	tutRfr();
}

function tutEnd(){
	console.log('tutEnd');
	TUT.step=-1;
	ls.TUT=-1;
	ml('tutback');
	ml('tutbox');
	ml('tutmsg');
}

function tutOpen(st){// принудительно открыть экран и окно шага
	while(mocount>0) mx();
	if(st.shop) currshop=st.shop;
	if(st.ware) currware=st.ware;
	switch(st.screen){
		case 'map'  :{alMap();}break;
		case 'shop' :{alShop(currshop||1);}break;
		case 'ware' :{alWare(currware||1);}break;
		case 'jmap' :{alJmap();}break;
		case 'jshop':{alJshop();}break;
		case 'shopbuy':{alShop(currshop||1);[500,2500,3500,5500].forEach(t=>setTimeout(()=>spawnBuyer(1,1,true),t)); break;}
		case 'jware':{alJware();}break;
		case 'start':{alStart();}break;
		case 'help' :{alHelp();}break;
		case 'torg' :{alTorg();}break;
		case 'clear':{alClear();}break;
		default:break;
	}
	if(st.modal && TUTMODALS[st.modal]) TUTMODALS[st.modal]();
	for(const id in st.set||{}) stepperOpen(id, st.set[id]);
}

function tutEl(st){
	if(!st.el) return null;
	try{ return byId(st.el) || qU(st.el); }catch(e){ return null; }
}

function tutNext(){
	if(TUT.edit) return tutGo(Math.min(TUT.step+1, TUTSTEPS.length-1));
	const st=TUTSTEPS[TUT.step], done=TUTDONE[st.done], el=tutEl(st);
	if(st.click!==false && el && !(done && done(st))){
		el.click();
		if(done && !done(st)){
			const why=mostorage[mocount-1]=='malert' ? byId('malertmess').innerHTML : '';
			tutGo(TUT.step);
			TUT.note=why||'Не получилось (нет денег, места)';
			return;
		}
	}
	tutGo(TUT.step+1);
}

function tutRfr(){// вызывается из animate(): держим копию элемента точно над оригиналом
	if(TUT.step<0 || performance.now()-TUT.time<100) return;
	TUT.time=performance.now();
	const st=TUTSTEPS[TUT.step];
	const el=tutEl(st);
	const r=el ? el.getBoundingClientRect() : null;
	const box=TUT.box;
	if(r && r.width && r.top<rh){
		box.style.display='block';
		box.style.left=r.left+'px';
		box.style.top=r.top+'px';
		box.style.width=r.width+'px';
		box.style.height=r.height+'px';
		box.style.zIndex=1;
		box.style.outline=TUT.edit ? '3px solid red' : 'none';
		box.style.pointerEvents=TUT.edit? 'none' : 'auto';
		const key=el.outerHTML+r.width+'x'+r.height;
		if(TUT.copy!==key){
			TUT.copy=key;
			box.innerHTML='';
			if(!TUT.edit){
				box.innerHTML='<div class="tutpulse"></div><div class="tutpulse"></div><div class="tutpulse"></div><div class="tutpulse"></div>';
				const c=el.cloneNode(true);
				c.removeAttribute('id');
				c.removeAttribute('onclick');
				c.classList.remove('maxhide','minhide');
				const w=el.offsetWidth, h=el.offsetHeight;
				c.style.cssText+=';position:absolute; margin:0; transition:none; left:'+((r.width-w)/2)+'px; top:'+((r.height-h)/2)+'px; width:'+w+'px; height:'+h+'px; ';
				box.appendChild(c);
			}
		}
	}else box.style.display='none';
	const b=function(act,name){ return '<button data-tut="'+act+'" style="margin:calc(var(--q)*1);padding:calc(var(--q)*1) calc(var(--q)*4);font:inherit;cursor:pointer">'+name+'</button>'; };
	const done=TUTDONE[st.done];
	const html=st.text+(TUT.note?'<br><span style="color:var(--c1)">'+TUT.note+'</span>':'')+(done && done(st)?'<br><span class="c2">уже сделано</span>':'')+'<br>'+(TUT.step>0?b('back','Назад'):'')+b('next', TUT.step<TUTSTEPS.length-1?'Дальше':'Готово')+	'<br><small>'+(TUT.step+1)+' / '+TUTSTEPS.length+'</small>';
	const m=TUT.msg;
	if(TUT.html!==html){ TUT.html=html; m.innerHTML=html; }
	m.style.display='block';
	m.style.zIndex=2;
	m.style.left='calc(var(--dlef) + var(--q)*'+st.x+')';
	m.style.top='calc(var(--dtop) + var(--q)*'+st.y+')';
	m.style.width='calc(var(--q)*'+st.w+')';
}


//------------------------------------------- ОБУЧЕНИЕ: РЕДАКТОР ----------------------------------------

var TUTPICK=false;

function tutEdit(){
	if(TUT.edit) return;
	TUT.edit=true;
	const d=document.createElement('div');
	d.id='tutpanel';
	d.style.cssText='position:fixed;right:0;top:0;z-index:3000;width:270px;max-height:100%;overflow:auto;background:#111;color:#fff;font:13px sans-serif;padding:6px;user-select:text;-webkit-user-select:text';
	d.onmousedown=d.onselectstart=function(e){ e.stopPropagation(); };  // чтобы поля принимали ввод
	document.body.appendChild(d);
	tutGo(Math.max(0,TUT.step));
	tutPanel();
}

function tutPanel(){
	const st=TUTSTEPS[TUT.step];
	const opt=function(list,cur){ return list.map(function(v){ return '<option value="'+v+'"'+(v==(cur||'')?' selected':'')+'>'+(v||'—')+'</option>'; }).join(''); };
	const row=function(name,html){ return '<div style="margin:3px 0">'+name+' '+html+'</div>'; };
	const inp=function(k,w){ return '<input data-k="'+k+'" style="width:'+w+'px" value="'+String(st[k]===undefined?'':st[k]).replace(/"/g,'&quot;')+'">'; };
	const b=function(a,n){ return '<button data-a="'+a+'" style="margin:2px;padding:3px 6px">'+n+'</button>'; };
	const d=byId('tutpanel');
	d.innerHTML='<b>Шаг '+(TUT.step+1)+' из '+TUTSTEPS.length+'</b><br>'+b('prev','◀')+b('next','▶')+b('add','+ шаг')+b('del','удалить')+b('up','выше')+b('down','ниже')+
		row('Текст','<textarea data-k="text" style="width:100%;height:260px">'+st.text+'</textarea>')+
		row('Экран','<select data-k="screen">'+opt(TUTSCREENS,st.screen)+'</select>')+
		row('Точка',inp('shop',40)+' товар '+inp('ware',40))+
		row('Окно','<select data-k="modal">'+opt(Object.keys(TUTMODALS),st.modal)+'</select>')+
		row('Элемент',inp('el',180)+b('pick',TUTPICK?'щёлкните по нему':'выбрать мышью'))+
		row('Готово, если','<select data-k="done">'+opt([''].concat(Object.keys(TUTDONE)),st.done)+'</select>')+
		row('Нажимать','<input type="checkbox" data-k="click"'+(st.click!==false?' checked':'')+'>')+
		row('x',inp('x',40)+' y '+inp('y',40)+' w '+inp('w',40))+
		row('Степперы',"<input data-k=\"set\" style=\"width:180px\" value='"+(st.set?JSON.stringify(st.set):'')+"'>")+
		'<div>Диалог можно перетаскивать мышью.</div>'+b('code','Код')+b('orig','Вернуть из файла')+b('close','Закрыть')+
		'<textarea id="tutcode" style="display:none;width:100%;height:160px"></textarea>';
	d.onchange=tutField;
	d.onclick=tutAct;
}

function tutSave(){ ls.TUTSTEPS=TUTSTEPS; }

function tutField(e){
	const k=e.target.getAttribute('data-k');
	if(!k) return;
	const st=TUTSTEPS[TUT.step];
	let v=e.target.value;
	if(k=='click'){ if(e.target.checked) delete st.click; else st.click=false; }
	else if(k=='set'){
		try{ if(v) st.set=JSON.parse(v); else delete st.set; }catch(err){ return alert('Пример: {"mbuyoncestepper":10}'); }
	}else{
		if(['x','y','w','shop','ware'].includes(k) && v!=='') v=Number(v);
		if(v==='' && k!='text') delete st[k]; else st[k]=v;
	}
	tutSave();
	tutGo(TUT.step);
}

function tutAct(e){
	const a=e.target.getAttribute('data-a');
	if(!a) return;
	let i=TUT.step;
	if(a=='prev') i=Math.max(0,i-1);
	if(a=='next') i=Math.min(TUTSTEPS.length-1,i+1);
	if(a=='add'){ const n=JSON.parse(JSON.stringify(TUTSTEPS[i])); n.text='Новый шаг'; TUTSTEPS.splice(++i,0,n); }
	if(a=='del' && TUTSTEPS.length>1){ TUTSTEPS.splice(i,1); i=Math.min(i,TUTSTEPS.length-1); }
	if(a=='up' && i>0){ TUTSTEPS.splice(i-1,0,TUTSTEPS.splice(i,1)[0]); i--; }
	if(a=='down' && i<TUTSTEPS.length-1){ TUTSTEPS.splice(i+1,0,TUTSTEPS.splice(i,1)[0]); i++; }
	if(a=='orig'){ localStorage.removeItem('TUTSTEPS'); TUTSTEPS=JSON.parse(JSON.stringify(TUTSTEPS0)); i=0; }
	if(a=='pick'){ TUTPICK=true; return tutPanel(); }
	if(a=='code'){
		const t=byId('tutcode');
		t.style.display='block';
		t.value='const TUTSTEPS0=[\n'+TUTSTEPS.map(function(s){ return JSON.stringify(s); }).join(',\n')+'\n];';
		t.select();
		return;
	}
	if(a=='close'){
		TUT.edit=false;
		TUTPICK=false;
		byId('tutpanel').remove();
		return tutEnd();
	}
	if(a!='orig') tutSave();
	tutGo(i);
	tutPanel();
}

function tutSelector(t){// селектор для элемента, по которому щёлкнули
	const el=t.closest('[onclick],[id]');
	if(!el) return '';
	if(el.id) return el.id;
	const click=el.getAttribute('onclick');
	const screen=[...el.classList].find(function(c){ return /^x(map|shop|ware|jmap|jshop|shopbuy|jware|start|help|torg|clear)$/.test(c); });
	if(click && screen) return '.'+screen+'[onclick="'+click+'"]';
	const up=el.parentElement.closest('[id]');
	return up && click ? '#'+up.id+' [onclick="'+click+'"]' : '';
}

document.addEventListener('click', function(e){
	if(!TUTPICK || e.target.closest('#tutpanel')) return;
	e.preventDefault();
	e.stopPropagation(); // игра этот щелчок не получает
	const sel=tutSelector(e.target);
	if(!sel) return;
	TUTPICK=false;
	TUTSTEPS[TUT.step].el=sel;
	TUT.copy='';
	tutSave();
	tutPanel();
}, true);

function tutDrag(e){// в редакторе диалог таскается мышью
	if(!TUT.edit || TUTPICK) return;
	const st=TUTSTEPS[TUT.step], r=TUT.msg.getBoundingClientRect();
	const dx=e.clientX-r.left, dy=e.clientY-r.top;
	const move=function(ev){
		st.x=Math.round((ev.clientX-dx-dlef)/qq);
		st.y=Math.round((ev.clientY-dy-dtop)/qq);
		TUT.time=0;
		tutRfr();
	};
	const up=function(){
		document.removeEventListener('pointermove', move);
		document.removeEventListener('pointerup', up);
		tutSave();
		tutPanel();
	};
	document.addEventListener('pointermove', move);
	document.addEventListener('pointerup', up);
}

