'use strict';
const EF='https://maps.effis.emergency.copernicus.eu/effis',GF='https://ows.globalfloods.eu/glofas-ows/ows.py';
const SETS=[[1,EF,'mf010.fwi',true],[2,EF,'modis.ba.week'],[3,GF,'FloodHazard100y']];
let chosen=null;
const APP={name:'PERICOL',mount(main){
 const status=el('p',{role:'status',textContent:c(7)}),legend=el('figure',{hidden:true}),bar=el('div',{className:'row'});
 function draw(i){chosen=i;layer?.clearLayers();legend.replaceChildren();legend.hidden=true;
  if(i==null){status.textContent=c(7);return}
  const [key,url,name,dated]=SETS[i];if(!map){status.textContent=t(6);return}
  const o={layers:name,format:'image/png',transparent:true,version:'1.1.1',opacity:.65,attribution:'Copernicus Emergency Management Service'};
  if(dated)o.time=new Date(Date.now()-864e5).toISOString().slice(0,10);
  let ok=0;const w=L.tileLayer.wms(url,o);w.on('tileload',()=>{ok++;status.textContent=t(key)});w.on('tileerror',()=>{if(!ok)status.textContent=t(6)});w.addTo(layer);
  if(map.getZoom()>8)map.setZoom(7);status.textContent=t(key);
  const img=el('img',{alt:t(7),src:`${url}?service=WMS&version=1.1.1&request=GetLegendGraphic&format=image%2Fpng&layer=${name}`,onload(){legend.hidden=false}});
  legend.append(el('figcaption',{textContent:t(7)}),img);}
 SETS.forEach((s,i)=>bar.append(button(t(s[0]),()=>draw(i))));bar.append(button(t(8),()=>draw(null)));
 redraw=(la,lo)=>{map?.setView([la,lo],7)};
 main.append(el('p',{className:'alert',textContent:t(4)+' '+t(5)}),bar,status,legend,places(status,(a,b)=>{redraw(a,b);status.textContent=chosen==null?c(7):t(SETS[chosen][0])}),
  el('div',{className:'row'},link('↗ EFFIS','https://forest-fire.emergency.copernicus.eu/'),link('↗ GloFAS','https://global-flood.emergency.copernicus.eu/'),link('↗ fiipregatit.ro','https://fiipregatit.ro/')),
  el('p',{className:'small',textContent:`${c(3)}: Copernicus Emergency Management Service.`}));
 draw(chosen);
}};
start();
