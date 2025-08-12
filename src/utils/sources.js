export const slugifySource = (s='') => s.toLowerCase().replace(/\./g,'').replace(/\s+/g,'-')
export const findSourceBySlug = (slug='') => slug.replace(/-/g,' ')