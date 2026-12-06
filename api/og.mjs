import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from '@vercel/og';

export const config = {
  runtime: 'nodejs',
};

let fontData = null;
try {
  const fontPath = path.join(process.cwd(), 'public', 'fonts', 'Space-grotesk.ttf');
  fontData = fs.readFileSync(fontPath);
} catch {
  fontData = null;
}

const h = (type, props, ...children) => {
  const flat = children.flat();
  return {
    type,
    props: {
      ...props,
      children: flat.length === 1 ? flat[0] : flat,
    },
  };
};

const statusDot = (color = '#0099FF', size = 12) =>
  h('span', {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      backgroundColor: color,
      display: 'flex',
    },
  });

const GLYPH_ROWS = [
  '.#####...#####',
  '.#.......#.#.#',
  '.#.......#.#.#',
  '#####....#...#',
  '..............',
  '#...#.....###.',
  '.#.#.....#...#',
  '..#......#...#',
  '.#.#.....#...#',
  '#...#.....###.',
  '..............',
  '....#.....###.',
  '....#....#...#',
  '....#....#...#',
  '....#....#...#',
  '#####.....###.',
  '..............',
  '#####....#...#',
  '#.#.#....#..#.',
  '#.#.#....#.#..',
  '#.#.#....##...',
  '#...#....#....',
];

const jxleeGlyph = (color = '#FACC15', scale = 6) => {
  const rects = [];
  GLYPH_ROWS.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === '#') {
        rects.push(h('rect', { key: `${x}-${y}`, x, y, width: 1, height: 1, fill: color }));
      }
    }
  });
  return h('svg', { width: 14 * scale, height: 22 * scale, viewBox: '0 0 14 22' }, rects);
};

export default async function handler(req, res) {
  const startTime = Date.now();
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const { searchParams } = url;

  const handle = searchParams.get('name') || 'JXLEE 007';
  const fullName = searchParams.get('fullname') || 'JAGMOHAN';
  const role = searchParams.get('role') || 'AI Builder + Creative Developer';
  const objective =
    searchParams.get('objective') ||
    'Building AI-powered web experiences -- Open to freelance & full-time collaborations.';
  const location = searchParams.get('location') || 'INDIA';

  const variantParam = searchParams.get('variant');
  const totalVariants = 4;
  const variantIndex =
    variantParam !== null && !isNaN(Number(variantParam))
      ? Math.abs(Number(variantParam)) % totalVariants
      : Math.floor(Math.random() * totalVariants);

  const fontFamily = fontData ? '"Space Grotesk", sans-serif' : 'sans-serif';
  const renderMs = Math.max(1, Date.now() - startTime);
  const now = new Date();
  const utcDate = now.toISOString().slice(0, 10);
  const utcTime = now.toISOString().slice(11, 19) + ' UTC';

  const variants = [
    // =========================================================================
    // VARIANT 0: RESUME DOSSIER (Swiss Brutalist Structural Grid)
    // =========================================================================
    h(
      'div',
      {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#000000',
          color: '#FFFFFF',
          fontFamily,
          border: '2px solid #262626',
        },
      },
      // Top Header Row
      h(
        'div',
        {
          style: {
            display: 'flex',
            borderBottom: '2px solid #262626',
            height: '84px',
          },
        },
        h(
          'div',
          {
            style: {
              width: '65%',
              display: 'flex',
              alignItems: 'center',
              padding: '0 44px',
              borderRight: '2px solid #262626',
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#A3A3A3',
            },
          },
          'RESUME // CV'
        ),
        h(
          'div',
          {
            style: {
              width: '35%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              backgroundColor: '#0A0A0A',
              fontSize: 24,
              fontWeight: 700,
              color: '#FACC15',
            },
          },
          statusDot('#0099FF', 14),
          h('span', null, 'OPEN TO WORK')
        )
      ),

      // Middle Split Row
      h(
        'div',
        {
          style: {
            display: 'flex',
            flex: 1,
            borderBottom: '2px solid #262626',
          },
        },
        // Left Identity Cell
        h(
          'div',
          {
            style: {
              width: '65%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '20px',
              padding: '48px 44px',
              borderRight: '2px solid #262626',
            },
          },
          h('div', { style: { display: 'flex', fontSize: 96, fontWeight: 700, lineHeight: 0.95, letterSpacing: '-0.03em' } }, fullName),
          h('div', { style: { display: 'flex', fontSize: 36, fontWeight: 700, lineHeight: 1.15, color: '#FACC15' } }, role)
        ),

        // Right Index & Selected Works Cell
        h(
          'div',
          {
            style: {
              width: '35%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '18px',
              padding: '40px 28px',
              backgroundColor: '#050505',
            },
          },
          h('div', { style: { display: 'flex', fontSize: 24, fontWeight: 700, color: '#737373', letterSpacing: '0.1em' } }, 'SELECTED BUILDS'),
          h('div', { style: { display: 'flex', fontSize: 28, fontWeight: 700 } }, '01 / PDF QUERY'),
          h('div', { style: { display: 'flex', fontSize: 28, fontWeight: 700 } }, '02 / LLM COUNCIL'),
          h('div', { style: { display: 'flex', fontSize: 28, fontWeight: 700 } }, '03 / RAG & AI LITERACY'),
          h('div', { style: { display: 'flex', fontSize: 28, fontWeight: 700 } }, '04 / CREATIVE WEB DEV')
        )
      ),

      // Bottom Footer Row
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            height: '84px',
            padding: '0 44px',
            fontSize: 32,
            fontWeight: 700,
          },
        },
        h('span', { style: { color: '#737373' } }, 'AI LITERACY  /  RAG SYSTEMS  /  AGENTIC SOLUTIONS')
      )
    ),

    // =========================================================================
    // VARIANT 1: TRUE WEBSITE PRESENCE (Mirrors JX7 Hero + /01-/04 Index)
    // =========================================================================
    h(
      'div',
      {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#000000',
          color: '#FFFFFF',
          fontFamily,
          padding: '44px 52px',
        },
      },
      // Top Navigation Index Bar matching Hero.astro
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid #262626',
            paddingBottom: '22px',
            fontSize: 28,
            fontWeight: 700,
            color: '#737373',
          },
        },
        h('span', { style: { color: '#FFFFFF' } }, '/01 MAIN HOME'),
        h('span', null, '/02 ABOUT JX7'),
        h('span', null, '/03 WORKS'),
        h('span', null, '/04 CONTACT')
      ),

      // Center Stacked Monumental Typography (J X L E E / 0 0 7)
      h(
        'div',
        {
          style: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px 0',
          },
        },
        h('div', { style: { display: 'flex', fontSize: 148, fontWeight: 700, lineHeight: 0.9, letterSpacing: '0.16em' } }, 'JXLEE'),
        h('div', { style: { display: 'flex', fontSize: 148, fontWeight: 700, lineHeight: 0.94, letterSpacing: '0.16em', color: '#FACC15' } }, '007')
      ),

      // Bottom Repeating Ticker Strip
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#111111',
            border: '1px solid #262626',
            padding: '18px 28px',
            fontSize: 34,
            fontWeight: 700,
          },
        },
        h('span', { style: { color: '#FACC15' } }, `/ / / ${role.toUpperCase()}`)
      )
    ),

    // =========================================================================
    // VARIANT 2: THE FLEX CARD (Dynamic Pipeline Explanation)
    // =========================================================================
    h(
      'div',
      {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#030712',
          color: '#F8FAFC',
          padding: '52px 60px',
          fontFamily,
          border: '2px solid #1E293B',
        },
      },
      // Top Status Pill Row
      h(
        'div',
        { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
        h(
          'div',
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              backgroundColor: '#0F172A',
              border: '1px solid #0099FF',
              padding: '12px 22px',
              fontSize: 28,
              fontWeight: 700,
              color: '#FACC15',
            },
          },
          statusDot('#22C55E', 12),
          h('span', null, `LIVE // ${utcDate}`)
        ),
        h('div', { style: { display: 'flex', fontSize: 30, fontWeight: 700, color: '#22C55E' } }, `200 OK (${renderMs}ms)`)
      ),

      // Center Narrative Block (larger to fill estate)
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '20px' } },
        h('div', { style: { display: 'flex', fontSize: 30, color: '#FACC15', fontWeight: 700, letterSpacing: '0.04em' } }, 'WELCOME TO JX7 '),
        h(
          'div',
          { style: { display: 'flex', fontSize: 36, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.35, maxWidth: '1060px' } },
          "This preview card isn't a static image -- it's compiled on the fly via a GitHub Pages + Vercel Satori pipeline to replace my generic Github avatar with a live previw card."
        )
      ),

      // Bottom Footer (Identity moved here) & Live Timestamp
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #1E293B',
            paddingTop: '22px',
          },
        },
        h('div', { style: { display: 'flex', fontSize: 34, fontWeight: 700, color: '#FACC15' } }, `${fullName} | ${role}`),
        h('div', { style: { display: 'flex', fontSize: 28, color: '#94A3B8', fontWeight: 700 } }, utcTime)
      )
    ),

    // =========================================================================
    // VARIANT 3: WILD EXPERIMENT (Cyberpunk Poster / Brutalist Zine)
    // =========================================================================
    h(
      'div',
      {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#EC4899',
          color: '#000000',
          padding: '44px 52px',
          fontFamily,
          border: '14px solid #000000',
        },
      },
      // Top Zine Header
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#000000',
            color: '#FFFFFF',
            padding: '16px 26px',
            fontSize: 28,
            fontWeight: 700,
          },
        },
        h('span', null, 'CONNECT YOURSELF INTO CYBERPUNK UNIVERSE'),
        h('span', { style: { color: '#EC4899' } }, '[ JX7 // LAB ]')
      ),

      // Main Split Area: Left (Headline + Divider + Footer) | Right (Full-Height Blue Glyph Button)
      h(
        'div',
        {
          style: {
            display: 'flex',
            flex: 1,
            justifyContent: 'space-between',
            alignItems: 'stretch',
            marginTop: '28px',
          },
        },
        // Left Column
        h(
          'div',
          {
            style: {
              width: '66%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            },
          },
          h(
            'div',
            { style: { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' } },
            h(
              'div',
              {
                style: {
                  display: 'flex',
                  fontSize: 104,
                  fontWeight: 700,
                  lineHeight: 0.9,
                  letterSpacing: '-0.04em',
                  color: '#000000',
                },
              },
              'AI_EXPECTED'
            ),
            h(
              'div',
              {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                },
              },
              h(
                'span',
                {
                  style: {
                    fontSize: 104,
                    fontWeight: 700,
                    lineHeight: 0.9,
                    letterSpacing: '-0.04em',
                    color: '#FFFFFF',
                    backgroundColor: '#000000',
                    padding: '4px 20px',
                  },
                },
                'SOLUTIONS'
              )
            )
          ),
          h(
            'div',
            {
              style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                fontSize: 28,
                fontWeight: 700,
              },
            },
            h('div', { style: { display: 'flex', width: '92%', height: '4px', backgroundColor: '#000000' } }),
            h('span', null, `${fullName}  ///  AI Engineer + Creative Developer`)
          )
        ),

        // Right Column: Enlarged Blue Glyph Button filling the empty space
        h(
          'div',
          {
            style: {
              width: '30%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#0099FF',
              border: '4px solid #000000',
            },
          },
          jxleeGlyph('#FACC15', 13)
        )
      )
    ),
  ];

  const imageResponse = new ImageResponse(variants[variantIndex], {
    width: 1200,
    height: 630,
    fonts: fontData
      ? [
          { name: 'Space Grotesk', data: fontData, style: 'normal', weight: 400 },
          { name: 'Space Grotesk', data: fontData, style: 'normal', weight: 700 },
        ]
      : [],
    loadAdditionalAsset: async () => null,
  });

  const buffer = Buffer.from(await imageResponse.arrayBuffer());
  res.setHeader('Content-Type', 'image/png');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=60');
  res.status(200).send(buffer);
}
