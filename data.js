/**
 * ============================================================================
 * RENRIVAL — Content & Configuration Registry
 * ============================================================================
 * Edit this single file to update your email, social links, gallery artworks,
 * and blog essays without touching any HTML or application logic.
 *
 * Adding a new artwork:
 *   1. Place your image inside ./assets/artworks/ (WebP or JPG recommended).
 *   2. Add a new object to the ARTWORKS array below.
 *
 * Adding a new essay:
 *   1. Add a new object to the ESSAYS array below.
 *   2. Use paragraphs, h2 subheadings, and quotes in the `blocks` array.
 * ============================================================================
 */

window.RENRIVAL_DATA = {
  site: {
    brand: 'RENRIVAL',
    tagline: 'Brutalist Sci-Fi & Dystopian Architecture Archive',
    email: 'studio@renrival.com',
    /**
     * Optional Formspree endpoint (e.g. "https://formspree.io/f/yourid").
     * Leave empty "" to dispatch inquiries via the visitor's email client (mailto:).
     */
    formspreeEndpoint: '',
    socials: [
      {
        name: 'Instagram',
        handle: '@renrival',
        url: 'https://instagram.com/renrival',
        icon: 'instagram',
      },
      {
        name: 'X / Twitter',
        handle: '@renrival',
        url: 'https://x.com/renrival',
        icon: 'x',
      },
      {
        name: 'ArtStation',
        handle: 'artstation.com/renrival',
        url: 'https://www.artstation.com/renrival',
        icon: 'artstation',
      },
      {
        name: 'Behance',
        handle: 'behance.net/renrival',
        url: 'https://www.behance.net/renrival',
        icon: 'behance',
      },
      {
        name: 'GitHub',
        handle: 'github.com/renrival',
        url: 'https://github.com/renrival',
        icon: 'github',
      },
    ],
  },

  artworks: [
    {
      id: 'rnv-01',
      code: 'RNV-01',
      title: 'Citadel of the Silent Meridian',
      category: 'Megastructures',
      year: '2026',
      series: 'Meridian Monuments',
      medium: 'Digital Spatial Study · Archival Print',
      dimensions: '1440 × 810 px',
      layout: 'wide',
      aspect: '16 / 9',
      image: './assets/artworks/monolith-citadel.jpg',
      alt: 'Colossal cantilevered brutalist concrete sci-fi citadel rising from dark reflective water and low fog with a solitary figure on a foreground causeway',
      note:
        'A meditation on vertical permanence and horizontal restraint. Rising from an obsidian mirror basin, the citadel rejects ornament in favor of raw cantilevered mass—its recessed tungsten apertures offering the only suggestion of habitation within an otherwise silent horizon.',
    },
    {
      id: 'rnv-02',
      code: 'RNV-02',
      title: 'Sector Zero — Vertical Abyss',
      category: 'Megastructures',
      year: '2026',
      series: 'Urban Canyons',
      medium: 'Architectural Concept Plate · Digital Print',
      dimensions: '1020 × 1360 px',
      layout: 'tall',
      aspect: '3 / 4',
      image: './assets/artworks/sector-zero.jpg',
      alt: 'Low-angle view looking up through a narrow dystopian brutalist concrete megastructure canyon crossed by stark skybridges under a shaft of silver mist',
      note:
        'Constructed as an exercise in vertical compression. Twin ribbed super-towers shear upward into an overcast void while staggered skybridges slice the descending zenith light into pale, atmospheric strata.',
    },
    {
      id: 'rnv-03',
      code: 'RNV-03',
      title: 'Nocturne Monolith IV',
      category: 'Monoliths',
      year: '2026',
      series: 'Still Water Monoliths',
      medium: 'Specular Basalt & Concrete Study',
      dimensions: '1020 × 1360 px',
      layout: 'tall',
      aspect: '3 / 4',
      image: './assets/artworks/obsidian-obelisk.jpg',
      alt: 'Solitary tapered dark brutalist obelisk monolith standing in mirror-still black water with a vertical recessed light seam and distant mist',
      note:
        'Stripped to a single chamfered volume emerging from black shallows. The central incision splits the facade just wide enough to hold twilight, transforming geological weight into an instrument of stillness.',
    },
    {
      id: 'rnv-04',
      code: 'RNV-04',
      title: 'Chamber of Echoes',
      category: 'Dystopian Interiors',
      year: '2026',
      series: 'Subterranean Sanctuaries',
      medium: 'Interior Light Study · Digital Archival Print',
      dimensions: '1280 × 960 px',
      layout: 'wide',
      aspect: '4 / 3',
      image: './assets/artworks/chamber-of-echoes.jpg',
      alt: 'Vast subterranean brutalist concrete cathedral hall with colossal pillars, coffered ceiling, wet anthracite floor, and a diagonal beam of daylight',
      note:
        'Inside a monumental subterranean nave, darkness functions as the primary building material. A single recessed ceiling oculus cuts a diagonal shaft through suspended mist, anchoring human presence against cavernous scale.',
    },
    {
      id: 'rnv-05',
      code: 'RNV-05',
      title: 'The Archive Corridor',
      category: 'Dystopian Interiors',
      year: '2026',
      series: 'Subterranean Sanctuaries',
      medium: 'Spatial Perspective Plate · Digital Print',
      dimensions: '1020 × 1360 px',
      layout: 'tall',
      aspect: '3 / 4',
      image: './assets/artworks/the-archive-vault.jpg',
      alt: 'Endless brutalist concrete corridor framed by repeating angled portal arches, cantilevered mezzanines, and rhythmic overhead skylight slits',
      note:
        'Repetition elevates utilitarian infrastructure into ritual space. Transverse ceiling slits alternate cold bands of luminance and soot-black shadow along a damp anthracite passage stretching toward an unseen threshold.',
    },
    {
      id: 'rnv-06',
      code: 'RNV-06',
      title: 'Cantilever Over the Basalt Reach',
      category: 'Monoliths',
      year: '2026',
      series: 'Meridian Monuments',
      medium: 'Horizon Speculation · Digital Archival Print',
      dimensions: '1440 × 810 px',
      layout: 'wide',
      aspect: '16 / 9',
      image: './assets/artworks/silent-horizon.jpg',
      alt: 'Colossal cantilevered brutalist concrete observatory projecting over a dark misty basalt chasm with a faint warm viewing slit at dusk',
      note:
        'Anchored into fractured volcanic stone, the observatory suspends impossible concrete weight above an empty valley. It exists at the quiet intersection of structural defiance and geological patience.',
    },
  ],

  essays: [
    {
      id: 'the-concrete-horizon',
      number: 'ESSAY 01',
      title: 'The Concrete Horizon: Why Science Fiction Cannot Escape Brutalism',
      standfirst:
        'From post-war béton brut to contemporary speculative cinema, raw monolithic architecture remains our most persuasive language for permanence, power, and the sublime.',
      date: 'December 2026',
      readTime: '6 min read',
      featured: true,
      tags: ['Brutalism', 'Sci-Fi Theory'],
      artworkId: 'rnv-01',
      image: './assets/artworks/monolith-citadel.jpg',
      imageCaption: 'Plate RNV-01 — Citadel of the Silent Meridian. Cantilevered concrete mass against a low obsidian horizon.',
      blocks: [
        {
          type: 'p',
          text: 'Whenever science fiction abandons chrome polish and holographic clutter in search of genuine gravity, it returns to concrete. Not the immaculate white concrete of utopian brochures, but weathered, board-formed béton brut—architecture that shows its joints, its formwork scars, and the quiet indifference of immense mass. Long after a civilization’s interfaces become obsolete, its monoliths remain legible.',
        },
        {
          type: 'p',
          text: 'Emerging in the mid-twentieth century through architects such as Le Corbusier, Alison and Peter Smithson, and Paul Rudolph, Brutalism was never merely an exercise in bleakness. Its founding premise was structural honesty: materials presented without disguise, structural loads articulated openly, and civic ambition cast into monumental permanence. Yet precisely because raw concrete resists domestic warmth, it carries an inherent emotional ambiguity. Depending on the quality of light, the same cantilevered facade can read as a protective civic sanctuary or an inscrutable apparatus of control.',
        },
        {
          type: 'h2',
          text: 'The Anti-Ornamental Future',
        },
        {
          type: 'p',
          text: 'Conventional futurism ages quickly because it relies on surface styling—curves, glowing panels, and contemporary industrial design trends extrapolated a decade forward. Brutalist speculative architecture sidesteps that obsolescence. By reducing built form to primary geometric verbs—cantilever, bunker, colonnade, obelisk—it detaches itself from any single era. A sheer forty-story concrete wall punctuated by a single recessed slit looks simultaneously ancient and post-human.',
        },
        {
          type: 'quote',
          text: 'Brutalism endures in speculative art because gravity is the one constraint technology never truly erases—only amplifies into myth.',
        },
        {
          type: 'p',
          text: 'Contemporary cinema understands this instinctively. In Denis Villeneuve’s adaptations of Blade Runner 2049 and Dune, architecture does half the worldbuilding before a line of dialogue is spoken. The Wallace Corporation headquarters and the cliffside strongholds of Arrakeen communicate ecological scarcity, dynastic endurance, and atmospheric weight solely through proportion, surface grain, and shadow.',
        },
        {
          type: 'h2',
          text: 'Reading Weather on Monolithic Stone',
        },
        {
          type: 'p',
          text: 'In RENRIVAL’s visual studies, raw concrete serves as a canvas for time itself. Rain streaks beneath deep overhangs, mineral efflorescence along expansion seams, and damp darkening near waterlines anchor fantastical structures in physical reality. Without weathering, a megastructure feels like a mathematical diagram; with weathering, it acquires history—and suggests that humanity is merely a brief tenant moving across its thresholds.',
        },
      ],
    },
    {
      id: 'scale-as-narrative',
      number: 'ESSAY 02',
      title: 'Scale as Narrative: Designing Dystopian Megastructures',
      standfirst:
        'Size alone is invisible without comparison. How framing, atmospheric haze, and a single human silhouette transform concrete geometry into psychological storytelling.',
      date: 'November 2026',
      readTime: '5 min read',
      featured: false,
      tags: ['Megastructures', 'Design Process'],
      artworkId: 'rnv-02',
      image: './assets/artworks/sector-zero.jpg',
      imageCaption: 'Plate RNV-02 — Sector Zero. Staggered structural bays and atmospheric strata establish vertical scale.',
      blocks: [
        {
          type: 'p',
          text: 'One of the earliest lessons in architectural concept art is deceptively simple: a cube drawn in isolation has no size. It could be a paperweight resting on a desk or an orbital citadel spanning three kilometers. Scale is not an intrinsic property of geometry; it is an orchestrated relationship between repeated structural rhythms, atmospheric depth, and familiar human benchmarks.',
        },
        {
          type: 'h2',
          text: 'The Grammar of Micro-Rhythm',
        },
        {
          type: 'p',
          text: 'To make a megastructure feel genuinely colossal, the eye requires nested scales of detail. Large primary masses define the silhouette from afar—stepped setbacks, monumental cantilevers, deep negative-space canyons. Secondary features such as structural buttresses, skybridges, and mechanical ledges articulate how weight travels downward. Finally, fine tertiary rhythms—vertical fluting, formwork seams, recessed ventilation bays—provide the ruler against which the viewer subconsciously measures altitude.',
        },
        {
          type: 'quote',
          text: 'A solitary figure placed along a causeway does not shrink the human—it awakens the architecture.',
        },
        {
          type: 'h2',
          text: 'Atmosphere as a Measuring Tape',
        },
        {
          type: 'p',
          text: 'In dystopian architectural studies, mist and particulate haze perform critical structural work. As surfaces recede into depth, contrast compresses and dark shadows lift subtly toward the ambient fog tone. When a canyon skybridge fifty meters away separates cleanly in tonal value from a sister bridge two hundred meters deeper, the viewer reads immense spatial volume instantaneously—even before parsing a single architectural detail.',
        },
        {
          type: 'p',
          text: 'Equally decisive is camera placement. Elevating the lens slightly above eye level and tilting upward along converging verticals enforces awe and mild vertigo, placing the viewer firmly inside the architecture rather than floating objectively above it like a master planner.',
        },
      ],
    },
    {
      id: 'chiaroscuro-in-concrete',
      number: 'ESSAY 03',
      title: 'Chiaroscuro in Concrete: Directing Light Inside Monolithic Interiors',
      standfirst:
        'Inside cavernous brutalist spaces, darkness is not the absence of detail—it is the mortar holding monumental geometry together.',
      date: 'October 2026',
      readTime: '5 min read',
      featured: false,
      tags: ['Atmosphere', 'Brutalism'],
      artworkId: 'rnv-04',
      image: './assets/artworks/chamber-of-echoes.jpg',
      imageCaption: 'Plate RNV-04 — Chamber of Echoes. A single recessed ceiling aperture carves volumetric order through shadow.',
      blocks: [
        {
          type: 'p',
          text: 'Architect Tadao Ando famously observed that light acquires true presence only when framed by profound darkness. In modernist gallery interiors and speculative brutalist sanctuaries alike, over-illuminating a space flattens its geometry and strips away mystery. When every concrete pier is evenly lit, the room becomes an inventory; when ninety percent of the room rests in measured charcoal shadow, the remaining ten percent becomes revelation.',
        },
        {
          type: 'h2',
          text: 'Apertures as Architectural Blades',
        },
        {
          type: 'p',
          text: 'Rather than punching conventional windows across a monolithic wall, brutalist sci-fi interiors treat apertures as surgical incisions. A narrow recessed ceiling oculus or a series of transverse skylight slits turns raw daylight into solid sculpture. Passing through suspended dust or mist, the beam behaves like an additional structural column—diagonally counterbalancing the rigid vertical piers around it.',
        },
        {
          type: 'quote',
          text: 'Sculpting shadow is far more demanding than adding light; every dark plane must remain quiet enough to breathe yet rich enough to hold depth.',
        },
        {
          type: 'h2',
          text: 'Cold Skylight vs. Recessed Warmth',
        },
        {
          type: 'p',
          text: 'A disciplined dark-museum palette relies on micro-contrasts in color temperature rather than saturated hues. Pairing cool overcast slate daylight with barely perceptible warm travertine or sodium-vapor interior strips creates quiet visual tension. Wet anthracite stone floors then double the architecture downward, introducing subtle vertical reflections that extend spatial depth without cluttering the composition.',
        },
      ],
    },
    {
      id: 'post-human-monuments',
      number: 'ESSAY 04',
      title: 'Post-Human Monuments: Archiving Futures That Never Existed',
      standfirst:
        'Drawing lines between Piranesi’s imaginary prisons, Japanese Metabolism, and Soviet concrete memorials to build speculative artifacts that feel excavated rather than invented.',
      date: 'September 2026',
      readTime: '6 min read',
      featured: false,
      tags: ['Sci-Fi Theory', 'Megastructures', 'Atmosphere'],
      artworkId: 'rnv-06',
      image: './assets/artworks/silent-horizon.jpg',
      imageCaption: 'Plate RNV-06 — Cantilever Over the Basalt Reach. Speculative engineering suspended in quiet twilight.',
      blocks: [
        {
          type: 'p',
          text: 'The most haunting dystopian architecture rarely feels newly constructed. It feels discovered—as though an expedition stumbled across an undocumented civic relic built by a forgotten branch of modernity. Long before digital rendering existed, Giovanni Battista Piranesi mastered this sensation in his eighteenth-century Carceri d’invenzione etchings: impossible vaults, repeating stone staircases, and dramatic shafts of light that refused clear functional explanation.',
        },
        {
          type: 'h2',
          text: 'Lineages of Unbuilt Ambition',
        },
        {
          type: 'p',
          text: 'Twentieth-century architectural movements amplified Piranesi’s spatial theater into concrete proposals. In 1960s Tokyo, the Metabolists imagined megastructures capable of biological growth—towering concrete cores docking replaceable residential capsules above bays and expressways. Simultaneously across Eastern Europe and the Balkans, sculptural concrete memorials rose on windswept hills: stark abstract forms stripped of literal portraiture, designed to weather snow, fog, and political change in silence.',
        },
        {
          type: 'quote',
          text: 'Every compelling speculative artwork is a fragment of an unbuilt history, photographed fifty years after the builders walked away.',
        },
        {
          type: 'h2',
          text: 'Curating Restraint in the RENRIVAL Archive',
        },
        {
          type: 'p',
          text: 'To archive these imagined structures faithfully, restraint matters as much as imagination. By refusing visual noise—no flying traffic clutter, no neon billboards shouting for attention—each plate invites slow contemplation. What remains is silhouette, geology, engineered concrete, and light: an architecture quiet enough to hear your own footsteps echo across the stone.',
        },
      ],
    },
  ],
};
