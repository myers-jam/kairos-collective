import weddingImg from '../assets/featured-wedding.jpg'
import heroImg from '../assets/watkins.jpeg'
import PricingSection from '../components/PricingSection.jsx'
import TMphoto from '../assets/TM.jpeg'
// import weddingVideo from '../assets/weddingVideo.mp4'
import watkinsVideo from '../assets/watkinsVideo.mp4'
import BWedding from '../assets/BWedding.jpeg'
import InquirySection from '../components/InquirySection.tsx'

import { Header, Footer } from '../components/Studio'

function Weddings() {
  return (
    <div className="weddingPage">
      <Header />
      <main>
        <section className="cover" id="home">
          <img
            className="backdrop"
            src={heroImg}
            alt="Newlyweds sharing a quiet moment"
          />
          <div className="heroCopy">
            <p className="tag">
              Kairos Collective <span /> Texas
            </p>
            <h1>
              Wedding
              <br />
              <em>films</em>
            </h1>
            <a className="contact" href="#inquire">
              Check your date ↗
            </a>
          </div>
          <div className="rail">
            <a href="#films">↓ Watch films</a>
            <a href="#pricing">View collections ↓</a>
          </div>
        </section>
        <section id="films" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
                Featured Films
              </p>

              <h2 className="mt-5 font-serif text-4xl tracking-[-0.05em] sm:text-5xl">
                Wedding films
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-neutral-600">
                Watch a full highlight film or a short teaser.
              </p>
            </div>

            <div className="mt-16 space-y-20">
              {/* FILM 1 */}
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                      Kairos Collective Original
                    </p>

                    <h3 className="mt-2 font-serif text-3xl">
                      Wedding Highlight Film
                    </h3>
                  </div>
                </div>

                <div className="overflow-hidden  bg-neutral-950 shadow-[0_30px_100px_rgba(0,0,0,0.18)]">
                  <div className="aspect-video w-full">
                    <iframe
                      src="https://www.youtube.com/embed/entt_YYHcUM"
                      title="Kairos Collective Wedding Highlight Film"
                      className="h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* FILM 2 */}
              <div>
                <div className="mb-5 flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                      Collaborative Project
                    </p>

                    <h3 className="mt-2 font-serif text-3xl">
                      Collaborative Wedding Teaser Film
                    </h3>
                  </div>

                  <div className="rounded-full border border-neutral-200 px-4 py-2 text-xs text-neutral-600">
                    Shot in collaboration with Comanchería Productions • Edited
                    by Comanchería Productions
                  </div>
                </div>

                <div className="overflow-hidden  shadow-[0_30px_100px_rgba(0,0,0,0.18)]">
                  <video
                    className="aspect-video w-full object-cover"
                    src={watkinsVideo}
                    controls
                    poster={heroImg}
                    playsInline
                    preload="none"
                  />
                </div>
              </div>
            </div>

            <p className="mt-10 text-center text-xs text-neutral-500">
              Preview films are optimized for seamless web playback.
            </p>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
                The Experience
              </p>
              <h2 className="mt-5 font-serif text-4xl tracking-[-0.05em]">
                A calm presence throughout the day.
              </h2>
            </div>

            <div className="space-y-8 text-lg text-neutral-700">
              <p>
                Most couples are not used to being in front of a camera all day,
                and they should not have to be. The approach stays simple and
                unobtrusive so you can stay present with the people around you.
              </p>
              <p>
                Some moments need guidance. Most just need space to happen
                naturally.
              </p>
            </div>
          </div>
        </section>
        {/* PRICING */}
        <PricingSection />

        {/* GALLERY */}
        <section className="px-6 py-24 lg:px-10 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
                Gallery
              </p>
              <h2 className="mt-5 font-serif text-4xl tracking-[-0.05em] sm:text-5xl">
                Moments from past weddings
              </h2>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[weddingImg, TMphoto, BWedding].map((img, i) => (
                <div key={i} className="overflow-hidden ">
                  <img
                    src={img}
                    alt="Wedding"
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <InquirySection />
      </main>
      <Footer />
    </div>
  )
}

export default Weddings
