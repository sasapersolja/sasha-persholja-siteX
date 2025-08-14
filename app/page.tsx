import { SocialIcons } from "@/components/SocialIcons";
import { TourList } from "@/components/TourList";

export default function HomePage() {
  return (
    <>
      <section className="section pt-0">
        <div className="relative h-[48vh] min-h-[360px] w-full overflow-hidden">
          <img
            src="https://sashapersholja.hearnow.com/dynamic/images/sashapersholja5/large.jpg"
            alt="Devil's Agency cover art background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="container relative h-full flex items-end pb-10">
            <div className="text-white max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">Sasha Persholja</h1>
              <p className="mt-3 text-lg md:text-xl text-white/90">
                Funk, blues, and alt-electronica from Slovenia — original songs and collaborations.
              </p>
              <div className="mt-4"><SocialIcons /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="card p-0 overflow-hidden">
            <iframe
              className="w-full"
              style={{height: 380}}
              src="https://open.spotify.com/embed/artist/4QYxABWNLOKG9poHbP6Qlj"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Sasha Persholja on Spotify"
            />
          </div>
          <div>
            <h2 className="h2">Latest releases</h2>
            <p className="text-gray-700 mt-2">Stream on Spotify, Apple Music, YouTube Music, and Bandcamp.</p>
            <div className="mt-4 flex gap-3 flex-wrap">
              <a className="btn-outline" href="https://sashapersholja.hearnow.com/" target="_blank" rel="noreferrer">Devil&apos;s Agency</a>
              <a className="btn-outline" href="https://sashapersholja.bandcamp.com/" target="_blank" rel="noreferrer">Bandcamp</a>
              <a className="btn-outline" href="https://music.apple.com/us/artist/sasha-persholja/982227457" target="_blank" rel="noreferrer">Apple Music</a>
              <a className="btn-outline" href="https://music.youtube.com/channel/UCaZ0trAMA_qNiHFr0a8uIkQ" target="_blank" rel="noreferrer">YouTube Music</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="h2 text-center">Upcoming shows</h2>
          <div className="mt-8">
            <TourList />
          </div>
          <div className="text-center mt-6">
            <a href="/tour" className="btn-outline">See all dates</a>
          </div>
        </div>
      </section>
    </>
  );
}