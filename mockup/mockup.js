/* Fine Lines full-site mockup: shared data, header/footer and page renderers.
   Load before ../js/main.js so the booking modal, menu and reveal hook onto the rendered markup. */

var WA = 'https://wa.me/27712562703?text=';
var TBC = '<span class="tbc">TBC</span>';

function wa(text) { return WA + encodeURIComponent(text); }
function note(text) { return '<div class="mk-note">' + text + '</div>'; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

function photo(label, hint) {
  return '<div class="ph"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="2"></rect><circle cx="12" cy="12.5" r="3.5"></circle><path d="M8 5l1.5-2h5L16 5"></path></svg><b>' + label + '</b>' + (hint ? '<small>' + hint + '</small>' : '') + '</div>';
}

/* ---------- treatments ---------- */
var TREATMENTS = [
  {
    slug: 'microneedling',
    name: 'Microneedling',
    short: 'Boost collagen, improve texture and soften fine lines.',
    img: '../images/services/microneedling-card.jpg',
    hero: { src: '../images/services/microneedling-hero.jpg', alt: 'Michelle performing a microneedling treatment in the Fine Lines treatment room' },
    gallery: [
      { src: '../images/services/microneedling-1.jpg', alt: 'Close-up of the microneedling pen on a client\'s forehead' },
      { src: '../images/services/microneedling-2.jpg', alt: 'Michelle preparing the microneedling pen before a treatment', pos: '60% 50%' },
      { src: '../images/services/microneedling-3.jpg', alt: 'Michelle microneedling a smiling client\'s forehead', pos: '62% 50%' },
      { src: '../images/services/microneedling-led.jpg', alt: 'Client relaxing under the red LED light therapy mask after microneedling', pos: '50% 50%' }
    ],
    facts: { duration: '1 Hour', downtime: '3 &ndash; 5 days', from: 'R550 &ndash; R700' },
    lead: 'Microneedling uses small needles to create micro-channels in the skin, triggering your skin\'s natural healing response so it rebuilds smoother, firmer and more even.',
    what: [
      'Microneedling is a skin rejuvenation treatment that uses very fine, sterile needles to create controlled micro-injuries in the skin.',
      'This stimulates the skin\'s natural healing process and encourages the production of collagen and elastin, helping to improve skin texture, firmness and overall appearance.'
    ],
    benefitsTitle: 'Benefits',
    benefitsIntro: 'Microneedling works by stimulating your skin\'s natural renewal process. Over time, you can expect improvements in:',
    goodFor: ['Fine lines & wrinkles', 'Acne scarring', 'Enlarged pores', 'Uneven texture', 'Dull, tired skin', 'Mild pigmentation'],
    notFor: 'Not suitable during active breakouts, on broken or infected skin, or during pregnancy. Michelle will check this with you first.',
    benefits: [
      ['Boosts collagen and elastin', 'Your skin\'s own repair process does the work, so results build gradually and look natural.'],
      ['Softens fine lines and wrinkles', 'New collagen plumps the skin from within, softening lines over a course of treatments.'],
      ['Refines pore size', 'Firmer skin around the pore makes pores look smaller and texture more even.'],
      ['Improves acne scarring', 'Repeated sessions help remodel the skin around shallow scars.'],
      ['Better product absorption', 'Serums reach deeper while the micro-channels are open.'],
      ['Suits most skin types', 'Treatment depth is adjusted to your skin and your concern.']
    ],
    steps: [
      ['Skin Consultation', 'We begin by discussing your skin concerns, goals and treatment history to ensure microneedling is suitable for your skin.'],
      ['Skin Preparation', 'Your skin is thoroughly cleansed and prepared for treatment.'],
      ['Microneedling Treatment', 'A professional microneedling device is used to create controlled micro-channels in the skin, stimulating its natural collagen and elastin production.'],
      ['Soothing & LED Light Therapy', 'After microneedling, soothing and hydrating skincare is applied to comfort and support the skin. We then incorporate LED Light Therapy to help calm the skin and support the post-treatment recovery process.'],
      ['Aftercare Guidance', 'We explain how to care for your skin at home, which products to avoid and what to expect during recovery.']
    ],
    aftercare: [
      'Expect redness, similar to mild sunburn, for 24 to 48 hours.',
      'No make-up for 24 hours, and avoid the gym, sauna and swimming for 48 hours.',
      'Use SPF every day and keep out of direct sun.',
      'Skip retinol, acids and scrubs until Michelle says your skin is ready.'
    ],
    concerns: ['Anti-ageing', 'Acne'],
    faq: [
      ['Does microneedling hurt?', 'Most clients experience mild discomfort rather than pain. You may feel a slight prickling or vibrating sensation during the treatment. The needle depth is adjusted according to your skin\'s needs and comfort level.'],
      ['How many sessions will I need?', 'The number of sessions depends on your individual skin concerns and goals. A course of 3&ndash;6 treatments is often recommended, with sessions spaced approximately 4&ndash;6 weeks apart. Your personalised treatment plan will be discussed during your consultation.'],
      ['When will I see results?', 'Some improvements in skin texture may become noticeable within the first few weeks. Collagen production takes time, so results develop gradually over the following weeks and months.']
    ]
  },
  {
    slug: 'chemical-peel',
    name: 'Chemical Peel',
    short: 'Renew skin, improve tone and reveal a brighter complexion.',
    img: '../images/services/chemical-peel-card.jpg',
    hero: { src: '../images/services/chemical-peel-hero.jpg', alt: 'Michelle applying a chemical peel with a fan brush' },
    gallery: [
      { src: '../images/services/chemical-peel-1.jpg', alt: 'Chemical peel being applied with a fan brush', pos: '50% 45%' },
      { src: '../images/services/chemical-peel-2.jpg', alt: 'Peel solution ready on the fan brush during a chemical peel', pos: '50% 38%' },
      { src: '../images/services/chemical-peel-3.jpg', alt: 'Neck and shoulder massage to finish a chemical peel treatment', pos: '50% 45%' },
      { src: '../images/services/microneedling-led.jpg', alt: 'Client relaxing under the red LED light therapy mask after a chemical peel', pos: '50% 50%' }
    ],
    facts: { duration: '30 min &ndash; 1 Hour', downtime: '24 Hours', from: 'R390 &ndash; R500' },
    card: { bullets: ['Brightens and evens skin tone', 'Softens the look of pigmentation', 'Refines texture'] },
    lead: 'A chemical peel gently exfoliates the skin for a smoother, brighter, more even complexion, targeting pigmentation, texture and breakouts.',
    what: [
      'A chemical peel is a skin-renewing treatment that uses carefully selected exfoliating acids to remove dead skin cells from the surface of the skin and encourage natural skin renewal.',
      'By promoting cell turnover, chemical peels help reveal fresher, smoother and brighter-looking skin while improving the appearance of uneven skin tone, pigmentation, fine lines and blemishes.'
    ],
    goodFor: ['Pigmentation', 'Uneven skin tone', 'Breakouts & congestion', 'Rough texture', 'Dull skin', 'Early signs of ageing'],
    notFor: 'Not suitable on sunburnt or broken skin, or if you are using certain prescription skin medication. Michelle will check this with you first.',
    benefits: [
      ['Improved Skin Texture', 'Helps remove the build-up of dead skin cells, leaving your skin feeling smoother, softer and more refined.'],
      ['Brighter, More Radiant Skin', 'Encourages skin renewal to improve dullness and reveal a fresher, more luminous complexion.'],
      ['More Even Skin Tone', 'Helps improve the appearance of uneven pigmentation, dark spots and sun-related discolouration.'],
      ['Acne & Blemish Support', 'Certain chemical peels can help improve the appearance of congested pores, breakouts and post-acne marks.'],
      ['Softer-Looking Fine Lines', 'Regular, appropriate treatments can help improve the appearance of fine lines and early signs of ageing.']
    ],
    steps: [
      ['Skin Consultation', 'We begin by discussing your skin concerns, goals, current skincare routine and treatment history. This helps us understand what your skin needs and determine whether a chemical peel is suitable for you.'],
      ['Skin Preparation', 'Your skin is thoroughly cleansed to remove make-up, oil and impurities, ensuring it is properly prepared for the treatment.'],
      ['Chemical Peel Application', 'The selected chemical peel is carefully applied to your skin according to the manufacturer\'s protocol and your skin\'s needs. During this step, you may experience mild tingling, warmth or a slight stinging sensation.'],
      ['Soothing & LED Light Therapy', 'After the chemical peel treatment, soothing and hydrating skincare is applied to comfort and support the skin. We then incorporate LED Light Therapy to help calm the skin and support the post-treatment recovery process.'],
      ['Aftercare Guidance', 'Before you leave, we\'ll explain exactly how to care for your skin at home, which products to avoid, the importance of daily SPF and what to expect during the skin renewal process.']
    ],
    aftercare: [
      'Light flaking can happen for a few days. Let it shed and don\'t pick.',
      'Use a gentle cleanser and moisturiser only for the first few days.',
      'SPF every day is essential after a peel.',
      'Avoid scrubs, retinol and other acids until your skin settles.'
    ],
    concerns: ['Pigmentation', 'Acne'],
    faq: [
      ['Will my skin peel a lot?', 'The amount of peeling depends on the type of chemical peel selected and your skin\'s individual response. Some peels cause little to no visible peeling, while others may result in mild to more noticeable flaking over the following days. Your skin will be assessed beforehand, and you\'ll be guided on what to expect during the recovery process.'],
      ['Can I have a chemical peel in summer?', 'Yes, certain chemical peels can be performed during summer, depending on your skin type, the peel selected and your lifestyle. Sun protection is especially important following treatment. Daily broad-spectrum SPF 30&ndash;50 and limiting direct sun exposure are essential to protect your skin and support the best possible results.']
    ]
  },
  {
    slug: 'dermaplaning',
    name: 'Dermaplaning',
    short: 'Instant smoothness and a fresh glow',
    img: '../images/services/dermaplaning-card.jpg',
    hero: { src: '../images/services/dermaplaning-hero-2.jpg', alt: 'Michelle dermaplaning a client\'s face in the Fine Lines treatment room' },
    gallery: [
      { src: '../images/services/dermaplaning-1.jpg', alt: 'Dermaplaning around the chin with a sterile blade' },
      { src: '../images/services/dermaplaning-2.jpg', alt: 'Michelle massaging a client\'s neck during a dermaplaning treatment', pos: '50% 45%' },
      { src: '../images/services/dermaplaning-3.jpg', alt: 'Dermaplaning blade gliding along a client\'s jawline' },
      { src: '../images/services/dermaplaning-4.jpg', alt: 'Client relaxing on the treatment bed in the Fine Lines treatment room', pos: '50% 55%' }
    ],
    facts: { duration: '30 min &ndash; 1 Hour', downtime: 'None', price: 'R390 &ndash; R500' },
    card: { bullets: ['Gently exfoliates', 'Removes peach fuzz', 'Better product absorption'] },
    lead: 'Dermaplaning is a manual exfoliation where a sterile blade gently removes the top layer of dead skin cells and fine vellus hair, for instantly smoother, brighter skin.',
    what: [
      'Using a sterile surgical blade held at a gentle angle, Michelle lifts away dead skin cells and the fine "peach fuzz" hair that traps oil and dulls your skin.',
      'The result is an instant glow, make-up that sits smoother, and skin that absorbs your homecare products far better.'
    ],
    goodFor: ['Dull skin', 'Peach fuzz', 'Rough texture', 'Make-up that won\'t sit smoothly', 'Before an event', 'Prep before a peel'],
    notFor: 'Not suitable during active acne breakouts or on inflamed skin. Michelle will check this with you first.',
    benefits: [
      ['Smoother Skin Texture', 'Removes surface build-up, leaving your skin feeling soft and silky.'],
      ['Brighter Complexion', 'Helps reduce dullness and reveal a fresher, more radiant appearance.'],
      ['Improved Product Application', 'Allows skincare and make-up to glide more smoothly over the skin.'],
      ['Refined Skin Appearance', 'Helps improve the look of uneven skin texture.'],
      ['Instant Glow', 'Leaves your skin looking refreshed, polished and revitalised.'],
      ['Little to no downtime', 'Most clients go straight back to their day.']
    ],
    steps: [
      ['Skin Consultation', 'We begin by discussing your skin concerns, goals and skincare routine to ensure dermaplaning is suitable for your skin.'],
      ['Skin Preparation', 'Your skin is thoroughly cleansed to remove make-up, oil and impurities, preparing it for the treatment.'],
      ['Dermaplaning Treatment', 'Using a professional dermaplaning blade, dead skin cells and fine facial hair are gently removed from the skin\'s surface, revealing a smoother and brighter-looking complexion.'],
      ['LED Light Therapy', 'Following dermaplaning, we incorporate LED Light Therapy to help soothe the skin and support its natural recovery process.'],
      ['Soothing & Hydration', 'Suitable hydrating and soothing skincare products are applied to nourish and comfort your freshly exfoliated skin.']
    ],
    aftercare: [
      'Apply broad-spectrum SPF 30&ndash;50 every day.',
      'Avoid direct sun exposure.',
      'Avoid retinol, AHA/BHA acids and other strong active ingredients for 3&ndash;5 days.',
      'Avoid harsh scrubs and exfoliating products.',
      'Avoid unnecessary touching of your skin.'
    ],
    concerns: ['Anti-ageing', 'Hydration'],
    faq: [
      ['Will the hair grow back thicker?', 'No. Dermaplaning does not change the structure, thickness or growth rate of your facial hair. The fine vellus hair will grow back naturally with the same texture and appearance as before treatment.'],
      ['Can dermaplaning be combined with other treatments?', 'Yes. Dermaplaning can be combined with selected treatments, such as certain chemical peels, to enhance the overall exfoliation process. However, not all treatments are suitable to combine in one session. Your skin will be assessed beforehand to ensure the combination is appropriate and safe.']
    ]
  },
  {
    slug: 'pedicure',
    name: 'Gel / Cutex Pedicure',
    short: 'Beautifully polished nails and perfectly pampered feet.',
    img: '../images/services/pedicure-card.jpg',
    hero: { src: '../images/services/pedicure-hero.jpg', alt: 'Freshly painted coral toenails after a pedicure at Fine Lines Aesthetic Salon', pos: '50% 80%' },
    gallery: [
      { src: '../images/services/pedicure-1.jpg', alt: 'Michelle applying polish during a gel / cutex pedicure', pos: '50% 62%' },
      { src: '../images/services/pedicure-2.jpg', alt: 'Close-up of polish being applied to a toenail', pos: '50% 50%' },
      { src: '../images/services/pedicure-3.jpg', alt: 'Michelle painting a client\'s toenails coral', pos: '50% 55%' }
    ],
    facts: { duration: '1 Hour', downtime: 'None', price: 'R230 &ndash; R330' },
    card: { lead: 'A pedicure is a therapeutic treatment for your feet that shapes your toenails, cares for your skin and finishes with gel or cutex polish.' },
    lead: 'Pampered feet, beautifully groomed nails and a fresh, polished finish.',
    whatTitle: 'What\'s included',
    what: [
      '<b>Gel/Cutex Pedicure:</b><br />Cuticle care, nail shaping, gentle foot exfoliation and your choice of gel or regular polish for a beautifully finished look.',
      '<b>Deluxe Gel/Cutex Pedicure:</b><br />Cuticle care, nail shaping, foot exfoliation, a refreshing foot scrub, your choice of gel or regular polish, finished with a relaxing foot massage.'
    ],
    goodFor: ['Dry, rough heels', 'Untidy cuticles', 'Tired feet', 'Holiday or event prep', 'Long-lasting colour (gel)', 'Regular maintenance'],
    notFor: 'If you have a foot infection or open wounds, please let Michelle know before your booking.',
    benefits: [
      ['Improves foot health', 'Regular care keeps nails and skin healthy.'],
      ['Neater nails and feet', 'Shaped nails, tidy cuticles and smooth skin.'],
      ['Relaxes body and feet', 'Massage eases tired feet and legs.'],
      ['Gel or cutex', 'Choose long-lasting gel or classic polish.'],
      ['Softer heels', 'Hard skin is gently removed and hydrated.'],
      ['Time for you', 'An hour to sit back and switch off.']
    ],
    steps: [
      ['Cuticle care'],
      ['Nail shaping'],
      ['Gentle foot exfoliation'],
      ['Choice of gel or regular polish application']
    ],
    aftercare: [
      'Moisturise your feet daily to prevent dryness.',
      'Apply cuticle oil to keep your nails and cuticles nourished.',
      'Avoid picking or peeling gel polish.',
      'Book regular pedicures to maintain healthy, well-groomed feet.'
    ],
    concerns: ['Body'],
    faq: [
      ['How often should I get a pedicure?', 'A pedicure every 4&ndash;6 weeks is generally recommended to maintain well-groomed nails and healthy-looking feet.'],
      ['How long does a gel pedicure last?', 'Gel polish can typically last 2&ndash;4 weeks, depending on nail growth, lifestyle and aftercare.'],
      ['Is a Deluxe Pedicure different from a regular pedicure?', 'Yes! The Deluxe Pedicure includes additional pampering with a foot scrub and relaxing foot massage, giving your feet some extra care and attention.']
    ]
  },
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
];

/* ---------- products ----------
   Final line-up from the "Fine Lines Product List" page (2026-12-01), in list order.
   link: path on Skin Confidence (productUrl adds Michelle's affiliate code)
   pages: 'home' and/or treatment slugs. Every product shows on the shop page. */
var PRODUCTS = [
  { range: 'Lamelle Correctives', name: 'Corrective Vita C Lipid Serum', link: 'corrective-vita-c-lipid-serum-30-ml', desc: 'A gentle vitamin C serum that brightens, smooths and protects, even on dry or sensitive skin.', step: 'Treat', concerns: ['Pigmentation', 'Anti-ageing', 'Hydration'], pages: ['home'], best: true },
  { range: 'Lamelle Serra', name: 'Serra Restore Cream', link: 'serra-restore-cream-50ml', desc: 'A light, non-oily cream that supports the skin barrier and soothes dry, itchy or sensitive skin.', step: 'Hydrate', concerns: ['Sensitive', 'Hydration'], pages: ['home', 'microneedling', 'chemical-peel', 'dermaplaning'], best: true },
  { range: 'Lamelle Clarity', name: 'Clarity Active Cleanse', link: 'clarity-active-cleanse-125ml', desc: 'A soap-free gel cleanser that gently exfoliates acne-prone skin without drying it out.', step: 'Cleanse', concerns: ['Acne'], pages: ['home'], best: true },
  { range: 'Lamelle Helase', name: 'Helase 50 Sun Cream', link: 'helase-50-50-ml', desc: 'Sunscreen with antioxidants that protects against UV, visible light and infrared. Not for very oily skin.', step: 'Protect', concerns: ['Anti-ageing', 'Sensitive'], pages: ['home', 'microneedling', 'chemical-peel', 'dermaplaning'], best: true },
  { range: 'Lamelle', name: 'Restorative Balm', link: 'product-2', desc: 'A breathable balm that forms a protective layer over the skin while it recovers.', step: 'Hydrate', concerns: ['Sensitive', 'Hydration'], pages: ['home', 'microneedling', 'chemical-peel', 'dermaplaning'] },
  { range: 'Lamelle Dermaheal', name: 'Barrier Repair Cream', link: 'product-17', desc: 'A rich lanolin cream that helps restore very dry skin and the skin barrier after treatments such as peels.', step: 'Hydrate', concerns: ['Sensitive', 'Hydration'], pages: ['microneedling', 'chemical-peel', 'dermaplaning'] },
  { range: 'Lamelle', name: 'RFM Stem Cell Serum', link: 'product-6', desc: 'An advanced anti-ageing serum for firmer-looking, brighter skin, suited to mature or prematurely ageing skin.', step: 'Treat', concerns: ['Anti-ageing'], pages: ['microneedling'], best: true },
  { range: 'Lamelle', name: 'Nourish Revitalise Cream', link: 'nourish-revitalise-cream', desc: 'A medium-weight moisturiser with antioxidant vitamin C for brighter-looking skin.', step: 'Hydrate', concerns: ['Hydration', 'Anti-ageing'], pages: ['chemical-peel', 'dermaplaning'] },
  { range: 'Lamelle Serra', name: 'Serra Cleansing Gel', link: 'serra-cleansing-gel-125ml', desc: 'A gentle, soap-free gel-cream cleanser that leaves dry skin soothed and hydrated.', step: 'Cleanse', concerns: ['Sensitive', 'Hydration'], pages: ['home', 'microneedling', 'chemical-peel', 'dermaplaning'] },
  { range: 'Lamelle Correctives', name: 'Corrective HA Plus', link: 'corrective-ha-plus-30ml', desc: 'A hydrating serum with four types of hyaluronic acid to plump and strengthen skin.', step: 'Hydrate', concerns: ['Hydration'], pages: ['home', 'microneedling', 'chemical-peel', 'dermaplaning'] },
  { range: 'Lamelle Dermaheal', name: 'Dermaheal Eye Regeneration', link: 'dermaheal-eye-regeneration-plus20ml', desc: 'An eye treatment with growth factors and antioxidants that helps reduce puffiness.', step: 'Treat', concerns: ['Anti-ageing'], pages: ['microneedling', 'chemical-peel', 'dermaplaning'] },
  { range: 'Lamelle Luminesce', name: 'Luminesce Evening Glow', link: 'luminesce-evening-glow-50ml', desc: 'A brightening night cream with gentle exfoliators and a non-irritating form of retinoic acid.', step: 'Treat', concerns: ['Pigmentation'], pages: [], best: true }
];

function onPage(key) { return PRODUCTS.filter(function (p) { return p.pages.indexOf(key) > -1; }); }
function productUrl(p) { return 'https://skinconfidence.co.za/product/' + p.link + '/?sc=230984738'; }

function productImg(p) { return '../images/products/' + p.name.toLowerCase().replace(/\W+/g, '-') + '.jpg'; }

function productCard(p) {
  return '<article class="prod" data-concerns="' + esc(p.concerns.join('|')) + '">' +
    '<div class="prod-img">' + (p.best ? '<span class="tag">Michelle\'s pick</span>' : '') +
    '<img src="' + productImg(p) + '" width="640" height="640" loading="lazy" alt="' + esc(p.name) + ' by Lamelle" /></div>' +
    '<div class="prod-body"><div class="prod-range">' + esc(p.range) + ' &middot; ' + p.step + '</div>' +
    '<h3 class="prod-name">' + esc(p.name) + '</h3><p class="prod-desc">' + esc(p.desc) + '</p>' +
    '<div class="prod-tags">' + p.concerns.slice(0, 3).map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' +
    '<div class="prod-actions"><a class="btn btn-primary btn-sm" href="' + productUrl(p) + '" target="_blank" rel="noopener sponsored">Shop<span class="long"> on Skin Confidence</span> &#8599;</a>' +
    '<a class="prod-ask" href="' + wa('Hi Michelle, is the ' + p.name + ' right for my skin?') + '" target="_blank" rel="noopener">Not sure? Ask Michelle</a></div></div></article>';
}

/* ---------- shared header / footer ---------- */
var PAGE = document.body.getAttribute('data-page');
var BOOK_HREF = wa('Hi there.\nI am interested in booking an appointment with you.');

function header() {
  var t = TREATMENTS.map(function (x) { return '<a href="treatment.html?t=' + x.slug + '">' + x.name + '</a>'; }).join('');
  var on = function (p) { return PAGE === p ? ' class="is-active"' : ''; };
  return '<div class="topbar"><div class="wrap">' +
    '<a class="brandmark" href="index.html"><img src="../images/logo.jpg" alt="Fine Lines Aesthetic Salon" width="320" height="320" /><div class="bt">Fine Lines<small>Aesthetic Salon</small></div></a>' +
    '<nav class="navlinks"><a href="index.html"' + on('home') + '>Home</a>' +
    '<div class="nav-drop"><a href="index.html#services"' + on('treatment') + '>Treatments</a><div class="nav-menu">' + t + '</div></div>' +
    '<a href="shop.html"' + on('shop') + '>Shop Homecare</a><a href="index.html#about">About</a><a href="index.html#faq">FAQ</a><a href="index.html#contact">Contact</a></nav>' +
    '<div class="topbar-actions"><a class="btn btn-primary btn-sm" data-book href="' + BOOK_HREF + '" target="_blank" rel="noopener">Book Now</a>' +
    '<button class="hamburger" aria-label="Open menu" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3B4A34" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></button></div></div>' +
    '<nav class="mobile-panel" hidden><a href="index.html">Home</a><a href="index.html#services">Treatments</a>' +
    TREATMENTS.map(function (x) { return '<a class="mp-sub" href="treatment.html?t=' + x.slug + '">' + x.name + '</a>'; }).join('') +
    '<a href="shop.html">Shop Homecare</a><a href="index.html#about">About</a><a href="index.html#faq">FAQ</a><a href="index.html#contact">Contact</a></nav></div>';
}

function cta(title, text) {
  return '<div class="cta" id="contact"><div class="wrap"><div class="eyebrow">Get in touch</div><h2>' + title + '</h2><p>' + text + '</p>' +
    '<div class="cta-actions"><a class="btn btn-primary" data-book href="' + BOOK_HREF + '" target="_blank" rel="noopener">Book on WhatsApp</a>' +
    '<a class="btn btn-secondary" style="border-color:rgba(255,255,255,0.5);color:#fff" href="https://www.facebook.com/finelinesaestheticsalon" target="_blank" rel="noopener">Visit Our Facebook</a></div>' +
    '<div class="cta-details"><div class="item"><div class="k">WhatsApp / Phone</div><div class="v"><a href="tel:+27712562703">071 256 2703</a></div></div>' +
    '<div class="item"><div class="k">Address</div><div class="v">18 Durban Street, Paglande, Worcester</div></div>' +
    '<div class="item"><div class="k">Hours</div><div class="v">Mon &ndash; Fri 08:00 &ndash; 18:00<br />Sat 09:00 &ndash; 14:00</div></div></div></div></div>';
}

function footer() {
  return '<footer class="site-footer"><div class="wrap"><div class="foot-grid foot-four">' +
    '<div class="foot-about"><div class="foot-brand"><img src="../images/logo.jpg" alt="" width="320" height="320" /><div class="ft">Fine Lines<small>Aesthetic Salon</small></div></div>' +
    '<p>Facial treatments built around your actual skin concern, using professional-grade Lamelle products and homecare guidance that makes the results last.</p>' +
    '<a class="btn btn-primary btn-sm" data-book href="' + BOOK_HREF + '" target="_blank" rel="noopener">Book on WhatsApp</a></div>' +
    '<div class="foot-col"><h4>Treatments</h4><ul>' + TREATMENTS.map(function (x) { return '<li><a href="treatment.html?t=' + x.slug + '">' + x.name + '</a></li>'; }).join('') + '</ul></div>' +
    '<div class="foot-col"><h4>Explore</h4><ul><li><a href="shop.html">Shop Homecare</a></li><li><a href="index.html#about">About Michelle</a></li><li><a href="index.html#faq">FAQ</a></li><li><a href="index.html#contact">Contact</a></li></ul></div>' +
    '<div class="foot-col"><h4>Get in touch</h4><ul><li><a href="tel:+27712562703">071 256 2703</a></li><li><a href="mailto:rossouwmiche@gmail.com">rossouwmiche@gmail.com</a></li><li>18 Durban Street, Paglande, Worcester</li><li><a href="https://www.facebook.com/finelinesaestheticsalon" target="_blank" rel="noopener">Facebook</a></li></ul></div></div>' +
    '<div class="foot-bottom"><div>&copy; <span data-year>2026</span> Fine Lines Aesthetic Salon. All rights reserved.</div>' +
    '<nav class="foot-legal" aria-label="Legal"><a href="../privacy.html">Privacy Policy</a><a href="../terms.html">Terms of Use</a></nav>' +
    '<div class="foot-credit">Website by <a href="https://autowebsolutions.co.za" target="_blank" rel="noopener">AutoWeb Solutions</a></div></div></div></footer>';
}

function mockBar() {
  var cur = PAGE === 'treatment' ? new URLSearchParams(location.search).get('t') : PAGE;
  var link = function (href, label, key) { return '<a href="' + href + '"' + (cur === key ? ' class="on"' : '') + '>' + label + '</a>'; };
  var bar = document.createElement('div');
  bar.className = 'mk-bar';
  bar.innerHTML = '<div class="mk-panel" hidden><div class="mh">Mockup pages</div>' +
    link('index.html', 'Home', 'home') +
    TREATMENTS.map(function (x) { return link('treatment.html?t=' + x.slug, '&nbsp;&nbsp;' + x.name, x.slug); }).join('') +
    link('shop.html', 'Shop Homecare', 'shop') +
    '<label><input type="checkbox" class="mk-clean" /> Hide notes (client view)</label></div>' +
    '<button class="mk-toggle" type="button"><i></i>Mockup &middot; pages</button>';
  document.body.appendChild(bar);
  var panel = bar.querySelector('.mk-panel');
  var clean = bar.querySelector('.mk-clean');
  try { if (localStorage.getItem('fl-mk-clean') === '1') { clean.checked = true; document.body.classList.add('mk-clean'); } } catch (e) {}
  bar.querySelector('.mk-toggle').addEventListener('click', function () { panel.hidden = !panel.hidden; });
  clean.addEventListener('change', function () {
    document.body.classList.toggle('mk-clean', clean.checked);
    try { localStorage.setItem('fl-mk-clean', clean.checked ? '1' : '0'); } catch (e) {}
  });
}

/* ---------- treatment page ---------- */
function renderTreatment(el) {
  var slug = new URLSearchParams(location.search).get('t') || 'microneedling';
  var t = TREATMENTS.filter(function (x) { return x.slug === slug; })[0] || TREATMENTS[0];
  document.title = t.name + ' in Worcester | Fine Lines Aesthetic Salon';

  var paired = onPage(t.slug);
  var f = t.facts || {};
  var fact = function (k, v) { return '<div class="fact"><div class="k">' + k + '</div><div class="v">' + v + '</div></div>'; };

  var pos = function (p) { return p.pos ? ' style="object-position:' + p.pos + '"' : ''; };
  var heroImg = t.hero ? '<img src="' + t.hero.src + '" width="900" height="1125" fetchpriority="high" alt="' + esc(t.hero.alt) + '"' + pos(t.hero) + ' />'
    : photo('Hero photo from the shoot', 'Brow / tint close-up, portrait crop');
  var gallery = t.gallery && t.gallery.length
    ? '<div class="gallery g' + t.gallery.length + '">' + t.gallery.map(function (g) {
        return '<img src="' + g.src + '" loading="lazy" alt="' + esc(g.alt) + '"' + pos(g) + ' />';
      }).join('') + '</div>'
    : '<div class="gallery">' + photo('Treatment in progress', 'Landscape or square, Michelle at work') + photo('Close-up', 'Hands / tool / product') + photo('Treatment room', 'Wide, natural light') +
      photo('Result or detail', 'Finished look') + photo('Before / after', 'Optional, with consent') + '</div>';

  el.innerHTML =
    '<div class="page-hero"><div class="wrap">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="index.html#services">Treatments</a><span aria-hidden="true">/</span><span>' + t.name + '</span></nav>' +
      (t.tbc ? note('Page only goes live once Michelle confirms Facial Wax &amp; Tint as a full service. Copy below is a draft.') : '') +
      '<div class="ph-grid"><div>' +
        '<div class="eyebrow">Treatment</div><h1>' + t.name + '</h1><p class="lead">' + t.lead + '</p>' +
        '<div class="facts">' + fact('Duration', f.duration || TBC) + fact('Downtime', f.downtime || TBC) + fact(f.price ? 'Price' : 'From', f.price || f.from || 'R ' + TBC) + '</div>' +
        '<div class="hero-actions"><a class="btn btn-primary" data-book href="' + BOOK_HREF + '" target="_blank" rel="noopener">Book this treatment</a>' +
        '<a class="btn btn-secondary" href="' + wa('Hi there,\nI am interested in ' + t.name + ', can you tell me more.') + '" target="_blank" rel="noopener">Ask Michelle a question</a></div>' +
        (t.facts ? '' : note('Michelle to supply duration, downtime and starting price per treatment. Prices also go into Google\'s salon listing data.')) +
      '</div><div class="ph-media">' + heroImg + '</div></div>' +
    '</div></div>' +

    '<section><div class="wrap"><div class="split"><div><div class="eyebrow">What it is</div><h2 class="section-title" style="margin-bottom:24px">' + (t.whatTitle || 'How ' + t.name.toLowerCase().replace('gel / cutex ', '') + ' works') + '</h2>' +
      t.what.map(function (p) { return '<p>' + p + '</p>'; }).join('') + note('Expanded copy is a draft built from Michelle\'s card copy. She reviews for accuracy before launch.') + '</div>' +
      '<div class="good-for"><h3>Good for</h3><div class="chips">' + t.goodFor.map(function (g) { return '<span class="chip">' + g + '</span>'; }).join('') + '</div>' +
      '<p class="not-for">' + t.notFor + '</p></div></div></div></section>' +

    '<section style="background:var(--cream)"><div class="wrap"><div class="section-head">' + (t.benefitsTitle
        ? '<div class="eyebrow">What to expect</div><h2 class="section-title">' + t.benefitsTitle + '</h2>'
        : '<div class="eyebrow">Benefits</div><h2 class="section-title">What you can expect from ' + t.name.replace('Gel / Cutex ', 'a ') + '</h2>') +
      (t.benefitsIntro ? '<p class="section-desc">' + t.benefitsIntro + '</p>' : '') + '</div>' +
      '<div class="ben-grid' + (t.benefits.length === 4 ? ' b4' : '') + '">' + t.benefits.map(function (b) { return '<div class="ben why-item"><div><h3>' + b[0] + '</h3><p>' + b[1] + '</p></div></div>'; }).join('') + '</div></div></section>' +

    '<section><div class="wrap"><div class="section-head"><div class="eyebrow">Your appointment</div><h2 class="section-title">What happens on the day</h2></div>' +
      '<div class="steps' + (t.steps.length === 5 ? ' s5' : '') + '">' + t.steps.map(function (s) { return '<div class="step faq-item" style="border:none;padding-bottom:0"><h3>' + s[0] + '</h3>' + (s[1] ? '<p>' + s[1] + '</p>' : '') + '</div>'; }).join('') + '</div></div></section>' +

    '<section><div class="wrap"><div class="section-head"><div class="eyebrow">At the salon</div><h2 class="section-title">' + t.name + ' at Fine Lines</h2>' +
      note(t.gallery ? 'Photos from the salon shoot, picked by Michelle. Before/after shots can be added later, only with the client\'s written consent.'
        : 'Gallery slots for the new shoot photos: 1 large + 4 small per treatment. Before/after shots only with the client\'s written consent.') + '</div>' +
      gallery + '</div></section>' +

    '<section style="background:var(--sage-soft)"><div class="wrap"><div class="after' + (paired.length ? ' wide' : '') + '"><div><div class="eyebrow">Aftercare</div><h2 class="section-title" style="margin-bottom:26px">Looking after your skin afterwards</h2>' + (t.aftercareIntro ? '<p class="after-intro">' + t.aftercareIntro + '</p>' : '') + '<ul>' +
      t.aftercare.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul>' + note('Aftercare points are a draft. Michelle to confirm against her own aftercare sheet.') + '</div>' +
      (paired.length
        ? '<div><div class="pair-head"><h3>Homecare to pair with it</h3><a href="shop.html">View all products &rarr;</a></div><div class="prod-grid centred">' + paired.map(productCard).join('') + '</div></div>'
        : '<div class="good-for"><h3>Between appointments</h3><p style="font-size:14.5px;color:#4a4a42;margin:0 0 18px">Ask Michelle which homecare products will keep your results looking their best.</p><a class="btn btn-secondary btn-sm" href="shop.html">Browse homecare</a></div>') +
    '</div></div></section>' +

    '<section><div class="wrap"><div class="section-head center"><div class="eyebrow">Questions, answered</div><h2 class="section-title">' + t.name + ' FAQ</h2></div><div class="faq-list">' +
      t.faq.map(function (f) { return '<div class="faq-item"><div class="faq-q"><span class="qmark">Q</span>' + f[0] + '</div><div class="faq-a">' + f[1] + '</div></div>'; }).join('') + '</div></div></section>' +

    '<section style="background:var(--cream)"><div class="wrap"><div class="section-head"><div class="eyebrow">Explore</div><h2 class="section-title">Other treatments</h2></div><div class="other">' +
      TREATMENTS.filter(function (x) { return x.slug !== t.slug; }).map(function (x) {
        return '<a href="treatment.html?t=' + x.slug + '"><div class="om">' + (x.img ? '<img src="' + x.img + '" width="960" height="720" loading="lazy" alt="" />' : photo('Shoot photo', '')) + '</div><div class="ot"><b>' + x.name + '</b><span>' + x.short + '</span></div></a>';
      }).join('') + '</div></div></section>' +

    cta('Ready to book ' + t.name.replace('Gel / Cutex ', 'a ') + '?', 'Send Michelle a WhatsApp to book, or ask whether this treatment is suitable for your skin.');
}

/* ---------- shop page ---------- */
function renderShop(el) {
  var filters = ['All', 'Pigmentation', 'Acne', 'Anti-ageing', 'Sensitive', 'Hydration'];
  el.innerHTML =
    '<div class="page-hero shop-hero">' +
      /* AI-generated campaign image (KIE Nano Banana 3, fictional model, real Helase tube as reference) */
      '<img class="shop-hero-bg" src="../images/shop/homecare-hero-wide.jpg" alt="" aria-hidden="true" />' +
      '<div class="wrap">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span>Shop Homecare</span></nav>' +
      '<div class="shop-hero-media"><picture><source media="(orientation: landscape) and (max-width: 1100px)" srcset="../images/shop/homecare-hero-wide.jpg" width="2400" height="1029" /><img src="../images/shop/homecare-hero-portrait.jpg" alt="Woman holding a tube of Lamelle Helase 50 sun cream" width="1000" height="1250" /></picture></div>' +
      '<div class="shop-head"><div class="eyebrow">Homecare</div><h1>Professional skincare, tailored to your skin</h1>' +
      '<p class="lead">Discover a carefully selected range of Lamelle skincare products, professionally recommended by Michelle to support your skin\'s individual needs. Find the right products for your skin and enjoy the convenience of ordering online, with delivery straight to your door.</p>' +
      '<div class="hero-actions"><a class="btn btn-primary" href="#products">Browse products</a><a class="btn btn-secondary" href="' + wa('Hi Michelle, can you help me choose a homecare routine for my skin?') + '" target="_blank" rel="noopener">Help me choose</a></div></div>' +
    '</div></div>' +

    '<section style="padding:56px 0"><div class="wrap"><div class="how">' +
      '<div class="how-item"><div class="num">1</div><div><h3>Choose your products</h3><p>Filter by your skin concern, or ask Michelle for advice on products.</p></div></div>' +
      '<div class="how-item"><div class="num">2</div><div><h3>Order on Skin Confidence</h3><p>Each button opens the product on Lamelle\'s online store, linked to Fine Lines.</p></div></div>' +
      '<div class="how-item"><div class="num">3</div><div><h3>Delivered to your door</h3><p>Skin Confidence handles payment and delivery. Questions? Ask Michelle.</p></div></div>' +
    '</div></div></section>' +

    '<section id="products"><div class="wrap"><div class="section-head"><div class="eyebrow">The range</div><h2 class="section-title">Shop by skin concern</h2>' + '</div>' +
      '<div class="filters" role="group" aria-label="Filter by concern"><span class="lbl">Concern</span>' +
      filters.map(function (f, i) { return '<button type="button" class="filter' + (i ? '' : ' on') + '" data-f="' + f + '">' + f + '</button>'; }).join('') +
      '<span class="count"></span></div>' +
      '<div class="prod-grid">' + PRODUCTS.map(productCard).join('') + '</div>' +
      '<p class="disclose">Products are sold and delivered by Skin Confidence. Fine Lines Aesthetic Salon may earn a commission on purchases made through these links, at no extra cost to you.</p>' +
    '</div></section>' +

    '<section style="background:var(--cream)"><div class="wrap"><div class="phil"><div class="phil-quote"><p class="pull">&ldquo;Professional treatments are an investment, but your homecare is what keeps that investment working every day.&rdquo;</p></div>' +
      '<div class="phil-body"><div class="eyebrow">No pressure</div><h2 class="section-title" style="margin-bottom:16px">You don\'t have to use Lamelle to book.</h2>' +
      '<p>Every client is free to choose the skincare they are comfortable with. These are simply the products Michelle trusts and uses in the salon, if you want a routine that matches your treatments.</p>' +
      '<a class="btn btn-secondary btn-sm" href="' + wa('Hi Michelle, can you help me choose a homecare routine for my skin?') + '" target="_blank" rel="noopener">Get a routine from Michelle</a></div></div></div></section>' +

    cta('Not sure where to start?', 'Send Michelle a WhatsApp with your skin concern and she will suggest a simple routine, or book a treatment and get one at your appointment.');

  var buttons = el.querySelectorAll('.filter');
  var cards = el.querySelectorAll('.prod');
  var count = el.querySelector('.count');
  function apply(f) {
    var n = 0;
    cards.forEach(function (c) {
      var show = f === 'All' || c.getAttribute('data-concerns').split('|').indexOf(f) > -1;
      c.hidden = !show;
      if (show) n++;
    });
    count.textContent = n + ' product' + (n === 1 ? '' : 's');
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (x) { x.classList.toggle('on', x === b); });
      apply(b.getAttribute('data-f'));
    });
  });
  apply('All');
}

/* ---------- home page fragments ---------- */
function renderHome() {
  var svc = document.getElementById('svc-list');
  if (svc) {
    svc.innerHTML = TREATMENTS.map(function (t, i) {
      var media = t.img ? '<img src="' + t.img + '" width="960" height="720" loading="lazy" alt="' + esc(t.name) + ' at Fine Lines Aesthetic Salon" />' : photo('Shoot photo', 'Brow / tint close-up');
      var c = t.card || {};
      var ben = (c.bullets || t.benefits.slice(0, 3).map(function (b) { return b[0]; })).map(function (b) { return '<li>' + b + '</li>'; }).join('');
      return '<div class="svc-card' + (i % 2 ? ' reverse' : '') + '"><div class="svc-media">' + media + '</div><div class="svc-content">' +
        '<h3 class="svc-name">' + (c.name || t.name) + '</h3>' +
        '<div class="svc-desc">' + (c.lead || t.lead) + '</div><ul class="svc-benefits">' + ben + '</ul>' +
        '<div class="svc-links"><a class="svc-link" href="treatment.html?t=' + t.slug + '">Read more about ' + t.name + ' &rarr;</a>' +
        '<a class="svc-more" href="' + wa('Hi there,\nI am interested in ' + t.name + ', can you tell me more.') + '" target="_blank" rel="noopener">or ask Michelle on WhatsApp</a></div></div></div>';
    }).join('');
  }
  var feat = document.getElementById('featured');
  if (feat) feat.innerHTML = onPage('home').map(productCard).join('');
  var homeCta = document.getElementById('home-cta');
  if (homeCta) homeCta.outerHTML = cta('Let\'s talk about your skin', 'The fastest way to book a treatment or ask a question is a WhatsApp message straight to Michelle.');
}

/* ---------- boot ---------- */
(function () {
  document.body.insertAdjacentHTML('afterbegin', header());
  var main = document.getElementById('page');
  if (PAGE === 'treatment') renderTreatment(main);
  if (PAGE === 'shop') renderShop(main);
  if (PAGE === 'home') renderHome();
  document.body.insertAdjacentHTML('beforeend', footer());
  mockBar();
})();

/* Lamelle banner: logo fades in, then the products drop into place once, when the banner comes into view */
(function () {
  var banner = document.querySelector('.lam-banner');
  if (!banner || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var r = banner.getBoundingClientRect();
  if (r.top < window.innerHeight * 0.6 && r.bottom > 0) return; // already on screen at load: leave it settled
  banner.classList.add('lam-anim');
  var io = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    banner.classList.add('is-in');
    io.disconnect();
  }, { threshold: 0.45 });
  io.observe(banner);
})();
