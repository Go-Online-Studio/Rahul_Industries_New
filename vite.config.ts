import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  ROUTE_SEO_MAP,
  SITE_CONFIG,
  SITE_URL,
  buildJsonLdGraph,
  type RouteKey,
} from './src/config/site';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStaticSemanticBody(routeKey: RouteKey): string {
  const route = ROUTE_SEO_MAP[routeKey];
  const canonicalUrl = route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`;
  const breadcrumbHtml =
    routeKey !== 'home' && routeKey !== '404'
      ? `<nav aria-label="Breadcrumb"><ol><li><a href="${SITE_URL}">Home</a></li><li aria-current="page"><a href="${canonicalUrl}">${escapeHtml(
          route.breadcrumbName
        )}</a></li></ol></nav>`
      : '';

  const routeSpecificSections: Record<RouteKey, string> = {
    home: `
      <section>
        <h2>Six Integrated Tool Room &amp; Manufacturing Divisions in Makarpura GIDC, Vadodara</h2>
        <ul>
          <li><strong>01. Plastic Injection Moulds &amp; Rubber Moulds:</strong> Multi-cavity injection moulds, insert/overmoulds, POM/Nylon gear dies, and rubber compression moulds.</li>
          <li><strong>02. Die Work (Sheet Metal Press Tools):</strong> Cutting, bending, piercing, blanking, progressive, and compound dies.</li>
          <li><strong>03. VMC M/C Job Works &amp; Multi-Axis Precision Machining:</strong> Cosmos (1050×600×600 mm) and BFW (800×500×500 mm &amp; 600×500×500 mm) VMCs + LMW CNC Turning (200×500 mm).</li>
          <li><strong>04. CNC EDM Wire Cut &amp; EDM Sparking Job Works:</strong> 5-unit CNC EDM Wire Cut fleet (Electronica &amp; Hi-Tech 400×300×200 mm) and 3-unit Spark EDM bay (up to 650×400 mm).</li>
          <li><strong>05. Jigs, Fixtures &amp; Checking Systems:</strong> VMC clamping fixtures, welding jigs, and Go/No-Go inspection gauges verified on VMM-CMM.</li>
          <li><strong>06. Plastic Injection Molding Job Work (100T–200T):</strong> In-house T0/T1 mould trials and batch production on Yizumi 200T, Yizumi 160T, and Gold Coin 100T machines.</li>
        </ul>
      </section>
      <section>
        <h2>Verified Entity Facts — Rahul Industries (Vadodara, Est. 1995)</h2>
        <dl>
          <dt>Establishment &amp; Location</dt>
          <dd>Established in 1995 at 336/35/1-A, G.I.D.C. Industrial Estate, Makarpura, Vadodara - 390010, Gujarat, India (Distinct from any company in Pune).</dd>
          <dt>Managing Partners</dt>
          <dd>Atul T. Patel (+91 9824428652), Jetendra J. Patel (+91 9898293549), Rahul J. Patel (+91 8000855580), and Rohan J. Patel (+91 9429311498).</dd>
          <dt>Quality &amp; Optical Metrology</dt>
          <dd>Vision Measuring Machine (VMM-CMM), Digital Height Gauge, Digital Micrometer, Digital Vernier Caliper, Filler Gauge, Pin Gauge, Slip Gauge, Thread Gauge, and Radius Gauge.</dd>
        </dl>
      </section>`,
    capabilities: `
      <section>
        <h2>Core Engineering Capabilities &amp; 20+ Specialized Sub-Categories</h2>
        <h3>01. Plastic Injection Moulds &amp; Rubber Moulds Manufacturing</h3>
        <p>Complete design, CNC/EDM cavity machining, and in-house T0/T1 trial molding (100T–200T) for high-precision gears, electrical switchgear housings, automotive connectors, and rubber seals.</p>
        <h3>02. Die Work — Press Tools, Cutting, Bending, Piercing &amp; Blanking Dies</h3>
        <p>High-tonnage sheet metal press tools, progressive &amp; compound dies, piercing punches, and forming tools built with wire-cut D2/H13 tool steels.</p>
        <h3>03. VMC M/C Job Works &amp; Multi-Axis Precision Machining</h3>
        <p>Equipped with Cosmos (1050×600×600 mm) and BFW (800×500×500 mm &amp; 600×500×500 mm) Vertical Machining Centers paired with LMW CNC Turning (200×500 mm).</p>
        <h3>04. CNC EDM Wire Cut (5 Units) &amp; EDM Sparking Job Works (3 Units)</h3>
        <p>5-machine CNC Wire Cut hall (3× Electronica + 2× Hi-Tech, 400×300×200 mm) and 3-machine Die-Sinking Spark EDM bay (Electronica 500×300 mm &amp; Joemars/Cosmos 650×400 mm).</p>
        <h3>05. Jigs, Fixtures &amp; Checking Systems Manufacturing</h3>
        <p>Custom hydraulic/mechanical VMC clamping fixtures, welding &amp; assembly jigs, and Go/No-Go receiving inspection gauges calibrated on VMM-CMM.</p>
        <h3>06. Plastic Injection Molding Job Work (100T–200T) &amp; Custom Engineering</h3>
        <p>Yizumi 200T, Yizumi 160T, and Gold Coin 100T injection molding machines processing PA66-GF, POM Delrin, PC, ABS, PP, and elastomers.</p>
      </section>`,
    machinery: `
      <section>
        <h2>Complete Machine Fleet Register (Makarpura GIDC, Vadodara Plant)</h2>
        <table>
          <thead>
            <tr><th>Machine Designation</th><th>Make / Brand</th><th>Bed Size / Capacity</th><th>Qty</th></tr>
          </thead>
          <tbody>
            <tr><td>VMC Vertical Machining Center</td><td>COSMOS</td><td>1050 × 600 × 600 mm</td><td>01</td></tr>
            <tr><td>VMC Vertical Machining Center</td><td>BFW</td><td>800 × 500 × 500 mm</td><td>01</td></tr>
            <tr><td>VMC Vertical Machining Center</td><td>BFW</td><td>600 × 500 × 500 mm</td><td>02</td></tr>
            <tr><td>CNC EDM Wirecut Machine</td><td>ELECTRONICA</td><td>400 × 300 × 200 mm</td><td>03</td></tr>
            <tr><td>CNC EDM Wirecut Machine</td><td>HI TECH</td><td>400 × 300 × 200 mm</td><td>02</td></tr>
            <tr><td>EDM Sparking Machine</td><td>ELECTRONICA</td><td>500 × 300 mm</td><td>01</td></tr>
            <tr><td>EDM Sparking Machine</td><td>JOEMARS / COSMOS</td><td>650 × 400 mm</td><td>02</td></tr>
            <tr><td>CNC Turning Center</td><td>LMW</td><td>200 × 500 mm</td><td>01</td></tr>
            <tr><td>DRO Milling Machine</td><td>ELECTRONICA</td><td>250 × 1000 mm</td><td>01</td></tr>
            <tr><td>Surface Grinding Machine</td><td>Tool Room Precision</td><td>225 × 400 mm</td><td>02</td></tr>
            <tr><td>Shaping Machine</td><td>Heavy Duty Industrial</td><td>350 × 600 mm</td><td>02</td></tr>
            <tr><td>Lathe Machine</td><td>Precision Tool Room</td><td>4.5 Feet</td><td>02</td></tr>
            <tr><td>Plastic Injection Molding Machine</td><td>YIZUMI</td><td>200 Ton</td><td>01</td></tr>
            <tr><td>Plastic Injection Molding Machine</td><td>YIZUMI</td><td>160 Ton</td><td>01</td></tr>
            <tr><td>Plastic Injection Molding Machine</td><td>GOLD COIN</td><td>100 Ton</td><td>01</td></tr>
          </tbody>
        </table>
        <h2>9 Quality &amp; Optical Metrology Instruments</h2>
        <p>Vision Measuring Machine (VMM-CMM), Digital Height Gauge, Digital Micrometer, Digital Vernier Caliper, Filler Gauge, Pin Gauge, Slip Gauge, Thread Gauge, and Radius Gauge.</p>
      </section>`,
    industries: `
      <section>
        <h2>Industries Served &amp; 7 Major OEM Clients</h2>
        <ul>
          <li><strong>Automotive &amp; Rail Industries:</strong> Radiator tanks, sealing moulds, locomotive brackets, and heavy machined components.</li>
          <li><strong>Space Research Centers &amp; Aerospace Systems:</strong> High-precision 5-axis/3D contoured impellers, alloy manifolds, and VMM-CMM certified assemblies.</li>
          <li><strong>Electrical, Power &amp; Switchgear Sector:</strong> Multi-cavity arc-chute moulds, terminal blocks, bobbins, and copper/brass busbar press tools.</li>
          <li><strong>Consumer, Luggage &amp; Household Products:</strong> High-cosmetic injection moulds, luggage shell components, and appliance sub-assemblies.</li>
          <li><strong>Packaging &amp; Heavy Industrial Machinery:</strong> Custom cams, synchronization gears, feed rollers, and precision jigs &amp; fixtures.</li>
        </ul>
        <h3>Verified Major OEM Clients</h3>
        <p>Banco Products India Limited, Schneider Electricals Pvt Ltd, Raychem RPG Pvt Ltd, Safari Industries, Fredunberg Gala Household Product Pvt Ltd, Pakona Engineers, and Aanjaney Micro Engi Pvt Ltd.</p>
      </section>`,
    contact: `
      <section>
        <h2>Contact Rahul Industries — Makarpura GIDC, Vadodara &amp; Upload CAD RFQ</h2>
        <p>Address: 336/35/1-A, G.I.D.C. Industrial Estate, Makarpura, Vadodara - 390010, Gujarat, India. Email: rahulind336@yahoo.co.in. Hours: Monday – Saturday, 09:00 AM – 06:30 PM IST.</p>
        <h3>Direct Managing Partner Telephone Numbers</h3>
        <ul>
          <li>Atul T. Patel (Managing Partner — Tooling, Moulds &amp; Commercial): +91 98244 28652</li>
          <li>Jetendra J. Patel (Managing Partner — VMC, CNC &amp; Die Operations): +91 98982 93549</li>
          <li>Rahul J. Patel (Managing Partner — Wire Cut, EDM &amp; Quality Control): +91 80008 55580</li>
          <li>Rohan J. Patel (Managing Partner — Injection Molding &amp; New Product Development / WhatsApp): +91 94293 11498</li>
        </ul>
      </section>`,
    '404': `
      <section>
        <h2>Page Not Found — Return to Rahul Industries (Makarpura GIDC, Vadodara)</h2>
        <p>Explore our <a href="/">Home Page</a>, <a href="/capabilities">Capabilities</a>, <a href="/machinery">Machinery &amp; VMM-CMM Vault</a>, <a href="/industries">Industries &amp; Clients</a>, or <a href="/contact">Contact &amp; CAD RFQ Page</a>.</p>
      </section>`,
  };

  return `
      <header>
        <nav aria-label="Primary Navigation">
          <a href="/">Rahul Industries — Makarpura GIDC, Vadodara (Est. 1995)</a>
          <a href="/capabilities">Capabilities</a>
          <a href="/machinery">Machinery</a>
          <a href="/industries">Industries</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>
      ${breadcrumbHtml}
      <main>
        <article>
          <h1>${escapeHtml(route.h1)}</h1>
          <p>${escapeHtml(route.description)}</p>
          ${routeSpecificSections[routeKey]}
        </article>
      </main>
      <footer>
        <p>Rahul Industries · 336/35/1-A, G.I.D.C. Industrial Estate, Makarpura, Vadodara - 390010, Gujarat, India · Email: ${SITE_CONFIG.email}</p>
      </footer>`;
}

function generateRouteHtml(baseHtml: string, routeKey: RouteKey): string {
  const route = ROUTE_SEO_MAP[routeKey];
  const canonicalUrl = route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`;
  const robotsContent =
    routeKey === '404'
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const jsonLdString = JSON.stringify(buildJsonLdGraph(routeKey), null, 2);

  let html = baseHtml;

  // Replace <title>
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(route.title)}</title>`
  );

  // Replace <meta name="description">
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(route.description)}" />`
  );

  // Replace <meta name="robots">
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${robotsContent}" />`
  );

  // Replace <link rel="canonical">
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );

  // Replace og:title, og:description, og:url, og:image:alt
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${escapeHtml(route.ogImageAlt)}" />`
  );

  // Replace twitter:title, twitter:description
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
  );

  // Replace JSON-LD script in <head>
  html = html.replace(
    /<script id="static-jsonld-schema" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="static-jsonld-schema" type="application/ld+json">\n${jsonLdString}\n    </script>`
  );

  // Replace static semantic body inside <div id="root">...</div>
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root" data-initial-route="${routeKey}">${buildStaticSemanticBody(routeKey)}\n    </div>`
  );

  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ and generates standalone static .html files
      // for every route (index.html, capabilities.html, machinery.html, industries.html,
      // contact.html, 404.html) in both dist/ and out/ (for Hostinger + Vercel static export).
      {
        name: 'copy-unbundled-src-assets-and-static-html-export',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const outDir = path.resolve(__dirname, 'out');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');

          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // Generate route-specific static HTML files with hardcoded <head> metadata,
          // JSON-LD @graph schemas, and semantic HTML body content.
          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
            const routeKeys: RouteKey[] = [
              'home',
              'capabilities',
              'machinery',
              'industries',
              'contact',
              '404',
            ];

            for (const key of routeKeys) {
              const routeMeta = ROUTE_SEO_MAP[key];
              const customizedHtml = generateRouteHtml(baseHtml, key);
              fs.writeFileSync(
                path.resolve(distDir, routeMeta.fileName),
                customizedHtml,
                'utf-8'
              );
            }
          }

          // Mirror dist/ into out/ so both `out/` (Next.js static export convention for Hostinger)
          // and `dist/` contain the complete static build + .htaccess + vercel.json + sitemaps + llms.txt.
          if (fs.existsSync(distDir)) {
            fs.rmSync(outDir, {recursive: true, force: true});
            fs.cpSync(distDir, outDir, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
