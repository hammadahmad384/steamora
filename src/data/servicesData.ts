import { ServiceDetail } from '../types';

export const SERVICES: ServiceDetail[] = [
  {
    id: 'carpet-cleaning',
    title: 'Carpet Steam Cleaning',
    shortTitle: 'Carpet Cleaning',
    slug: 'carpet-cleaning',
    tagline: 'Deep hot-water extraction for revitalised carpets',
    heroDescription: 'Restore the feel, appearance, and freshness of residential and commercial carpets across Melbourne. Our hot-water extraction process lifts embedded dirt, everyday spills, and foot-traffic grime safely.',
    icon: 'Sparkles',
    startingPrice: '$30 - $35 Per Room',
    badge: 'Most Popular',
    bannerImage: '/images/carpet-cleaning.webp',
    bannerAlt: 'Freshly steam-cleaned plush carpet in a sunlit Melbourne living room',
    beforeImage: '/images/carpet-cleaning.webp',
    afterImage: '/images/carpet-cleaning.webp',
    overview: 'STEAMORA carpet steam cleaning uses controlled hot-water extraction to reach deep into carpet fibres, flushing out trapped dust, soil, and residues from high-traffic living areas, bedrooms, hallways, and end-of-lease rentals across Greater Melbourne.',
    features: [
      'Deep hot-water extraction for thorough fibre rinsing',
      'Tailored approach for synthetic and wool carpets',
      'Targeted pre-treatment for common household spots',
      'Itemised receipts supplied for end-of-lease handovers'
    ],
    processSteps: [
      { step: 1, title: 'Pre-Inspection', description: 'We assess carpet fibre type, wear lanes, and visible spots before selecting the right treatment.' },
      { step: 2, title: 'Dry Vacuuming', description: 'Loose dust, grit, and dry debris are removed so extraction focuses on embedded soil.' },
      { step: 3, title: 'Pre-Treatment', description: 'Targeted pre-spray loosens body oils, drink spills, and high-traffic build-up.' },
      { step: 4, title: 'Steam Extraction', description: 'Hot-water extraction rinses and recovers loosened dirt and excess moisture efficiently.' },
      { step: 5, title: 'Final Check', description: 'We inspect treated rooms with you and share simple drying airflow tips.' }
    ],
    benefits: [
      { title: 'Extends Carpet Life', description: 'Removing abrasive dirt and grit helps protect carpet fibres against premature wear.' },
      { title: 'End-of-Lease Documentation', description: 'We provide itemised digital receipts detailing the steam cleaning service performed.' },
      { title: 'Fresher Indoor Spaces', description: 'Deep rinsing removes trapped dust and lingering everyday odours from busy rooms.' }
    ],
    faq: [
      { question: 'How long do carpets take to dry after steam cleaning?', answer: 'Drying times depend on carpet thickness, humidity, and airflow. Keeping windows cracked or running ceiling fans and heating helps speed up drying.' },
      { question: 'Do you provide receipts for Melbourne rental inspections?', answer: 'Yes. We email an itemised receipt after completion listing the rooms cleaned and the hot-water extraction method used.' },
      { question: 'Can you treat stubborn spots like coffee, tea, or pet accidents?', answer: 'Yes. We assess each stain individually during pre-inspection and apply targeted treatments suited to the carpet fibre. Some older or permanent dye stains may only lighten rather than disappear completely.' },
      { question: 'Should I move furniture before you arrive?', answer: 'Please clear small personal items, fragile decor, and loose floor clutter before your appointment. We can clean around heavy fixed furniture or discuss moving light items on arrival.' }
    ],
    pricingTiers: [
      {
        name: 'Standard Room',
        price: '$30 - $35',
        popular: true,
        description: 'Indicative rate per standard room size. Confirm exact total with a free quote.',
        items: ['Hot-Water Extraction Clean', 'Standard Spot Pre-Treatment', 'Basic Deodorising', 'Itemised Service Receipt']
      }
    ]
  },
  {
    id: 'sofa-cleaning',
    title: 'Couch & Sofa Cleaning',
    shortTitle: 'Couch Cleaning',
    slug: 'sofa-cleaning',
    tagline: 'Gentle fabric-safe cleaning for lounges and sofas',
    heroDescription: 'Refresh everyday sofas, modular lounges, and armchairs across Melbourne. We lift body oils, crumbs, dust, and drink spills using moisture-controlled extraction tailored to your upholstery fabric.',
    icon: 'Armchair',
    startingPrice: '$25 - $35 Per Seat',
    badge: 'Fabric Safe',
    bannerImage: '/images/couch-cleaning.webp',
    bannerAlt: 'Professionally cleaned modern fabric sofa in a bright Melbourne apartment',
    beforeImage: '/images/couch-cleaning.webp',
    afterImage: '/images/couch-cleaning.webp',
    overview: 'Your couch absorbs daily use from family, guests, and pets. STEAMORA inspects the upholstery tag and fabric weave first, then uses low-moisture extraction tools to lift embedded dirt without over-wetting cushions or frames.',
    features: [
      'Low-moisture hand-tool extraction for faster drying',
      'Fabric compatibility check before every clean',
      'Removes everyday oils, food marks, and pet hair',
      'Suitable for fabric sofas, sectionals, and ottomans'
    ],
    processSteps: [
      { step: 1, title: 'Fabric Assessment', description: 'We check care labels and test a hidden area to confirm the safest cleaning method.' },
      { step: 2, title: 'Dry Dusting & Vacuum', description: 'Crumbs, pet hair, and dust are vacuumed from cushions, creases, and armrests.' },
      { step: 3, title: 'Gentle Pre-Spray', description: 'A fabric-appropriate solution breaks down armrests oils and visible spots.' },
      { step: 4, title: 'Controlled Extraction', description: 'Upholstery hand tools flush and extract soil while minimising residual moisture.' },
      { step: 5, title: 'Grooming & Airflow', description: 'Cushion fabric is neatly set and drying tips are provided for best results.' }
    ],
    benefits: [
      { title: 'Restores Comfort & Look', description: 'Helps revive tired, dull seating so your lounge looks fresh and welcoming again.' },
      { title: 'Gentle on Living Spaces', description: 'We tailor water temperature and cleaning solutions to match delicate upholstery blends.' },
      { title: 'Convenient On-Site Service', description: 'Cleaned right in your Melbourne home or apartment with portable equipment.' }
    ],
    faq: [
      { question: 'Is steam cleaning safe for my fabric couch?', answer: 'We inspect the manufacturer care tag and test a discreet area before starting. For fabrics sensitive to heat or moisture, we adjust our approach accordingly.' },
      { question: 'How long does a couch take to dry?', answer: 'Because we use low-moisture upholstery tools, couches generally dry faster than deep-pile carpets. Good room airflow further reduces drying time.' },
      { question: 'Do you clean modular lounges, corner sofas, and ottomans?', answer: 'Yes. Pricing is based per seating position, and ottomans or chaise sections can be included in your free quote.' }
    ],
    pricingTiers: [
      {
        name: 'Per Seat',
        price: '$25 - $35',
        popular: true,
        description: 'Indicative rate per standard seating position.',
        items: ['Fabric Compatibility Check', 'Low-Moisture Extraction', 'Armrest & Crease Detailing']
      }
    ]
  },
  {
    id: 'upholstery-cleaning',
    title: 'Upholstery Cleaning',
    shortTitle: 'Upholstery Cleaning',
    slug: 'upholstery-cleaning',
    tagline: 'Tailored care for dining chairs, armchairs and lounge suites',
    heroDescription: 'Keep your upholstered dining chairs, armchairs, bedheads, and commercial seating looking crisp and clean across Melbourne with careful, fabric-appropriate extraction.',
    icon: 'Sofa',
    startingPrice: '$25 - $35 Per Seat',
    badge: 'Detail Focused',
    bannerImage: '/images/upholstery-cleaning.webp',
    bannerAlt: 'Deep upholstery cleaning of armchairs and dining seating in Melbourne',
    beforeImage: '/images/upholstery-cleaning.webp',
    afterImage: '/images/upholstery-cleaning.webp',
    overview: 'From fabric dining chairs and velvet armchairs to upholstered bedheads and office reception seating, STEAMORA carefully removes deep-seated dust, marks, and everyday wear while respecting fabric texture and colour.',
    features: [
      'Careful treatment for dining chairs, armchairs, and bedheads',
      'Spot testing for colourfastness prior to cleaning',
      'Low-moisture tools suited to residential and commercial seating',
      'Ideal bundle option alongside carpet or sofa cleaning'
    ],
    processSteps: [
      { step: 1, title: 'Inspection & Spot Test', description: 'We inspect seams, cushions, and fabric dye stability before cleaning begins.' },
      { step: 2, title: 'Thorough Vacuuming', description: 'Removes dry surface lint, dust, and particles trapped in stitching.' },
      { step: 3, title: 'Targeted Conditioning', description: 'Spots from food, drinks, and skin oils are gently loosened.' },
      { step: 4, title: 'Fine-Tool Extraction', description: 'Controlled rinsing lifts dirt cleanly without soaking internal foam.' },
      { step: 5, title: 'Final Walk-Through', description: 'We review each piece with you before packing down.' }
    ],
    benefits: [
      { title: 'Protects Your Furniture', description: 'Regular maintenance prevents oils and dust from breaking down upholstery fibres.' },
      { title: 'Residential & Workplace Seating', description: 'Available for home dining suites as well as Melbourne office chairs and waiting lounges.' }
    ],
    faq: [
      { question: 'Can you clean velvet or linen upholstery?', answer: 'We inspect every fabric individually before cleaning to determine whether low-moisture extraction or a gentler spot-care method is safest.' },
      { question: 'Can I book upholstery cleaning together with carpets?', answer: 'Yes. Bundling upholstery with carpet or mattress cleaning in one Melbourne appointment saves time and scheduling effort.' }
    ],
    pricingTiers: [
      {
        name: 'Standard Seat',
        price: '$25 - $35',
        popular: true,
        description: 'Indicative rate depending on item size and material.',
        items: ['Colourfastness Check', 'Targeted Spot Treatment', 'Gentle Extraction Clean']
      }
    ]
  },
  {
    id: 'mattress-cleaning',
    title: 'Mattress Cleaning & Sanitisation',
    shortTitle: 'Mattress Cleaning',
    slug: 'mattress-cleaning',
    tagline: 'Deep extraction for a fresher, cleaner sleep surface',
    heroDescription: 'Refresh single, double, queen, and king mattresses in Melbourne. Our deep vacuuming and controlled hot-water extraction process removes dust, sweat marks, dead skin cells, and everyday odours.',
    icon: 'Bed',
    startingPrice: '$80 - $100',
    badge: 'Hygienic',
    bannerImage: '/images/mattress-cleaning.webp',
    bannerAlt: 'Clean, freshly sanitised mattress inside a bright Melbourne bedroom',
    beforeImage: '/images/mattress-cleaning.webp',
    afterImage: '/images/mattress-cleaning.webp',
    overview: 'Over time, mattresses collect dust, perspiration, dead skin cells, and allergens. STEAMORA performs deep extraction and steam sanitisation tailored to mattress construction so your bed feels clean, dry, and refreshed.',
    features: [
      'Deep extraction targeting dust, sweat residue, and surface marks',
      'Helps reduce trapped household dust and odours',
      'Controlled moisture levels for practical bedroom drying',
      'Available for single, queen, king, and rental property beds'
    ],
    processSteps: [
      { step: 1, title: 'Surface Inspection', description: 'We check mattress material, seams, and visible discolouration or spills.' },
      { step: 2, title: 'Deep Dry Extraction', description: 'High-suction vacuuming lifts loose dust and debris from quilting and tufts.' },
      { step: 3, title: 'Spot Treatment', description: 'Targeted treatment helps break down sweat marks and organic spills.' },
      { step: 4, title: 'Steam Sanitisation', description: 'Controlled extraction refreshes the mattress fabric without oversaturation.' },
      { step: 5, title: 'Drying Guidance', description: 'We advise on airflow and when to remake the bed with fresh linen.' }
    ],
    benefits: [
      { title: 'Fresher Sleep Environment', description: 'Removes built-up body oils, dust, and stale bedroom odours.' },
      { title: 'Practical for Families & Hosts', description: 'Ideal for seasonal home refreshes, move-ins, and short-stay accommodation.' }
    ],
    faq: [
      { question: 'How soon can I sleep on my mattress after cleaning?', answer: 'Allow the mattress to dry thoroughly with good bedroom airflow before putting sheets back on. Booking a morning appointment helps ensure it is ready by evening.' },
      { question: 'Do you clean both sides of a mattress?', answer: 'Let us know your mattress type and size when requesting a quote so we can advise whether single-sided or double-sided cleaning is appropriate.' },
      { question: 'Can yellow sweat or urine stains be completely removed?', answer: 'We pre-treat stains carefully and significantly freshen the mattress. Because older oxidised stains can permanently discolour ticking fabric, results vary depending on stain age and material.' }
    ],
    pricingTiers: [
      {
        name: 'Mattress Clean',
        price: '$80 - $100',
        popular: true,
        description: 'Indicative rate for comprehensive mattress cleaning.',
        items: ['Deep Dry Vacuuming', 'Steam Extraction Clean', 'Deodorising Refresh']
      }
    ]
  },
  {
    id: 'rug-cleaning',
    title: 'Rug Cleaning',
    shortTitle: 'Rug Cleaning',
    slug: 'rug-cleaning',
    tagline: 'Thoughtful care for wool, synthetic and area rugs',
    heroDescription: 'Bring life back to living room, hallway, and dining area rugs across Melbourne. We check colourfastness and fibre construction first to clean deeply while protecting delicate edges and patterns.',
    icon: 'Layers',
    startingPrice: '$80 - $100',
    badge: 'Fibre Care',
    bannerImage: '/images/rug-cleaning.webp',
    bannerAlt: 'Professionally cleaned woven area rug in a contemporary Melbourne home',
    beforeImage: '/images/rug-cleaning.webp',
    afterImage: '/images/rug-cleaning.webp',
    overview: 'Area rugs collect grit and everyday spills faster than almost any other household surface. STEAMORA cleans synthetic, wool, and decorative area rugs carefully to extract deep soil while preserving weave integrity and natural colours.',
    features: [
      'Colourfastness check prior to any wet treatment',
      'Thorough extraction of grit trapped deep at the backing',
      'Tailored cleaning pressure for woven, wool, and plush rugs',
      'Convenient on-site service across Melbourne'
    ],
    processSteps: [
      { step: 1, title: 'Fibre & Dye Check', description: 'We inspect the rug weave, backing, and dye stability before cleaning.' },
      { step: 2, title: 'Dry Grit Removal', description: 'Deep vacuuming removes abrasive sand and pet hair trapped in the pile.' },
      { step: 3, title: 'Gentle Pre-Treatment', description: 'Appropriate pre-spray loosens spills and traffic-lane dullness.' },
      { step: 4, title: 'Tailored Extraction', description: 'Controlled steam or low-moisture cleaning lifts dirt safely.' },
      { step: 5, title: 'Pile Grooming', description: 'Rugs are laid neatly flat to dry evenly and protect underlying floors.' }
    ],
    benefits: [
      { title: 'Revives Pattern & Tone', description: 'Lifting embedded dust helps restore natural brightness to patterned rugs.' },
      { title: 'Protects Hard Floors Underneath', description: 'Careful moisture control prevents damp transfer to timber or tiled floors.' }
    ],
    faq: [
      { question: 'Can you clean wool, Persian, or delicate oriental rugs?', answer: 'Yes, we inspect each rug individually before starting to verify dye stability and recommend the safest cleaning method for its material.' },
      { question: 'Are rugs cleaned on top of wooden floorboards?', answer: 'We take precautions to protect surrounding timber and tiled surfaces and control moisture carefully during on-site extraction.' },
      { question: 'How is rug cleaning priced?', answer: 'Pricing depends on rug size, material, and soil level. Contact us with approximate dimensions for a free upfront quote.' }
    ],
    pricingTiers: [
      {
        name: 'Standard Rug',
        price: '$80 - $100',
        popular: true,
        description: 'Indicative rate depending on rug size and material.',
        items: ['Fibre & Dye Inspection', 'Deep Vacuuming', 'Tailored Extraction Clean']
      }
    ]
  },
  {
    id: 'blind-cleaning',
    title: 'Blind Cleaning',
    shortTitle: 'Blind Cleaning',
    slug: 'blind-cleaning',
    tagline: 'Dust-free, brighter window furnishings on-site',
    heroDescription: 'Remove accumulated dust, cobwebs, and surface grime from roller, venetian, and vertical blinds across Melbourne — cleaned neatly in place without taking your window coverings down.',
    icon: 'Maximize',
    startingPrice: '$25 - $35',
    badge: 'On-Site',
    bannerImage: '/images/blind-cleaning.webp',
    bannerAlt: 'Spotless modern roller blinds freshly cleaned inside a sunlit Melbourne home',
    beforeImage: '/images/blind-cleaning.webp',
    afterImage: '/images/blind-cleaning.webp',
    overview: 'Window blinds gather airborne dust, kitchen film, and pollen rapidly. STEAMORA cleans blinds carefully in place to restore a neat, brighter finish for Melbourne homes, apartments, and rental handovers.',
    features: [
      'On-site cleaning without removing most blinds',
      'Suitable for roller, venetian, and vertical blinds',
      'Gentle dust and spot removal around cords and tracks',
      'Easy add-on with end-of-lease carpet cleaning'
    ],
    processSteps: [
      { step: 1, title: 'Material Check', description: 'We identify blind fabric or slat material to choose safe detailing tools.' },
      { step: 2, title: 'Dry Dusting', description: 'Loose dust and cobwebs are gently removed from each slat or panel.' },
      { step: 3, title: 'Detailed Wiping', description: 'Careful spot cleaning lifts light marks, fingerprints, and film.' },
      { step: 4, title: 'Final Inspection', description: 'Blinds are checked in natural light before completion.' }
    ],
    benefits: [
      { title: 'Brighter Natural Light', description: 'Removing built-up dust makes rooms feel noticeably cleaner and fresher.' },
      { title: 'No Hassle Removal', description: 'Cleaned hanging in place to save time and protect brackets and chains.' }
    ],
    faq: [
      { question: 'Do you have to take blinds down to clean them?', answer: 'In most cases we clean blinds in place for your convenience and to avoid unnecessary wear on brackets and chains.' },
      { question: 'Which blind styles do you clean?', answer: 'We service common roller, venetian, and vertical blinds. Let us know your blind type and window count when requesting a quote.' }
    ],
    pricingTiers: [
      {
        name: 'Standard Blind',
        price: '$25 - $35',
        popular: true,
        description: 'Indicative rate per standard blind unit.',
        items: ['Dry Dust Removal', 'Detailed Surface Cleaning', 'Track & Edge Wipe']
      }
    ]
  },
  {
    id: 'office-cleaning',
    title: 'Office & Commercial Carpet Cleaning',
    shortTitle: 'Office Cleaning',
    slug: 'office-cleaning',
    tagline: 'Flexible after-hours steam cleaning for Melbourne workplaces',
    heroDescription: 'Keep corporate offices, boardrooms, retail showrooms, co-working spaces, and reception lounges fresh and presentable across Melbourne. We schedule work around your business hours to minimise disruption.',
    icon: 'Building2',
    startingPrice: 'Custom Quote',
    badge: 'Commercial',
    bannerImage: '/images/office-cleaning.webp',
    bannerAlt: 'Freshly steam-cleaned corporate office carpet tiles and glass boardroom in Melbourne CBD',
    beforeImage: '/images/office-cleaning.webp',
    afterImage: '/images/office-cleaning.webp',
    overview: 'High-traffic workplaces accumulate coffee spills, tracked-in street grit, and everyday dust quickly. STEAMORA delivers structured commercial carpet tile extraction, office chair cleaning, and lounge upholstery care across Melbourne CBD and inner-city business precincts, with evening and weekend appointments available by arrangement.',
    features: [
      'Commercial carpet tile steam extraction for high-traffic corridors',
      'Fabric task chair, boardroom seating, and reception lounge cleaning',
      'Flexible after-hours and weekend scheduling to avoid workday disruption',
      'Custom quotes tailored to floor layout, access, and cleaning frequency'
    ],
    processSteps: [
      { step: 1, title: 'Site Scope & Access Plan', description: 'We confirm floor area, carpet tile condition, lift/loading dock access, and preferred hours.' },
      { step: 2, title: 'Thorough Pre-Vacuum', description: 'Loose grit, paper fibres, and walkway dust are cleared before wet extraction.' },
      { step: 3, title: 'Spill & Traffic Treatment', description: 'Coffee spots, entryways, and kitchenette edges receive targeted pre-treatment.' },
      { step: 4, title: 'Commercial Extraction', description: 'Deep hot-water extraction lifts embedded soil and removes excess moisture efficiently.' },
      { step: 5, title: 'Handover & Invoice', description: 'Work areas are left tidy with airflow recommendations and an itemised business tax invoice.' }
    ],
    benefits: [
      { title: 'Minimal Business Disruption', description: 'After-hours and weekend bookings help ensure carpets are ready for staff on the next business day.' },
      { title: 'Professional First Impressions', description: 'Clean lobbies, meeting rooms, and breakout spaces keep your workplace welcoming for clients and teams.' },
      { title: 'One-Off or Scheduled Care', description: 'Book a single deep clean, end-of-lease make-good clean, or recurring quarterly/biannual maintenance.' }
    ],
    faq: [
      { question: 'Can you clean Melbourne offices outside business hours or on weekends?', answer: 'Yes. We offer after-hours and weekend appointments by arrangement so your team and clients experience minimal disruption.' },
      { question: 'Do you clean office chairs and boardroom upholstery too?', answer: 'Yes. We can clean fabric ergonomic task chairs, breakout sofas, and reception seating alongside commercial carpet cleaning.' },
      { question: 'How is commercial and office cleaning quoted?', answer: 'Commercial pricing depends on total floor area, access logistics, soil level, seating quantities, and scheduling needs. Request a free custom quote for an accurate written estimate.' },
      { question: 'Do you handle commercial end-of-lease carpet cleans?', answer: 'Yes. We assist outgoing tenants and property managers with deep carpet extraction and provide an itemised invoice after completion.' }
    ],
    pricingTiers: [
      {
        name: 'Custom Commercial Plan',
        price: 'Free Quote',
        popular: true,
        description: 'Tailored written quotation based on floor area, seating count, and access requirements.',
        items: ['After-Hours & Weekend Options', 'Carpet Tiles & Walkways', 'Optional Office Chair Cleaning', 'Itemised Business Invoice']
      }
    ]
  }
];
