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
  const isoTimestamp = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';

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
            height: '76px',
          },
        },
        h(
          'div',
          {
            style: {
              width: '65%',
              display: 'flex',
              alignItems: 'center',
              padding: '0 40px',
              borderRight: '2px solid #262626',
              fontSize: 20,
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
              gap: '12px',
              backgroundColor: '#0A0A0A',
              fontSize: 20,
              fontWeight: 700,
              color: '#FACC15',
            },
          },
          statusDot('#0099FF', 12),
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
              justifyContent: 'space-between',
              padding: '40px',
              borderRight: '2px solid #262626',
            },
          },
          h(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
            h('div', { style: { display: 'flex', fontSize: 68, fontWeight: 700, lineHeight: 0.95, letterSpacing: '-0.03em' } }, fullName),
            h('div', { style: { display: 'flex', fontSize: 28, fontWeight: 700, color: '#FACC15' } }, role)
          ),
          h(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
            h('div', { style: { display: 'flex', fontSize: 16, fontWeight: 700, color: '#737373', letterSpacing: '0.1em' } }, 'CURRENT OBJECTIVE'),
            h('div', { style: { display: 'flex', fontSize: 23, color: '#E5E5E5', lineHeight: 1.35 } }, objective)
          )
        ),

        // Right Index & Selected Works Cell
        h(
          'div',
          {
            style: {
              width: '35%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '40px 32px',
              backgroundColor: '#050505',
            },
          },
          h(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '14px' } },
            h('div', { style: { display: 'flex', fontSize: 16, fontWeight: 700, color: '#737373', letterSpacing: '0.1em' } }, 'SELECTED BUILDS'),
            h('div', { style: { display: 'flex', fontSize: 22, fontWeight: 700 } }, '01 / PDF QUERY'),
            h('div', { style: { display: 'flex', fontSize: 22, fontWeight: 700 } }, '02 / LLM COUNCIL'),
            h('div', { style: { display: 'flex', fontSize: 22, fontWeight: 700 } }, '03 / RAG & AI LITERACY'),
            h('div', { style: { display: 'flex', fontSize: 22, fontWeight: 700 } }, '04 / CREATIVE WEB DEV')
          ),
          h(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
            h('div', { style: { display: 'flex', fontSize: 16, fontWeight: 700, color: '#737373' } }, 'BASE'),
            h('div', { style: { display: 'flex', fontSize: 22, fontWeight: 700, color: '#FFFFFF' } }, `${location} // REMOTE`)
          )
        )
      ),

      // Bottom Footer Row
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '68px',
            padding: '0 40px',
            fontSize: 20,
            fontWeight: 700,
          },
        },
        h('span', { style: { color: '#737373' } }, 'AI LITERACY  /  RAG SYSTEMS  /  AGENTIC SOLUTIONS'),
        h('span', { style: { color: '#FACC15' } }, 'jxlee007.github.io ->')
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
            paddingBottom: '20px',
            fontSize: 18,
            fontWeight: 700,
          },
        },
        h(
          'div',
          { style: { display: 'flex', gap: '28px', color: '#737373' } },
          h('span', { style: { color: '#FFFFFF' } }, '/01 MAIN HOME'),
          h('span', null, '/02 ABOUT JX7'),
          h('span', null, '/03 WORKS'),
          h('span', null, '/04 CONTACT')
        ),
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', gap: '10px', color: '#FACC15' } },
          statusDot('#0099FF', 10),
          h('span', null, 'AVAILABLE FREELANCE')
        )
      ),

      // Center Stacked Monumental Typography (J X L E E / 0 0 7)
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            padding: '12px 0',
          },
        },
        h(
          'div',
          { style: { display: 'flex', flexDirection: 'column' } },
          h('div', { style: { display: 'flex', fontSize: 112, fontWeight: 700, lineHeight: 0.88, letterSpacing: '0.14em' } }, 'JXLEE'),
          h('div', { style: { display: 'flex', fontSize: 112, fontWeight: 700, lineHeight: 0.92, letterSpacing: '0.14em', color: '#FACC15' } }, '007')
        ),
        h(
          'div',
          {
            style: {
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              maxWidth: '430px',
              gap: '12px',
              textAlign: 'right',
            },
          },
          h('div', { style: { display: 'flex', fontSize: 22, fontWeight: 700, color: '#FFFFFF' } }, "I'M A CREATIVE AI INNOVATOR."),
          h('div', { style: { display: 'flex', fontSize: 20, color: '#A3A3A3', lineHeight: 1.35 } }, objective)
        )
      ),

      // Bottom Repeating Ticker Strip
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: '#111111',
            border: '1px solid #262626',
            padding: '16px 24px',
            fontSize: 20,
            fontWeight: 700,
          },
        },
        h('span', { style: { color: '#FACC15' } }, `/ / / ${role.toUpperCase()}`),
        h('span', { style: { color: '#737373' } }, 'JX7 PORTFOLIO')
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
              padding: '10px 20px',
              fontSize: 18,
              fontWeight: 700,
              color: '#FACC15',
            },
          },
          statusDot('#22C55E', 10),
          h('span', null, 'jxlee007.github.io // LIVE SATORI PIPELINE')
        ),
        h('div', { style: { display: 'flex', fontSize: 20, fontWeight: 700, color: '#22C55E' } }, `200 OK (${renderMs}ms)`)
      ),

      // Center Narrative Block
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '18px' } },
        h('div', { style: { display: 'flex', fontSize: 22, color: '#FACC15', fontWeight: 700, letterSpacing: '0.06em' } }, 'WELCOME TO JX7 (jxlee007.github.io)'),
        h('div', { style: { display: 'flex', fontSize: 44, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.1 } }, `${fullName} | ${role}`),
        h(
          'div',
          { style: { display: 'flex', fontSize: 24, color: '#CBD5E1', lineHeight: 1.45, maxWidth: '1020px' } },
          "That preview card isn't a static image -- it's compiled on the fly via a GitHub Pages + Vercel Satori pipeline I built to replace GitHub's generic avatar with a live, rotating card."
        )
      ),

      // Bottom Footer & Live Timestamp
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #1E293B',
            paddingTop: '20px',
          },
        },
        h('div', { style: { display: 'flex', fontSize: 22, fontWeight: 700, color: '#FACC15' } }, 'Building AI-powered web experiences'),
        h('div', { style: { display: 'flex', fontSize: 17, color: '#94A3B8', fontWeight: 700 } }, isoTimestamp)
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
            padding: '14px 24px',
            fontSize: 20,
            fontWeight: 700,
          },
        },
        h('span', null, 'CONNECT YOURSELF INTO CYBERPUNK UNIVERSE'),
        h('span', { style: { color: '#EC4899' } }, '[ JX7 // LAB ]')
      ),

      // Center Giant Brutalist Type
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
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
          'UNEXPECTED'
        ),
        h(
          'div',
          {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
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
          ),
          h(
            'div',
            { style: { display: 'flex', flexDirection: 'column', fontSize: 22, fontWeight: 700, lineHeight: 1.25 } },
            h('span', null, `${fullName} (${handle})`),
            h('span', null, role)
          )
        )
      ),

      // Bottom High-Contrast Bar
      h(
        'div',
        {
          style: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '4px solid #000000',
            paddingTop: '18px',
            fontSize: 22,
            fontWeight: 700,
          },
        },
        h('span', { style: { maxWidth: '780px' } }, objective),
        h(
          'span',
          {
            style: {
              backgroundColor: '#0099FF',
              color: '#000000',
              padding: '8px 18px',
              border: '3px solid #000000',
            },
          },
          'jxlee007.github.io'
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
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.status(200).send(buffer);
}
