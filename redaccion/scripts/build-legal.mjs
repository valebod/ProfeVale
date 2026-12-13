#!/usr/bin/env node
// redaccion/scripts/build-legal.mjs
// Genera las páginas institucionales y legales obligatorias en 4 idiomas (ES, EN, IT, FR):
//   /privacidad/, /terminos/, /editorial/, /contacto/ (y sus versiones /en/, /it/, /fr/)
// Cumple requisitos de transparencia editorial, privacidad y cookies de Google AdSense.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { escapeHtml } from "../lib/markdown.mjs";
import { SUPPORTED_LANGS, LANG_META, UI_STRINGS } from "../lib/i18n.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REDACCION_ROOT = path.resolve(__dirname, "..");
const SITE_ROOT = path.resolve(REDACCION_ROOT, "..");
const BASE_URL = "https://profevale.com.ar";

export const LEGAL_SLUGS = ["privacidad", "terminos", "editorial", "contacto"];

const LOGO_SVG = `<svg class="site-logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="10 30 226 180" aria-hidden="true">
  <defs>
    <mask id="pv-cel" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="260">
      <rect width="260" height="260" fill="#fff"/>
      <path d="M101 123V135L88 148V152" fill="none" stroke="#000" stroke-width="5"/>
      <circle cx="88" cy="159" r="6.5" fill="none" stroke="#000" stroke-width="5"/>
      <path d="M72 123V131" fill="none" stroke="#000" stroke-width="5"/>
      <circle cx="72" cy="136.5" r="3.6" fill="#000"/>
    </mask>
    <mask id="pv-up" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="260">
      <rect width="260" height="260" fill="#fff"/>
      <path d="M176 65.5L187.3 72L187.3 85L176 91.5L164.7 85L164.7 72Z" fill="#000"/>
      <line x1="176" y1="65.5" x2="124" y2="35.5" stroke="#000" stroke-width="5"/>
      <line x1="187.3" y1="72" x2="187.3" y2="12" stroke="#000" stroke-width="5"/>
      <line x1="187.3" y1="85" x2="239.2" y2="55" stroke="#000" stroke-width="5"/>
      <line x1="176" y1="91.5" x2="228" y2="121.5" stroke="#000" stroke-width="5"/>
      <line x1="164.7" y1="85" x2="164.7" y2="145" stroke="#000" stroke-width="5"/>
      <line x1="164.7" y1="72" x2="112.8" y2="102" stroke="#000" stroke-width="5"/>
    </mask>
    <mask id="pv-low" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="260">
      <rect width="260" height="260" fill="#fff"/>
      <path d="M112 192C148 160 182 140 214 128C186 146 156 166 120 196Z" fill="#000"/>
    </mask>
  </defs>
  <path d="M20 40H62L88 101.2 114 40H156L123.3 117H52.7Z" fill="#005388"/>
  <path d="M55.3 123H120.7L88 200Z" fill="#23AEDD" mask="url(#pv-cel)"/>
  <path d="M162 40H182A38.5 38.5 0 0 1 182 117H129.3Z" fill="#EE6E0B" mask="url(#pv-up)"/>
  <path d="M126.7 123H226C220 164 206 200 168 200H94Z" fill="#75A90F" mask="url(#pv-low)"/>
</svg>`;

export function getLegalUrl(lang, slug) {
  return lang === "es" ? `${BASE_URL}/${slug}/` : `${BASE_URL}/${lang}/${slug}/`;
}

export function getLegalHref(lang, slug, depthFromRoot) {
  const prefix = depthFromRoot === 0 ? "./" : "../".repeat(depthFromRoot);
  return lang === "es" ? `${prefix}${slug}/` : `${prefix}${lang}/${slug}/`;
}

const UPDATED_LABEL = {
  es: "Última actualización: diciembre de 2026",
  en: "Last updated: December 2026",
  it: "Ultimo aggiornamento: dicembre 2026",
  fr: "Dernière mise à jour : décembre 2026"
};

const LEGAL_CONTENT = {
  es: {
    privacidad: {
      schemaType: "WebPage",
      kicker: "Privacidad y Cookies",
      title: "Política de Privacidad",
      metaTitle: "Política de Privacidad y Cookies | ProfeVale.IA",
      description:
        "Cómo cuidamos tus datos personales, qué cookies se utilizan (incluidas Google Analytics y Google AdSense) y cómo gestionar tus preferencias en profevale.com.ar.",
      lead:
        "En ProfeVale.IA valoramos la privacidad y la transparencia. En esta página explico de manera clara qué datos se recopilan al visitar profevale.com.ar, cómo se utilizan las cookies y qué derechos tenés.",
      bodyHtml: `
        <section class="prose-block">
          <h2>1. Responsable del sitio</h2>
          <p>El sitio web <strong>profevale.com.ar</strong> (ProfeVale.IA) es desarrollado y administrado por <strong>Valeria Alejandra Bodnar</strong> (Profe Vale), con domicilio de referencia en Esquel, Chubut, Argentina. Para cualquier consulta relacionada con privacidad o protección de datos podés escribir a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>.</p>
        </section>

        <section class="prose-block">
          <h2>2. Qué datos recopilamos y con qué finalidad</h2>
          <ul>
            <li><strong>Navegación general:</strong> este sitio es estático y no requiere registro de usuarios ni creación de cuentas para leer artículos o usar las herramientas educativas.</li>
            <li><strong>Preferencias locales del navegador:</strong> guardamos únicamente ajustes locales en <code>localStorage</code> de tu propio dispositivo (por ejemplo, el idioma seleccionado y la opción de tamaño de letra cómoda) para mejorar la lectura. Esa información no se envía a servidores propios.</li>
            <li><strong>Consultas por correo electrónico y formularios:</strong> cuando me escribís a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> o completás el formulario de preinscripción de talleres (alojado en Google Forms), uso los datos que vos elegís compartir únicamente para responder tu consulta o avisarte cuando abra el taller de tu interés. Nunca vendo ni cedo listas de correos a terceros.</li>
            <li><strong>Medición de tráfico:</strong> el sitio utiliza Google Tag Manager y herramientas de analítica web para conocer estadísticas agregadas de visitas (páginas más leídas, tipo de dispositivo y país aproximado) y mejorar los contenidos educativos.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>3. Publicidad de terceros y cookies de Google AdSense</h2>
          <p>En la sección editorial de <strong>Artículos IA</strong> podemos mostrar anuncios gestionados a través de <strong>Google AdSense</strong> para sostener la publicación gratuita y sin muros de pago.</p>
          <ul>
            <li>Los proveedores de terceros, incluido <strong>Google</strong>, utilizan cookies para publicar anuncios basados en las visitas anteriores de una persona a este sitio web o a otros sitios web en Internet.</li>
            <li>El uso de cookies de publicidad por parte de Google permite a Google y a sus socios mostrar anuncios basados en las visitas a este sitio y/o a otros sitios de Internet.</li>
            <li>Podés inhabilitar la publicidad personalizada en cualquier momento desde la <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Configuración de anuncios de Google</a>.</li>
            <li>También podés gestionar o desactivar las cookies de terceros para publicidad personalizada en <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.</li>
            <li>Para conocer en detalle cómo Google utiliza la información cuando visitás sitios o aplicaciones de socios, consultá <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Cómo utiliza Google la información de sitios web o aplicaciones que utilizan nuestros servicios</a>.</li>
          </ul>
          <p>Además, podés configurar tu navegador (Chrome, Firefox, Safari, Edge) para bloquear o eliminar cookies en cualquier momento.</p>
        </section>

        <section class="prose-block">
          <h2>4. Aplicaciones educativas de micro:bit (cámara y Bluetooth)</h2>
          <p>Las aplicaciones web gratuitas para <strong>micro:bit</strong> disponibles en este sitio (reconocimiento facial, entrenador de imágenes, Teachable Machine y control remoto por Bluetooth) se ejecutan <strong>íntegramente de forma local en tu navegador</strong>.</p>
          <p>Cuando otorgás permiso de cámara o Bluetooth para realizar una actividad de robótica educativa, las imágenes y señales se procesan en tiempo real dentro de tu propio dispositivo y <strong>nunca se suben, graban ni almacenan</strong> en servidores de ProfeVale.IA.</p>
        </section>

        <section class="prose-block">
          <h2>5. Enlaces externos y contenidos incrustados</h2>
          <p>Nuestros artículos enlazan a investigaciones originales, organismos internacionales y plataformas externas (como YouTube, Instagram, Google Forms o Ko-fi). Al salir de profevale.com.ar o reproducir videos incrustados, aplican las políticas de privacidad de cada plataforma externa.</p>
        </section>

        <section class="prose-block">
          <h2>6. Privacidad de niñas, niños y adolescentes</h2>
          <p>Los artículos de divulgación y los formularios de contacto están orientados a personas adultas, docentes, familias y organizaciones. No solicitamos ni recopilamos de forma consciente datos personales de menores de 13 años. Si creés que un menor nos envió información por correo electrónico, escribime y la eliminaré de inmediato.</p>
        </section>

        <section class="prose-block">
          <h2>7. Tus derechos y cambios en esta política</h2>
          <p>Podés solicitar en cualquier momento el acceso, rectificación o eliminación de cualquier dato que hayas compartido por correo electrónico o formulario de preinscripción escribiendo a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>. Esta política puede actualizarse para reflejar mejoras técnicas o cambios normativos; la fecha de vigencia siempre figura al comienzo de esta página.</p>
        </section>
      `
    },
    terminos: {
      schemaType: "WebPage",
      kicker: "Marco Legal",
      title: "Términos de Uso y Aviso Legal",
      metaTitle: "Términos de Uso y Aviso Legal | ProfeVale.IA",
      description:
        "Condiciones de uso, propiedad intelectual, alcance educativo e independencia editorial de profevale.com.ar (ProfeVale.IA).",
      lead:
        "Al navegar por profevale.com.ar aceptás estas condiciones básicas de uso, pensadas para cuidar el trabajo educativo abierto y ofrecer claridad a lectores, docentes y organizaciones.",
      bodyHtml: `
        <section class="prose-block">
          <h2>1. Titularidad y propósito del sitio</h2>
          <p><strong>ProfeVale.IA</strong> (<code>profevale.com.ar</code>) es un espacio educativo e informativo dirigido por <strong>Valeria Alejandra Bodnar</strong>, dedicado a la alfabetización en inteligencia artificial, la ética digital, la producción audiovisual y la robótica educativa con micro:bit.</p>
        </section>

        <section class="prose-block">
          <h2>2. Carácter informativo y pedagógico</h2>
          <p>Los artículos, guías, visualizaciones y recursos publicados tienen un propósito estrictamente divulgativo y educativo. Aunque cada nota se elabora a partir de fuentes verificadas y se revisa cuidadosamente antes de su publicación, el contenido no sustituye asesoramiento legal, médico, psicológico, financiero ni profesional especializado.</p>
        </section>

        <section class="prose-block">
          <h2>3. Propiedad intelectual y uso en el aula</h2>
          <ul>
            <li><strong>Artículos y textos:</strong> podés compartir los enlaces libremente y citar fragmentos con atribución clara a <em>ProfeVale.IA</em> y enlace a la página original. No está permitida la reproducción masiva, copia automatizada ni republicación íntegra con fines comerciales sin autorización previa por escrito.</li>
            <li><strong>Apps de micro:bit:</strong> las aplicaciones educativas gratuitas de micro:bit pueden utilizarse libremente en clases, talleres y proyectos escolares, manteniendo la referencia a su autoría.</li>
            <li><strong>Imágenes ilustrativas:</strong> las portadas de los artículos llevan aclaración visible cuando fueron generadas con Inteligencia Artificial.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>4. Independencia editorial y financiación</h2>
          <p>Este sitio se sostiene mediante talleres de formación, producción audiovisual, aportes voluntarios (Ko-fi) y publicidad contextual de terceros en la sección editorial. La presencia de anuncios nunca condiciona la selección de temas, el análisis ni las fuentes académicas citadas en los artículos.</p>
        </section>

        <section class="prose-block">
          <h2>5. Enlaces a sitios de terceros</h2>
          <p>Incluimos enlaces directos a repositorios científicos, informes públicos y herramientas externas para que puedas verificar la información original. ProfeVale.IA no controla la disponibilidad ni el contenido de sitios externos ajenos a este dominio.</p>
        </section>

        <section class="prose-block">
          <h2>6. Contacto y reporte de errores</h2>
          <p>Si detectás un error factual, un enlace roto o una cuestión de derechos de autor, escribime a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> y lo revisaré a la brevedad.</p>
        </section>
      `
    },
    editorial: {
      schemaType: "AboutPage",
      kicker: "Sobre el proyecto",
      title: "Sobre ProfeVale.IA y Política Editorial",
      metaTitle: "Sobre ProfeVale.IA y Política Editorial | ProfeVale.IA",
      description:
        "Quién está detrás de ProfeVale.IA, cuál es nuestra misión pedagógica, qué fuentes verificadas aceptamos y cómo auditamos cada artículo antes de publicar.",
      lead:
        "ProfeVale.IA nace con una convicción simple: comprender cómo funciona la inteligencia artificial es la mejor forma de cuidar nuestra autonomía, nuestro criterio y lo que nos hace humanos.",
      bodyHtml: `
        <section class="prose-block">
          <h2>Quién está detrás de ProfeVale.IA</h2>
          <p>Soy <strong>Valeria Alejandra Bodnar</strong> (Vale Bodnar / Profe Vale), docente, licenciada en Informática Educativa, analista de sistemas, productora audiovisual y maestranda en Comunicación Transmedia.</p>
          <p>Mi recorrido profesional y misionero atravesó tres continentes: docencia en Argentina, programación en Italia, producción audiovisual durante ocho años en Burundi y robótica educativa en Uruguay. Hoy coordino talleres online de introducción a la IA desde cero, formaciones para docentes y ONG, producción audiovisual y esta sección editorial abierta.</p>
        </section>

        <section class="prose-block">
          <h2>Misión de la sección Artículos IA</h2>
          <p>Gran parte de la conversación pública sobre inteligencia artificial oscila entre el entusiasmo exagerado y el alarmismo técnico. En <strong>Artículos IA</strong> traduzco investigaciones sólidas a un lenguaje cotidiano, cercano y riguroso para que personas adultas, docentes, familias y trabajadores puedan formar su propio criterio.</p>
        </section>

        <section class="prose-block">
          <h2>Lista blanca de fuentes verificadas</h2>
          <p>Cada artículo publicado parte exclusivamente de investigaciones revisadas por pares, preprints académicos trazables u observatorios independientes reconocidos:</p>
          <ul>
            <li><strong>UNESCO</strong> (unesco.org)</li>
            <li><strong>Stanford HAI</strong> (hai.stanford.edu)</li>
            <li><strong>Ada Lovelace Institute</strong> (adalovelaceinstitute.org)</li>
            <li><strong>AlgorithmWatch</strong> (algorithmwatch.org)</li>
            <li><strong>ACM FAccT Conference Papers</strong> (facctconference.org)</li>
            <li><strong>arXiv</strong> (arxiv.org)</li>
            <li><strong>AI Ethics Lab</strong> (aiethicslab.com)</li>
          </ul>
          <p>Todas las notas incluyen al pie la cita completa, el identificador (DOI o referencia de informe) y el enlace directo al documento original para que cualquier lector pueda verificar los datos.</p>
        </section>

        <section class="prose-block">
          <h2>Uso transparente de IA y auditoría factual</h2>
          <p>Utilizamos herramientas de Inteligencia Artificial como apoyo en la investigación, redacción preliminar, traducción (español, inglés, italiano y francés) e ilustración editorial, siempre bajo <strong>dirección, curaduría y auditoría humana</strong>. Antes de publicar cada artículo verificamos cifras, fechas, alcances geográficos y citas contra la fuente original, y declaramos de forma visible la asistencia de IA tanto en el pie de imagen como en el bloque de transparencia de cada nota.</p>
        </section>

        <section class="prose-block">
          <h2>Política de correcciones</h2>
          <p>El rigor también implica corregir a tiempo. Si encontrás una imprecisión o dato desactualizado en cualquiera de nuestras publicaciones, escribime a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> indicando el enlace del artículo para revisarlo y corregirlo en los cuatro idiomas.</p>
        </section>
      `
    },
    contacto: {
      schemaType: "ContactPage",
      kicker: "Contacto",
      title: "Hablemos",
      metaTitle: "Contacto | ProfeVale.IA",
      description:
        "Canales oficiales de contacto de ProfeVale.IA para talleres de inteligencia artificial, robótica con micro:bit, producción audiovisual, consultas editoriales y privacidad.",
      lead:
        "¿Querés consultar por un taller de IA, una capacitación para tu escuela u organización, un proyecto audiovisual, o hacer una consulta sobre los artículos o tu privacidad? Acá tenés los canales directos.",
      bodyHtml: `
        <section class="prose-block">
          <h2>Correo electrónico directo</h2>
          <p>La vía más rápida para cualquier consulta es escribirme a <a href="mailto:profevalebod@gmail.com"><strong>profevalebod@gmail.com</strong></a>. Respondo personalmente cada mensaje desde Esquel, Chubut, Argentina.</p>
          <ul>
            <li><strong>Talleres e introducción a la IA:</strong> para personas, grupos, docentes, empresas y ONG.</li>
            <li><strong>Robótica educativa con micro:bit:</strong> formaciones y consultas sobre las apps gratuitas.</li>
            <li><strong>Producción audiovisual:</strong> videos con y sin IA para organizaciones y proyectos educativos.</li>
            <li><strong>Redacción, correcciones y privacidad:</strong> sugerencias de fuentes, pedidos de rectificación o consultas sobre datos personales.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>Preinscripción a talleres temáticos 2027</h2>
          <p>Si querés que te avise cuando abra alguno de los 12 talleres temáticos en grupos chicos, podés dejar tu interés sin compromiso en el <a href="https://forms.gle/5QuoFDLNdekgndUs9" target="_blank" rel="noopener noreferrer">formulario de preinscripción</a>.</p>
        </section>

        <section class="prose-block">
          <h2>Redes oficiales</h2>
          <ul>
            <li>Instagram profesional: <a href="https://www.instagram.com/profevale.ia/" target="_blank" rel="noopener noreferrer">@profevale.ia</a></li>
            <li>Instagram personal: <a href="https://www.instagram.com/vale.bodnar/" target="_blank" rel="noopener noreferrer">@vale.bodnar</a></li>
            <li>YouTube infantil: <a href="https://www.youtube.com/channel/UC18zBuJiGGoRhRqn-49vBqg" target="_blank" rel="noopener noreferrer">CantaLuz Kids</a></li>
            <li>Apoyo voluntario al proyecto: <a href="https://ko-fi.com/profevale" target="_blank" rel="noopener noreferrer">Ko-fi · ProfeVale</a></li>
          </ul>
        </section>
      `
    }
  },
  en: {
    privacidad: {
      schemaType: "WebPage",
      kicker: "Privacy & Cookies",
      title: "Privacy Policy",
      metaTitle: "Privacy & Cookie Policy | ProfeVale.IA",
      description:
        "How personal data is handled, which cookies are used (including Google Analytics and Google AdSense), and how to manage your preferences on profevale.com.ar.",
      lead:
        "At ProfeVale.IA, we value privacy and transparency. This page explains clearly what information is collected when you visit profevale.com.ar, how cookies are used, and what rights you have.",
      bodyHtml: `
        <section class="prose-block">
          <h2>1. Site controller</h2>
          <p>The website <strong>profevale.com.ar</strong> (ProfeVale.IA) is created and managed by <strong>Valeria Alejandra Bodnar</strong> (Profe Vale), based in Esquel, Chubut, Argentina. For any privacy or data protection questions, please write to <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>.</p>
        </section>

        <section class="prose-block">
          <h2>2. Information we collect and why</h2>
          <ul>
            <li><strong>General browsing:</strong> this is a static website and does not require account creation or sign-in to read articles or use the educational tools.</li>
            <li><strong>Local browser preferences:</strong> we store only lightweight preferences in your browser's <code>localStorage</code> (such as your chosen language and larger-text reading toggle). This data stays on your device.</li>
            <li><strong>Email inquiries and forms:</strong> when you email <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> or submit the workshop pre-registration form (hosted on Google Forms), your details are used solely to reply to your message or notify you when a requested workshop opens. We never sell or share mailing lists with third parties.</li>
            <li><strong>Traffic analytics:</strong> this site uses Google Tag Manager and web analytics to understand aggregated traffic metrics (most-read articles, device type, approximate region) and improve educational content.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>3. Third-party advertising and Google AdSense cookies</h2>
          <p>In the <strong>AI Articles</strong> editorial section, we may display ads served through <strong>Google AdSense</strong> to keep our educational articles free and open without paywalls.</p>
          <ul>
            <li>Third-party vendors, including <strong>Google</strong>, use cookies to serve ads based on a user's prior visits to this website or other websites across the Internet.</li>
            <li>Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.</li>
            <li>Users may opt out of personalized advertising at any time by visiting <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</li>
            <li>Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.</li>
            <li>To learn more about how Google uses data when you use partner sites or apps, see <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use our services</a>.</li>
          </ul>
          <p>You can also configure your browser settings at any time to block or delete cookies.</p>
        </section>

        <section class="prose-block">
          <h2>4. micro:bit educational web apps (camera &amp; Bluetooth)</h2>
          <p>The free <strong>micro:bit</strong> classroom web apps on this site (face recognition, image trainer, Teachable Machine, and Bluetooth remote control) run <strong>entirely locally inside your browser</strong>.</p>
          <p>When you grant camera or Bluetooth permission for an educational robotics activity, video frames and sensor signals are processed in real time on your own device and are <strong>never uploaded, recorded, or stored</strong> on ProfeVale.IA servers.</p>
        </section>

        <section class="prose-block">
          <h2>5. External links and embedded media</h2>
          <p>Our articles link to original research papers, international organizations, and external services (such as YouTube, Instagram, Google Forms, or Ko-fi). Once you leave profevale.com.ar or interact with embedded media, those third parties' privacy policies apply.</p>
        </section>

        <section class="prose-block">
          <h2>6. Children's privacy</h2>
          <p>Our articles and contact forms are intended for adults, educators, families, and organizations. We do not knowingly collect personal information from children under 13. If you believe a child has shared personal data via email, please contact us so we can delete it promptly.</p>
        </section>

        <section class="prose-block">
          <h2>7. Your rights and policy updates</h2>
          <p>You may request access to, correction of, or deletion of any personal information you have sent via email or the pre-registration form by writing to <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>. We may update this policy periodically; the latest revision date always appears at the top of this page.</p>
        </section>
      `
    },
    terminos: {
      schemaType: "WebPage",
      kicker: "Legal Notice",
      title: "Terms of Use & Legal Notice",
      metaTitle: "Terms of Use & Legal Notice | ProfeVale.IA",
      description:
        "Terms of use, intellectual property, educational scope, and editorial independence of profevale.com.ar (ProfeVale.IA).",
      lead:
        "By browsing profevale.com.ar you agree to these basic terms of use, designed to protect open educational work and provide clear rules for readers, educators, and organizations.",
      bodyHtml: `
        <section class="prose-block">
          <h2>1. Ownership and site purpose</h2>
          <p><strong>ProfeVale.IA</strong> (<code>profevale.com.ar</code>) is an educational and informational platform led by <strong>Valeria Alejandra Bodnar</strong>, focused on AI literacy, digital ethics, audiovisual production, and educational robotics with micro:bit.</p>
        </section>

        <section class="prose-block">
          <h2>2. Educational and informational scope</h2>
          <p>All articles, guides, visualizations, and resources are provided strictly for educational and informational purposes. While every article is grounded in verified sources and carefully audited before publication, content on this site does not constitute legal, medical, psychological, or financial advice.</p>
        </section>

        <section class="prose-block">
          <h2>3. Intellectual property &amp; classroom use</h2>
          <ul>
            <li><strong>Articles and text:</strong> you are welcome to share links and quote excerpts with clear attribution to <em>ProfeVale.IA</em> and a link back to the original page. Bulk scraping or full republication for commercial purposes without written permission is prohibited.</li>
            <li><strong>micro:bit apps:</strong> the free micro:bit web apps may be used freely in classrooms, workshops, and educational projects while preserving authorship attribution.</li>
            <li><strong>Illustrative images:</strong> article cover images carry clear disclosure when generated with Artificial Intelligence.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>4. Editorial independence and funding</h2>
          <p>This project is supported by workshops, audiovisual production, voluntary reader contributions (Ko-fi), and third-party contextual advertising in the editorial section. Advertising never influences topic selection, analysis, or the verified research sources cited in our articles.</p>
        </section>

        <section class="prose-block">
          <h2>5. External links</h2>
          <p>We include direct links to scientific repositories, public reports, and external tools so readers can inspect original sources. ProfeVale.IA is not responsible for the availability or content of external websites.</p>
        </section>

        <section class="prose-block">
          <h2>6. Contact and corrections</h2>
          <p>If you spot a factual error, broken link, or copyright concern, please write to <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> and it will be reviewed promptly.</p>
        </section>
      `
    },
    editorial: {
      schemaType: "AboutPage",
      kicker: "About the project",
      title: "About ProfeVale.IA & Editorial Policy",
      metaTitle: "About ProfeVale.IA & Editorial Policy | ProfeVale.IA",
      description:
        "Who is behind ProfeVale.IA, our pedagogical mission, our whitelist of verified research sources, and how every article is fact-checked before publication.",
      lead:
        "ProfeVale.IA is built on a simple conviction: understanding how artificial intelligence works is the best way to protect human autonomy, critical thinking, and dignity.",
      bodyHtml: `
        <section class="prose-block">
          <h2>Who is behind ProfeVale.IA</h2>
          <p>I am <strong>Valeria Alejandra Bodnar</strong> (Vale Bodnar / Profe Vale)—educator, bachelor in Educational Computing, systems analyst, audiovisual producer, and master's candidate in Transmedia Communication.</p>
          <p>My professional and missionary journey has spanned three continents: teaching in Argentina, software development in Italy, eight years of audiovisual production in Burundi, and educational robotics in Uruguay. Today I lead live online AI literacy workshops from scratch, tailored training for educators and NGOs, audiovisual production, and this open editorial publication.</p>
        </section>

        <section class="prose-block">
          <h2>Mission of AI Articles</h2>
          <p>Public debate around artificial intelligence often swings between hype and technical fearmongering. In <strong>AI Articles</strong>, I translate rigorous research into plain, thoughtful language so adults, educators, families, and workers can build informed judgment.</p>
        </section>

        <section class="prose-block">
          <h2>Whitelist of verified sources</h2>
          <p>Every published article is anchored exclusively in peer-reviewed studies, traceable academic preprints, or recognized independent watchdogs:</p>
          <ul>
            <li><strong>UNESCO</strong> (unesco.org)</li>
            <li><strong>Stanford HAI</strong> (hai.stanford.edu)</li>
            <li><strong>Ada Lovelace Institute</strong> (adalovelaceinstitute.org)</li>
            <li><strong>AlgorithmWatch</strong> (algorithmwatch.org)</li>
            <li><strong>ACM FAccT Conference Papers</strong> (facctconference.org)</li>
            <li><strong>arXiv</strong> (arxiv.org)</li>
            <li><strong>AI Ethics Lab</strong> (aiethicslab.com)</li>
          </ul>
          <p>Each piece includes a full citation, verified identifier (DOI or report reference), and a direct link to the original document at the bottom.</p>
        </section>

        <section class="prose-block">
          <h2>Transparent use of AI &amp; fact-checking</h2>
          <p>We use Artificial Intelligence tools to assist with research synthesis, drafting, multilingual translation (Spanish, English, Italian, and French), and editorial illustration, always under <strong>human editorial direction and factual review</strong>. Before publishing, we audit figures, dates, geographic scope, and claims against the primary source and visibly disclose AI assistance on both images and the transparency footer of each article.</p>
        </section>

        <section class="prose-block">
          <h2>Corrections policy</h2>
          <p>Accuracy requires accountability. If you notice an error or outdated figure in any article, please email <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> with the article URL so we can verify and update it across all four languages.</p>
        </section>
      `
    },
    contacto: {
      schemaType: "ContactPage",
      kicker: "Contact",
      title: "Get in touch",
      metaTitle: "Contact | ProfeVale.IA",
      description:
        "Official contact channels for ProfeVale.IA: AI workshops, micro:bit educational robotics, audiovisual production, editorial inquiries, and privacy requests.",
      lead:
        "Want to inquire about an AI workshop, training for your school or NGO, an audiovisual project, an editorial correction, or a privacy question? Here are the direct ways to reach me.",
      bodyHtml: `
        <section class="prose-block">
          <h2>Direct email</h2>
          <p>The fastest way to reach me is by email at <a href="mailto:profevalebod@gmail.com"><strong>profevalebod@gmail.com</strong></a>. I personally reply to messages from Esquel, Chubut, Argentina.</p>
          <ul>
            <li><strong>AI workshops &amp; training:</strong> for individuals, groups, educators, companies, and NGOs.</li>
            <li><strong>micro:bit educational robotics:</strong> training and questions about the free classroom web apps.</li>
            <li><strong>Audiovisual production:</strong> videos with and without AI for organizations and educational projects.</li>
            <li><strong>Editorial &amp; privacy:</strong> source suggestions, corrections, or personal data inquiries.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>2027 themed workshops pre-registration</h2>
          <p>If you'd like to be notified when any of the 12 small-group themed workshops open, you can share your interest with no obligation via the <a href="https://forms.gle/5QuoFDLNdekgndUs9" target="_blank" rel="noopener noreferrer">pre-registration form</a>.</p>
        </section>

        <section class="prose-block">
          <h2>Official channels</h2>
          <ul>
            <li>Professional Instagram: <a href="https://www.instagram.com/profevale.ia/" target="_blank" rel="noopener noreferrer">@profevale.ia</a></li>
            <li>Personal Instagram: <a href="https://www.instagram.com/vale.bodnar/" target="_blank" rel="noopener noreferrer">@vale.bodnar</a></li>
            <li>Children's YouTube channel: <a href="https://www.youtube.com/channel/UC18zBuJiGGoRhRqn-49vBqg" target="_blank" rel="noopener noreferrer">CantaLuz Kids</a></li>
            <li>Voluntary project support: <a href="https://ko-fi.com/profevale" target="_blank" rel="noopener noreferrer">Ko-fi · ProfeVale</a></li>
          </ul>
        </section>
      `
    }
  },
  it: {
    privacidad: {
      schemaType: "WebPage",
      kicker: "Privacy e Cookie",
      title: "Informativa sulla Privacy",
      metaTitle: "Informativa sulla Privacy e Cookie | ProfeVale.IA",
      description:
        "Come trattiamo i dati personali, quali cookie utilizziamo (inclusi Google Analytics e Google AdSense) e come gestire le preferenze su profevale.com.ar.",
      lead:
        "Su ProfeVale.IA teniamo alla privacy e alla trasparenza. In questa pagina spiego in modo chiaro quali dati vengono raccolti visitando profevale.com.ar, come funzionano i cookie e quali diritti hai.",
      bodyHtml: `
        <section class="prose-block">
          <h2>1. Titolare del sito</h2>
          <p>Il sito web <strong>profevale.com.ar</strong> (ProfeVale.IA) è realizzato e gestito da <strong>Valeria Alejandra Bodnar</strong> (Profe Vale), con sede di riferimento a Esquel, Chubut, Argentina. Per qualsiasi domanda su privacy o protezione dei dati puoi scrivere a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>.</p>
        </section>

        <section class="prose-block">
          <h2>2. Dati raccolti e finalità</h2>
          <ul>
            <li><strong>Navigazione generale:</strong> questo sito è statico e non richiede registrazione né creazione di account per leggere gli articoli o usare gli strumenti didattici.</li>
            <li><strong>Preferenze locali del browser:</strong> salviamo solo impostazioni locali nel <code>localStorage</code> del tuo dispositivo (lingua selezionata e opzione di testo ingrandito), che non vengono inviate a nostri server.</li>
            <li><strong>Email e moduli:</strong> quando scrivi a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> o compili il modulo di preiscrizione ai laboratori (ospitato su Google Forms), uso i dati inviati esclusivamente per risponderti o avvisarti dell'apertura dei laboratori scelti. Non vendiamo né cediamo indirizzi email a terzi.</li>
            <li><strong>Statistiche di traffico:</strong> il sito utilizza Google Tag Manager e strumenti di analisi web per raccogliere dati aggregati sulle visite e migliorare i contenuti educativi.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>3. Pubblicità di terze parti e cookie di Google AdSense</h2>
          <p>Nella sezione editoriale <strong>Articoli IA</strong> possiamo mostrare annunci gestiti tramite <strong>Google AdSense</strong> per mantenere gratuiti e accessibili i contenuti divulgativi.</p>
          <ul>
            <li>Fornitori di terze parti, tra cui <strong>Google</strong>, utilizzano cookie per pubblicare annunci basati sulle visite precedenti dell'utente a questo sito web o ad altri siti web su Internet.</li>
            <li>L'uso dei cookie pubblicitari da parte di Google consente a Google e ai suoi partner di mostrare annunci basati sulle visite a questo sito e/o ad altri siti su Internet.</li>
            <li>Puoi disattivare la pubblicità personalizzata in qualsiasi momento visitando le <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Impostazioni annunci di Google</a>.</li>
            <li>Puoi inoltre disattivare i cookie di terze parti per la pubblicità personalizzata su <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.</li>
            <li>Per maggiori informazioni su come Google utilizza i dati sui siti partner, consulta <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Modalità di utilizzo da parte di Google dei dati raccolti da siti o app che usano i nostri servizi</a>.</li>
          </ul>
          <p>Puoi sempre bloccare o eliminare i cookie dalle impostazioni del tuo browser.</p>
        </section>

        <section class="prose-block">
          <h2>4. App didattiche micro:bit (fotocamera e Bluetooth)</h2>
          <p>Le app web gratuite per <strong>micro:bit</strong> presenti sul sito funzionano <strong>interamente in locale nel tuo browser</strong>. Quando autorizzi fotocamera o Bluetooth per un'attività di robotica educativa, immagini e segnali vengono elaborati in tempo reale sul tuo dispositivo e <strong>non vengono mai caricati, registrati né archiviati</strong> sui server di ProfeVale.IA.</p>
        </section>

        <section class="prose-block">
          <h2>5. Link esterni e contenuti incorporati</h2>
          <p>Gli articoli contengono link diretti a ricerche originali e piattaforme esterne (YouTube, Instagram, Google Forms, Ko-fi). Uscendo da profevale.com.ar si applicano le informative sulla privacy di ciascun servizio esterno.</p>
        </section>

        <section class="prose-block">
          <h2>6. Privacy dei minori</h2>
          <p>Gli articoli e i moduli di contatto sono rivolti ad adulti, docenti, famiglie e organizzazioni. Non raccogliamo consapevolmente dati personali di minori di 13 anni. Se ritieni che un minore abbia inviato dati via email, scrivimi e li eliminerò immediatamente.</p>
        </section>

        <section class="prose-block">
          <h2>7. Diritti dell'utente e aggiornamenti</h2>
          <p>Puoi richiedere in ogni momento l'accesso, la rettifica o la cancellazione dei dati inviati via email o modulo scrivendo a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>. Questa informativa può essere aggiornata periodicamente; la data di aggiornamento è indicata in cima alla pagina.</p>
        </section>
      `
    },
    terminos: {
      schemaType: "WebPage",
      kicker: "Note Legali",
      title: "Termini d'Uso e Note Legali",
      metaTitle: "Termini d'Uso e Note Legali | ProfeVale.IA",
      description:
        "Condizioni d'uso, proprietà intellettuale, finalità didattica e indipendenza editoriale di profevale.com.ar (ProfeVale.IA).",
      lead:
        "Navigando su profevale.com.ar accetti queste condizioni d'uso essenziali, pensate per tutelare il lavoro educativo aperto e offrire trasparenza a lettori, docenti e organizzazioni.",
      bodyHtml: `
        <section class="prose-block">
          <h2>1. Titolarità e finalità</h2>
          <p><strong>ProfeVale.IA</strong> (<code>profevale.com.ar</code>) è un progetto educativo e divulgativo diretto da <strong>Valeria Alejandra Bodnar</strong>, dedicato ad alfabetizzazione sull'IA, etica digitale, produzione audiovisiva e robotica educativa con micro:bit.</p>
        </section>

        <section class="prose-block">
          <h2>2. Carattere divulgativo ed educativo</h2>
          <p>Articoli, guide e risorse hanno finalità esclusivamente educative e informative. Nonostante la verifica rigorosa delle fonti, i contenuti non sostituiscono consulenze legali, mediche, psicologiche o finanziarie professionali.</p>
        </section>

        <section class="prose-block">
          <h2>3. Proprietà intellettuale e uso didattico</h2>
          <ul>
            <li><strong>Articoli e testi:</strong> puoi condividere i link e citare estratti con chiara attribuzione a <em>ProfeVale.IA</em> e link alla pagina originale. È vietata la copia automatica o la ripubblicazione integrale a fini commerciali senza autorizzazione scritta.</li>
            <li><strong>App micro:bit:</strong> le applicazioni web gratuite possono essere usate liberamente in classe e nei laboratori scolastici mantenendo il riferimento all'autrice.</li>
            <li><strong>Immagini illustrative:</strong> le immagini di copertina generate con Intelligenza Artificiale riportano sempre un'indicazione visibile.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>4. Indipendenza editoriale e sostenibilità</h2>
          <p>Il sito si sostiene tramite laboratori formativi, produzioni audiovisive, contributi volontari (Ko-fi) e pubblicità contestuale di terzi nella sezione editoriale. La pubblicità non influenza mai la scelta dei temi, le analisi né le fonti citate.</p>
        </section>

        <section class="prose-block">
          <h2>5. Link a siti esterni</h2>
          <p>Includiamo collegamenti diretti a ricerche e strumenti esterni per consentire la verifica delle fonti originali. ProfeVale.IA non è responsabile dei contenuti o della disponibilità di siti esterni.</p>
        </section>

        <section class="prose-block">
          <h2>6. Contatti e segnalazioni</h2>
          <p>Per segnalare errori, link non funzionanti o questioni di copyright, scrivi a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>.</p>
        </section>
      `
    },
    editorial: {
      schemaType: "AboutPage",
      kicker: "Il progetto",
      title: "Chi è ProfeVale.IA e Politica Editoriale",
      metaTitle: "Chi è ProfeVale.IA e Politica Editoriale | ProfeVale.IA",
      description:
        "Chi c'è dietro ProfeVale.IA, la nostra missione pedagogica, le fonti verificate accettate e il processo di verifica fattuale prima della pubblicazione.",
      lead:
        "ProfeVale.IA nasce da una convinzione semplice: capire come funziona l'intelligenza artificiale è il modo migliore per proteggere la nostra autonomia, il pensiero critico e la dignità umana.",
      bodyHtml: `
        <section class="prose-block">
          <h2>Chi c'è dietro ProfeVale.IA</h2>
          <p>Sono <strong>Valeria Alejandra Bodnar</strong> (Vale Bodnar / Profe Vale), docente, laureata in Informatica Educativa, analista di sistemi, produttrice audiovisiva e studentessa di master in Comunicazione Transmediale.</p>
          <p>Il mio percorso professionale e missionario ha attraversato tre continenti: docenza in Argentina, programmazione in Italia, otto anni di produzione audiovisiva in Burundi e robotica educativa in Uruguay. Oggi conduco laboratori online di introduzione all'IA da zero, percorsi per scuole e ONG, produzioni audiovisive e questa redazione aperta.</p>
        </section>

        <section class="prose-block">
          <h2>Missione di Articoli IA</h2>
          <p>In <strong>Articoli IA</strong> traduco ricerche solide e indipendenti in un linguaggio accessibile e rigoroso, affinché adulti, docenti, famiglie e lavoratori possano orientarsi senza tecnicismi né allarmismi.</p>
        </section>

        <section class="prose-block">
          <h2>Elenco di fonti verificate</h2>
          <p>Ogni articolo pubblicato nasce esclusivamente da ricerche sottoposte a revisione paritaria, preprint accademici tracciabili o osservatori indipendenti riconosciuti:</p>
          <ul>
            <li><strong>UNESCO</strong> (unesco.org)</li>
            <li><strong>Stanford HAI</strong> (hai.stanford.edu)</li>
            <li><strong>Ada Lovelace Institute</strong> (adalovelaceinstitute.org)</li>
            <li><strong>AlgorithmWatch</strong> (algorithmwatch.org)</li>
            <li><strong>ACM FAccT Conference Papers</strong> (facctconference.org)</li>
            <li><strong>arXiv</strong> (arxiv.org)</li>
            <li><strong>AI Ethics Lab</strong> (aiethicslab.com)</li>
          </ul>
          <p>Ogni nota riporta in fondo la citazione completa, l'identificatore verificato e il link diretto al documento originale.</p>
        </section>

        <section class="prose-block">
          <h2>Uso trasparente dell'IA e verifica fattuale</h2>
          <p>Utilizziamo strumenti di Intelligenza Artificiale a supporto della ricerca, della redazione preliminare, della traduzione (spagnolo, inglese, italiano e francese) e dell'illustrazione editoriale, sempre sotto <strong>curatela e verifica umana</strong>. Prima della pubblicazione controlliamo dati, cifre, date e citazioni rispetto alla fonte originale e segnaliamo in modo trasparente l'assistenza dell'IA.</p>
        </section>

        <section class="prose-block">
          <h2>Politica di rettifica</h2>
          <p>Se riscontri un'imprecisione o un dato superato in un articolo, scrivi a <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> indicando il link: verificherò e aggiornerò il testo in tutte e quattro le lingue.</p>
        </section>
      `
    },
    contacto: {
      schemaType: "ContactPage",
      kicker: "Contatti",
      title: "Scriviamoci",
      metaTitle: "Contatti | ProfeVale.IA",
      description:
        "Canali ufficiali di contatto di ProfeVale.IA per laboratori di IA, robotica educativa con micro:bit, produzione audiovisiva, redazione e privacy.",
      lead:
        "Vuoi informazioni su un laboratorio di IA, una formazione per la tua scuola o organizzazione, un progetto audiovisivo, una segnalazione editoriale o una richiesta sulla privacy? Ecco i canali diretti.",
      bodyHtml: `
        <section class="prose-block">
          <h2>Email diretta</h2>
          <p>Il modo più rapido per contattarmi è scrivere a <a href="mailto:profevalebod@gmail.com"><strong>profevalebod@gmail.com</strong></a>. Rispondo personalmente da Esquel, Chubut, Argentina.</p>
          <ul>
            <li><strong>Laboratori e formazione sull'IA:</strong> per privati, gruppi, docenti, aziende e ONG.</li>
            <li><strong>Robotica educativa con micro:bit:</strong> corsi e domande sulle app gratuite.</li>
            <li><strong>Produzione audiovisiva:</strong> video con e senza IA per organizzazioni e progetti educativi.</li>
            <li><strong>Redazione e privacy:</strong> suggerimenti di fonti, rettifiche o richieste sui dati personali.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>Preiscrizione ai laboratori tematici 2027</h2>
          <p>Per essere avvisato all'apertura dei 12 laboratori tematici in piccoli gruppi, puoi compilare senza impegno il <a href="https://forms.gle/5QuoFDLNdekgndUs9" target="_blank" rel="noopener noreferrer">modulo di preiscrizione</a>.</p>
        </section>

        <section class="prose-block">
          <h2>Canali ufficiali</h2>
          <ul>
            <li>Instagram professionale: <a href="https://www.instagram.com/profevale.ia/" target="_blank" rel="noopener noreferrer">@profevale.ia</a></li>
            <li>Instagram personale: <a href="https://www.instagram.com/vale.bodnar/" target="_blank" rel="noopener noreferrer">@vale.bodnar</a></li>
            <li>Canale YouTube per bambini: <a href="https://www.youtube.com/channel/UC18zBuJiGGoRhRqn-49vBqg" target="_blank" rel="noopener noreferrer">CantaLuz Kids</a></li>
            <li>Sostegno volontario al progetto: <a href="https://ko-fi.com/profevale" target="_blank" rel="noopener noreferrer">Ko-fi · ProfeVale</a></li>
          </ul>
        </section>
      `
    }
  },
  fr: {
    privacidad: {
      schemaType: "WebPage",
      kicker: "Confidentialité et Cookies",
      title: "Politique de Confidentialité",
      metaTitle: "Politique de Confidentialité et Cookies | ProfeVale.IA",
      description:
        "Comment vos données personnelles sont protégées, quels cookies sont utilisés (dont Google Analytics et Google AdSense) et comment gérer vos préférences sur profevale.com.ar.",
      lead:
        "Sur ProfeVale.IA, la confidentialité et la transparence sont essentielles. Cette page explique clairement quelles données sont collectées lors de votre visite sur profevale.com.ar, comment les cookies sont utilisés et quels sont vos droits.",
      bodyHtml: `
        <section class="prose-block">
          <h2>1. Responsable du site</h2>
          <p>Le site <strong>profevale.com.ar</strong> (ProfeVale.IA) est conçu et administré par <strong>Valeria Alejandra Bodnar</strong> (Profe Vale), basée à Esquel, Chubut, Argentine. Pour toute question relative à la confidentialité ou à la protection des données, écrivez à <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>.</p>
        </section>

        <section class="prose-block">
          <h2>2. Données collectées et finalités</h2>
          <ul>
            <li><strong>Navigation générale :</strong> ce site est statique et ne nécessite ni inscription ni création de compte pour lire les articles ou utiliser les outils pédagogiques.</li>
            <li><strong>Préférences locales du navigateur :</strong> seuls des réglages locaux sont stockés dans le <code>localStorage</code> de votre appareil (langue choisie et option de texte agrandi) ; ils ne sont envoyés à aucun serveur propre.</li>
            <li><strong>E-mails et formulaires :</strong> lorsque vous écrivez à <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> ou remplissez le formulaire de préinscription aux ateliers (hébergé sur Google Forms), vos coordonnées servent uniquement à vous répondre ou à vous prévenir de l'ouverture des ateliers demandés. Nous ne vendons ni ne cédons jamais d'adresses e-mail à des tiers.</li>
            <li><strong>Mesure d'audience :</strong> le site utilise Google Tag Manager et des outils d'analyse web afin d'obtenir des statistiques agrégées de fréquentation et d'améliorer les contenus éducatifs.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>3. Publicité tierce et cookies Google AdSense</h2>
          <p>Dans la rubrique éditoriale <strong>Articles IA</strong>, nous pouvons afficher des annonces diffusées via <strong>Google AdSense</strong> afin de maintenir l'accès gratuit et ouvert aux articles.</p>
          <ul>
            <li>Des fournisseurs tiers, y compris <strong>Google</strong>, utilisent des cookies pour diffuser des annonces en fonction des visites antérieures d'un internaute sur ce site web ou sur d'autres sites web.</li>
            <li>Grâce aux cookies publicitaires, Google et ses partenaires adaptent les annonces diffusées auprès des visiteurs en fonction de leur navigation sur ce site et/ou d'autres sites Internet.</li>
            <li>Vous pouvez désactiver la publicité personnalisée à tout moment dans les <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Paramètres des annonces Google</a>.</li>
            <li>Vous pouvez également désactiver les cookies de fournisseurs tiers pour la publicité personnalisée sur <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">www.aboutads.info</a>.</li>
            <li>Pour savoir comment Google utilise les données lorsque vous consultez des sites partenaires, consultez <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Comment Google utilise certaines données collectées lorsque vous utilisez des sites ou applications partenaires</a>.</li>
          </ul>
          <p>Vous pouvez aussi paramétrer votre navigateur à tout moment pour bloquer ou supprimer les cookies.</p>
        </section>

        <section class="prose-block">
          <h2>4. Applications éducatives micro:bit (caméra et Bluetooth)</h2>
          <p>Les applications web gratuites pour <strong>micro:bit</strong> proposées sur ce site fonctionnent <strong>intégralement en local dans votre navigateur</strong>. Lorsque vous autorisez l'accès à la caméra ou au Bluetooth pour une activité de robotique éducative, les images et signaux sont traités en temps réel sur votre appareil et ne sont <strong>jamais téléversés, enregistrés ni stockés</strong> sur les serveurs de ProfeVale.IA.</p>
        </section>

        <section class="prose-block">
          <h2>5. Liens externes et contenus intégrés</h2>
          <p>Nos articles renvoient vers des études originales et des plateformes tierces (YouTube, Instagram, Google Forms, Ko-fi). En quittant profevale.com.ar, les politiques de confidentialité de ces services externes s'appliquent.</p>
        </section>

        <section class="prose-block">
          <h2>6. Protection des mineurs</h2>
          <p>Les articles et formulaires de contact s'adressent aux adultes, enseignants, familles et organisations. Nous ne collectons pas sciemment de données personnelles d'enfants de moins de 13 ans. Si un mineur nous a transmis des informations par e-mail, écrivez-moi pour leur suppression immédiate.</p>
        </section>

        <section class="prose-block">
          <h2>7. Vos droits et mises à jour</h2>
          <p>Vous pouvez demander à tout moment l'accès, la rectification ou la suppression des données transmises par e-mail ou formulaire en écrivant à <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>. Cette politique peut être mise à jour ; la date de révision figure toujours en haut de page.</p>
        </section>
      `
    },
    terminos: {
      schemaType: "WebPage",
      kicker: "Mentions Légales",
      title: "Conditions d'Utilisation et Mentions Légales",
      metaTitle: "Conditions d'Utilisation et Mentions Légales | ProfeVale.IA",
      description:
        "Conditions d'utilisation, propriété intellectuelle, portée éducative et indépendance éditoriale de profevale.com.ar (ProfeVale.IA).",
      lead:
        "En naviguant sur profevale.com.ar, vous acceptez ces conditions d'utilisation destinées à protéger ce travail éducatif ouvert et à offrir un cadre clair aux lecteurs, enseignants et organisations.",
      bodyHtml: `
        <section class="prose-block">
          <h2>1. Éditeur et objectif du site</h2>
          <p><strong>ProfeVale.IA</strong> (<code>profevale.com.ar</code>) est un espace éducatif et d'information dirigé par <strong>Valeria Alejandra Bodnar</strong>, dédié à l'éducation à l'intelligence artificielle, à l'éthique numérique, à la production audiovisuelle et à la robotique éducative avec micro:bit.</p>
        </section>

        <section class="prose-block">
          <h2>2. Portée informative et pédagogique</h2>
          <p>Les articles, guides et ressources publiés ont une vocation strictement éducative et informative. Malgré une vérification rigoureuse des sources, ils ne remplacent pas un avis juridique, médical, psychologique ou financier professionnel.</p>
        </section>

        <section class="prose-block">
          <h2>3. Propriété intellectuelle et usage en classe</h2>
          <ul>
            <li><strong>Articles et textes :</strong> vous pouvez partager les liens et citer des extraits avec mention claire de <em>ProfeVale.IA</em> et lien vers la page source. L'extraction massive ou la republication intégrale à des fins commerciales sans autorisation écrite est interdite.</li>
            <li><strong>Applications micro:bit :</strong> les applications web gratuites peuvent être utilisées librement en classe et en atelier tout en conservant la mention d'auteur.</li>
            <li><strong>Images illustratives :</strong> les images de couverture générées par Intelligence Artificielle comportent systématiquement une mention visible.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>4. Indépendance éditoriale et financement</h2>
          <p>Ce site est soutenu par des ateliers de formation, des productions audiovisuelles, des contributions volontaires (Ko-fi) et de la publicité contextuelle tierce dans la rubrique éditoriale. La publicité n'influence jamais le choix des sujets, l'analyse ni les sources scientifiques citées.</p>
        </section>

        <section class="prose-block">
          <h2>5. Liens vers des sites tiers</h2>
          <p>Nous incluons des liens directs vers des recherches et outils externes pour permettre la vérification des données originales. ProfeVale.IA n'est pas responsable du contenu ni de la disponibilité des sites tiers.</p>
        </section>

        <section class="prose-block">
          <h2>6. Contact et signalement</h2>
          <p>Pour signaler une erreur factuelle, un lien rompu ou une question de droit d'auteur, écrivez à <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a>.</p>
        </section>
      `
    },
    editorial: {
      schemaType: "AboutPage",
      kicker: "À propos du projet",
      title: "À propos de ProfeVale.IA et Politique Éditoriale",
      metaTitle: "À propos de ProfeVale.IA et Politique Éditoriale | ProfeVale.IA",
      description:
        "Qui se cache derrière ProfeVale.IA, notre mission pédagogique, notre liste blanche de sources vérifiées et notre processus de vérification factuelle.",
      lead:
        "ProfeVale.IA repose sur une conviction simple : comprendre le fonctionnement de l'intelligence artificielle est la meilleure manière de préserver notre autonomie, notre esprit critique et ce qui nous rend humains.",
      bodyHtml: `
        <section class="prose-block">
          <h2>Qui est derrière ProfeVale.IA</h2>
          <p>Je suis <strong>Valeria Alejandra Bodnar</strong> (Vale Bodnar / Profe Vale), enseignante, diplômée en Informatique Éducative, analyste de systèmes, productrice audiovisuelle et étudiante en master de Communication Transmédia.</p>
          <p>Mon parcours professionnel et missionnaire s'est déployé sur trois continents : enseignement en Argentine, programmation en Italie, huit ans de production audiovisuelle au Burundi et robotique éducative en Uruguay. Aujourd'hui, j'anime des ateliers d'initiation à l'IA en ligne, des formations pour enseignants et ONG, des productions audiovisuelles et cette rédaction ouverte.</p>
        </section>

        <section class="prose-block">
          <h2>Mission de la rubrique Articles IA</h2>
          <p>Dans <strong>Articles IA</strong>, je traduis des recherches rigoureuses en un langage clair et accessible afin que les adultes, enseignants, familles et professionnels puissent forger leur propre jugement sans jargon ni alarmisme.</p>
        </section>

        <section class="prose-block">
          <h2>Liste blanche de sources vérifiées</h2>
          <p>Chaque article publié s'appuie exclusivement sur des études évaluées par des pairs, des prépublications académiques traçables ou des observatoires indépendants reconnus :</p>
          <ul>
            <li><strong>UNESCO</strong> (unesco.org)</li>
            <li><strong>Stanford HAI</strong> (hai.stanford.edu)</li>
            <li><strong>Ada Lovelace Institute</strong> (adalovelaceinstitute.org)</li>
            <li><strong>AlgorithmWatch</strong> (algorithmwatch.org)</li>
            <li><strong>ACM FAccT Conference Papers</strong> (facctconference.org)</li>
            <li><strong>arXiv</strong> (arxiv.org)</li>
            <li><strong>AI Ethics Lab</strong> (aiethicslab.com)</li>
          </ul>
          <p>Chaque article inclut en bas de page la citation complète, l'identifiant vérifié et le lien direct vers le document d'origine.</p>
        </section>

        <section class="prose-block">
          <h2>Usage transparent de l'IA et vérification factuelle</h2>
          <p>Nous utilisons des outils d'Intelligence Artificielle en appui à la recherche, à la rédaction préliminaire, à la traduction (espagnol, anglais, italien et français) et à l'illustration éditoriale, toujours sous <strong>direction et vérification humaine</strong>. Avant publication, chaque chiffre, date et affirmation est vérifié par rapport à la source originale, et l'assistance de l'IA est clairement indiquée.</p>
        </section>

        <section class="prose-block">
          <h2>Politique de corrections</h2>
          <p>Si vous repérez une imprécision ou une donnée obsolète dans un article, écrivez à <a href="mailto:profevalebod@gmail.com">profevalebod@gmail.com</a> en indiquant le lien : l'article sera vérifié et corrigé dans les quatre langues.</p>
        </section>
      `
    },
    contacto: {
      schemaType: "ContactPage",
      kicker: "Contact",
      title: "Écrivons-nous",
      metaTitle: "Contact | ProfeVale.IA",
      description:
        "Canaux officiels de contact de ProfeVale.IA pour les ateliers d'IA, la robotique éducative avec micro:bit, la production audiovisuelle, la rédaction et la confidentialité.",
      lead:
        "Vous souhaitez des informations sur un atelier d'IA, une formation pour votre école ou ONG, un projet audiovisuel, une remarque éditoriale ou une demande liée à la confidentialité ? Voici comment me joindre directement.",
      bodyHtml: `
        <section class="prose-block">
          <h2>E-mail direct</h2>
          <p>Le moyen le plus simple est d'écrire à <a href="mailto:profevalebod@gmail.com"><strong>profevalebod@gmail.com</strong></a>. Je réponds personnellement depuis Esquel, Chubut, Argentine.</p>
          <ul>
            <li><strong>Ateliers et formations IA :</strong> pour particuliers, groupes, enseignants, entreprises et ONG.</li>
            <li><strong>Robotique éducative avec micro:bit :</strong> formations et questions sur les applications gratuites.</li>
            <li><strong>Production audiovisuelle :</strong> vidéos avec ou sans IA pour organisations et projets éducatifs.</li>
            <li><strong>Rédaction et confidentialité :</strong> suggestions de sources, corrections ou demandes sur vos données personnelles.</li>
          </ul>
        </section>

        <section class="prose-block">
          <h2>Préinscription aux ateliers thématiques 2027</h2>
          <p>Pour être informé(e) de l'ouverture des 12 ateliers thématiques en petits groupes, vous pouvez remplir sans engagement le <a href="https://forms.gle/5QuoFDLNdekgndUs9" target="_blank" rel="noopener noreferrer">formulaire de préinscription</a>.</p>
        </section>

        <section class="prose-block">
          <h2>Réseaux officiels</h2>
          <ul>
            <li>Instagram professionnel : <a href="https://www.instagram.com/profevale.ia/" target="_blank" rel="noopener noreferrer">@profevale.ia</a></li>
            <li>Instagram personnel : <a href="https://www.instagram.com/vale.bodnar/" target="_blank" rel="noopener noreferrer">@vale.bodnar</a></li>
            <li>Chaîne YouTube jeunesse : <a href="https://www.youtube.com/channel/UC18zBuJiGGoRhRqn-49vBqg" target="_blank" rel="noopener noreferrer">CantaLuz Kids</a></li>
            <li>Soutien volontaire au projet : <a href="https://ko-fi.com/profevale" target="_blank" rel="noopener noreferrer">Ko-fi · ProfeVale</a></li>
          </ul>
        </section>
      `
    }
  }
};

function renderHreflangTags(slug) {
  return [
    ...SUPPORTED_LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${escapeHtml(getLegalUrl(l, slug))}">`),
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(getLegalUrl("es", slug))}">`
  ].join("\n  ");
}

function renderLangSwitcher(currentLang, slug, ariaLabel) {
  const depth = currentLang === "es" ? 1 : 2;
  const links = SUPPORTED_LANGS.map((l) => {
    const href = getLegalHref(l, slug, depth);
    const isCurrent = l === currentLang;
    return `<a href="${escapeHtml(href)}" lang="${l}" hreflang="${l}" data-set-lang="${l}" title="${escapeHtml(LANG_META[l].name)}"${isCurrent ? ' aria-current="page"' : ""}>${LANG_META[l].label}</a>`;
  }).join(" ");
  return `<nav class="lang-switch" aria-label="${escapeHtml(ariaLabel)}">${links}</nav>`;
}

function renderLegalPage(lang, slug, assetVersions = {}) {
  const ui = UI_STRINGS[lang];
  const meta = LANG_META[lang];
  const page = LEGAL_CONTENT[lang][slug];
  const depth = lang === "es" ? 1 : 2;
  const rootPrefix = "../".repeat(depth);
  const siteHomeHref = lang === "es" ? "../" : `../../${lang}/`;
  const articlesIndexHref = lang === "es" ? "../articulos/" : `../../articulos/${lang}/`;
  const feedHref = lang === "es" ? "../articulos/feed.xml" : `../../articulos/${lang}/feed.xml`;
  const canonicalUrl = getLegalUrl(lang, slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": page.schemaType,
    name: page.title,
    description: page.description,
    url: canonicalUrl,
    inLanguage: meta.htmlLang,
    isPartOf: {
      "@type": "WebSite",
      name: "ProfeVale.IA",
      url: `${BASE_URL}/`
    },
    publisher: {
      "@type": "Organization",
      name: "ProfeVale.IA",
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/LogoProfeVale.png`
      }
    }
  };

  return `<!DOCTYPE html>
<html lang="${meta.htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(page.metaTitle)}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  ${renderHreflangTags(slug)}
  <meta name="robots" content="index, follow">
  <meta name="author" content="Valeria Alejandra Bodnar">
  <meta name="theme-color" content="#005388">
  <meta name="google-adsense-account" content="ca-pub-2853501498139214">
  <link rel="icon" type="image/svg+xml" href="${rootPrefix}favicon.svg">
  <link rel="icon" type="image/png" href="${rootPrefix}LogoProfeVale.png">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${meta.ogLocale}">
  <meta property="og:site_name" content="ProfeVale.IA">
  <meta property="og:title" content="${escapeHtml(page.metaTitle)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${BASE_URL}/og-profevale.png">
  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Montserrat:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${rootPrefix}articulos/assets/redaccion.css${assetVersions.css ? `?v=${assetVersions.css}` : ""}">
  <style>
    .legal-meta-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin-top: 1.25rem;
      padding-top: 1rem;
      border-top: 1px solid var(--pv-borde);
      font-size: 0.9rem;
      color: var(--pv-suave);
    }
    .legal-nav-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 2.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--pv-borde);
    }
    .legal-nav-pills a {
      display: inline-flex;
      align-items: center;
      padding: 0.5rem 1rem;
      border-radius: 999rem;
      border: 1.5px solid var(--pv-borde-fuerte);
      background: var(--pv-blanco);
      font-size: 0.875rem;
      font-weight: 600;
      text-decoration: none;
      color: var(--pv-azul);
      transition: background 0.2s, border-color 0.2s;
    }
    .legal-nav-pills a:hover {
      background: var(--pv-azul-claro);
      border-color: var(--pv-azul);
    }
    .legal-nav-pills a[aria-current="page"] {
      background: var(--pv-azul);
      border-color: var(--pv-azul);
      color: #fff;
    }
  </style>
  <script type="module" src="${rootPrefix}articulos/assets/redaccion.js${assetVersions.js ? `?v=${assetVersions.js}` : ""}"></script>
</head>
<body class="page-article">
  <a href="#contenido-principal" class="skip-link visually-hidden">${escapeHtml(ui.skipToContent)}</a>

  <header class="site-header">
    <div class="header-inner">
      <a class="site-logo" href="${escapeHtml(siteHomeHref)}">
        ${LOGO_SVG}
        <span class="site-logo-text">
          <span class="site-logo-brand">ProfeVale.IA</span>
          <span class="site-logo-sub">${escapeHtml(page.kicker)}</span>
        </span>
      </a>

      <div class="header-controls">
        ${renderLangSwitcher(lang, slug, ui.langAria)}

        <nav class="site-nav" aria-label="${escapeHtml(ui.navAria)}">
          <button
            class="menu-button"
            type="button"
            popovertarget="site-menu"
            popovertargetaction="toggle"
            aria-controls="site-menu"
          >
            <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <path d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <span>${escapeHtml(ui.menuButton)}</span>
          </button>

          <ul id="site-menu" class="site-menu" popover="auto">
            <li><a href="${escapeHtml(siteHomeHref)}">${escapeHtml(ui.navHome)}</a></li>
            <li><a href="${escapeHtml(articlesIndexHref)}">${escapeHtml(ui.navArticles)}</a></li>
            <li><a href="${escapeHtml(getLegalHref(lang, "editorial", depth))}"${slug === "editorial" ? ' aria-current="page"' : ""}>${escapeHtml(ui.footerEditorial)}</a></li>
            <li><a href="${escapeHtml(getLegalHref(lang, "contacto", depth))}"${slug === "contacto" ? ' aria-current="page"' : ""}>${escapeHtml(ui.footerContactPage)}</a></li>
          </ul>
        </nav>
      </div>
    </div>
  </header>

  <main class="article-main">
    <article class="article-shell">
      <header class="article-hero container">
        <nav class="breadcrumb" aria-label="${escapeHtml(ui.breadcrumbAria)}">
          <ol>
            <li><a href="${escapeHtml(siteHomeHref)}">${escapeHtml(ui.breadcrumbHome)}</a></li>
            <li aria-current="page">${escapeHtml(page.title)}</li>
          </ol>
        </nav>

        <span class="kicker">${escapeHtml(page.kicker)}</span>
        <h1 id="contenido-principal" tabindex="-1">${escapeHtml(page.title)}</h1>
        <p class="article-summary">${escapeHtml(page.lead)}</p>

        <div class="legal-meta-bar">
          <span>${escapeHtml(UPDATED_LABEL[lang])}</span>
          <button
            type="button"
            class="tool-btn"
            data-font-scale="toggle"
            data-msg-on="${escapeHtml(ui.fontScaleOn)}"
            data-msg-off="${escapeHtml(ui.fontScaleOff)}"
            aria-pressed="false"
          >
            <span aria-hidden="true">A+</span> ${escapeHtml(ui.fontScaleLabel)}
          </button>
        </div>
      </header>

      <div class="article-body container">
        ${page.bodyHtml}

        <nav class="legal-nav-pills" aria-label="${escapeHtml(ui.footerNavAria)}">
          <a href="${escapeHtml(getLegalHref(lang, "editorial", depth))}"${slug === "editorial" ? ' aria-current="page"' : ""}>${escapeHtml(ui.footerEditorial)}</a>
          <a href="${escapeHtml(getLegalHref(lang, "privacidad", depth))}"${slug === "privacidad" ? ' aria-current="page"' : ""}>${escapeHtml(ui.footerPrivacy)}</a>
          <a href="${escapeHtml(getLegalHref(lang, "terminos", depth))}"${slug === "terminos" ? ' aria-current="page"' : ""}>${escapeHtml(ui.footerTerms)}</a>
          <a href="${escapeHtml(getLegalHref(lang, "contacto", depth))}"${slug === "contacto" ? ' aria-current="page"' : ""}>${escapeHtml(ui.footerContactPage)}</a>
        </nav>
      </div>
    </article>
  </main>

  <div id="live-announcer" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <p class="footer-brand">ProfeVale.IA</p>
        <p class="footer-desc">${escapeHtml(ui.footerDesc)}</p>
      </div>
      <nav class="footer-nav" aria-label="${escapeHtml(ui.footerNavAria)}">
        <ul>
          <li><a href="${escapeHtml(siteHomeHref)}">${escapeHtml(ui.footerHome)}</a></li>
          <li><a href="${escapeHtml(articlesIndexHref)}">${escapeHtml(ui.footerIndex)}</a></li>
          <li><a href="${escapeHtml(getLegalHref(lang, "editorial", depth))}">${escapeHtml(ui.footerEditorial)}</a></li>
          <li><a href="${escapeHtml(getLegalHref(lang, "privacidad", depth))}">${escapeHtml(ui.footerPrivacy)}</a></li>
          <li><a href="${escapeHtml(getLegalHref(lang, "terminos", depth))}">${escapeHtml(ui.footerTerms)}</a></li>
          <li><a href="${escapeHtml(getLegalHref(lang, "contacto", depth))}">${escapeHtml(ui.footerContactPage)}</a></li>
          <li><a href="${escapeHtml(feedHref)}">${escapeHtml(ui.footerRss)}</a></li>
        </ul>
      </nav>
    </div>
    <div class="container footer-bottom">
      <p>© ${new Date().getFullYear()} Valeria Alejandra Bodnar · ${escapeHtml(ui.footerTagline)}</p>
    </div>
  </footer>
</body>
</html>`;
}

export async function buildLegalPages(assetVersions = {}) {
  const built = [];
  for (const lang of SUPPORTED_LANGS) {
    for (const slug of LEGAL_SLUGS) {
      const outDir = lang === "es" ? path.join(SITE_ROOT, slug) : path.join(SITE_ROOT, lang, slug);
      await fs.mkdir(outDir, { recursive: true });
      const outPath = path.join(outDir, "index.html");
      await fs.writeFile(outPath, renderLegalPage(lang, slug, assetVersions), "utf8");
      built.push({ lang, slug, outPath });
    }
  }
  return built;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const built = await buildLegalPages();
  console.log(`Páginas institucionales y legales compiladas: ${built.length} (${LEGAL_SLUGS.length} × 4 idiomas).`);
}
