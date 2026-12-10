import { useEffect, useMemo, useState } from 'react';
import Icon from './Icons.jsx';
import AppMock from './AppMock.jsx';
import {
  COMMERCIAL_FEATURES, COMPARISON, FAQ, FEATURES, LINKS, PLANS, REQUIREMENTS, STEPS,
} from '../content.js';

/* ---------------- Navegación ---------------- */

export function Nav({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['#funciones', 'Funciones'],
    ['#comercial', 'Modo comercial'],
    ['#versiones', 'Versiones'],
    ['#faq', 'Preguntas'],
  ];

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#inicio" className="brand" aria-label="WinCopier, inicio">
          <img src="/logo.png" alt="" width="46" height="26" />
          <span>WinCopier</span>
        </a>
        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Principal">
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Usar tema claro' : 'Usar tema oscuro'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>
          <a className="btn btn-primary btn-sm hide-sm" href={LINKS.download}>
            <Icon name="download" size={16} /> Descargar
          </a>
          <button
            type="button"
            className="icon-btn show-sm"
            aria-expanded={open}
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------- Portada ---------------- */

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-stripes" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><Icon name="windows" size={14} /> Para {REQUIREMENTS}</span>
          <h1>
            Copia archivos <span className="gradient-text">a toda velocidad</span>,
            sin perder el control.
          </h1>
          <p className="lead">
            WinCopier sustituye la copia del Explorador por una cola clara por unidad, un velocímetro
            en tiempo real y decisiones inteligentes cuando un archivo ya existe. Y si tu negocio cobra
            por copiar, el modo comercial lleva la caja por ti.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary btn-lg" href={LINKS.download}>
              <Icon name="download" size={18} /> Descargar para Windows
            </a>
            <a className="btn btn-ghost btn-lg" href="#comercial">
              Ver modo comercial <Icon name="arrow" size={18} />
            </a>
          </div>
          <ul className="hero-points">
            <li><Icon name="check" size={16} /> Funciona desde el Explorador</li>
            <li><Icon name="check" size={16} /> Pausa y reanuda</li>
            <li><Icon name="check" size={16} /> Prueba comercial de 7 días</li>
          </ul>
        </div>
        <div className="hero-visual">
          <AppMock />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Funciones ---------------- */

export function Features() {
  return (
    <section className="section" id="funciones">
      <div className="container">
        <SectionTitle
          kicker="Funciones"
          title="Todo lo que necesitas para copiar con tranquilidad"
          text="Pensado para copias grandes: series, fotos, copias de seguridad o el contenido de un cliente a su USB."
        />
        <div className="feature-grid">
          {FEATURES.map((feature) => (
            <article className="card feature" key={feature.title}>
              <span className="feature-icon"><Icon name={feature.icon} /></span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section section-tinted">
      <div className="container">
        <SectionTitle kicker="Cómo funciona" title="Sin aprender nada nuevo" />
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li className="step" key={step.title}>
              <span className="step-number">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Conflictos ---------------- */

export function Conflicts() {
  const [choice, setChoice] = useState('rename');
  const options = [
    ['rename', 'Conservar ambos', 'El nuevo se guardará como «STARTUP [CAP-01] (1).mp4».'],
    ['replace', 'Reemplazar', 'Se sustituye el archivo del destino por el nuevo.'],
    ['different', 'Reemplazar solo si es diferente', 'Si ambos son idénticos, no se vuelve a copiar.'],
    ['skip', 'Omitir este archivo', 'Se mantiene el del destino y se continúa.'],
  ];
  return (
    <section className="section">
      <div className="container split">
        <div>
          <SectionTitle
            align="left"
            kicker="Conflictos"
            title="¿Ya existe? Decide con datos, no a ciegas"
            text="WinCopier compara tamaño y fecha, marca cuál es más reciente o más grande y te muestra el nombre exacto que tendrá la copia. La opción preseleccionada nunca borra nada."
          />
          <ul className="bullets">
            <li><Icon name="check" size={18} /> Aplica la misma decisión a todo el lote</li>
            <li><Icon name="check" size={18} /> «Cancelar copia» descarta el lote entero</li>
            <li><Icon name="check" size={18} /> Atajos de teclado para decidir en un segundo</li>
          </ul>
        </div>
        <div className="card conflict-card" role="group" aria-label="Ejemplo de la ventana de conflicto">
          <div className="conflict-head">
            <span className="conflict-icon"><Icon name="conflict" /></span>
            <div>
              <b>Este archivo ya existe en el destino</b>
              <small>STARTUP [TEMP 3][CAP-01].mp4 · Conflicto 1 de 6</small>
            </div>
          </div>
          <div className="conflict-compare">
            <div><small>EN EL DESTINO</small><span>812 MB</span><span>15/10/2026</span></div>
            <div className="is-better"><small>NUEVO <em>más reciente</em></small><span>845 MB</span><span>04/12/2026</span></div>
          </div>
          <div className="conflict-options">
            {options.map(([id, title, text]) => (
              <label key={id} className={`conflict-option ${choice === id ? 'is-selected' : ''}`}>
                <input type="radio" name="conflict-demo" value={id} checked={choice === id} onChange={() => setChoice(id)} />
                <span><b>{title}</b><small>{text}</small></span>
              </label>
            ))}
          </div>
          <div className="conflict-foot">
            <span className="btn btn-ghost btn-sm">Cancelar copia</span>
            <span className="btn btn-primary btn-sm">Continuar</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Modo comercial ---------------- */

const ROUNDING = {
  exact: 'Exacto',
  cent: 'Al céntimo superior',
  tenth: 'A la décima de unidad',
  unit: 'A la unidad entera',
};

/** Misma fórmula que CommercialBilling.Calculate en WinCopier. */
function calculate(amount, price, minimum, rounding) {
  const exact = Math.max(0, amount);
  const units = rounding === 'tenth' ? Math.ceil(exact * 10) / 10 : rounding === 'unit' ? Math.ceil(exact) : exact;
  const raw = Math.max(minimum, units * Math.max(0, price));
  const total = rounding === 'exact' ? raw : Math.ceil(raw * 100 - 1e-9) / 100;
  return { units, total };
}

export function Commercial() {
  const [amount, setAmount] = useState(4.7);
  const [price, setPrice] = useState(15);
  const [minimum, setMinimum] = useState(0);
  const [unit, setUnit] = useState('GB');
  const [currency, setCurrency] = useState('CUP');
  const [rounding, setRounding] = useState('cent');
  const result = useMemo(() => calculate(amount, price, minimum, rounding), [amount, price, minimum, rounding]);
  const money = (value) => `${value.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`;

  return (
    <section className="section section-dark" id="comercial">
      <div className="container split split-wide">
        <div>
          <SectionTitle
            align="left"
            kicker="Modo comercial"
            title="Cobra por cada GB copiado, sin calculadora ni libreta"
            text="Para tiendas y negocios que copian películas, series, música o juegos a los dispositivos de sus clientes. WinCopier calcula el importe al terminar cada copia y te deja la caja cuadrada."
          />
          <ul className="bullets bullets-columns">
            {COMMERCIAL_FEATURES.map((item) => (
              <li key={item}><Icon name="check" size={18} /> {item}</li>
            ))}
          </ul>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={LINKS.licenseRequest}><Icon name="receipt" size={18} /> Solicitar licencia</a>
            <a className="btn btn-ghost btn-on-dark" href="#versiones">Comparar versiones</a>
          </div>
        </div>

        <div className="card calc" aria-labelledby="calc-title">
          <h3 id="calc-title">Calcula un cobro</h3>
          <p className="muted">Prueba la tarifa con la misma fórmula que usa WinCopier.</p>
          <div className="calc-grid">
            <label>
              <span>Datos copiados ({unit})</span>
              <input type="number" min="0" step="0.1" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
            </label>
            <label>
              <span>Precio por {unit}</span>
              <input type="number" min="0" step="0.5" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
            </label>
            <label>
              <span>Unidad</span>
              <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                <option value="GB">GB (10⁹ bytes)</option>
                <option value="GiB">GiB (2³⁰ bytes)</option>
              </select>
            </label>
            <label>
              <span>Moneda</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {['CUP', 'MLC', 'USD', 'EUR'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label>
              <span>Redondeo</span>
              <select value={rounding} onChange={(e) => setRounding(e.target.value)}>
                {Object.entries(ROUNDING).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label>
              <span>Cargo mínimo ({currency})</span>
              <input type="number" min="0" step="1" value={minimum} onChange={(e) => setMinimum(Number(e.target.value))} />
            </label>
          </div>
          <div className="calc-result" aria-live="polite">
            <small>Se cobraría</small>
            <strong>{money(result.total)}</strong>
            <span className="muted">por {result.units.toLocaleString('es-ES', { maximumFractionDigits: 3 })} {unit} facturables</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Versiones ---------------- */

export function Plans() {
  return (
    <section className="section" id="versiones">
      <div className="container">
        <SectionTitle
          kicker="Versiones"
          title="Elige cómo vas a usar WinCopier"
          text="La copia es la misma en las dos versiones. El modo comercial añade el cobro y la gestión del negocio."
        />
        <div className="plans">
          {PLANS.map((plan) => (
            <article key={plan.id} className={`card plan ${plan.highlighted ? 'plan-highlighted' : ''}`}>
              {plan.highlighted && <span className="plan-badge">Para negocios</span>}
              <h3>{plan.name}</h3>
              <p className="muted">{plan.tagline}</p>
              <div className="plan-price"><strong>{plan.price}</strong><span>{plan.priceNote}</span></div>
              <ul>
                {plan.items.map((item) => <li key={item}><Icon name="check" size={18} /> {item}</li>)}
              </ul>
              <a className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-ghost'} btn-block`} href={plan.href}>{plan.cta}</a>
            </article>
          ))}
        </div>

        <div className="card table-card">
          <table className="compare">
            <caption className="sr-only">Comparación entre Copia simple y Comercial</caption>
            <thead>
              <tr><th scope="col">Función</th><th scope="col">Copia simple</th><th scope="col">Comercial</th></tr>
            </thead>
            <tbody>
              {COMPARISON.map(([label, simple, commercial]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td><Mark on={simple} /></td>
                  <td><Mark on={commercial} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Mark({ on }) {
  return on
    ? <span className="mark mark-on"><Icon name="check" size={16} title="Incluido" /></span>
    : <span className="mark mark-off"><Icon name="x" size={14} title="No incluido" /></span>;
}

/* ---------------- FAQ ---------------- */

export function Faq() {
  return (
    <section className="section section-tinted" id="faq">
      <div className="container narrow">
        <SectionTitle kicker="Preguntas frecuentes" title="Lo que suelen preguntarnos" />
        <div className="faq">
          {FAQ.map((item, index) => (
            <details key={item.q} className="faq-item" open={index === 0}>
              <summary>
                <span>{item.q}</span>
                <Icon name="chevron" size={18} className="faq-chevron" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Descarga y pie ---------------- */

export function DownloadCta() {
  return (
    <section className="section" id="descargar">
      <div className="container">
        <div className="cta-band">
          <img src="/logo-animado.svg" alt="" width="150" height="87" className="cta-logo" />
          <div>
            <h2>Empieza a copiar con WinCopier</h2>
            <p>Instálalo, copia como siempre y deja que WinCopier haga el resto. {REQUIREMENTS}.</p>
          </div>
          <a className="btn btn-light btn-lg" href={LINKS.download}><Icon name="download" size={18} /> Descargar</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#inicio" className="brand">
          <img src="/logo.png" alt="" width="39" height="22" />
          <span>WinCopier</span>
        </a>
        <nav aria-label="Pie de página">
          <a href="#funciones">Funciones</a>
          <a href="#comercial">Modo comercial</a>
          <a href="#versiones">Versiones</a>
          <a href="#faq">Preguntas</a>
          <a href={LINKS.support}>Soporte</a>
        </nav>
        <small>© {new Date().getFullYear()} WinCopier. Windows es una marca de Microsoft Corporation.</small>
      </div>
    </footer>
  );
}

/* ---------------- Utilidades ---------------- */

function SectionTitle({ kicker, title, text, align = 'center' }) {
  return (
    <div className={`section-title ${align === 'left' ? 'is-left' : ''}`}>
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
