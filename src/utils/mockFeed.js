const SOURCES = ['BBC', 'Reuters', 'Dawn', 'The Verge', 'NYTimes', 'Al Jazeera']
const TOTAL = 60

const DATA = Array.from({ length: TOTAL }).map((_, i) => ({
  id: i + 1,
  title: `Breaking placeholder ${i + 1}`,
  source: SOURCES[i % SOURCES.length],
  time: `${(i % 12) + 1}h ago`,
  excerpt: 'Short description preview goes here to test wrapping.',
  url: `https://example.com/article-${i + 1}`
}))

export function getMockPage(page = 1, pageSize = 12, { failRate = 0.1, delay = 700 } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
  
      if (page > 1 && Math.random() < failRate) {
        reject(new Error('Network error while fetching more articles'))
        return
      }
      const start = (page - 1) * pageSize
      const slice = DATA.slice(start, start + pageSize)
      const hasMore = start + pageSize < DATA.length
      resolve({ items: slice, hasMore })
    }, delay)
  })
}