(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.OrderRules=api})(typeof globalThis!=='undefined'?globalThis:this,()=>{'use strict';
const chains=[['strawberry','apple','grapes','peach','candy'],['milk','cream'],['dough','bun','bagel','burger'],['kernels','popcorn','bucket','popcake'],['pastry','croissant'],['juice','lemonade'],['lettuce','salad'],['cakebit','cake']];
const orders=[{id:0,person:'zuri',name:'Zuri',items:['candy','cream'],reward:120},{id:1,person:'chloe',name:'Chloe',items:['croissant','lemonade'],reward:140}];
const initial=[
 [null,null,null,'strawberry','bucket','apple','gift'],
 ['kernels','generator','kernels','kernels','strawberry','strawberry','strawberry'],
 ['pastry','kernels','pastry','bagel','juice','strawberry','kernels'],
 ['gem','energy','apple','apple','strawberry','bucket','cakebit'],
 ['bagel','milk','peach','peach','milk','juice','strawberry'],
 ['kernels','grapes','strawberry','gem','energy','dough','strawberry'],
 ['strawberry','bagel','strawberry','apple','strawberry','bagel','strawberry'],
 ['strawberry','strawberry','peach','bun','lettuce','strawberry','cakebit'],
 ['strawberry','gem','grapes','lettuce','strawberry',null,null]
].flat();
const blocked=[0,1,2,61,62];
const resources={energy:{currency:'energy',amount:15,next:'energy30'},energy30:{currency:'energy',amount:30,next:null},gem:{currency:'gems',amount:15,next:'gem30'},gem30:{currency:'gems',amount:30,next:null}};
function resource(id){return resources[id]||null}
function locate(id){for(let c=0;c<chains.length;c++){const rank=chains[c].indexOf(id);if(rank>=0)return{chain:c,rank}}return null}
function upgrade(id){if(resource(id))return resource(id).next;const p=locate(id);return p?chains[p.chain][p.rank+1]||null:null}
function create(){return{board:initial.slice(),energy:100,gems:100,coins:0,slots:[0,1],next:2,completed:[],merges:0,actions:0,phase:'play'}}
function available(s,id,exclude=[]){return s.board.findIndex((v,i)=>v===id&&!exclude.includes(i))}
function orderIndices(s,order){const indices=[];for(const id of order.items){const i=available(s,id,indices);if(i<0)return null;indices.push(i)}return indices}
function ready(s,order){return!!orderIndices(s,order)}
function move(s,from,to){if(s.phase!=='play'||!Number.isInteger(from)||!Number.isInteger(to)||from===to||from<0||to<0||from>=63||to>=63||blocked.includes(to)||!s.board[from]||['generator','gift'].includes(s.board[from]))return{valid:false};const a=s.board[from],b=s.board[to];if(['generator','gift'].includes(b))return{valid:false};if(a===b){const next=upgrade(a),resourceMerge=!!resource(a);if(!next||!resourceMerge&&s.energy<=0)return{valid:false};s.board[from]=null;s.board[to]=next;if(!resourceMerge)s.energy--;s.merges++;s.actions++;return{valid:true,kind:'merge',item:next,old:a,from,to,resourceMerge}}s.board[from]=b;s.board[to]=a;s.actions++;return{valid:true,kind:b?'swap':'move',item:a,other:b,from,to}}
function serve(s,slot){const oid=s.slots[slot];if(oid==null)return null;const order=orders[oid],indices=orderIndices(s,order);if(!indices)return null;indices.forEach(i=>s.board[i]=null);s.coins+=order.reward;s.completed.push(oid);s.slots=s.slots.filter((id,i)=>i!==slot&&id!=null);if(s.next<orders.length)s.slots.push(s.next++);while(s.slots.length<2)s.slots.push(null);s.actions++;if(s.completed.length===orders.length)s.phase='success';return{order,indices,slot}}
function need(s){for(const oid of s.slots){if(oid==null)continue;for(const id of orders[oid].items)if(available(s,id)<0)return id}return null}
function collect(s,index){const id=s.board[index],r=resource(id);if(s.phase!=='play'||!r)return null;s.board[index]=null;s[r.currency]+=r.amount;s.actions++;return{id,index,amount:r.amount,currency:r.currency}}
function generate(s,index){if(s.phase!=='play'||!['generator','gift'].includes(s.board[index])||s.energy<=0)return null;const target=need(s),p=locate(target);if(!p)return null;const empty=s.board.findIndex((v,i)=>v===null&&!blocked.includes(i));if(empty<0)return null;const base=chains[p.chain][0];s.board[empty]=base;s.energy--;if(s.board[index]==='gift')s.board[index]=null;s.actions++;return{from:index,to:empty,item:base}}
function legalPairs(s){const pairs=[];for(let a=0;a<63;a++)if(s.board[a]&&upgrade(s.board[a]))for(let b=a+1;b<63;b++)if(s.board[a]===s.board[b])pairs.push({kind:'merge',from:a,to:b,item:s.board[a]});return pairs}
function autoAction(s){if(s.phase!=='play')return null;for(let slot=0;slot<2;slot++){const oid=s.slots[slot];if(oid!=null&&ready(s,orders[oid]))return{kind:'serve',slot}}const target=need(s),p=locate(target),pairs=legalPairs(s);if(p){const pair=pairs.filter(m=>{const q=locate(m.item);return q&&q.chain===p.chain&&q.rank<p.rank}).sort((a,b)=>locate(b.item).rank-locate(a.item).rank)[0];if(pair&&s.energy>0)return pair;}const energy=s.board.findIndex(id=>resource(id)?.currency==='energy');if(s.energy<8&&energy>=0){const pair=pairs.find(m=>resource(m.item)?.currency==='energy');return pair||{kind:'collect',index:energy}}const source=s.board.indexOf('generator');if(source>=0&&s.energy>0&&s.board.some((v,i)=>v===null&&!blocked.includes(i)))return{kind:'generate',index:source};const gem=s.board.findIndex(id=>resource(id)?.currency==='gems');if(gem>=0){const pair=pairs.find(m=>resource(m.item)?.currency==='gems');return pair||{kind:'collect',index:gem}}const spare=pairs.find(m=>resource(m.item)||s.energy>0);if(spare)return spare;return null}
return{chains,orders,initial,blocked,resources,resource,locate,upgrade,create,available,ready,orderIndices,move,serve,collect,generate,legalPairs,autoAction,need};});
