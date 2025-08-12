import { fromNow } from './time'

function includesAny(hay, needles){ const s=(hay||'').toLowerCase(); return needles.some(n=>s.includes(n.toLowerCase())) }
function parseCsv(str){ return (str||'').split(',').map(s=>s.trim()).filter(Boolean) }

export async function fetchPage(page, profile, opts={}){
  const res = await fetch(`/data/news-${page}.json`, { cache:'no-store' })
  if (res.status === 404) return { items: [], hasMore: false }
  if (!res.ok) throw new Error(`Failed to load news-${page}.json`)
  const json = await res.json()
  let items = json.items || []

  if (opts.category) items = items.filter(it=> it.topics?.some(t=> t.toLowerCase()===opts.category))
  if (opts.source) items = items.filter(it=> (it.source||'').toLowerCase().replace(/\s+/g,'-').replace(/\./g,'') === opts.source)

  if (profile?.topics?.length) items = items.filter(it=> it.topics?.some(t=> profile.topics.includes(t)))
  if (profile?.sources?.length) items = items.filter(it=> profile.sources.includes(it.source.toLowerCase()) || profile.sources.includes(it.source))

  const kws = parseCsv(profile?.keywords); if (kws.length) items = items.filter(it=> includesAny(it.title+' '+it.description, kws))
  const mute = parseCsv(profile?.mute); if (mute.length) items = items.filter(it=> !includesAny(it.title+' '+it.description, mute))
  if (opts.query){ const q=(opts.query||'').toLowerCase(); items = items.filter(it=> (it.title+' '+it.description).toLowerCase().includes(q)) }

  const mapped = items.map(it=>{
    const imgId=(it.id%100)+10
    return {
      id: it.id,
      title: it.title,
      source: it.source,
      time: fromNow(it.publishedAt),
      excerpt: it.description,
      url: it.url,
      ts: Date.parse(it.publishedAt)||0,
      image: it.image || `https://picsum.photos/id/${imgId}/640/400`
    }
  })

  return { items: mapped, hasMore: !!json.hasMore }
}