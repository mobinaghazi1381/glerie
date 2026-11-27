export default function Header() {
  return (
    <>
<header className="top">
  <a className="logo" href="#">GALERIE</a>
  <div className="rule"></div>
  <button className="lang" id="lang" type="button" aria-label="Language">FA</button>
  <button className="burger" id="burger" aria-label="Menu" aria-expanded="false"></button>
</header>
<nav className="menu" id="menu">
  <a href="#story"><small>01</small>Collection</a>
  <a href="#exhibition"><small>02</small>Exhibitions</a>
  <a href="#about"><small>03</small>About</a>
  <a href="#contact"><small>04</small>Contact</a>
</nav>
    </>
  );
}
