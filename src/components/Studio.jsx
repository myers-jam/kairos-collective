import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export function Mark() {
  return (
    <svg width="44" height="44" viewBox="-22 -22 44 44" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${15 * i})`}
          d={i % 3 ? 'M0 6V18' : 'M0 3V22'}
          stroke="currentColor"
          strokeWidth="1.6"
        />
      ))}
    </svg>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header
      className="studioNav"
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
    >
      <a href="/" className="wordmark">
        <Mark />
        Kairos
        <br />
        Collective
      </a>
      <nav
        id="links"
        className={open ? 'expanded' : ''}
        onClick={() => setOpen(false)}
      >
        <a href="/#work">Work</a>
        <a href="/#services">Services</a>
        <a href="/weddings">Weddings</a>
        <a href="/#about">About</a>
      </nav>
      <a className="contact" href="#inquire" onClick={() => setOpen(false)}>
        Get in touch <ArrowUpRight size={17} />
      </a>
      <button
        className="menu"
        aria-expanded={open}
        aria-controls="links"
        aria-label="Toggle navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

export function Footer() {
  return (
    <footer>
      <a href="/" className="wordmark">
        <Mark />
        Kairos
        <br />
        Collective
      </a>
      <a href="#home">Back to top ↑</a>
    </footer>
  )
}
