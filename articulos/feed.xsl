<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="es-AR">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>Feed RSS · Artículos IA | ProfeVale.IA</title>
        <link rel="stylesheet" href="./assets/redaccion.css"/>
        <style>
          .rss-shell { max-inline-size: 48rem; margin: 2.5rem auto; padding: 0 1rem; display: grid; gap: 1.5rem; }
          .rss-banner { background: #ffffff; border: 1px solid #d5cfc4; border-inline-start: 5px solid #ee6e0b; border-radius: 1.125rem; padding: 1.5rem; display: grid; gap: 0.75rem; }
          .rss-url-box { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.9rem; background: #faf7f2; border: 1px solid #9eb3c4; border-radius: 0.5rem; padding: 0.65rem 0.9rem; color: #0b2d4a; word-break: break-all; }
          .rss-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 1rem; }
          .rss-item { background: #ffffff; border: 1px solid #d5cfc4; border-radius: 1rem; padding: 1.25rem 1.4rem; display: grid; gap: 0.45rem; }
          .rss-item h2 { font-size: 1.15rem; margin: 0; }
          .rss-item a { text-decoration: none; color: #005388; }
          .rss-item a:hover { text-decoration: underline; }
          .rss-date { font-size: 0.82rem; color: #4a5b6a; font-weight: 600; }
        </style>
      </head>
      <body>
        <main class="rss-shell">
          <div class="rss-banner">
            <span class="kicker">Canal RSS 2.0 · ProfeVale.IA</span>
            <h1><xsl:value-of select="/rss/channel/title"/></h1>
            <p><xsl:value-of select="/rss/channel/description"/></p>
            <p><strong>¿Qué es un RSS?</strong> Es una forma gratuita y sin algoritmos de recibir cada artículo nuevo en tu lector favorito (como Feedly, Inoreader o Apple News). Copiá esta dirección y pegala en tu lector:</p>
            <div class="rss-url-box">https://profevale.com.ar/articulos/feed.xml</div>
            <p><a class="btn-outline" href="./index.html">← Volver a Artículos IA</a></p>
          </div>

          <ul class="rss-list">
            <xsl:for-each select="/rss/channel/item">
              <li class="rss-item">
                <span class="rss-date"><xsl:value-of select="pubDate"/></span>
                <h2>
                  <a>
                    <xsl:attribute name="href"><xsl:value-of select="link"/></xsl:attribute>
                    <xsl:value-of select="title"/>
                  </a>
                </h2>
                <p><xsl:value-of select="description"/></p>
              </li>
            </xsl:for-each>
          </ul>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
