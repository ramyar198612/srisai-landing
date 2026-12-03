import {useEffect,useRef,useState} from 'react';import {api} from './api';
const Img=({src,cls=''})=>src?<img className={cls} src={src} alt=""/>:<div className={cls+' ph'}/>;
const R=({children,cls='',d=0})=>{const r=useRef();useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){r.current.classList.add('in');o.disconnect()}},{threshold:.12});o.observe(r.current);return()=>o.disconnect()},[]);return <div ref={r} className={'rv '+cls} style={{transitionDelay:d+'ms'}}>{children}</div>};
const H=({c})=><><div className="lbl"><i/>{c.label}</div><h2>{c.t1} <em>{c.t2}</em></h2>{c.text&&<p className="sub">{c.text}</p>}</>;
const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
function Num({v}){const m=/^(\d+)(%?)$/.exec(v),[n,setN]=useState(0),r=useRef();
 useEffect(()=>{if(!m)return;const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();let t=0;const i=setInterval(()=>{t+=4;setN(Math.round(+m[1]*Math.min(t,100)/100));if(t>=100)clearInterval(i)},30)});o.observe(r.current);return()=>o.disconnect()},[v]);
 return <span ref={r}>{m?n+m[2]:v}</span>}
const L=[['home','Home'],['about','About'],['services','Services'],['why','Why Us'],['industries','Industries'],['contact','Contact']];
function Nav({s}){const [o,setO]=useState(false);const g=id=>{setO(false);go(id)};
 return <nav><div className="wrap">{s.logo?<img src={s.logo} alt={s.brand} onClick={()=>g('home')}/>:<b className="brand">{s.brand}</b>}
 <ul className={o?'open':''}>{L.map(([i,t])=><li key={i}><a onClick={()=>g(i)}>{t}</a></li>)}</ul>
 <button className="btn y sm" onClick={()=>g('contact')}>Get a Quote</button><button className="bg" onClick={()=>setO(!o)} aria-label="Menu">☰</button></div></nav>}
function Hero({c,s}){const [i,setI]=useState(0);useEffect(()=>{const t=setInterval(()=>setI(x=>(x+1)%c.slides.length),5500);return()=>clearInterval(t)},[c.slides.length]);
 return <section id="home" className="hero">{c.slides.map((x,k)=><Img key={k} cls={'slide'+(k==i?' on':'')} src={x}/>)}<div className="ov"/>
 <div className="wrap hc"><span className="tag">● {c.tag}</span><h1>{c.t1} <em>{c.hl}</em> {c.t2}</h1><p>{c.text}</p>
 <div className="btns"><button className="btn y" onClick={()=>go('contact')}>{c.btn1}</button><a className="btn d" target="_blank" rel="noreferrer" href={'https://wa.me/'+s.whatsapp.replace(/\D/g,'')}>💬 {c.btn2}</a></div>
 <div className="stats">{c.stats.map(x=><div key={x.l}><b><Num v={x.n}/></b><small>{x.l}</small></div>)}</div></div>
 <div className="dots">{c.slides.map((_,k)=><i key={k} className={k==i?'on':''} onClick={()=>setI(k)}/>)}</div></section>}
const Cards=({c,id,cls,num,after})=><section id={id} className={'sec '+cls}><div className="wrap"><R><H c={c}/></R>
 <div className={'cg g'+c.items.length}>{c.items.map((x,k)=><R key={k} d={k*90} cls="cd">{num&&<small className="nm">0{k+1}</small>}<span className="ic">{x.icon}</span><h4>{x.title}</h4><p>{x.text}</p></R>)}</div>{after}</div></section>;
function About({c}){return <section id="about" className="sec"><div className="wrap two"><R><div className="lbl"><i/>{c.label}</div><h2 className="up">{c.t1}<br/><em>{c.t2}</em></h2><p className="sub">{c.text}</p>
 <div className="g2">{c.cards.map(x=><div className="mini" key={x.title}><b>✔ {x.title}</b><p>{x.text}</p></div>)}</div><button className="btn y" onClick={()=>go('services')}>{c.btn}</button></R>
 <R cls="abi" d={150}><Img src={c.image}/><div className="fl"><small>🏆 {c.floatLabel}</small><p>{c.floatText}</p></div></R></div></section>}
function Services({c,pick}){return <section id="services" className="sec dk"><div className="wrap"><R><H c={c}/></R>
 {c.items.map((s,k)=><R key={k} cls={'panel'+(k%2?' rev':'')}><div className="pimg"><Img src={s.image}/><span className="badge">● {s.badge}</span></div>
 <div><div className="pn"><b>{s.n}</b><h3>{s.title}</h3></div><h4>{s.heading}</h4><p>{s.text}</p><ul>{s.bullets.map(b=><li key={b}>{b}</li>)}</ul><button className="btn y" onClick={()=>pick(s.title)}>{s.btn}</button></div></R>)}</div></section>}
function Ind({c}){const [a,setA]=useState(0),[p,setP]=useState(false);useEffect(()=>{if(p)return;const t=setInterval(()=>setA(x=>(x+1)%c.items.length),5000);return()=>clearInterval(t)},[p,c.items.length]);
 return <section id="industries" className="sec"><div className="wrap"><R><H c={c}/></R><R cls="ind"><div className="il" onMouseEnter={()=>setP(true)} onMouseLeave={()=>setP(false)}>
 {c.items.map((x,k)=><div key={k} className={'ii'+(k==a?' on':'')} onClick={()=>setA(k)}><small>0{k+1}</small><div><h5>{x.title}</h5>{k==a&&<p>{x.text}</p>}</div></div>)}</div>
 <div className="iimg">{c.items.map((x,k)=><Img key={k} cls={k==a?'on':''} src={x.image}/>)}<h3>{c.items[a].title}</h3></div></R></div></section>}
function Proc({c}){const [a,setA]=useState(0),r=useRef([]);useEffect(()=>{const f=()=>{let b=0;r.current.forEach((e,k)=>{if(e&&e.getBoundingClientRect().top<innerHeight*.62)b=k});setA(b)};f();addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[]);
 return <section className="sec dk"><div className="wrap"><R><div className="lbl"><i/>{c.label}</div><h2>{c.t1} <em>{c.t2}</em></h2></R><div className="tl">
 {c.items.map((x,k)=><div key={k} ref={e=>r.current[k]=e} className={'st'+(k<=a?' on':'')+(k==a?' cur':'')}><b>0{k+1}</b><div><h4>{x.title}</h4><p>{x.text}</p></div></div>)}</div></div></section>}
function Contact({c,s,svc}){const E={name:'',company:'',phone:'',email:'',location:'',service:'',details:'',message:''},[f,setF]=useState(E),[st,setSt]=useState('');
 useEffect(()=>{if(svc)setF(x=>({...x,service:svc.v}))},[svc]);const u=k=>e=>setF({...f,[k]:e.target.value});
 const send=async e=>{e.preventDefault();setSt('sending');try{await api('/enquiry',{method:'POST',body:f});setSt('ok');setF(E)}catch(x){setSt('err:'+x.message)}};
 return <section id="contact" className="sec dk"><div className="wrap two"><R><div className="lbl">{c.label}</div><h2 className="up">{c.title}</h2><p className="sub">{c.text}</p>
 <div className="row"><span>☎</span><div><small>Immediate phone inquiries</small><b>{s.phone}</b></div></div>
 <div className="row"><span>✉</span><div><small>Official tenders & quotes</small><b>{s.email}</b></div></div>
 <div className="row"><span>🛡</span><div><small>Statutory compliance</small><b>{c.compliance}</b></div></div>
 <iframe title="map" className="map" loading="lazy" src={'https://maps.google.com/maps?q='+encodeURIComponent(s.mapQuery)+'&output=embed'}/>
 <div className="fast"><small>{c.fastLabel}</small><p>{c.fastText}</p></div></R>
 <R d={120}><form className="form" onSubmit={send}><h3>ENQUIRY FORM</h3>
 <label>Full name *<input required value={f.name} onChange={u('name')} placeholder="Your full name"/></label>
 <label>Company / Organization<input value={f.company} onChange={u('company')} placeholder="Your company or organization"/></label>
 <div className="g2"><label>Phone *<input required value={f.phone} onChange={u('phone')} placeholder="+91 98765 43210"/></label><label>Email *<input required type="email" value={f.email} onChange={u('email')} placeholder="your@email.com"/></label></div>
 <label>Location *<input required value={f.location} onChange={u('location')} placeholder="City / State / Country"/></label>
 <label>Service required *<select required value={f.service} onChange={u('service')}><option value="">Select a service</option>{c.services.map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Required staff / service details<input value={f.details} onChange={u('details')} placeholder="Number of staff, specific requirements..."/></label>
 <label>Message<textarea rows="4" value={f.message} onChange={u('message')} placeholder="Any additional information..."/></label>
 <button className="btn y wide" disabled={st=='sending'}>{st=='sending'?'Sending...':'Send enquiry →'}</button>
 {st=='ok'&&<p className="ok">Thank you! We have received your enquiry and will contact you shortly.</p>}{st.startsWith('err')&&<p className="er">{st.slice(4)}</p>}</form></R></div></section>}
function Cta({c,s}){return <section className="cta"><Img src={c.image} cls="bgi"/><div className="ov2"/><R cls="wrap ct"><h2>{c.t1} <em>{c.t2}</em></h2><p>{c.text}</p>
 <div className="btns"><a className="btn y" target="_blank" rel="noreferrer" href={'https://wa.me/'+s.whatsapp.replace(/\D/g,'')}>{c.btn1}</a><button className="btn o" onClick={()=>go('contact')}>{c.btn2}</button></div></R></section>}
function Foot({c,s,sv}){return <footer><div className="wrap fg"><div><b className="brand">{s.logo&&<img src={s.logo} alt=""/>} {s.brand}</b><p>{c.about}</p><small className="tag">● {c.status}</small></div>
 <div><h5>Core Services</h5>{sv.items.map(x=><a key={x.title} onClick={()=>go('services')}>{x.title}</a>)}</div>
 <div><h5>Quick Links</h5>{L.map(([i,t])=><a key={i} onClick={()=>go(i)}>{i=='contact'?'Contact Us':t}</a>)}</div>
 <div><h5>{c.hoursTitle}</h5><a>📍 {s.address}</a><a>☎ {s.phone}</a><a>✉ {s.email}</a><small className="tag">◷ {c.hours}</small></div></div>
 <div className="wrap fb"><small>© {new Date().getFullYear()} {s.brand}. {c.bottom}</small><small>{c.cert}</small></div></footer>}
export default function Site(){const [c,setC]=useState(null),[svc,setSvc]=useState(null);
 useEffect(()=>{api('/content').then(setC).catch(()=>setC(false))},[]);
 if(c===null)return <div className="ld">Loading…</div>;if(!c)return <div className="ld">Could not reach the server. Please refresh in a minute.</div>;
 const pick=t=>{setSvc({v:t,t:Date.now()});go('contact')};
 return <><Nav s={c.settings}/><Hero c={c.hero} s={c.settings}/><Cards c={c.foundation} id="foundation" cls="dk"/><About c={c.about}/><Services c={c.services} pick={pick}/>
 <Cards c={c.why} id="why" cls="" num/><Ind c={c.industries}/><Proc c={c.process}/>
 <Cards c={c.integrated} id="solutions" cls="ctr dk" after={<R cls="ctr"><p className="line">{c.integrated.line}</p><button className="btn y" onClick={()=>go('contact')}>{c.integrated.btn}</button></R>}/>
 <Contact c={c.contact} s={c.settings} svc={svc}/><Cta c={c.cta} s={c.settings}/><Foot c={c.footer} s={c.settings} sv={c.services}/></>}
