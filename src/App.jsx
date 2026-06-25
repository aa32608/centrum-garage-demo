import { useState } from 'react'
import './App.css'

const garageAddress = 'XWJR+RMX, R1206, Tetovo'
const garagePlaceName = 'Centrum Garage, Tetovo'
const garageCoordinates = '41.98211,20.9417434'
const garageMapSearch = `${garagePlaceName}, ${garageAddress}`
const garageMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(garageMapSearch)}&ll=${garageCoordinates}&z=17&output=embed`
const garageMapsLink =
  'https://www.google.com/maps/place/Centrum+Garage/@41.98211,20.9417434,17z'
const garageDirectionsLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(garagePlaceName)}&destination_place_id=ChIJCYIUgoX6UxMRnZeLOwCWHiU`

const copy = {
  sq: {
    nav: ['Shërbimet', 'Rezervimi', 'Kontakt'],
    badge: 'Servis automjetesh ne Tetove',
    headline: 'Centrum Garage per servisim te shpejte, te qarte dhe profesional.',
    subhead:
      'Nje demo i thjeshte per pronarin: klienti kupton shpejt sherbimet, dergon kerkese dhe gjen garazhin pa humbur kohe.',
    primary: 'Kerko termin',
    secondary: 'Shiko sherbimet',
    open: 'Hapur sot',
    estimate: 'Vleresim para riparimit',
    servicesTitle: 'Sherbimet kryesore',
    servicesIntro: 'Faqja duhet te tregoje menjehere punet qe klientet kerkojne me shpesh.',
    services: [
      ['Diagnostike', 'Kontroll i gabimeve, dritave ne panel dhe keshillim per hapin tjeter.'],
      ['Vaj dhe filtra', 'Servisim rutine per motor, filtra dhe kontroll baze te automjetit.'],
      ['Frena', 'Kontroll dhe nderrim i frenave per vozitje me te sigurt.'],
      ['Suspension', 'Kontroll i zhurmave, amortizatoreve dhe stabilitetit ne rruge.'],
    ],
    whyTitle: 'Pse kjo strukture?',
    why:
      'Per nje garazh lokal, nje faqe e vetme me scroll eshte me e lehte per prezantim, me e shpejte per celular dhe fokusohet ne veprimin kryesor: kontakti.',
    bookingTitle: 'Rezervim i thjeshte',
    bookingText:
      'Ky formular eshte vetem demonstrim. Ne versionin real mund te lidhet me WhatsApp, email ose thirrje direkte.',
    form: ['Sherbimi', 'Automjeti', 'Koha e preferuar', 'Telefoni', 'Dergo kerkesen'],
    placeholders: ['Audi A4 2016', 'Neser paradite', '+389...'],
    contactTitle: 'Tetove, Maqedonia e Veriut',
    contactText:
      'Ketu mund te shtohen orari, Google Maps, Facebook, Instagram dhe numri i konfirmuar nga pronari.',
    map: 'Harta / lokacioni',
    openMap: 'Hape ne Google Maps',
    directions: 'Merr drejtimin',
  },
  mk: {
    nav: ['Услуги', 'Резервација', 'Контакт'],
    badge: 'Авто сервис во Тетово',
    headline: 'Centrum Garage за брз, јасен и професионален сервис.',
    subhead:
      'Едноставно демо за сопственикот: клиентот веднаш ги гледа услугите, праќа барање и го наоѓа сервисот.',
    primary: 'Побарај термин',
    secondary: 'Види услуги',
    open: 'Отворено денес',
    estimate: 'Проценка пред поправка',
    servicesTitle: 'Главни услуги',
    servicesIntro: 'Страницата треба веднаш да ги прикаже најбараните услуги.',
    services: [
      ['Дијагностика', 'Проверка на грешки, светла на табла и совет за следниот чекор.'],
      ['Масло и филтри', 'Редовен сервис за мотор, филтри и основна проверка.'],
      ['Сопирачки', 'Проверка и замена на сопирачки за побезбедно возење.'],
      ['Суспензија', 'Проверка на звуци, амортизери и стабилност на пат.'],
    ],
    whyTitle: 'Зошто оваа структура?',
    why:
      'За локален сервис, една scroll страница е полесна за презентација, побрза на телефон и го води клиентот кон контакт.',
    bookingTitle: 'Едноставна резервација',
    bookingText:
      'Формуларот е само демо. Во реалната верзија може да се поврзе со WhatsApp, email или директен повик.',
    form: ['Услуга', 'Возило', 'Посакувано време', 'Телефон', 'Испрати барање'],
    placeholders: ['Audi A4 2016', 'Утре претпладне', '+389...'],
    contactTitle: 'Тетово, Северна Македонија',
    contactText:
      'Тука може да се додадат работното време, Google Maps, Facebook, Instagram и потврдениот број.',
    map: 'Мапа / локација',
    openMap: 'Отвори во Google Maps',
    directions: 'Насоки',
  },
  en: {
    nav: ['Services', 'Booking', 'Contact'],
    badge: 'Auto service in Tetovo',
    headline: 'Centrum Garage for fast, clear, professional car service.',
    subhead:
      'A simple owner-ready demo: visitors understand the services, request a slot, and find the garage quickly.',
    primary: 'Request a slot',
    secondary: 'View services',
    open: 'Open today',
    estimate: 'Estimate before repair',
    servicesTitle: 'Main services',
    servicesIntro: 'The page should immediately show the work customers ask for most.',
    services: [
      ['Diagnostics', 'Fault checks, dashboard lights, and guidance on the next step.'],
      ['Oil & filters', 'Routine engine oil, filter replacement, and basic vehicle checks.'],
      ['Brakes', 'Brake inspection and replacement for safer everyday driving.'],
      ['Suspension', 'Noise checks, shocks, and road stability inspection.'],
    ],
    whyTitle: 'Why this structure?',
    why:
      'For a local garage, a single scroll page is easier to pitch, faster on mobile, and focused on the main action: contact.',
    bookingTitle: 'Simple booking',
    bookingText:
      'This form is only a demo. The real version can connect to WhatsApp, email, or direct phone calls.',
    form: ['Service', 'Vehicle', 'Preferred time', 'Phone', 'Send request'],
    placeholders: ['Audi A4 2016', 'Tomorrow morning', '+389...'],
    contactTitle: 'Tetovo, North Macedonia',
    contactText:
      'This area can include the hours, Google Maps, Facebook, Instagram, and confirmed phone number.',
    map: 'Map / location',
    openMap: 'Open in Google Maps',
    directions: 'Get directions',
  },
}

function App() {
  const [lang, setLang] = useState('sq')
  const t = copy[lang]

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home">
          <span>CG</span>
          <strong>Centrum Garage</strong>
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">{t.nav[0]}</a>
          <a href="#booking">{t.nav[1]}</a>
          <a href="#contact">{t.nav[2]}</a>
        </nav>
        <div className="language-switch" aria-label="Language switcher">
          {Object.keys(copy).map((code) => (
            <button
              className={lang === code ? 'active' : ''}
              key={code}
              onClick={() => setLang(code)}
              type="button"
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="badge">{t.badge}</p>
          <h1>{t.headline}</h1>
          <p className="lead">{t.subhead}</p>
          <div className="actions">
            <a className="button primary" href="#booking">{t.primary}</a>
            <a className="button ghost" href="#services">{t.secondary}</a>
          </div>
        </div>
        <aside className="hero-card">
          <div>
            <span>{t.open}</span>
            <strong>08:00 - 18:00</strong>
          </div>
          <div>
            <span>{t.estimate}</span>
            <strong>15 min</strong>
          </div>
        </aside>
      </section>

      <section className="section services" id="services">
        <div className="section-title">
          <p className="badge">{t.servicesTitle}</p>
          <h2>{t.servicesIntro}</h2>
        </div>
        <div className="service-grid">
          {t.services.map(([title, text]) => (
            <article className="service-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="why">
        <div>
          <p className="badge">{t.whyTitle}</p>
          <p>{t.why}</p>
        </div>
      </section>

      <section className="section booking" id="booking">
        <div>
          <p className="badge">{t.bookingTitle}</p>
          <h2>{t.bookingText}</h2>
        </div>
        <form>
          <label>
            {t.form[0]}
            <select defaultValue={t.services[0][0]}>
              {t.services.map(([title]) => (
                <option key={title}>{title}</option>
              ))}
            </select>
          </label>
          <label>
            {t.form[1]}
            <input placeholder={t.placeholders[0]} />
          </label>
          <label>
            {t.form[2]}
            <input placeholder={t.placeholders[1]} />
          </label>
          <label>
            {t.form[3]}
            <input placeholder={t.placeholders[2]} />
          </label>
          <button type="button">{t.form[4]}</button>
        </form>
      </section>

      <section className="section contact" id="contact">
        <div>
          <p className="badge">{t.contactTitle}</p>
          <h2>{t.contactText}</h2>
        </div>
        <div className="map-box">
          <iframe
            title="Centrum Garage location map"
            src={garageMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="map-label">
            <span>{t.map}</span>
            <strong>Centrum Garage</strong>
            <small>{garageAddress}</small>
            <div className="map-actions">
              <a href={garageMapsLink} target="_blank" rel="noreferrer">
                {t.openMap}
              </a>
              <a href={garageDirectionsLink} target="_blank" rel="noreferrer">
                {t.directions}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
