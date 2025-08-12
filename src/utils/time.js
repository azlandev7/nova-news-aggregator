export function fromNow(iso){
  const d=new Date(iso)
  const diff=Date.now()-d.getTime()
  if(diff<60000) return 'Just now'
  const h=Math.floor(diff/3600000)
  if(h<24) return `${h}h ago`
  const dys=Math.floor(h/24)
  return `${dys}d ago`
}