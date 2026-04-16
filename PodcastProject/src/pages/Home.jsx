import './Home.css';

export default function Home() {
  return (
    <main className="home-container">
      <section aria-labelledby="trailer-title">
        <h1 id="trailer-title">Mira el nuevo trailer</h1>

        <video
          width="600"
          controls
          aria-label="Trailer del personaje Charlie Vesper"
        >
          <source src="/videos/Crowley.mp4" type="video/mp4" />
          Tu navegador no soporta video.
        </video>
      </section>

      <section aria-labelledby="charlie-title">
        <h2 id="charlie-title">Quién es Charlie Vesper</h2>

        <div className="container">
          <p>
            Charlie Vesper es un guitarrista local de Barcelona conocido por
            tocar en el famoso museo del Rock Guitar Legends Hall todos los
            domingos.
          </p>

          <img
            src="/images/charlie-vesper.jpg"
            alt="Charlie Vesper tocando guitarra en Guitar Legends Hall en Barcelona"
            className="imagenCharlie"
          />
        </div>
      </section>
    </main>
  );
}