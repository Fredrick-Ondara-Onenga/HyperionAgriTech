import { AnimalType, Resource, ChatThread } from './types';

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      animals: 'Animals',
      advisor: 'AI Advisor',
      resources: 'Resources',
      about: 'About',
      contact: 'Contact',
      openAdvisor: 'Open Advisor'
    },
    hero: {
      badge: '🌍 Serving Farmers Across East Africa',
      headline: 'Smart Livestock Advice, Anytime',
      subheadline: 'Mshauri wako wa mifugo — always available, always practical',
      body: 'Get instant, expert-level guidance on cattle, goat, and poultry health, feeding, and productivity — powered by AI and built for the realities of East African farming.',
      cta1: 'Start Asking Questions →',
      cta2: 'Explore Animal Guides'
    },
    stats: {
      farmers: 'Farmers Currently Using',
      advice: 'Actionable Advice Rate',
      types: 'Animal Types Covered',
      response: 'AI Response Latency'
    },
    cattle: {
      badge: '🐄 Cattle Division',
      title: 'Health & Productivity Excellence',
      desc: 'Managing bovine health requires elite attention to nutrition and early detection. Our models are trained on East African regional constraints.',
      cta: 'Access Cattle AI',
      items: [
        { title: 'East Coast Fever (ECF)', content: 'Symptoms: high fever, swollen lymph nodes. Protocol: regular acaricide dipping every 2 weeks.' },
        { title: 'Advanced Mastitis Detection', content: 'Inflammation analysis. Symptoms: hot swollen udder, yield drop. Action: CMT screening.' },
        { title: 'Precision Nutrition', content: 'Balanced pasture intake + concentrate optimization (2-4kg daily / yield adjusted).' }
      ]
    },
    goats: {
      badge: '🐐 Caprine Intelligence',
      title: 'Strategic Goat Management',
      desc: 'Highly adaptable browsers. We provide advanced protocols for parasite resistance and metabolic balance for dual-purpose breeds.',
      cta: 'Access Goat AI',
      items: [
        { title: 'Intestinal Parasite Control', content: 'Worm burden management. Symptoms: bottle jaw, pale gums. Strategy: FAMACHA targeting.' },
        { title: 'CCPP Protocols', content: 'Fatal lung pathology. Symptoms: laboring breath, fever. Prevention: strictly annual vaccination.' },
        { title: 'Reproductive Efficiency', content: '150-day cycle optimization. Watch for mid-cycle nutritional gaps.' }
      ]
    },
    poultry: {
      badge: '🐔 Avian Diagnostics',
      title: 'Full-Spectrum Flock Care',
      desc: 'Rapid viral containment and biosecurity precision. In poultry, time-to-treatment is the only metric that matters.',
      cta: 'Access Poultry AI',
      items: [
        { title: 'Newcastle Containment', content: 'Mass-fatality virus. Symptoms: gasping, sudden death. Prevention: Lasota schedule adherence.' },
        { title: 'Biosecurity Standards', content: 'Sterile housing requirements, entrance disinfection, and vector control.' },
        { title: 'Feeding Efficiency (FCR)', content: 'Chick mash to layer mash transitions optimized for metabolic growth.' }
      ]
    },
    advisor: {
      newChat: '+ New Conversation',
      searchPlaceholder: 'Search past chats...',
      welcome: 'How can I help you with your livestock today?',
      inputPlaceholder: 'Describe your animal\'s symptoms or ask a question...',
      swPlaceholder: '/ Elezea tatizo la mnyama wako...'
    },
    howItWorks: {
      title: 'The Advisor Protocol',
      subtitle: 'Expert consultation in three precision steps',
      steps: [
        { title: 'Visual & Text Input', text: 'Define the anomaly in English or Swahili. Precision models analyze for diagnostic markers.' },
        { title: 'Adaptive Diagnostic', text: 'Our neural network cross-references regional veterinary archives to generate structured action plans.' },
        { title: 'Recovery Tracking', text: 'Implement the guided protocol and monitor vital indicators via historical chat ledgers.' }
      ]
    },
    knowledge: {
      title: 'Your Animals, Understood Deeply',
      subtitle: 'Detailed care guides, results-driven feeding schedules, and diagnostic protocols.'
    },
    testimonials: {
      title: 'Elite Farmer Network',
      items: [
        { name: 'James Otieno', area: 'Siaya County', quote: "The advisor core protocol rescued my cattle from East Coast Fever during a critical vet shortage. Absolute essential for serious farmers." },
        { name: 'Aisha Mwende', area: 'Machakos County', quote: "Epidemic tracking enabled me to shield my poultry from Newcastle. Survival rates surged following the vaccination matrix update." },
        { name: 'Peter Kamau', area: 'Nakuru County', quote: "Biological data analysis during gestation has redefined our kidding success. We now operate at 92% efficiency." }
      ]
    },
    resources: {
      title: 'Farmer Resource Library',
      subtitle: 'Cross-referenced archives of clinical care data and agro-economic production protocols.',
      searchPlaceholder: 'Query database...',
      categories: {
        all: 'All Entities',
        cattle: 'Cattle Division',
        goats: 'Caprine Section',
        poultry: 'Avian Library',
        general: 'General Health'
      }
    },
    footer: {
      mission: 'Empowering East African smallholder farmers with AI-driven veterinary insights and elite productivity guides.',
      navTitle: 'Nav Matrix',
      sectorsTitle: 'Sectors',
      hqTitle: 'Intelligence HQ',
      location: 'Nairobi High-Tech District',
      opsActive: 'Global Ops Active',
      copyright: '© 2026 Livestock Advisor Core. Built for African Prosperity.',
      privacy: 'Privacy Protocol',
      terms: 'Terms of Engagement'
    }
  },
  sw: {
    nav: {
      home: 'Nyumbani',
      animals: 'Wanyama',
      advisor: 'Mshauri wa AI',
      resources: 'Rasilimali',
      about: 'Kuhusu sisi',
      contact: 'Mawasiliano',
      openAdvisor: 'Fungua Mshauri'
    },
    hero: {
      badge: '🌍 Tunahudumia Wakulima Afrika Mashariki',
      headline: 'Ushauri Bora wa Mifugo, Wakati Wowote',
      subheadline: 'Mshauri wako wa mifugo — kila wakati, kwa vitendo',
      body: 'Pata mwongozo wa kitaalamu kuhusu afya ya ng\'ombe, mbuzi, na kuku, ulishaji, na uzalishaji — unaoendeshwa na AI kwa ajili ya wakulima wa Afrika Mashariki.',
      cta1: 'Anza Kuuliza Maswali →',
      cta2: 'Chunguza Mwongozo wa Wanyama'
    },
    stats: {
      farmers: 'Wakulima Wanaotumia',
      advice: 'Kiwango cha Ushauri Bora',
      types: 'Aina za Wanyama',
      response: 'Kasi ya AI'
    },
    cattle: {
      badge: '🐄 Kitengo cha Ng\'ombe',
      title: 'Ubora wa Afya na Uzalishaji',
      desc: 'Kusimamia afya ya ng\'ombe inahitaji umakini mkubwa katika lishe na utambuzi wa mapema wa magonjwa.',
      cta: 'Pata AI ya Ng\'ombe',
      items: [
        { title: 'Homa ya Matumbo (ECF)', content: 'Dalili: homa kali, kuvimba kwa tezi. Kinga: kuogesha mara kwa mara kila wiki 2.' },
        { title: 'Utambuzi wa Mastitisi', content: 'Uchambuzi wa maambukizi. Dalili: kiwele kuvimba na moto, kupungua kwa maziwa.' },
        { title: 'Lishe Bora', content: 'Mchanganyiko wa malisho na chakula cha ziada (2-4kg kila siku kulingana na maziwa).' }
      ]
    },
    goats: {
      badge: '🐐 Maarifa ya Mbuzi',
      title: 'Usimamizi wa Mbuzi wa Kimkakati',
      desc: 'Mbuzi ni wanyama wanaoweza kuishi mazingira mengi. Tunatoa miongozo ya kupambana na vimelea na lishe bora.',
      cta: 'Pata AI ya Mbuzi',
      items: [
        { title: 'Udhibiti wa Vimelea', content: 'Kusimamia minyoo. Dalili: taya kuvimba, ufizi kupauka. Mikakati ya FAMACHA.' },
        { title: 'CCPP (Ugonjwa wa Mapafu)', content: 'Ugonjwa wa hatari. Dalili: kukohoa, homa. Kinga: chanjo ya kila mwaka.' },
        { title: 'Ufanisi wa Uzazi', content: 'Uboreshaji wa mzunguko wa siku 150. Jihadharini na upungufu wa chakula katikati ya mimba.' }
      ]
    },
    poultry: {
      badge: '🐔 Utambuzi wa Kuku',
      title: 'Utunzaji Kamili wa Kundi',
      desc: 'Udhibiti wa haraka wa virusi na usalama wa mazingira. Katika ufugaji wa kuku, matibabu ya haraka ndiyo siri ya mafanikio.',
      cta: 'Pata AI ya Kuku',
      items: [
        { title: 'Newcastle (Kideri)', content: 'Virusi vinavyoua kwa wingi. Dalili: kushindwa kupumua, vifo vya ghafla. Chanjo kila miezi 3.' },
        { title: 'Viwango vya Usalama', content: 'Mahitaji ya banda safi, dawa ya miguu mlangoni, na udhibiti wa wageni.' },
        { title: 'Ufanisi wa Chakula (FCR)', content: 'Kubadilisha chakula kulingana na umri kwa ajili ya ukuaji wa haraka na afya.' }
      ]
    },
    advisor: {
      newChat: '+ Mazungumzo Mapya',
      searchPlaceholder: 'Tafuta mazungumzo ya zamani...',
      welcome: 'Ninawezaje kukusaidia na mifugo yako leo?',
      inputPlaceholder: 'Elezea dalili za mnyama wako au uliza swali...',
      swPlaceholder: '/ Describe your animal symptoms...'
    },
    howItWorks: {
      title: 'Itifaki ya Mshauri',
      subtitle: 'Ushauri wa kitaalamu katika hatua tatu sahihi',
      steps: [
        { title: 'Uingizaji wa Maelezo', text: 'Elezea tatizo lako kwa Kiingereza au Kiswahili. AI yetu itachambua maelezo yako.' },
        { title: 'Utambuzi wa AI', text: 'Mfumo wetu unalinganisha maelezo yako na kumbukumbu za mifugo ili kutoa mpango wa matibabu.' },
        { title: 'Ufuatiliaji wa Uponyaji', text: 'Tekeleza mwongozo uliotolewa na ufuatilie hali ya mnyama kupitia historia ya mazungumzo.' }
      ]
    },
    knowledge: {
      title: 'Wanyama Wako, Wanatambuliwa kwa Undani',
      subtitle: 'Miongozo ya kina ya utunzaji, ratiba za ulishaji, na itifaki za utambuzi.'
    },
    testimonials: {
      title: 'Mtandao wa Wakulima Shupavu',
      items: [
        { name: 'James Otieno', area: 'Kaunti ya Siaya', quote: "Itifaki ya mshauri ilinusuru ng'ombe wangu kutoka kwa Homa ya Matumbo wakati wa uhaba mkubwa wa daktari. Ni muhimu sana kwa wakulima shupavu." },
        { name: 'Aisha Mwende', area: 'Kaunti ya Machakos', quote: "Ufuatiliaji wa magonjwa uliniwezesha kulinda kuku wangu dhidi ya Kideri. Viwango vya kuishi viliongezeka kufuatia sasisho la chanjo." },
        { name: 'Peter Kamau', area: 'Kaunti ya Nakuru', quote: "Uchambuzi wa data za kibaolojia wakati wa ujauzito umefafanua upya mafanikio yetu ya uzazi. Sasa tunafanya kazi kwa ufanisi wa 92%." }
      ]
    },
    resources: {
      title: 'Maktaba ya Rasilimali za Mkulima',
      subtitle: 'Kumbukumbu za data za utunzaji wa kliniki na itifaki za uzalishaji wa agro-uchumi.',
      searchPlaceholder: 'Tafuta kwenye hifadhi...',
      categories: {
        all: 'Viumbe Vyote',
        cattle: 'Kitengo cha Ng\'ombe',
        goats: 'Sehemu ya Mbuzi',
        poultry: 'Maktaba ya Ndege',
        general: 'Afya ya Jumla'
      }
    },
    footer: {
      mission: 'Kuwawezesha wakulima wadogo wa Afrika Mashariki kwa maarifa ya mifugo yanayotokana na AI na miongozo ya uzalishaji wa hali ya juu.',
      navTitle: 'Ramani ya Nav',
      sectorsTitle: 'Sekta',
      hqTitle: 'Makao Makuu ya Maarifa',
      location: 'Distakti ya Teknolojia ya Juu, Nairobi',
      opsActive: 'Operesheni za Ulimwengu Zinafanya Kazi',
      copyright: '© 2026 Livestock Advisor Core. Imejengwa kwa Ustawi wa Afrika.',
      privacy: 'Itifaki ya Faragha',
      terms: 'Masharti ya Uhusiano'
    }
  }
};

export const RESOURCES: Resource[] = [
  { id: 1, title: 'Common Cattle Diseases in Kenya', category: 'Cattle', description: 'Guide to identifying and preventing common bovine illnesses.', readTime: '8 min read', language: 'English', difficulty: 'Beginner' },
  { id: 2, title: 'Goat Feeding in the Dry Season', category: 'Goats', description: 'Nutritional strategies for when pasture is scarce.', readTime: '5 min read', language: 'Both', difficulty: 'Intermediate' },
  { id: 3, title: 'Newcastle Disease: Full Prevention Guide', category: 'Poultry', description: 'Step-by-step vaccination and biosecurity protocols.', readTime: '6 min read', language: 'Both', difficulty: 'Beginner' },
  { id: 4, title: 'Signs Your Animal Needs a Vet', category: 'All Animals', description: 'Emergency symptoms every farmer must know.', readTime: '4 min read', language: 'English', difficulty: 'Beginner' },
  { id: 5, title: 'Worm Control in Goats: FAMACHA Guide', category: 'Goats', description: 'Using eye scores to manage parasite loads.', readTime: '7 min read', language: 'English', difficulty: 'Advanced' },
  { id: 6, title: 'Improving Milk Yield in Dairy Cattle', category: 'Cattle', description: 'Feed and management tips for maximum production.', readTime: '6 min read', language: 'English', difficulty: 'Intermediate' },
  { id: 7, title: 'Poultry Vaccination Calendar', category: 'Poultry', description: 'Timing your shots for long-term flock health.', readTime: '5 min read', language: 'Both', difficulty: 'Beginner' },
  { id: 8, title: 'Mastitis Detection and Treatment', category: 'Cattle', description: 'Early detection techniques and antibiotic use.', readTime: '8 min read', language: 'English', difficulty: 'Intermediate' },
  { id: 9, title: 'Profitable Goat Breeding Strategies', category: 'Goats', description: 'Breeding cycles and market alignment.', readTime: '9 min read', language: 'English', difficulty: 'Advanced' },
  { id: 10, title: 'Broiler Feeding for Maximum Growth', category: 'Poultry', description: 'Optimizing FCR for faster market weights.', readTime: '6 min read', language: 'English', difficulty: 'Intermediate' },
  { id: 11, title: 'Building a Low-Cost Poultry House', category: 'Poultry', description: 'Effective ventilation and biosecurity designs.', readTime: '10 min read', language: 'Both', difficulty: 'Beginner' },
  { id: 12, title: 'East Coast Fever: Complete Management', category: 'Cattle', description: 'Tick control and ECF treatment protocols.', readTime: '7 min read', language: 'English', difficulty: 'Advanced' }
];

export const INITIAL_CHAT: ChatThread = {
  id: 'demo-1',
  title: 'Cow reduced milk output',
  animalType: 'cattle',
  lastUpdate: '2 hours ago',
  messages: [
    {
      id: 'm1',
      role: 'user',
      content: "My cow Bessy has been producing less milk over the past 4 days. She was giving 8 litres per day but now only about 4. She's still eating but seems a bit quiet.",
      timestamp: '8:12 AM'
    },
    {
      id: 'm2',
      role: 'assistant',
      content: "Thank you for the detailed description, James. A 50% drop in milk yield over 4 days is significant and warrants careful attention. Based on what you've described, here are the most likely causes and what to do:",
      timestamp: '8:12 AM',
      cards: [
        {
          title: '🔍 Possible Causes',
          color: 'blue',
          items: [
            'Subclinical mastitis (infection without visible udder swelling) — most common cause of sudden yield drop',
            'Heat stress — if temperatures have been above 30°C recently',
            'Nutritional imbalance — insufficient energy or protein in diet',
            'Early pregnancy — if she was recently bred',
            'Silent estrus (heat cycle) — temporary 1–2 day drop'
          ]
        },
        {
          title: '🌿 What To Do Now',
          color: 'green',
          items: [
            'Perform the California Mastitis Test (CMT) on all four quarters — your local agro-vet stocks the kit (KSh 200–400)',
            'Check udder by hand: feel for heat, hardness, or pain in any quarter',
            'Record morning vs evening yield separately for 3 days',
            'Review her feed — is she getting 2–4kg of dairy meal per day plus unlimited hay?',
            'Check body condition score — has she lost weight alongside the yield drop?'
          ]
        },
        {
          title: '⚠️ Contact a Vet Immediately If:',
          color: 'amber',
          items: [
            'Any quarter produces clotted, bloody, or watery milk',
            'She develops a fever (rectal temp above 39.5°C)',
            'She stops eating entirely or becomes lethargic',
            'The milk drop exceeds 70% of normal production'
          ]
        }
      ]
    },
    {
      id: 'm3',
      role: 'user',
      content: "I checked and the front right quarter feels harder than the others. The milk from that quarter looks slightly watery.",
      timestamp: '8:18 AM'
    },
    {
      id: 'm4',
      role: 'assistant',
      content: "That's a clear sign of mastitis in the front right quarter, James. The hard texture and watery milk are classic indicators. Here's your action plan:",
      timestamp: '8:19 AM',
      type: 'steps'
    }
  ]
};

export const KEYWORD_RESPONSES: Record<string, any> = {
  'mastitis': {
    text: "Mastitis is an inflammation of the udder, usually caused by bacteria. It's critical to treat it early to avoid permanent damage.",
    cards: [
      {
        title: '✅ Action Plan',
        color: 'green',
        items: [
          'Strip affected quarter 3x daily',
          'Apply intramammary antibiotics (Cloxacillin)',
          'Maintain strict hygiene during milking'
        ]
      }
    ]
  },
  'milk drop': {
    text: "A drop in milk yield can be caused by many factors including disease, stress, or nutrition.",
    cards: [
      {
        title: '🔍 Checklist',
        color: 'blue',
        items: [
          'Check for mastitis (CMT test)',
          'Review water intake (60-100L daily)',
          'Monitor body temperature (Normal: 38.5-39.5°C)'
        ]
      }
    ]
  },
  'limping': {
    text: "Limping or lameness is often due to foot rot, injuries, or joint issues.",
    cards: [
      {
        title: '🩹 Treatment',
        color: 'amber',
        items: [
          'Clean the hoof and check for foreign objects',
          'Trim overgrown hooves',
          'Use zinc sulfate footbath for 10 minutes'
        ]
      }
    ]
  },
  'not eating': {
    text: "Loss of appetite (anorexia) is a serious sign in any livestock.",
    cards: [
      {
        title: '⚠️ Immediate Steps',
        color: 'amber',
        items: [
          'Check temperature for fever',
          'Look for oral sores or bloat',
          'Isolate from the rest of the herd'
        ]
      }
    ]
  }
};
