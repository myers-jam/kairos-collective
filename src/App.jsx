import { useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
  Plus,
} from 'lucide-react'
import { Header, Footer } from './components/Studio'
import InquirySection from './components/InquirySection'
import stage from './assets/DM2.JPEG'
import dance from './assets/wedding2.jpeg'
import band from './assets/BandPort.jpeg'
import bride from './assets/FaithBride.jpeg'
import interview from './assets/Alice.jpeg'
import canyon from './assets/portfolio-canyon.jpg'
import portrait from './assets/jonathan.webp'
import reel from './assets/websiteVideo.mp4'

const work = [
  [
    stage,
    'Live music',
    'A guitarist and vocalist under blue and magenta stage lights',
  ],
  [dance, 'Wedding days', 'An embrace on the dance floor'],
  [band, 'Artist portraits', 'Four musicians against a deep teal backdrop'],
  [interview, 'Interviews', 'A woman speaking beside a stained glass window'],
  [bride, 'Bridal portraits', 'A bride holding a bouquet in a barn doorway'],
  [canyon, 'West Texas', 'Sunlight falling across the canyon rim'],
]
const packages = [
  [
    'Spotlight',
    '$350',
    '1 video + 5 photos',
    'Up to 1 hour. One 20–30 second video focused on a single product or service.',
  ],
  [
    'Signature',
    '$750',
    '3 videos + 12 photos',
    'Up to 2 hours. One 30–45 second feature and two 10–15 second clips.',
  ],
  [
    'Collection',
    '$1,100',
    '4 videos + 20 photos',
    'Up to 3 hours. One 30–45 second feature and three 10–15 second clips.',
  ],
]

export default function App() {
  const [slide, setSlide] = useState(0)
  const [media, setMedia] = useState(null)
  const dialog = useRef(null)
  const project = useRef(null)
  function show(item) {
    setMedia(item)
    dialog.current.showModal()
  }
  function inquire(type) {
    project.current.value = type
  }
  return (
    <>
      <Header />
      <main>
        <section className="cover" id="home">
          <img
            className="backdrop"
            key={slide}
            src={work[slide][0]}
            alt={work[slide][2]}
            fetchPriority="high"
          />
          <div className="heroCopy">
            <p className="tag">
              Photo &amp; Film <span /> Lubbock, TX
            </p>
            <h1>
              Kairos
              <br />
              <em>Collective</em>
            </h1>
            <button className="watch" onClick={() => show('reel')}>
              <span>
                <Play size={16} fill="currentColor" />
              </span>
              Watch showreel <small>00:42</small>
            </button>
          </div>
          <div className="rail">
            <a href="#work">
              <ArrowDown size={18} />
              Explore work
            </a>
            <div className="pager">
              <span aria-live="polite">
                0{slide + 1} <i /> 03
              </span>
              <button
                aria-label="Previous image"
                onClick={() => setSlide((slide + 2) % 3)}
              >
                <ArrowLeft />
              </button>
              <button
                aria-label="Next image"
                onClick={() => setSlide((slide + 1) % 3)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </section>
        <section className="blockArea" id="work">
          <p className="tag">Portfolio</p>
          <h2>
            Selected <em>work</em>
          </h2>
          <div className="gallery">
            {work.map(([src, title, alt], index) => (
              <button key={title} onClick={() => show(index)}>
                <div>
                  <img loading="lazy" src={src} alt={alt} />
                </div>
                <span>
                  {title}
                  <ArrowUpRight />
                </span>
              </button>
            ))}
          </div>
        </section>
        <dialog
          aria-label="Portfolio viewer"
          ref={dialog}
          onClose={() => setMedia(null)}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close()
          }}
        >
          <button
            className="closeMedia"
            aria-label="Close viewer"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
          {media === 'reel' ? (
            <video
              src={reel}
              controls
              playsInline
              autoPlay
              aria-label="Kairos Collective showreel"
            />
          ) : (
            media !== null && (
              <figure>
                <img src={work[media][0]} alt={work[media][2]} />
                <figcaption>{work[media][1]}</figcaption>
              </figure>
            )
          )}
        </dialog>
        <section id="services" className="blockArea darkArea">
          <p className="tag">Services</p>
          <h2>
            For your <em>business</em>
          </h2>
          <p className="intro">
            One visit, a set of edited photos and vertical videos ready to post.
            We’ll plan the shots together, from the first pour of the morning to
            the handoff across the counter.
          </p>
          {packages.map(([name, price, count, description]) => (
            <details key={name}>
              <summary>
                <strong>{name}</strong>
                <span>{count}</span>
                {price}
                <Plus />
              </summary>
              <p>{description}</p>
              <a
                href="#inquire"
                onClick={() => inquire('Brand / Commercial — ' + name)}
              >
                Ask about {name} <ArrowUpRight />
              </a>
            </details>
          ))}
          <details>
            <summary>
              Delivery &amp; usage <Plus />
            </summary>
            <p>
              Each session covers one location. You provide the products and
              people. You’ll get vertical MP4s with color grading, music and
              sound editing, plus edited JPEGs. Expect first edits within 10
              business days and final files within 5 business days of one
              combined round of feedback.
            </p>
            <p>
              Prices are before applicable tax and include organic social use.
              Paid ads, reshoots, raw footage and posting aren’t included.
            </p>
          </details>
          <div className="other">
            <a href="/weddings">
              Wedding films <ArrowUpRight />
            </a>
            <a href="#inquire" onClick={() => inquire('Portraits')}>
              Portraits &amp; couples <ArrowUpRight />
            </a>
            <a href="#inquire" onClick={() => inquire('Concert / Event')}>
              Concerts &amp; events <ArrowUpRight />
            </a>
          </div>
        </section>
        <section id="about" className="blockArea aboutStudio">
          <img
            src={portrait}
            alt="Jonathan Myers, photographer and filmmaker at Kairos Collective"
            width="1792"
            height="1792"
            loading="lazy"
          />
          <div>
            <p className="tag">Behind the camera</p>
            <h2>
              I’m <em>Jonathan.</em>
            </h2>
            <p>
              I’m a photographer and filmmaker based in Lubbock, Texas. I
              started Kairos Collective to capture the moments you might miss
              when you’re in the middle of them.
            </p>
            <p>
              Before a shoot, I’ll ask who’s going to see the photos or film and
              what you’d love them to remember. That’s how we’ll decide where to
              put the camera.
            </p>
          </div>
        </section>
        <InquirySection projectRef={project} />
      </main>
      <Footer />
    </>
  )
}
