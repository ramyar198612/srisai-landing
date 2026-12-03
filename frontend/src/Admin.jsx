import {useEffect,useState} from 'react';import {api,tok} from './api';
const SEC=['settings','hero','foundation','about','services','why','industries','process','integrated','contact','cta','footer'];
const blank=x=>typeof x=='string'?'':Array.isArray(x)?x.map(blank):x&&typeof x=='object'?Object.fromEntries(Object.entries(x).map(([a,b])=>[a,blank(b)])):x;
function Pic({v,set}){const up=async e=>{const f=new FormData();f.append('file',e.target.files[0]);try{const r=await api('/upload',{method:'POST',body:f});set(r.url)}catch(x){alert(x.message)}};
 return <div className="af">{v&&<img src={v} alt=""/>}<input value={v} onChange={e=>set(e.target.value)} placeholder="Image URL (or upload →)"/><input type="file" accept="image/*" onChange={up}/></div>}
function Ed({v,set,k}){
 if(typeof v=='string'){if(/image|logo|slide/i.test(k))return <Pic v={v} set={set}/>;return v.length>70?<textarea rows="3" value={v} onChange={e=>set(e.target.value)}/>:<input value={v} onChange={e=>set(e.target.value)}/>}
 if(Array.isArray(v))return <div className="al">{v.map((x,i)=><div className="ai" key={i}><Ed v={x} k={k} set={n=>set(v.map((y,j)=>j==i?n:y))}/><button type="button" title="Remove" onClick={()=>set(v.filter((_,j)=>j!=i))}>✕</button></div>)}<button type="button" className="add" onClick={()=>set([...v,blank(v[v.length-1]??'')])}>+ Add</button></div>;
 if(v&&typeof v=='object')return <div className="ob">{Object.keys(v).map(q=><label key={q}><span>{q}</span><Ed v={v[q]} k={q} set={n=>set({...v,[q]:n})}/></label>)}</div>;
 return null}
function Enq(){const [r,setR]=useState([]);const ld=()=>api('/enquiries').then(setR).catch(x=>alert(x.message));useEffect(()=>{ld()},[]);
 const stt=async(id,status)=>{await api('/enquiries/'+id,{method:'PATCH',body:{status}});ld()};
 const csv=()=>{const h=['id','name','company','phone','email','location','service','details','message','status','created_at'];const q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const b=new Blob([[h.join(','),...r.map(x=>h.map(k=>q(x[k])).join(','))].join('\n')],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='enquiries.csv';a.click()};
 return <div><button className="add" onClick={csv}>Export CSV</button><div className="tw"><table><thead><tr><th>Date</th><th>Name</th><th>Contact</th><th>Service</th><th>Details</th><th>Status</th></tr></thead><tbody>
 {r.map(x=><tr key={x.id}><td>{String(x.created_at).slice(0,16)}</td><td>{x.name}<br/><small>{x.company}</small></td><td>{x.phone}<br/>{x.email}<br/><small>{x.location}</small></td><td>{x.service}</td><td>{x.details}<br/><small>{x.message}</small></td>
 <td><select value={x.status} onChange={e=>stt(x.id,e.target.value)}><option>new</option><option>contacted</option><option>closed</option></select></td></tr>)}</tbody></table>{!r.length&&<p>No enquiries yet.</p>}</div></div>}
export default function Admin(){const [ok,setOk]=useState(!!tok()),[u,setU]=useState({username:'',password:''}),[err,setErr]=useState(''),[tab,setTab]=useState('hero'),[d,setD]=useState(null),[msg,setMsg]=useState('');
 useEffect(()=>{if(ok)api('/content').then(setD).catch(x=>setErr(x.message))},[ok]);
 const login=async e=>{e.preventDefault();try{const r=await api('/login',{method:'POST',body:u});localStorage.setItem('t',r.token);setOk(true);setErr('')}catch(x){setErr(x.message)}};
 const save=async()=>{setMsg('Saving…');try{await api('/content/'+tab,{method:'PUT',body:{value:d[tab]}});setMsg('Saved ✓')}catch(x){setMsg(x.message);if(/log in/.test(x.message)){localStorage.removeItem('t');setOk(false)}}setTimeout(()=>setMsg(''),2500)};
 if(!ok)return <div className="ld"><form className="login" onSubmit={login}><h3>Admin login</h3><input placeholder="Username" value={u.username} onChange={e=>setU({...u,username:e.target.value})}/><input type="password" placeholder="Password" value={u.password} onChange={e=>setU({...u,password:e.target.value})}/><button className="btn y wide">Log in</button>{err&&<p className="er">{err}</p>}</form></div>;
 return <div className="adm"><aside><b>SRI SAI Admin</b>{SEC.map(s=><a key={s} className={tab==s?'on':''} onClick={()=>setTab(s)}>{s}</a>)}<a className={tab=='enq'?'on':''} onClick={()=>setTab('enq')}>Enquiries</a><a onClick={()=>{localStorage.removeItem('t');setOk(false)}}>Log out</a><a href="/">View site ↗</a></aside>
 <main>{tab=='enq'?<Enq/>:d?<><div className="bar"><h2>{tab}</h2><span>{msg}</span><button className="btn y" onClick={save}>Save changes</button></div>{d[tab]?<Ed v={d[tab]} k={tab} set={n=>setD({...d,[tab]:n})}/>:<p>No data.</p>}</>:<p>{err||'Loading…'}</p>}</main></div>}
