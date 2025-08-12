import { useEffect } from 'react'
export default function useReveal(deps=[]) {
  useEffect(()=>{
    const els = Array.from(document.querySelectorAll('.js-reveal'))
    if(!els.length) return
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-inview')
          obs.unobserve(entry.target)
        }
      })
    },{ root:null, rootMargin:'0px 0px -10% 0px', threshold:0.01 })
    els.forEach(el=> obs.observe(el))
    return ()=> obs.disconnect()
  }, deps)
}