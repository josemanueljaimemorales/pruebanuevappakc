/* Botones al documento de reglas según el nivel que se edita (Manu, 18-dic-2026).
   Varonil: 3 a 6 → Programa USAG; 7 y 8 → los dos; 9, 10 y FIG → Código FIG.
   Femenil: niveles USAG (N6 a N10) → reglas USAG; Junior y FIG → Código FIG.
   Se configura en la etiqueta: <script src="docs-reglas.js" data-rama="gav|gaf" data-fig="…" data-usag="…">.
   El documento se abre encima del editor con «← Volver a la edición» (en Android, en otra pestaña:
   su navegador no muestra PDF dentro de la página). No toca el cálculo ni los datos del editor. */
(function(){
  const sc=document.currentScript||{dataset:{}};
  const cfg={rama:sc.dataset.rama||'gav',fig:sc.dataset.fig||'',usag:sc.dataset.usag||''};
  const FIG={k:'fig',t:'C\u00f3digo FIG',i:'\ud83d\udcd5'}, USAG={k:'usag',t:cfg.rama==='gaf'?'Reglas USAG':'Programa USAG',i:'\ud83d\udcd8'};
  function docsDe(v){
    v=String(v||'').toUpperCase().replace(/\s+/g,'');
    if(cfg.rama==='gaf')return(v==='JR'||v==='FIG')?[FIG]:/^N?\d+$/.test(v)?[USAG]:[];
    if(v==='FIG'||v==='NFIG')return[FIG];
    const n=+(v.match(/\d+/)||[0])[0];
    if(n>=9)return[FIG]; if(n===7||n===8)return[USAG,FIG]; if(n>=3&&n<=6)return[USAG]; return[];
  }
  const css=`.dr-fila{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 10px}
.dr-btn{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:10px;border:1px solid #c9ced8;background:#fff;color:#1d2433;font:600 14px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer}
.dr-btn:hover{background:#f2f4f8}
.dr-capa{position:fixed;inset:0;z-index:2147483000;background:#fff;display:flex;flex-direction:column}
.dr-barra{display:flex;align-items:center;gap:10px;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top));background:#1d2433;color:#fff;font:600 15px/1.2 system-ui,-apple-system,sans-serif}
.dr-barra b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dr-volver,.dr-aparte{border:0;border-radius:9px;padding:9px 13px;font:700 14px/1 system-ui,-apple-system,sans-serif;cursor:pointer;text-decoration:none;white-space:nowrap}
.dr-volver{background:#ffcb0b;color:#111}.dr-aparte{background:rgba(255,255,255,.15);color:#fff}
.dr-capa iframe{flex:1;width:100%;border:0;background:#525659}
@media print{.dr-fila,.dr-capa{display:none!important}}`;
  const st=document.createElement('style');st.textContent=css;(document.head||document.documentElement).appendChild(st);
  const android=/Android/i.test(navigator.userAgent);
  function abrir(d){
    const url=cfg[d.k]; if(!url)return;
    if(android){window.open(url,'_blank','noopener');return;}
    cerrar();
    const capa=document.createElement('div');capa.className='dr-capa';capa.setAttribute('role','dialog');capa.setAttribute('aria-label',d.t);
    const barra=document.createElement('div');barra.className='dr-barra';
    const volver=document.createElement('button');volver.type='button';volver.className='dr-volver';volver.textContent='\u2190 Volver a la edici\u00f3n';
    volver.onclick=cerrar;
    const tit=document.createElement('b');tit.textContent=d.i+' '+d.t;
    const aparte=document.createElement('a');aparte.className='dr-aparte';aparte.href=url;aparte.target='_blank';aparte.rel='noopener';aparte.textContent='Abrir aparte';
    barra.append(volver,tit,aparte);
    const fr=document.createElement('iframe');fr.src=url;fr.title=d.t;
    capa.append(barra,fr);document.body.appendChild(capa);
    document.documentElement.style.overflow='hidden';
    history.pushState({drDoc:1},'');
  }
  function cerrar(desdeAtras){
    const c=document.querySelector('.dr-capa'); if(!c)return;
    c.remove(); document.documentElement.style.overflow='';
    if(desdeAtras!==true&&history.state&&history.state.drDoc)history.back();
  }
  // El bot\u00f3n \u00abatr\u00e1s\u00bb del celular tambi\u00e9n regresa a la edici\u00f3n.
  window.addEventListener('popstate',()=>cerrar(true));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')cerrar();});
  function pintar(){
    document.querySelectorAll('.head select[aria-label="Nivel"]').forEach(sel=>{
      const head=sel.closest('.head'); if(!head)return;
      const docs=docsDe(sel.value).filter(d=>cfg[d.k]);
      const clave=docs.map(d=>d.k).join(',');
      let fila=head.nextElementSibling&&head.nextElementSibling.classList.contains('dr-fila')?head.nextElementSibling:null;
      if(fila&&fila.dataset.k===clave)return;
      if(!docs.length){if(fila)fila.remove();return;}
      if(!fila){fila=document.createElement('div');fila.className='dr-fila';head.after(fila);}
      fila.dataset.k=clave;fila.textContent='';
      docs.forEach(d=>{const b=document.createElement('button');b.type='button';b.className='dr-btn';
        b.textContent=d.i+' '+d.t;b.title='Abrir '+d.t+' y volver a la edici\u00f3n';b.onclick=()=>abrir(d);fila.appendChild(b);});
    });
  }
  let pend=false;
  const obs=new MutationObserver(()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;pintar();});});
  function iniciar(){obs.observe(document.body,{childList:true,subtree:true});document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('.head select[aria-label="Nivel"]'))setTimeout(pintar,0);},true);pintar();}
  if(document.body)iniciar();else document.addEventListener('DOMContentLoaded',iniciar);
  window.DOCS_REGLAS={docsDe,abrir,cerrar};
})();
