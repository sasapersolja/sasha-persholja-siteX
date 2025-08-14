export const metadata = { title: "Photos" };

const images = [
  { src: "https://sashapersholja.hearnow.com/dynamic/images/sashapersholja5/large.jpg", alt: "Devil's Agency cover art", credit: "Cover art via HearNow" },
  { src: "https://f4.bcbits.com/img/a2613742981_10.jpg", alt: "Sasha Persholja press/cover image", credit: "Image via Bandcamp" },
  { src: "https://f4.bcbits.com/img/a1881991106_10.jpg", alt: "Sasha Persholja press/cover image 2", credit: "Image via Bandcamp" },
];

export default function GalleryPage() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="h2">Photos</h1>
        <p className="lead mt-2">Official cover and press images. For usage, please credit the artist and linked source.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 mt-8">
          {images.map((img) => (
            <figure key={img.src} className="card overflow-hidden">
              <img src={img.src} alt={img.alt} className="w-full h-64 object-cover" loading="lazy" />
              <figcaption className="p-3 text-sm text-gray-600">{img.alt} — <a className="underline" href={img.src} target="_blank" rel="noreferrer">{img.credit}</a></figcaption>
            </figure>
          ))}
        </div>
        <p className="text-sm text-gray-600 mt-6">
          Want to host images on your domain? Drop files into <code>/public/gallery</code> and swap the <code>images</code> array above to local paths.
        </p>
      </div>
    </section>
  );
}