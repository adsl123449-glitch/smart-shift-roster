
(()=>{'use strict';
const $=id=>document.getElementById(id),names=["星羽","智元","尚喻","立仁","俊霆","仕強","忠男","同翔","哲頡","振義","柏源"],wd=["日","一","二","三","四","五","六"],KEY="smartRosterWebV1";
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,dt=s=>{let [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)},add=(d,n)=>{let x=new Date(d);x.setDate(x.getDate()+n);return x};
let S={people:[...names],start:iso(new Date()),period:3,a:{},cursor:new Date()},editing=null;
try{let v=JSON.parse(localStorage.getItem(KEY)||"null");if(v)S={...S,...v,cursor:v.cursor?new Date(v.cursor):new Date()}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify({...S,cursor:S.cursor.toISOString()}))}catch(e){setStatus("儲存失敗，請立即匯出 JSON 備份。",true)}}
function end(){let d=dt(S.start);d.setMonth(d.getMonth()+Number(S.period));d.setDate(d.getDate()-1);return d}
function inRange(d){return d>=dt(S.start)&&d<=end()}
function datesInRange(){let a=[];for(let d=dt(S.start);d<=end();d=add(d,1))a.push(iso(d));return a}
function isWeekend(k){let day=dt(k).getDay();return day===0||day===6}
function check(a){let sets={};S.people.forEach(p=>sets[p]=new Set());Object.entries(a).forEach(([k,p])=>{if(sets[p])sets[p].add(k)});let bad=[];S.people.forEach(p=>{let days=sets[p];for(let d=dt(S.start);d<=end();d=add(d,1)){let n=0;for(let i=0;i<7;i++)if(days.has(iso(add(d,i))))n++;if(n===7)bad.push({p,from:iso(d),to:iso(add(d,6))})}});return bad}
function setStatus(t,b){$("status").textContent=t;$("status").className="status "+(b?"bad":"ok")}
function generate(){if(S.people.length<2)return alert("至少需要 2 位人員。");let a={},orders={weekday:[...S.people],weekend:[...S.people].reverse()},cursor={weekday:0,weekend:0};let days=datesInRange();for(let k of days){let type=isWeekend(k)?"weekend":"weekday",order=orders[type],pool=order.length,chosen=null;for(let step=0;step<pool;step++){let idx=(cursor[type]+step)%pool,p=order[idx];let trial={...a,[k]:p};if(!check(trial).length){chosen=p;cursor[type]=(idx+1)%pool;break}}if(!chosen)return alert(`在 ${k} 找不到符合連續 7 天限制的人選，請增加人員或調整日期。`);a[k]=chosen}S.a=a;S.cursor=new Date(dt(S.start).getFullYear(),dt(S.start).getMonth(),1);save();render();setStatus("排班已產生：平日與假日分開輪值，兩組各自平均分配；連續 7 天檢查通過。",false)}
function addPerson(){let p=$("newname").value.trim();if(!p)return;if(S.people.includes(p))return alert("姓名已存在");S.people.push(p);$("newname").value="";save();render()}
function removePerson(p){if(S.people.length<=2)return alert("至少保留 2 人");if(!confirm(`確定刪除 ${p} 及其值班紀錄？`))return;S.people=S.people.filter(x=>x!==p);Object.keys(S.a).forEach(k=>{if(S.a[k]===p)delete S.a[k]});save();render()}
function change(k,p){let a={...S.a};if(p)a[k]=p;else delete a[k];let bad=check(a);if(bad.length){let v=bad[0];return alert(`無法調整：${v.p} 在 ${v.from} 至 ${v.to} 連續 7 天上班。`)}S.a=a;closeModal();save();render();setStatus("調班完成，檢查通過。",false)}
function open(k){editing=k;$("mtitle").textContent=`調整 ${k}（週${wd[dt(k).getDay()]}）`;let box=$("options");box.innerHTML="";S.people.forEach(p=>{let b=document.createElement("button");b.className="option";b.textContent=p+(S.a[k]===p?"（目前值班）":"");b.onclick=()=>change(k,p);box.append(b)});$("modal").classList.add("show")}
function closeModal(){$("modal").classList.remove("show");editing=null}
function render(){ $("start").value=S.start;$("period").value=S.period;$("pc").textContent=`（${S.people.length}人）`;let pp=$("people");pp.innerHTML="";S.people.forEach(p=>{let s=document.createElement("span");s.className="person";s.append(document.createTextNode(p));let b=document.createElement("button");b.textContent="×";b.onclick=()=>removePerson(p);s.append(b);pp.append(s)});
let y=S.cursor.getFullYear(),m=S.cursor.getMonth();let c={};S.people.forEach(p=>c[p]={weekday:0,weekend:0});Object.entries(S.a).forEach(([k,p])=>{if(c[p]&&k.slice(0,7)===`${y}-${String(m+1).padStart(2,"0")}`)c[p][isWeekend(k)?"weekend":"weekday"]++});let st=$("stats");$("statsTitle").textContent=`${m+1} 月份個人值班統計`;st.innerHTML="";S.people.forEach(p=>{let d=document.createElement("div");d.className="stat";let b=document.createElement("b");b.textContent=p;let x=document.createElement("span");x.textContent=`平日值班：${c[p].weekday} 天｜假日值班：${c[p].weekend} 天`;d.append(b,x);st.append(d)});
let first=new Date(y,m,1),start=add(first,-first.getDay()),cal=$("calendar");$("month").textContent=`${y} 年 ${m+1} 月`;cal.innerHTML="";wd.forEach(n=>{let e=document.createElement("div");e.className="dow";e.textContent=n;cal.append(e)});for(let i=0;i<42;i++){let d=add(start,i);if(i>=35&&d.getMonth()!==m)break;let k=iso(d),cell=document.createElement("div");cell.className="day"+(d.getMonth()!==m?" muted":"");let n=document.createElement("div");n.className="num";n.textContent=d.getDate();cell.append(n);if(inRange(d)){let b=document.createElement("button");b.className="assign"+(!S.a[k]?" empty":"");b.textContent=(isWeekend(k)?"假日｜":"平日｜")+(S.a[k]||"＋安排值班");b.onclick=()=>open(k);cell.append(b)}else{let x=document.createElement("div");x.className="note";x.textContent="非排班期間";cell.append(x)}cal.append(cell)}
let bad=check(S.a),checks=$("checks");if(!Object.keys(S.a).length){checks.textContent="尚未產生排班。";setStatus("尚未產生排班。",false)}else if(!bad.length){checks.textContent="✓ 目前排班未發現連續 7 天上班。";setStatus("✓ 排班檢查通過。",false)}else{checks.innerHTML="";bad.forEach(v=>{let p=document.createElement("p");p.textContent=`${v.p}：${v.from} ～ ${v.to}`;checks.append(p)});setStatus(`發現 ${bad.length} 筆衝突。`,true)}}
function download(blob,name){let u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();URL.revokeObjectURL(u)}
$("generate").onclick=generate;$("add").onclick=addPerson;$("newname").onkeydown=e=>{if(e.key==="Enter")addPerson()};$("start").onchange=e=>{S.start=e.target.value||iso(new Date());save();render()};$("period").onchange=e=>{S.period=+e.target.value;save();render()};$("prev").onclick=()=>{S.cursor=new Date(S.cursor.getFullYear(),S.cursor.getMonth()-1,1);save();render()};$("next").onclick=()=>{S.cursor=new Date(S.cursor.getFullYear(),S.cursor.getMonth()+1,1);save();render()};$("close").onclick=closeModal;$("modal").onclick=e=>{if(e.target===$("modal"))closeModal()};$("clear").onclick=()=>{if(editing)change(editing,null)};
$("csv").onclick=()=>{let rows=[["日期","星期","值班人員"],...Object.keys(S.a).sort().map(k=>[k,wd[dt(k).getDay()],S.a[k]])];download(new Blob(["\uFEFF"+rows.map(r=>r.join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}),`值班表_${S.start}.csv`)};
$("backup").onclick=()=>download(new Blob([JSON.stringify({...S,cursor:S.cursor.toISOString()},null,2)],{type:"application/json"}),`值班備份_${iso(new Date())}.json`);
$("restore").onchange=e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{let v=JSON.parse(r.result);if(!Array.isArray(v.people)||!v.a||!v.start)throw Error("格式錯誤");if(!confirm("還原會覆蓋目前資料，確定？"))return;S={...S,...v,cursor:new Date(v.cursor||Date.now())};save();render();alert("還原完成")}catch(x){alert("還原失敗："+x.message)}};r.readAsText(f);e.target.value=""};
render();

// PWA：安裝提示、離線快取與連線狀態
let deferredInstallPrompt = null;
const installButton = document.getElementById("installApp");
const connectionState = document.getElementById("connectionState");
function updateConnectionState(){
  connectionState.textContent = navigator.onLine ? "● 已連線｜可離線使用" : "● 離線模式｜資料仍保存在本機";
}
window.addEventListener("online", updateConnectionState);
window.addEventListener("offline", updateConnectionState);
updateConnectionState();

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
  } else {
    alert("iPhone：請使用 Safari 開啟網站，點選「分享」→「加入主畫面」。\\nAndroid：請使用 Chrome 開啟網站，點選選單中的「安裝應用程式」或「加到主畫面」。");
  }
});
window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  connectionState.textContent = "● 已安裝為應用程式";
});
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => {
      console.warn("Service Worker 註冊失敗", err);
    });
  });
}

})();
