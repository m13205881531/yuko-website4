const featuredDrinks = [
  {
    name: 'Rjavi sladkor z mlekom in tapioko',
    description:
      'Klasičen bubble tea z bogatim okusom rjavega sladkorja in mehkimi biseri tapioke.',
    tag: 'Najbolj prodajano',
  },
  {
    name: 'Matcha latte 700 ml',
    description: 'Nežen, kremast napitek z izrazitim okusom matche.',
    tag: 'Matcha',
  },
  {
    name: 'Taro latte 700 ml',
    description: 'Svilnata tekstura in rahlo sladek okus tara za posebno izkušnjo.',
    tag: 'Posebna pijača',
  },
  {
    name: 'Jagodni zeleni čaj 700 ml',
    description: 'Osvežilna kombinacija zelenega čaja in sladkega jagodnega okusa.',
    tag: 'Sadni čaj',
  },
  {
    name: 'Pasijonkin zeleni čaj 700 ml',
    description: 'Lahka in tropska pijača s svežim okusom pasijonke.',
    tag: 'Osvežilno',
  },
  {
    name: 'Yuko klasični mlečni čaj 700 ml',
    description: 'Uravnotežen mlečni čaj za vsak dan, mehak in polnega okusa.',
    tag: 'Klasika',
  },
]

const categories = [
  'Najbolje prodajani izdelki',
  'Posebne pijače',
  'Black Sugar',
  'Čaj z mlekom',
  'Svež sadni čaj',
  'Kava',
]

export default function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#domov">
            <img className="brand-logo" src="/logo.png" alt="YUKO logo" />
            <div>
              <div className="brand-name">YUKO</div>
              <div className="brand-subtitle">Bubble Tea &amp; Food</div>
            </div>
          </a>

          <nav className="nav">
            <a href="#domov">Domov</a>
            <a href="#meni">Meni</a>
            <a href="#kategorije">Kategorije</a>
            <a href="#onas">O nas</a>
            <a href="#kontakt">Kontakt</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section" id="domov">
          <div className="container hero-grid">
            <div>
              <div className="pill">Pristni bubble tea v Sloveniji</div>
              <h1>
                Dobrodošli v <span>YUKO</span>
              </h1>
              <p className="hero-text">
                Sveže pripravljeni mlečni čaji, sadni čaji, matcha napitki in posebne
                kombinacije. YUKO prinaša igriv, prijazen in sodoben okus bubble tea kulture v
                Ljubljano.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#meni">
                  Oglej si meni
                </a>
                <a className="button button-secondary" href="#kontakt">
                  Obišči nas
                </a>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-inner">
                <img className="hero-logo" src="/logo.png" alt="YUKO Bubble Tea logo" />
                <h2>YUKO Bubble Tea</h2>
                <p>
                  Zabavni okusi, sveže sestavine in prepoznaven slog, ki se ujema z vašim
                  logotipom in ponudbo.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="meni">
          <div className="container">
            <div className="section-heading centered">
              <div className="eyebrow">Meni</div>
              <h2>Priljubljene pijače</h2>
              <p>Izbrane pijače po vzoru vaše dejanske ponudbe.</p>
            </div>

            <div className="card-grid">
              {featuredDrinks.map((item) => (
                <article className="drink-card" key={item.name}>
                  <div className="drink-card-top">
                    <div className="drink-icon">🥤</div>
                    <span className="tag">{item.tag}</span>
                  </div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section muted-section" id="kategorije">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">Ponudba</div>
              <h2>Kategorije izdelkov</h2>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <div className="category-card" key={category}>
                  <h3>{category}</h3>
                  <p>Odkrij različne okuse, kombinacije in sezonske posebnosti.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="onas">
          <div className="container about-grid">
            <div className="about-highlight">
              <div className="eyebrow light">O nas</div>
              <h2>Zakaj YUKO?</h2>
              <p>
                YUKO združuje sodoben videz, prijazno energijo in raznoliko ponudbo bubble tea
                napitkov. Naša zgodba temelji na svežini, igrivosti in pijačah, ki jih gostje radi
                naročajo znova in znova.
              </p>
              <p>
                Ponujamo klasične mlečne čaje, sadne ledene čaje, matcha napitke in posebne
                sezonske kombinacije.
              </p>
            </div>

            <div className="info-stack">
              <div className="info-card info-card-soft">
                <h3>Odpiralni čas</h3>
                <p>
                  <strong>Ponedeljek – Petek:</strong> 10:00 – 20:00
                </p>
                <p>
                  <strong>Sobota – Nedelja:</strong> 11:00 – 20:00
                </p>
              </div>
              <div className="info-card">
                <h3>Naša ponudba</h3>
                <p>Bubble tea, sadni čaji, mlečni čaji, matcha, kava in posebne pijače.</p>
              </div>
              <div className="info-card">
                <h3>Prilagoditev napitkov</h3>
                <p>Izberi velikost, dodatke, sladkost in ledene stopnje po svojih željah.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="kontakt">
          <div className="container">
            <div className="contact-panel">
              <div>
                <div className="eyebrow light">Kontakt</div>
                <h2>Obišči YUKO</h2>
                <p>
                  Kontaktiraj nas za informacije o ponudbi ali sodelovanje. Veselimo se vašega
                  obiska v Ljubljani.
                </p>
              </div>

              <div className="contact-grid">
                <div className="contact-item">
                  <strong>Naslov:</strong>
                  <span>Kersnikova ulica 6, 1000 Ljubljana, SI</span>
                </div>
                <div className="contact-item">
                  <strong>E-pošta:</strong>
                  <span>yukoslovenia@gmail.com</span>
                </div>
                <div className="contact-item">
                  <strong>Instagram račun:</strong>
                  <span>[TUKAJ DODAJTE INSTAGRAM @UPORABNIŠKO_IME]</span>
                </div>
                <div className="contact-item contact-item-qr">
                  <strong>Instagram QR koda:</strong>
                  <div className="qr-placeholder">TUKAJ DODAJTE QR KODO</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>© 2026 YUKO Bubble Tea &amp; Food. Vse pravice pridržane.</p>
          <p>Sveže. Igrivo. Okusno.</p>
        </div>
      </footer>
    </div>
  )
}
