/* PARKED 2026-12-15: Facial Wax & Tint treatment page.
   Michelle doesn't want this page live yet; she loves the photos and is thinking it over.
   This file is NOT loaded by any page and NOT copied by publish_preview.py, and its photos
   (images/services/facial-wax-tint-*.jpg) are left out of the preview build.

   To bring it back:
   1. Paste the object below back into the TREATMENTS list in mockup.js (as the last item).
   2. Remove 'facial-wax-tint-' from PARKED_IMAGES in publish_preview.py.
   3. Optional: restore its review questions in review.js OPEN:
      't-facial-wax-tint': {
        'top': 'The photo here, and the 4 lower down, were made with AI from your shoot photos, to use until the new photo shoot next year. Are you happy to use them for now? If anything looks wrong, tell me what.',
        'photos': 'These 4 photos were made with AI from your shoot photos, until the new photo shoot next year. Are you happy with them for now?'
      },
*/
  {
    slug: 'facial-wax-tint',
    name: 'Facial Wax & Tint',
    short: 'Beautifully defined brows, enhanced lashes and smooth skin.',
    img: '../images/services/facial-wax-tint-card.jpg',
    /* AI-generated stand-ins (KIE Nano Banana 3, from the shoot photos) until the 2027 shoot */
    hero: { src: '../images/services/facial-wax-tint-hero.jpg', alt: 'Michelle applying warm wax to shape a client’s eyebrow in the Fine Lines treatment room' },
    gallery: [
      { src: '../images/services/facial-wax-tint-1.jpg', alt: 'Michelle tinting a client’s eyelashes with under-eye pads in place' },
      { src: '../images/services/facial-wax-tint-2.jpg', alt: 'Michelle tidying a freshly waxed eyebrow with tweezers and a spoolie', pos: '50% 50%' },
      { src: '../images/services/facial-wax-tint-3.jpg', alt: 'Brow tint being brushed onto a client’s eyebrow' },
      { src: '../images/services/facial-wax-tint-4.jpg', alt: 'A client smiling at her newly shaped and tinted brows in a hand mirror', pos: '45% 50%' }
    ],
    card: {
      name: 'Facial Waxes &amp; Tints',
      lead: 'Eyebrow, lip and chin wax.<br />Eyebrow and eyelash tint.',
      bullets: ['Consistent waxing over time can make regrowth feel finer or softer.', 'Reduces the need for daily brow pencils, gels, or mascara.']
    },
    facts: { duration: '10 &ndash; 30 min', downtime: 'None', from: 'R70' },
    whatTitle: 'How facial waxes and tints work',
    lead: 'Brow shaping, facial waxing and lash or brow tinting for a polished, low-maintenance look.',
    what: [
      'Facial waxing removes unwanted hair from the brows, lip and chin for smooth skin that lasts for weeks.',
      'Tinting adds definition to brows and lashes, so you can skip the mascara and brow pencil on busy mornings.'
    ],
    goodFor: ['Brow shaping', 'Upper lip & chin', 'Fair or sparse brows', 'Light lashes', 'Holiday prep', 'Low-maintenance routine'],
    notFor: 'A patch test is needed before your first tint. Not suitable on skin using retinol in the treatment area.',
    benefits: [
      ['Defined & Shaped Brows', 'Eyebrow waxing removes unwanted hair to create a clean, neat shape that complements your natural facial features.'],
      ['Enhanced Brow Definition', 'Brow tinting adds colour to your natural brow hairs, helping them appear fuller, more defined and evenly toned.'],
      ['Beautifully Enhanced Lashes', 'Eyelash tinting darkens your natural lashes, making them appear more noticeable without the need for mascara.'],
      ['Quick appointment', 'Easy to add on to another treatment.']
    ],
    steps: [
      ['Consultation', 'We agree on shape and shade.'],
      ['Patch test', 'For first-time tints, done before your appointment.'],
      ['Wax & tint', 'Hair removed and tint applied.'],
      ['Soothe', 'A calming finish for the skin.']
    ],
    aftercareIntro: 'To protect your skin and maintain your results, follow these simple aftercare guidelines:',
    aftercare: [
      'Avoid touching or rubbing the treated areas immediately after treatment.',
      'Avoid direct sun exposure for 24&ndash;48 hours.',
      'Avoid exfoliating products, retinol and active skincare ingredients for 48 hours.',
      'Avoid oil-based products around freshly tinted brows and lashes for the first 24 hours.'
    ],
    concerns: ['Body'],
    faq: [
      ['How long does brow tint last?', 'Brow tint typically lasts around 2&ndash;4 weeks on the brow hairs, depending on your hair growth, skin type and aftercare.'],
      ['How long does lash tint last?', 'Lash tint generally lasts 3&ndash;4 weeks, depending on your natural lash growth cycle.'],
      ['Will waxing irritate my skin?', 'Some temporary redness or sensitivity may occur after waxing. This usually settles within a few hours. Your skin will be assessed before treatment to ensure waxing is suitable.']
    ]
  }
