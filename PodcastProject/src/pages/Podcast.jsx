import './Home.css'
export default function About() {
  return (
    <div>
      <h1>Capítulo 1: Los fonocaptores EMG</h1>
      <p>En este primer capitulo Charlie nos hablará de los fonocaptores de guitarra de EMG</p>
      <audio controls>
        <source src="/audio/cap1.mp3" type="audio/mp3" />
        Tu navegador no soporta audio.
      </audio>
      <section aria-labelledby="transcripcion-audio">
        <h2 id="transcripcion-audio">Transcripción</h2>
        <p class="transcripcion">
          Muy buenas a todos! Bienvenidos al episodio de podcast de hoy, el primero de esta serie. Y en el capítulo de hoy vamos a leer la 
          parte de atrás de una caja de fonocaptores de guitarra eléctrica, por que me aburro. Yo soy Charlie Vesper y bienvenidos al Charlie Podcast, o mejor dicho, el CharlieCast. 
        </p>
        <p class="transcripcion">
          [suena la intro del Hormiguero]
        </p>
      </section>  
    </div>
  );
}
  