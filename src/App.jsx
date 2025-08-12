import { Routes, Route, NavLink } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Customize from './pages/Customize'
import Category from './pages/Category'
import Search from './pages/Search'
import Source from './pages/Sources'
import CommandPalette from './components/CommandPalette'
import ScrollTopFab from './components/ScrollTopFab'

export default function App() {
  return (
    <div className="app" data-theme="system">
      <a className="skip-link" href="#main">Skip to content</a>
      <header><Navbar /></header>
      <main id="main" role="main" aria-live="polite">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/customize" element={<Customize />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/search" element={<Search />} />
          <Route path="/source/:slug" element={<Source />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} NovaNews</p>
      </footer>
      <CommandPalette />
      <ScrollTopFab />
    </div>
  )
}

function NotFound(){
  return (
    <section className="container pad">
      <h1>Page not found</h1>
      <p>Try the <NavLink to="/">home page</NavLink>.</p>
    </section>
  )
}