const W=new Intl.NumberFormat("fr-FR"),j=640,q=250,k=52,D=12,B=14,L=206,E="#16a34a",T="#d64545",w="#8a94a6",X={en_preparation:["En préparation","#d9822b"],en_livraison:["En livraison","#2f80ed"],livree:["Livrée",E],annulee:["Annulée",T],refusee:["Refusée",T],expiree:["Expirée",w],prete_a_retirer:["Prête à retirer","#2f80ed"],retiree:["Retirée",E]},S={ventes:{label:"Ventes totales",money:!0},commandes:{label:"Commandes",money:!1},panier:{label:"Panier moyen",money:!0}},Y={jours:30,metric:"ventes",data:null,dataJours:0,at:0},K=`
.msd{color:var(--white);font-size:14px;margin:0 0 16px}
.msd *{box-sizing:border-box}
.msd-head{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin-bottom:12px}
.msd-title{font-size:20px;font-weight:800;letter-spacing:-.01em;margin:0}
.msd-seg{display:inline-flex;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--panel)}
.msd-seg button{border:0;background:transparent;color:var(--white);padding:8px 13px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;border-right:1px solid var(--line)}
.msd-seg button:last-child{border-right:0}
.msd-seg button.on{background:var(--panel-raised);box-shadow:inset 0 -2px 0 var(--gold)}
.msd-card{background:var(--panel);border:1px solid var(--line);border-radius:14px;min-width:0}
.msd-pad{padding:14px}
.msd-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-bottom:1px solid var(--line)}
.msd-tab{border:0;border-right:1px solid var(--line);background:transparent;color:var(--white);text-align:left;padding:13px 14px 12px;font:inherit;cursor:pointer;position:relative;min-width:0}
.msd-tab:last-child{border-right:0}
.msd-tab:hover{background:var(--panel-raised)}
.msd-tab.on{background:var(--panel-raised)}
.msd-tab.on::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:3px;background:var(--gold)}
.msd-tab-lbl{display:block;font-size:12.5px;color:var(--muted);font-weight:600;border-bottom:1px dotted var(--muted);width:max-content;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.msd-tab-val{display:block;font-size:22px;font-weight:800;margin:6px 0 4px;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.msd-chg{display:inline-flex;align-items:center;gap:3px;font-size:12px;font-weight:700;padding:1px 7px;border-radius:99px}
.msd-chg.up{background:rgba(22,163,74,.14);color:${E}}
.msd-chg.down{background:rgba(214,69,69,.14);color:${T}}
.msd-chg.flat{background:rgba(138,148,166,.18);color:var(--muted)}
.msd-chartbox{position:relative;padding:14px 10px 8px}
.msd-svg{width:100%;height:auto;display:block;touch-action:pan-y}
.msd-tip{position:absolute;z-index:3;pointer-events:none;min-width:170px;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:9px 11px;font-size:12px;box-shadow:0 8px 24px rgba(0,0,0,.18);display:none}
.msd-tip b{font-size:13px}
.msd-tip-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:5px}
.msd-key{display:inline-block;width:14px;height:0;border-top:2.5px solid var(--gold);margin-right:6px;vertical-align:middle}
.msd-key.prev{border-top:2px dashed ${w}}
.msd-legend{display:flex;gap:16px;flex-wrap:wrap;padding:0 14px 12px;font-size:12px;color:var(--muted)}
.msd-grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));margin-top:12px}
.msd h3{font-size:14px;margin:0 0 12px;font-weight:800}
.msd-row{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;padding:4px 0}
.msd-nm{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.msd-bar{height:6px;border-radius:4px;background:var(--panel-raised);margin:2px 0 10px;overflow:hidden}
.msd-bar i{display:block;height:100%;border-radius:4px;background:var(--gold)}
.msd-stack{display:flex;height:10px;border-radius:6px;overflow:hidden;background:var(--panel-raised);margin:2px 0 12px}
.msd-stack i{display:block;height:100%}
.msd-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:7px}
.msd-order{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 0;border-top:1px solid var(--line);font-size:13px}
.msd h3 + .msd-order{border-top:0}
.msd-badge{font-size:11px;padding:2px 8px;border-radius:99px;color:#fff;font-weight:700;white-space:nowrap}
.msd-muted{color:var(--muted)}
.msd-loading{padding:28px;text-align:center;color:var(--muted)}
.msd-btn{border:1px solid var(--line);background:var(--panel);color:var(--white);border-radius:8px;padding:7px 12px;font:inherit;font-size:13px;cursor:pointer}
@media(max-width:520px){.msd-tab-val{font-size:17px}.msd-tab{padding:11px 9px 10px}.msd-tab-lbl{font-size:11px}}
`,v=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),d=e=>Number(e)||0,x=e=>W.format(Math.round(d(e))),$=e=>x(e)+" FCFA";function Q(e){const t=d(e);return t>=1e9?(t/1e9).toFixed(1).replace(".",",")+" Md":t>=1e6?(t/1e6).toFixed(1).replace(".",",")+" M":t>=1e4?(t/1e3).toFixed(0)+" k":t>=1e3?(t/1e3).toFixed(1).replace(".",",")+" k":x(t)}function z(e,t){if(e=d(e),t=d(t),t===0&&e===0)return{cls:"flat",txt:"— 0 %"};if(t===0)return{cls:"up",txt:"↗ Nouveau"};const s=(e-t)/t*100;if(Math.abs(s)<.05)return{cls:"flat",txt:"— 0 %"};const r=Math.abs(s).toFixed(0)+" %";return s>0?{cls:"up",txt:"↗ "+r}:{cls:"down",txt:"↘ "+r}}function R(e){return X[e]||[String(e).replace(/_/g," ").replace(/^./,t=>t.toUpperCase()),w]}function Z(e){if(e<=0)return 1;const t=Math.pow(10,Math.floor(Math.log10(e))),s=e/t;return(s<=1?1:s<=2?2:s<=2.5?2.5:s<=5?5:10)*t}function F(e){return new Date(String(e).slice(0,10)+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short"})}function A(e,t){return t?e==="ventes"?d(t.ventes):e==="commandes"?d(t.commandes):d(t.livrees)?d(t.ventes)/d(t.livrees):0:0}function H(e,t){const s=e.length,r=Z(Math.max(...e,...t,0));return{n:s,max:r,x:a=>k+(j-k-D)*(s===1?.5:a/(s-1)),y:a=>L-a/r*(L-B)}}function I(e,t){return e.map((s,r)=>(r?"L":"M")+t.x(r).toFixed(1)+" "+t.y(s).toFixed(1)).join(" ")}function ee(e,t){const s=Array.isArray(e.serie)?e.serie:[],r=Array.isArray(e.serie_prec)?e.serie_prec:[];if(!s.length)return"";const o=s.map(c=>A(t,c)),l=s.map((c,u)=>A(t,r[u])),a=H(o,l);let i="";for(let c=0;c<=4;c+=1){const u=a.max*c/4,n=a.y(u);i+=`<line x1="${k}" x2="${j-D}" y1="${n}" y2="${n}" stroke="var(--line)" ${c===0?"":'stroke-dasharray="0"'}/><text x="${k-8}" y="${n+4}" text-anchor="end" font-size="11" fill="var(--muted)">${Q(u)}</text>`}const m=s.length-1,h=[...new Set([0,Math.round(m/3),Math.round(m*2/3),m])].map(c=>`<text x="${a.x(c)}" y="${q-6}" text-anchor="${c===0?"start":c===m?"end":"middle"}" font-size="11" fill="var(--muted)">${v(F(s[c].jour))}</text>`).join("");return`<svg class="msd-svg" viewBox="0 0 ${j} ${q}" data-n="${a.n}" role="img" aria-label="Courbe de ${v(S[t].label)}">
    ${i}${h}
    <path d="${I(l,a)}" fill="none" stroke="${w}" stroke-width="1.8" stroke-dasharray="5 4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${I(o,a)}" fill="none" stroke="var(--gold)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
    <line class="msd-cross" x1="0" x2="0" y1="${B}" y2="${L}" stroke="${w}" stroke-width="1" style="display:none"/>
    <circle class="msd-dot-cur" r="5" fill="var(--gold)" stroke="var(--panel)" stroke-width="2" style="display:none"/>
    <circle class="msd-dot-prev" r="4" fill="${w}" stroke="var(--panel)" stroke-width="2" style="display:none"/>
  </svg>`}function te(e){const t=d(e.livrees)?d(e.ventes)/d(e.livrees):0,s=d(e.livrees_prec)?d(e.ventes_prec)/d(e.livrees_prec):0;return{ventes:{v:$(e.ventes),d:z(e.ventes,e.ventes_prec),cur:d(e.ventes)},commandes:{v:x(e.commandes),d:z(e.commandes,e.commandes_prec),cur:d(e.commandes)},panier:{v:$(t),d:z(t,s),cur:t}}}function se(e,t,s,r,o){if(!e||!e.length)return'<div class="msd-muted">Aucune donnée sur cette période.</div>';const l=Math.max(...e.map(s),1);return e.map(a=>{const i=o?` <small class="msd-muted">${v(o(a))}</small>`:"",m=Math.max(3,s(a)/l*100);return`<div class="msd-row"><span class="msd-nm">${v(t(a))}${i}</span><b>${r(s(a))}</b></div><div class="msd-bar"><i style="width:${m}%"></i></div>`}).join("")}function ne(e,t){const s=te(e),r=new Date(t.at).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"}),o=Object.keys(S).map(n=>`<button type="button" class="msd-tab ${n===t.metric?"on":""}" data-msd="metric" data-v="${n}"><span class="msd-tab-lbl">${S[n].label}</span><span class="msd-tab-val">${s[n].v}</span><span class="msd-chg ${s[n].d.cls}">${s[n].d.txt}</span></button>`).join(""),l=!(e.serie||[]).some(n=>d(n.ventes)||d(n.commandes)),a=Object.entries(e.statuts||{}).map(([n,p])=>[n,d(p)]).sort((n,p)=>p[1]-n[1]),i=a.reduce((n,p)=>n+p[1],0),m=i?Math.round(d((e.statuts||{}).livree)/i*100):0,y=a.map(([n,p])=>`<i style="width:${p/i*100}%;background:${R(n)[1]}"></i>`).join(""),h=a.map(([n,p])=>{const f=R(n),M=Math.round(p/i*100);return`<div class="msd-row"><span><span class="msd-dot" style="background:${f[1]}"></span>${f[0]}</span><b>${x(p)} <small class="msd-muted">(${M} %)</small></b></div>`}).join(""),c=a.length?`<div class="msd-stack">${y}</div>${h}`:'<div class="msd-muted">Aucune commande sur cette période.</div>',u=(e.dernieres||[]).length?e.dernieres.map(n=>{const p=R(n.statut),f=new Date(n.cree_le).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`<div class="msd-order"><div><b>${v(n.client)}</b><br><small class="msd-muted">#${v(String(n.id).slice(0,6))} · ${f}</small></div><div style="text-align:right"><b>${$(n.montant)}</b><br><span class="msd-badge" style="background:${p[1]}">${p[0]}</span></div></div>`}).join(""):'<div class="msd-muted">Aucune commande pour le moment.</div>';return`
<div class="msd-head">
  <h2 class="msd-title">Analyses</h2>
  <div class="msd-seg" role="group" aria-label="Période">
    ${[7,30,90].map(n=>`<button type="button" class="${n===t.jours?"on":""}" data-msd="jours" data-v="${n}">${n} jours</button>`).join("")}
  </div>
</div>
<div class="msd-card">
  <div class="msd-tabs">${o}</div>
  <div class="msd-chartbox">
    ${l?'<div class="msd-loading" style="padding:10px 0 0">Pas encore de vente sur cette période.</div>':""}
    ${ee(e,t.metric)}
    <div class="msd-tip" role="status"></div>
  </div>
  <div class="msd-legend">
    <span><span class="msd-key"></span>${t.jours} derniers jours</span>
    <span><span class="msd-key prev"></span>Période précédente</span>
    <span style="margin-left:auto">Mis à jour à ${r} · <button type="button" class="msd-btn" data-msd="refresh" style="padding:2px 8px">↻</button></span>
  </div>
</div>
<div class="msd-grid">
  <div class="msd-card msd-pad"><h3>Commandes par statut · ${m} % livrées</h3>${c}</div>
  <div class="msd-card msd-pad"><h3>Meilleurs produits</h3>${se(e.top_produits,n=>n.nom,n=>d(n.ca),$,n=>x(n.qte)+" vendu(s)")}</div>
  <div class="msd-card msd-pad"><h3>Dernières commandes</h3>${u}</div>
  <div class="msd-card msd-pad"><h3>Ma boutique</h3>
    <div class="msd-row"><span>Clients (${t.jours} jours)</span><b>${x(e.clients)}</b></div>
    <div class="msd-row"><span>Produits actifs</span><b>${x(e.produits_actifs)}</b></div>
    <div class="msd-row"><span>Produits en offre</span><b>${x(e.produits_en_offre)}</b></div>
    <div class="msd-row"><span>Depuis le début</span><b>${$(e.ventes_total)}</b></div>
    <div class="msd-row"><span>Livraisons réussies</span><b>${x(e.livrees_total)}</b></div>
  </div>
</div>`}function re(e,t,s){const r=e.querySelector(".msd-svg"),o=e.querySelector(".msd-tip"),l=e.querySelector(".msd-chartbox");if(!r||!o||!l)return;const a=Array.isArray(t.serie)?t.serie:[],i=Array.isArray(t.serie_prec)?t.serie_prec:[],m=a.length;if(!m)return;const y=a.map(b=>A(s,b)),h=a.map((b,_)=>A(s,i[_])),c=H(y,h),u=r.querySelector(".msd-cross"),n=r.querySelector(".msd-dot-cur"),p=r.querySelector(".msd-dot-prev"),f=b=>S[s].money?$(b):x(b),M=b=>{const _=r.getBoundingClientRect(),O=(b.clientX-_.left)/_.width*j,g=Math.max(0,Math.min(m-1,Math.round((O-k)/(j-k-D)*(m-1)))),C=c.x(g);u.setAttribute("x1",C),u.setAttribute("x2",C),u.style.display="",n.setAttribute("cx",C),n.setAttribute("cy",c.y(y[g])),n.style.display="",p.setAttribute("cx",C),p.setAttribute("cy",c.y(h[g])),p.style.display="";const G=i[g]?F(i[g].jour):"";o.innerHTML=`<b>${v(F(a[g].jour))}</b>
      <div class="msd-tip-row"><span><span class="msd-key"></span>Ce jour</span><b>${f(y[g])}</b></div>
      <div class="msd-tip-row"><span class="msd-muted"><span class="msd-key prev"></span>${v(G)}</span><span>${f(h[g])}</span></div>`,o.style.display="block";const P=l.getBoundingClientRect(),J=b.clientX-P.left,U=o.offsetWidth,V=Math.min(Math.max(8,J+14),P.width-U-8);o.style.left=`${V}px`,o.style.top="10px"},N=()=>{u.style.display="none",n.style.display="none",p.style.display="none",o.style.display="none"};r.addEventListener("pointermove",M),r.addEventListener("pointerdown",M),r.addEventListener("pointerleave",N)}function ae(e,t){if(!document.getElementById("msd-style")){const l=document.createElement("style");l.id="msd-style",l.textContent=K,document.head.appendChild(l)}t.classList.add("msd");const s=Y,r=()=>{!t.isConnected||!s.data||(t.innerHTML=ne(s.data,s),re(t,s.data,s.metric))},o=async l=>{const a=s.data&&s.dataJours===s.jours;if(a&&!l&&Date.now()-s.at<6e4)return r();a?r():t.innerHTML='<div class="msd-loading">Chargement des chiffres…</div>';try{const{data:i,error:m}=await e.rpc("vendeur_dashboard",{p_jours:s.jours});if(m)throw m;s.data=i,s.dataJours=s.jours,s.at=Date.now(),r()}catch(i){if(!t.isConnected)return;t.innerHTML=`<div class="msd-card msd-pad"><b>Impossible de charger les chiffres.</b><div class="msd-muted" style="margin:6px 0">${v(i&&i.message?i.message:i)}</div><button type="button" class="msd-btn" data-msd="refresh">Réessayer</button></div>`}};t.addEventListener("click",l=>{const a=l.target.closest("[data-msd]");if(!a)return;const i=a.dataset.msd;i==="jours"?(s.jours=Number(a.dataset.v),o(!0)):i==="metric"?(s.metric=a.dataset.v,r()):i==="refresh"&&o(!0)}),o(!1)}function ie(e){if(!e||window.__msdInit)return;window.__msdInit=!0;let t=null;const s=()=>{const r=document.getElementById("seller-dashboard-root");r&&!r.dataset.msdReady&&(r.dataset.msdReady="1",ae(e,r))};new MutationObserver(()=>{clearTimeout(t),t=setTimeout(s,150)}).observe(document.body,{childList:!0,subtree:!0}),s()}export{ie as initSellerDashboard};
