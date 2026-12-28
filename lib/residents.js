// Copyright (c) 2026 Sergey Moskalew
// Licensed under the MIT License. See LICENSE file in the project root.

const datapoint=[[0,0],[176,59],[164,75],[157,85],[203,116],[207,123],[216,142],[205,154],[190,170],[176,180],[142,178],[123,171],[110,168],[94,160],[86,154],[75,132],[83,121],[92,109],[108,99],[52,130],[90,83],[59,133],[29,128],[17,125],[59,141],[52,148],[40,153],[14,163],[1,172],[118,186],[110,210],[94,236],[220,109],[233,101],[215,135],[229,147],[245,152],[259,155],[0,117],[224,187],[258,194],[81,179],[65,188],[26,157],[127,94],[141,91],[186,99],[169,91],[196,107],[259,121],[80,147],[151,118],[163,125],[148,144],[145,134],[140,121],[223,133],[235,128],[203,178],[196,161],[76,138],[131,107],[189,132],[168,121],[176,112],[181,106],[159,139],[183,144],[187,147],[140,130],[143,127],[149,127],[113,130],[102,127],[92,123],[141,148],[135,156],[130,159],[170,116],[191,125],[161,121],[165,133],[166,151],[150,131],[120,127],[87,113],[79,125],[106,119],[118,111],[103,102],[104,135],[107,145],[118,155],[112,151],[127,133],[136,140],[145,138],[154,152],[161,169],[177,134],[137,116],[228,116],[118,95],[161,80],[98,105],[95,175],[158,180],[129,101],[141,99],[149,100],[178,95],[158,161],[182,121]];
const dataroad=[[3,47],[47,110],[110,46],[46,48],[48,4],[1,2],[2,103],[103,3],[4,5],[5,34],[34,6],[6,7],[7,59],[59,8],[8,9],[9,106],[106,10],[10,11],[11,12],[12,13],[13,14],[14,50],[50,60],[60,15],[15,86],[86,16],[16,85],[85,17],[17,104],[104,89],[89,18],[18,102],[102,44],[44,45],[45,3],[18,20],[15,21],[21,19],[19,22],[22,23],[21,24],[24,25],[25,26],[26,43],[43,27],[27,28],[11,29],[29,30],[30,31],[4,32],[32,33],[6,35],[35,36],[36,37],[39,40],[12,105],[105,41],[41,42],[51,80],[80,52],[52,81],[81,66],[66,53],[53,96],[96,54],[52,63],[63,78],[78,64],[64,65],[67,68],[55,84],[84,72],[72,73],[73,74],[74,16],[53,75],[75,76],[76,77],[77,11],[23,38],[44,107],[107,61],[46,65],[34,56],[56,57],[57,49],[39,58],[58,8],[6,62],[67,62],[78,112],[112,79],[79,62],[66,82],[61,100],[100,55],[55,51],[54,69],[69,70],[70,71],[71,83],[54,83],[70,55],[73,87],[18,88],[73,90],[90,91],[91,93],[93,92],[77,92],[84,94],[94,95],[75,95],[96,95],[94,69],[53,97],[97,111],[111,98],[81,99],[62,99],[32,101],[107,108],[108,109]];
const datadoor=[[100,75,20],[153,76,103],[141,86,45],[127,90,44],[114,92,102],[80,86,20],[99,99,89],[95,102,104],[88,106,17],[82,111,85],[78,119,16],[72,125,86],[51,119,19],[33,121,22],[34,140,26],[88,162,13],[92,170,105],[79,156,14],[68,151,50],[68,138,60],[61,157,25],[206,172,58],[206,162,59],[225,152,35],[229,137,56],[219,129,56],[232,125,57],[239,131,57],[227,93,33],[213,105,32],[200,105,48],[188,96,46],[193,99,46],[170,109,64],[184,107,65],[162,115,78],[176,128,99],[178,141,67],[189,153,68],[193,143,68],[162,154,82],[148,153,97],[167,167,98],[134,150,76],[126,154,77],[116,149,93],[110,142,91],[99,136,90],[92,118,74],[98,114,87],[110,115,87],[123,109,88],[115,126,84],[121,122,84],[122,138,94],[134,118,55],[150,112,51],[156,114,51],[150,124,71],[136,127,69],[140,136,96],[156,134,66],[159,126,52],[155,121,80],[167,139,81],[131,141,95],[114,132,72],[98,142,90],[141,114,100],[139,94,108],[154,101,109],[146,95,109],[179,102,65],[180,92,110],[120,91,102],[156,149,97],[152,164,111],[162,159,111],[140,156,76],[183,116,112],[188,119,112],[197,125,79],[184,130,62]];

class Residents{
	constructor(count=500, speed=1.0){
		this.MANSPEED=speed;
		this.count=count;
		this.people=[];
		this.link={};
		this.way={};
		this.goals=[];
		this.crtMap();
		this.crtPeople();
	}
	rnd(a,b){ return a+Math.random()*(b-a); }
	pick(a){ return a[Math.floor(Math.random()*a.length)]; }
	addLink(a,b){ if(!this.link[a]) this.link[a]=[]; if(!this.link[b]) this.link[b]=[]; this.link[a].push(b); this.link[b].push(a); }
	distP(a,b){ return Math.hypot(datapoint[a][0]-datapoint[b][0], datapoint[a][1]-datapoint[b][1]); }
	crtWay(goal){// кратчайшие пути от всех точек к одной цели
		let len={}, next={}, queue=[goal];
		len[goal]=0;
		while(queue.length){
			let a=queue.shift();
			this.link[a].forEach(b=>{
				let d=len[a]+this.distP(a,b);
				if(len[b]===undefined || d<len[b]){ len[b]=d; next[b]=a; queue.push(b); }
			});
		}
		this.way[goal]=next;
	}
	crtMap(){// построить граф и цели
		for(let i=0;i<dataroad.length;i++) this.addLink(dataroad[i][0], dataroad[i][1]);
		for(let i=0;i<datadoor.length;i++){
			datapoint[1001+i]=[datadoor[i][0], datadoor[i][1]];
			this.addLink(datadoor[i][2], 1001+i);
			this.goals.push(1001+i);
		}
		for(let k in this.link) if(k<1001 && this.link[k].length==1) this.goals.push(Number(k));
		this.goals.forEach(g=>this.crtWay(g));
	}
	newTrip(man){// новая цель: выходим из точки man.from
		for(let i=0;i<50;i++){
			man.goal=this.pick(this.goals);
			if(man.goal!=man.from && this.way[man.goal][man.from]!==undefined){ man.to=this.way[man.goal][man.from]; return; }
		}
		man.from=this.pick(this.goals);
		man.x=datapoint[man.from][0]+man.ox;
		man.y=datapoint[man.from][1]+man.oy;
		man.wait=1;
	}
	crtPeople(){// один раз при запуске
		let s='';
		for(let i=0;i<this.count;i++) s+='<div class="man" id="man'+i+'"></div>';
		byId('back1').insertAdjacentHTML('beforeend', s);
		for(let i=0;i<this.count;i++){
			let from=this.pick(this.goals);
			let man={ el:byId('man'+i), from:from, wait:0, ox:this.rnd(-0.6,0.6), oy:this.rnd(-0.6,0.6), x:0, y:0 };
			man.x=datapoint[from][0]+man.ox;
			man.y=datapoint[from][1]+man.oy;
			this.newTrip(man);
			this.moveMan(man, this.rnd(0,60));
			this.people.push(man);
			this.rfrMan(man);
		}
	}
	moveMan(man,dt){// продвинуть жителя на dt секунд
		while(dt>0){
			if(man.wait>0){
				let t=Math.min(dt,man.wait);
				man.wait-=t;
				dt-=t;
				if(man.wait<=0) this.newTrip(man);
				continue;
			}
			let p=datapoint[man.to];
			let dx=p[0]+man.ox-man.x, dy=p[1]+man.oy-man.y;
			let len=Math.hypot(dx,dy), step=this.MANSPEED*dt;
			if(step<len){
				man.x+=dx/len*step;
				man.y+=dy/len*step;
				return;
			}
			man.x+=dx;
			man.y+=dy;
			dt-=len/this.MANSPEED;
			man.from=man.to;
			if(man.from==man.goal) man.wait=this.rnd(3,15);
			else man.to=this.way[man.goal][man.from];
		}
	}
	rfrMan(man){// поставить див на место
		man.el.style.opacity= man.wait>0?0:1;
		man.el.style.transform='translate(calc(var(--w)*'+man.x.toFixed(2)+'), calc(var(--w)*'+man.y.toFixed(2)+'))';
	}
	update(dt){// тик
		for(let i=0;i<this.people.length;i++){
			let man=this.people[i];
			this.moveMan(man, dt);
			this.rfrMan(man);
		}
	}
}
