const B=import.meta.env.VITE_API_URL||'http://localhost:8000';
export const tok=()=>localStorage.getItem('t');
export async function api(p,o={}){
 const fd=o.body instanceof FormData;
 const h={...(o.body&&!fd?{'Content-Type':'application/json'}:{}),...(tok()?{Authorization:'Bearer '+tok()}:{})};
 const r=await fetch(B+'/api'+p,{...o,headers:h,body:fd?o.body:o.body&&JSON.stringify(o.body)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'Request failed');return j;}
