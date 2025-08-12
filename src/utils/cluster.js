function startOfDay(d){ const x=new Date(d); x.setHours(0,0,0,0); return x }
function isSameDay(a,b){ return startOfDay(a).getTime()===startOfDay(b).getTime() }
function daysAgo(d){ const ms=startOfDay(Date.now())-startOfDay(d).getTime(); return Math.floor(ms/86400000) }
export function clusterItems(items){
  const now=new Date()
  const out=[]
  const buckets=[
    { key:'last-hour', label:'Last hour', test:i=> Date.now()-i.ts<3600000 },
    { key:'today', label:'Today', test:i=> isSameDay(i.ts, now) && Date.now()-i.ts>=3600000 },
    { key:'yesterday', label:'Yesterday', test:i=> daysAgo(i.ts)===1 },
    { key:'this-week', label:'This week', test:i=> { const d=daysAgo(i.ts); return d>1 && d<7 } },
    { key:'earlier', label:'Earlier', test:i=> daysAgo(i.ts)>=7 }
  ]
  buckets.forEach(b=>{ const group=items.filter(b.test); if(group.length) out.push({key:b.key,label:b.label,items:group}) })
  return out
}