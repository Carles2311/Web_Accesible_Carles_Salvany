import './NavBar.css';

export default function NavBar() {
  return (
    <>
      {/* Skip link para teclado y lectores */}
      <a href="/podcast" class="skip-link">
        Saltar al contenido principal
      </a>

      <nav aria-label="Navegación principal">
        <div className="nav-container">
          <p className="logo">The CharlieCast</p>

          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/podcast">Podcast</a>
            </li>
          </ul>
        </div>

      </nav>
    </>
  );
}