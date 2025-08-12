export function prefetchJson(url){
  try{
    const l=document.createElement('link')
    l.rel='prefetch'
    l.href=url
    l.as='fetch'
    l.crossOrigin='anonymous'
    document.head.appendChild(l)
  }catch(e){}
}