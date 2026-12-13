import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
const modes={pair:['Obaj mówcy',0],plus:['Obaj mówcy + trzeci sędzia',1],solo:['Jeden niezależny sędzia',1],panel:['Trzech niezależnych sędziów',3]}
function Bar({a}){
 return <><div className="row"><strong>A · {+a.toFixed(2)}%</strong><strong>B · {+(100-a).toFixed(2)}%</strong></div><div className="bar"><div style={{width:a+'%'}}/></div></>
}
function App(){
 const [topic,T]=useState(''),[mode,M]=useState('pair'),[models,F]=useState(Array(5).fill(''))
 const [names,N]=useState([]),[status,S]=useState('Łączenie…')
 async function refresh(){
  S('Łączenie…')
  try{
   const data=await (await fetch('/modele')).json()
   const list=data.models||[]
   N(list)
   F(old=>old.map((m,i)=>list.includes(m)?m:list[i]||list[0]||''))
   S(data.error||(list.length?'Połączono · dostępne modele: '+list.length:'Brak modeli. W terminalu wykonaj ollama pull gemma4:e4b'))
  }catch{N([]);S('Brak połączenia z serwerem Forum.')}
 }
 React.useEffect(()=>{refresh()},[])
 const [events,E]=useState([]),[busy,B]=useState(false)
 const all=k=>events.filter(e=>e.kind===k), start=all('start')[0],end=all('end')[0],votes=all('vote'),speeches=all('speech')
 async function run(demo){
  B(true);E([])
  try{
   const body=demo?{demo}:{demo,topic,mode,models:models.slice(0,2+modes[mode][1])}
   const r=await fetch('/debata',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
   if(!r.ok)throw Error()
   const reader=r.body.pipeThrough(new TextDecoderStream()).getReader()
   let rest=''
   while(true){
    const {value,done}=await reader.read()
    if(done)break
    let lines=(rest+value).split('\n');rest=lines.pop()
    const batch=lines.map(s=>JSON.parse(s))
    E(old=>old.concat(batch))
   }
  }catch{E(old=>old.concat({kind:'error',message:'Utracono połączenie z serwerem Pythona.'}))}
  finally{B(false)}
 }
 function save(){
  const link=document.createElement('a')
  const txt=[start.demo?'DEMO':'FORUM',...start.judges.map((j,i)=>'Sędzia '+(i+1)+' · '+j),...all('line').map(l=>l.text)].join('\n')
  link.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));link.download='debata.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
 }
 return <><header className="row"><b><i>◖◗</i> Forum</b><button disabled={busy} onClick={()=>run(true)}>▷  Uruchom demo</button></header>
 <main><form onSubmit={e=>{e.preventDefault();run(false)}}><fieldset disabled={busy}>
 <small>USTAWIENIA</small><h2>Nowa debata</h2>
 <div className="connection"><strong>Ollama · lokalnie</strong><p>{status}</p><button type="button" onClick={refresh} disabled={status==='Łączenie…'}>↻ Odśwież modele</button></div><label>Teza<textarea required maxLength={2000} value={topic} onChange={e=>T(e.target.value)} placeholder="Np. Transport publiczny powinien być bezpłatny."/></label>
 <label>Skład jury<select value={mode} onChange={e=>M(e.target.value)}>{Object.entries(modes).map(([v,[s]])=><option key={v} value={v}>{s}</option>)}</select></label>
 {models.slice(0,2+modes[mode][1]).map((m,i)=><div className="model" key={i}>
 <b className={'badge c'+i}>{'AB123'[i]}</b> {i<2?'Mówca '+ 'AB'[i]:'Sędzia dodatkowy '+(i-1)}
 <select required aria-label={'Model '+ 'AB123'[i]} value={m} onChange={e=>F(models.map((x,n)=>n===i?e.target.value:x))}>
 {names.length?names.map(x=><option key={x}>{x}</option>):<option value="">Brak modeli</option>}</select></div>)}
 <p>Możesz użyć tego samego modelu po obu stronach. Każdy sędzia otrzyma osobny, anonimowy zapis.</p>
 <button disabled={!names.length||status==='Łączenie…'} className="primary">{busy?'Debata trwa…':'Rozpocznij debatę  →'}</button></fieldset></form>
 <section aria-live="polite">
 {all('error').map((e,i)=><article key={i} role="alert">{e.message}</article>)}
 {!start?<div className="empty"><small>DEBATY AI &nbsp; / &nbsp; 01</small><h1>Dwa głosy.<br/>Jedna teza.</h1>
 <div className="wave">{Array.from({length:72},(_,i)=><span key={i} style={{height:6+145*Math.sin(i*Math.PI/36)**2*(.35+.65*Math.abs(Math.sin(i*.68)))}}/>)}</div>
 <h2>Wybierz temat i modele</h2><p>Po pierwszej rundzie mówcy zamienią się stronami.<br/>Jury oceni anonimowy zapis obu rund.</p>
 <button disabled={busy} onClick={()=>run(true)}>Zobacz przykład bez kluczy API →</button></div>:
 <><div className="row"><small>{start.demo?'DEMO • DANE PRZYKŁADOWE':end?'DEBATA ZAKOŃCZONA':busy?'DEBATA NA ŻYWO':'PRZERWANO'}</small>{end&&<button onClick={save}>↓ Pobierz TXT</button>}</div>
 <h2>{start.topic}</h2><p>A · {start.players[0]}　 /　 B · {start.players[1]}</p>
 {busy&&<article><b>{all("progress").at(-1)?.label}</b><br/>Wypowiedzi {speeches.length}/8 · oceny {votes.length}/{start.judges.length}</article>}
 {end&&<article><small>WYNIK • OCENY {votes.length}/{start.judges.length}</small><h2>{end.score==null?'Brak ocen':end.score===50?'Remis':'Wygrywa '+(end.score>50?'A':'B')+' · '+start.players[+(end.score<50)]}</h2>{end.score!=null&&<Bar a={end.score}/>}</article>}
 {votes.map(v=><article key={v.nr}><h3>Sędzia {v.nr} · {start.judges[v.nr-1]}</h3><Bar a={v.a}/><p>X = {v.x} · Y = {v.x==='A'?'B':'A'}</p>{v.reason}</article>)}
 {[1,2].map(n=><React.Fragment key={n}>{speeches.length>(n-1)*4&&<h3>Runda {n} {n===2?'· Zmiana stron':''}</h3>}
 {speeches.filter(s=>s.runda===n).map((s,i)=><article key={i}><b className={'badge c'+s.who}>{'AB'[s.who]}</b> <strong>{s.strona} · {s.etap}</strong><div className="text">{s.tekst}</div></article>)}</React.Fragment>)}</>}
 </section></main></>
}
createRoot(document.querySelector('#root')).render(<App/>)
