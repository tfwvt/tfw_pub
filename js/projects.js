/*
 * Portfolio data. Each card on index.html / work.html has a data-project
 * attribute matching a `slug` here; clicking it opens the project dialog.
 * Image paths are relative to the site root.
 */
window.TF_PROJECTS = [
  {
    slug: '270towin',
    client: '270toWin',
    title: 'Live election maps & prediction-market data',
    category: 'web',
    years: '2008 – present',
    role: 'Front-end development, data visualization, third-party data integration',
    caseStudy: 'work/270towin.html',
    summary: 'Interactive President, Senate, House and Governor maps, polling dashboards and real-time Kalshi prediction-market visuals for one of the web’s best-known election sites.',
    body: [
      '270toWin is one of the web\u2019s go-to places to build your own electoral map. We help keep that experience fast, accurate and engaging — from the classic click-to-color map to a new generation of data-driven features.',
      'For the 2026 midterm cycle we built prediction-market content in partnership with Kalshi: candidate treemaps that resize with live trading prices, side-by-side odds comparisons, and market probabilities layered directly onto the Senate, House and Governor maps.',
      "Behind the maps we handle much of the site’s day-to-day engineering: election simulations, third-party API integrations, live results processing and displays, live charting, embeds, SQL database management and the automated systems that keep it running. On election night it served 65 million page views, with real-time error analysis and fast fixes. We also look after the site’s CMS, SEO and ads management."
    ],
    highlights: [
      'Live Kalshi treemaps — three on one page, each updating independently',
      'Senate, House & Governor maps with consensus and market overlays',
      'State-by-state polling averages with sortable pie-chart grids',
      'Odds-spread dumbbell chart comparing markets with forecaster ratings',
      'Live results on a system that served 65 million page views on election night',
      "Election simulator and visualizer"
    ],
    tags: ['Data viz', 'Interactive maps', 'API integration', 'Responsive'],
    images: [
      ['img/work/270-treemap-overview.webp', '2028 presidential prediction markets — live treemaps'],
      ['img/work/270-senate-map.webp', '2026 Senate interactive map with Kalshi control odds'],
      ['img/work/270-president-markets.webp', 'Nominee markets for both parties'],
      ['img/work/270-polls.webp', 'Polling averages by state'],
      ['img/work/270-dumbbell.webp', 'Odds spread: Kalshi vs. forecaster ratings by district'],
      ['img/work/270-race-polls.webp', 'Race page: market odds plus every poll'],
      ['img/work/270-map-tools.webp', 'Map palette, share & embed tools and incumbents table'],
      ['img/work/270-map-2016.webp', 'The classic interactive electoral map']
    ]
  },
  {
    slug: 'ecaring',
    client: 'eCaring',
    title: 'Website, CMS, help portal & product UI for a health-tech company',
    category: 'sites',
    years: "2003–2020",
    role: 'Information architecture, WordPress development, support portal, UI design, tablet kiosk management, IT administration, CTO leadership and HL7 integration',
    caseStudy: 'work/ecaring.html',
    summary: 'A complete digital presence for a home-healthcare platform — from sitemap to WordPress build, help center, internal wiki and the CareTracker touchscreen interface, plus remote management of about 1,000 locked-down tablets in patients’ homes.',
    body: [
      "As eCaring’s CTO from 2011 to 2020, Stuart Hunt led application and platform development. He designed internal APIs and managed integrations with electronic health record systems using HL7.",
      'eCaring gives home-care teams real-time insight into patients’ daily lives. They needed a web presence that could speak to health systems and payers, plus the tools to support the caregivers and clinicians using the product.',
      'We planned the information architecture, built the marketing site on a custom WordPress setup their team can edit, launched a self-serve help portal and wiki, designed interface graphics for the CareTracker app, and managed their Google Workspace.',
      'We also set up the system for managing eCaring’s tablets: about 1,000 of them, in patients’ homes. Each one was locked down as a kiosk and managed remotely with Samsung Knox.',
      "Our work with eCaring began in 2003, before the CTO role, with the company’s first website, its back end, a sales module and an activity logger. As CTO, Stuart also oversaw compliant hosting, vendor contracts and offshore development teams."
    ],
    highlights: [
      'Sitemap and content architecture for marketing and product audiences',
      'Editable WordPress site with custom page templates',
      '“Get started in 6 simple steps” help portal with manuals, FAQs and video',
      'Touch-friendly CareTracker icon system for caregivers',
      'About 1,000 locked-down tablet kiosks in patients’ homes, managed remotely with Samsung Knox',
      "Compliant hosting, vendor contracts and offshore development teams",
      "Secure messaging on the tablets, connected through a Verizon M2M account"
    ],
    tags: ['WordPress', 'IA & UX', 'Help center', 'UI design', 'Kiosk management'],
    images: [
      ['img/work/ecaring-caretracker.webp', 'CareTracker touchscreen UI'],
      ['img/work/ecaring-site.webp', 'Marketing website — full page'],
      ['img/work/ecaring-help.webp', 'Help portal'],
      ['img/work/ecaring-architecture.webp', 'Platform architecture diagram']
    ]
  },
  {
    slug: 'logical-machines',
    client: 'Logical Machines',
    title: 'Cost Estimator: build your own weigh-and-fill machine',
    category: 'web',
    years: "2022–2026",
    role: 'Interactive application design & development',
    summary: 'A six-step configurator where buyers pick a model, hopper, funnel, spouts and accessories, and watch a picture of their machine change with each choice.',
    body: [
      'Logical Machines builds weigh-and-fill systems for small businesses, and every packaging application is different. The Cost Estimator lets buyers put together the right machine themselves as the first step toward a confirmed quote.',
      'Each step explains the options in plain language, and the machine pictured alongside updates to match. A spout calculator works out the right size from the customer’s own bag, bottle or jar, and the finished configuration goes to the Logical Machines team to follow up.',
      "We also rebuilt and maintain the company’s quote generation system, streamlined its customer communications, run its CMS, and built a customized quote management system for its distributors."
    ],
    highlights: [
      'Live picture of the customized machine, with front and side views',
      'Spout calculator for flat bags, four-sided bags, bottles and jars',
      'Options matched to each machine model',
      'Cost estimate summary with shipping details and quote request',
      'A rebuilt quote system, plus a custom quote manager for distributors'
    ],
    tags: ['Product configurator', 'Calculator', 'Lead generation'],
    images: [
      ['img/work/logical-hopper.webp', 'Choosing a weigh hopper'],
      ['img/work/logical-spout.webp', 'Spout calculator result, side view'],
      ['img/work/logical-accessories.webp', 'Optional accessories'],
      ['img/work/logical-page.webp', 'The estimator on the Logical Machines site']
    ]
  },
  {
    slug: 'ireach',
    client: 'Scholastic',
    title: 'iReAch: a learning management system for reading',
    category: 'web',
    years: '2000 – 2001',
    role: 'Web application development',
    summary: 'A web-based system for grades 2–8: students read real books and take tests online, and teachers see scores, reports and what to assign next.',
    body: [
      'iReAch was Scholastic’s subscription service for building reading skills in grades 2 through 8. Students chose from hundreds of real books, then took an online test matched to their grade level, from the classroom, the library or home.',
      'Tests were scored right away. Teachers could follow each student’s progress, assign books and grade written answers online, while reports showed how a class or a whole school was doing.'
    ],
    highlights: [
      'Online tests covering 39 comprehension and vocabulary skills, with immediate scoring',
      'Book recommendations based on each student’s results',
      'Reports by student, group, class, grade and school',
      'Separate student, teacher and administrator areas'
    ],
    tags: ['Learning management', 'Online testing', 'Reporting'],
    images: [
      ['img/work/ireach-teacher.webp', 'Teacher’s performance overview'],
      ['img/work/ireach-books.webp', 'Find a Book, for second and third graders'],
      ['img/work/ireach-results.webp', 'Student test results'],
      ['img/work/ireach-report.webp', 'Class skills summary']
    ]
  },
  {
    slug: 'longman-english-success',
    client: 'Pearson Education',
    title: 'Longman English Success: online English courses',
    category: 'web',
    years: "2000–2004",
    role: 'Design & programming',
    summary: 'Online courses for adults learning English, from beginning to advanced, made for Pearson Education in the early 2000s.',
    body: [
      "Longman English Success was the online course division of Pearson Education’s English language teaching group. Its courses let adults keep learning English beyond the classroom, on their own, at a distance or alongside a class.",
      "We designed and programmed online training materials for it, including GrammarCoach, media players and grammar animation tools. The planned suite covered general English at several levels, Business English, and preparation for the TOEFL and TOEIC exams."
    ],
    highlights: [
      "Online training materials for adults learning English",
      "GrammarCoach, media players and grammar animation tools",
      "For beginning, intermediate and advanced students",
      "Made for self-study, distance learning or use with a class"
    ],
    tags: ['E-learning', 'Language learning', 'Online courses'],
    images: [['img/work/longman-english-success.webp', 'An online English lesson (illustration)']]
  },
  {
    slug: 'theknot-publishing',
    client: 'The Knot',
    title: 'Online publishing system for TheKnot.com',
    category: 'web',
    years: "",
    role: 'Design & programming',
    summary: "Publishing automation for one of the web’s best-known wedding sites and its partner channels, plus contests, email and reporting tools.",
    body: [
      "The Knot grew into one of the web’s best-known places to plan a wedding. A site like that runs on a steady supply of new articles and ideas, published on its own site and through partner channels.",
      "We designed and programmed the publishing automation that got that content onto TheKnot.com and its partner channels. We also set up online contests, email and reporting tools, and the company’s network."
    ],
    highlights: [
      "Publishing automation for the website and partner channels",
      "Online contests",
      "Email and reporting tools",
      "Network setup"
    ],
    tags: ['Publishing system', 'Web application', 'Media'],
    images: [['img/work/theknot-publishing.webp', 'From editor to published page (illustration)']]
  },
  {
    slug: 'kidtropolis',
    client: 'Children’s Museum of Houston',
    title: 'Kidtropolis: a kid-sized city with a working bank',
    category: 'exhibits',
    years: '',
    role: 'Interactive software & content management',
    summary: 'A 6,000 sq ft miniature city where kids earn, save and spend — powered by an exhibit-wide banking system and ATMs across 42 networked computers.',
    body: [
      'Kidtropolis lets children experience “grown-up” life in a miniature city. On arrival every child gets an ATM card loaded with $20 in checking and $20 in savings, then earns money at jobs and spends it in shops around town.',
      'Every debit and credit is tracked across the visit and is available from custom-built ATMs — the most popular stop in the exhibit, and a real way for families to talk about money. A custom CMS lets museum staff update content across all 42 networked computers.'
    ],
    highlights: [
      'Exhibit-wide accounts with checking, savings, earnings and purchases',
      'Custom ATM interface designed for young children',
      'Central CMS managing 42 networked exhibit computers'
    ],
    tags: ['Networked exhibits', 'CMS', 'Kiosk UI'],
    credit: 'Produced by Moey, Inc. Interpretation and design by Argyle Design, Inc. Photos courtesy of Moey, Inc.',
    images: [
      ['img/work/kidtropolis-entrance.webp', 'Welcome to Kidtropolis'],
      ['img/work/kidtropolis-atm.webp', 'Kidtropolis ATM'],
      ['img/work/kidtropolis-kiosk.webp', 'Job and shop kiosks'],
      ['img/work/kidtropolis-bank.webp', 'Banking in action'],
      ['img/work/kidtropolis-crowd.webp', 'Busy day at the bank'],
      ['img/work/kidtropolis-news.webp', 'The Kidtropolis news station']
    ]
  },
  {
    slug: 'powerplay',
    client: 'Children’s Museum of Houston',
    title: 'Powerplay: fitness tracking across a three-floor exhibit',
    category: 'exhibits',
    years: '',
    role: 'Kiosk software',
    summary: 'Kids register, climb, run and balance their way through activity stations while Power Tracker kiosks record their heart rate and fitness measures.',
    body: [
      'Next door to Kidtropolis, Powerplay gets kids moving: climbing walls, obstacle courses, strength tests and rope bridges. It isn’t play for play’s sake — visitors enter baseline information on arrival, then check their heart rate and other measures at Power Tracker kiosks throughout the three-floor installation.',
      'Software running across 42 computers ties it all together and gives each child a final read-out of their activity and fitness.'
    ],
    highlights: [
      'Check-in kiosks linking each visitor to a personal card',
      'Heart-rate and fitness tracking at stations across three floors',
      'End-of-visit summary of every activity'
    ],
    tags: ['Kiosks', 'Biometric data', 'Networked exhibits'],
    credit: 'Produced by Moey, Inc. Interpretation and design by Argyle Design, Inc. Photos courtesy of Moey, Inc.',
    images: [
      ['img/work/powerplay-tracker.webp', 'Power Tracker kiosk'],
      ['img/work/powerplay-kiosk.webp', 'Activity station kiosk']
    ]
  },
  {
    slug: 'energy-lab',
    client: 'National Guard',
    title: 'Energy Lab: a touring science exhibit in a truck',
    category: 'exhibits',
    years: '2010',
    role: 'Interactive media',
    summary: 'Earth, Wind, Fire and Water zones with touch tables and custom interactives that teach high-school students about energy use and conservation.',
    body: [
      'Energy Lab was created for the National Guard and produced by Moey, Inc., working with RedPeg Marketing. The exhibit is split into four zones — Earth, Wind, Fire and Water — each teaching a different lesson about energy and conservation through hands-on interactives.',
      'Geared toward high-school students, the whole lab travels the country inside a truck, so every piece of hardware and software had to be tough, fast to set up and reliable on the road.'
    ],
    highlights: [
      'Multi-user touch tables and custom control consoles',
      'Four themed zones with their own interactives and media',
      'Road-ready hardware built for a touring truck'
    ],
    tags: ['Touch tables', 'Custom hardware', 'Touring exhibit'],
    credit: 'Produced by Moey, Inc. with RedPeg Marketing. Photos courtesy of Moey, Inc.',
    images: [
      ['img/work/energylab-table.webp', 'Fire zone touch table'],
      ['img/work/energylab-hall.webp', 'The Wind zone'],
      ['img/work/energylab-crowd.webp', 'Students at the Water table'],
      ['img/work/energylab-console.webp', 'Hands-on control console'],
      ['img/work/energylab-kiosks.webp', 'Interactive kiosks'],
      ['img/work/energylab-fire.webp', 'Fire zone'],
      ['img/work/energylab-water.webp', 'Water zone'],
      ['img/work/energylab-truck.webp', 'The Energy Lab truck']
    ]
  },
  {
    slug: 'jaha',
    client: 'Johnstown Area Heritage Association',
    title: 'Virtual Mold Making in a steel-mill exhibit',
    category: 'exhibits',
    years: '2009',
    role: 'RFID interactive & hardware integration',
    summary: 'Kids pass molds down a conveyor belt; RFID tags trigger video of real molten steel filling the same mold — and the finished cog it produces.',
    body: [
      'Johnstown, Pennsylvania thrived in the heyday of coal mining, iron smelting and railway shipping. The heritage center’s exhibits help young visitors understand that industrial past.',
      'In the virtual steel mill, children slide physical molds down a conveyor. An RFID reader identifies each one and plays matching footage of molten steel being poured and the resulting cog being produced. The controller hardware was wired and tested on site.'
    ],
    highlights: [
      'RFID-triggered video playback',
      'Custom controller boards and on-site wiring',
      'Durable physical props designed for kids'
    ],
    tags: ['RFID', 'Hardware', 'Video'],
    credit: 'Produced by Moey, Inc. Photos courtesy of Moey, Inc.',
    images: [
      ['img/work/jaha-steelmill.webp', 'The Steel Mill'],
      ['img/work/jaha-screen.webp', 'Mold station screen'],
      ['img/work/jaha-mold.webp', 'Mold with RFID tag'],
      ['img/work/jaha-cog.webp', 'The finished cog'],
      ['img/work/lab-wiring.webp', 'Controller board wiring'],
      ['img/work/lab-boards.webp', 'Custom I/O boards during install']
    ]
  },
  {
    slug: 'rockhall-jukebox',
    client: 'Rock and Roll Hall of Fame and Museum · AT&T',
    title: 'A streaming jukebox with more than 24,000 songs',
    category: 'exhibits',
    years: '',
    role: 'Kiosk software, streaming & screen design',
    summary: 'A streaming media jukebox exhibit, sponsored by AT&T, where visitors could listen to virtually any song recorded by the Hall of Fame’s inductees.',
    body: [
      'When the Rock and Roll Hall of Fame and Museum in Cleveland opened its expanded Hall of Fame, the new space included a jukebox unlike any other: a computerized kiosk where visitors could listen to virtually any song recorded by the inductees.',
      'AT&T sponsored the new Hall, and its audio compression technology made a library of more than 24,000 songs possible. We built the jukebox kiosk with Tumble Interactive.'
    ],
    highlights: [
      'A library of more than 24,000 songs',
      'Music from across the Hall of Fame’s inductees',
      'Built on AT&T audio compression technology'
    ],
    tags: ['Streaming media', 'Kiosk', 'Exhibit'],
    images: [['img/work/rockhall-jukebox.webp', 'The jukebox idea (illustration)']]
  },
  {
    slug: 'cowgirl',
    client: 'National Cowgirl Museum & Hall of Fame',
    title: 'Honoree kiosks with a curator-friendly database',
    category: 'exhibits',
    years: '',
    role: 'Kiosk software & database',
    summary: 'Four touchscreen kiosks give visitors quick access to the museum’s inductees, all fed from a custom database curators can update at any time.',
    body: [
      'Four kiosks let visitors browse the Hall of Fame’s whoopin’ and hollerin’ inductees by name, occupation, home state and year inducted.',
      'Each touchscreen runs from a networked computer that reads from a custom-built database, designed so museum curators can monitor and update content themselves.'
    ],
    highlights: ['Networked touchscreen kiosks', 'Custom content database for curators', 'Themed UI matching the museum’s brand'],
    tags: ['Kiosks', 'Database', 'UI design'],
    credit: 'Produced by Moey, Inc. Images courtesy of Moey, Inc.',
    images: [
      ['img/work/cowgirl-home.webp', 'Kiosk home screen'],
      ['img/work/cowgirl-profile.webp', 'Honoree profile']
    ]
  },
  {
    slug: 'cell-table',
    client: "Field Museum",
    title: 'Explore an animal cell, layer by layer',
    category: 'exhibits',
    years: '',
    role: 'Illustration & interactive design',
    credit: 'Produced by Moey, Inc.',
    summary: 'A richly illustrated animal cell for a multi-touch table, built in layers so visitors can peel back membranes and explore each organelle.',
    body: [
      'Science content works best when visitors can touch it. This illustrated animal cell was built in separate layers for a touch-table interactive, letting visitors uncover the nucleus, mitochondria, Golgi apparatus and more at their own pace.',
      "It was part of Moey’s work for the Field Museum, which also included a DNA lab."
    ],
    highlights: ['Layered illustration built for interaction', 'Designed for large multi-touch displays'],
    tags: ['Illustration', 'Touch tables', 'Science'],
    images: [['img/work/cell-table.webp', 'Animal cell illustration']]
  },
  {
    "slug": "lincoln-kiosk",
    "client": "New-York Historical Society",
    "title": "An interactive kiosk for “Lincoln and New York”",
    "category": "exhibits",
    "years": "2009",
    "role": "Kiosk software",
    "credit": "Produced by Moey, Inc.",
    "summary": "An interactive museum kiosk for the New-York Historical Society’s exhibition on Abraham Lincoln and the city.",
    "body": [
      "The New-York Historical Society’s exhibition “Lincoln and New York” explored Abraham Lincoln’s relationship with the city.",
      "Moey, Inc. produced an interactive kiosk for the exhibition, and we built the kiosk software that visitors used to explore its story."
    ],
    "highlights": [
      "Touchscreen kiosk for a museum exhibition",
      "Produced by Moey, Inc."
    ],
    "tags": [
      "Museum software",
      "Kiosk",
      "History"
    ],
    "images": [
      ["img/work/lincoln-kiosk.webp", "A museum kiosk for “Lincoln and New York” (illustration)"]
    ]
  },
  {
    slug: 'health-exhibits',
    client: 'Advanced Animations',
    title: 'Face Your Future & a family of health exhibit games',
    category: 'media',
    years: "2007 – 2009",
    role: 'Interactive software',
    summary: 'Interactive software for traveling health exhibits — Face Your Future, Decisions Diner, Grab-a-Bite and Supersize — that make healthy choices playful.',
    body: [
      'Working with exhibit builders Advanced Animations, we developed the software behind a series of health and nutrition interactives: Face Your Future, Decisions Diner, Grab-a-Bite and Supersize.',
      'Each title is built for short, walk-up sessions on a busy exhibit floor.',
      "Decisions Diner used RFID, so visitors could make their choices with tagged objects."
    ],
    highlights: ['Four exhibit titles for traveling health exhibitions', 'Walk-up gameplay tuned for museum floors', "RFID-based choices in Decisions Diner"],
    tags: ['Exhibit games', 'Health education'],
    images: [['img/work/face-your-future.webp', 'Face Your Future exhibit']]
  },
  {
    slug: 'train-signs',
    client: 'Advanced Animations',
    title: 'Train Signs: a full-body motion game',
    category: 'media',
    years: "2007 – 2009",
    role: 'Game design & development',
    summary: 'Players use their whole body to tag the right railroad-safety signs as they pop up around the screen — no controller required.',
    body: [
      'Train Signs turns rail-safety education into a workout. A camera tracks the player against the backdrop, and they reach, jump and wave to hit the correct signs as they appear around the edge of the screen. Scores tick up in real time.',
      'It’s a compact example of the kind of gesture-driven experience that keeps visitors at an exhibit long enough to learn something.',
      "We also made a webcam game for the Railroad Museum of Pennsylvania."
    ],
    highlights: ['Camera-based body tracking', 'Real-time scoring and feedback', 'Safety messaging built into play', "A webcam game for the Railroad Museum of Pennsylvania"],
    tags: ['Motion tracking', 'Game', 'Exhibit'],
    images: [
      ['img/work/train-signs-1.webp', 'Gameplay — hitting the right sign'],
      ['img/work/train-signs-2.webp', 'Score feedback'],
      ['img/work/train-signs-3.webp', 'Gameplay']
    ]
  },
  {
    slug: 'nhl-game',
    client: 'National Hockey League',
    title: 'Online hockey contest game',
    category: 'media',
    years: "",
    role: 'Design & programming',
    summary: "A hockey game that fans played on NHL.com as part of a contest, made with the agency BottleRocket.",
    body: [
      "We designed and programmed an online hockey game for NHL.com with the agency BottleRocket. Fans played it right in the browser as part of a contest."
    ],
    highlights: [
      "A hockey game played right in the browser",
      "Made for an NHL.com fan contest",
      "Produced with the agency BottleRocket"
    ],
    tags: ['Online game', 'Contest', 'Sports'],
    images: [['img/work/nhl-game.webp', 'An online hockey game (illustration)']]
  },
  {
    "slug": "mbi-games",
    "client": "Mezzina Brown Interactive",
    "title": "Web-based games and a nutrition visualizer",
    "category": "media",
    "years": "",
    "role": "Design & programming",
    "summary": "Games that visitors played right on the website, plus an interactive nutrition visualizer, for Mezzina Brown Interactive.",
    "body": [
      "Mezzina Brown Interactive wanted web content that people would stop and play with.",
      "We designed and programmed games that ran right in the browser: the basketball game BackCourt, the table-hockey game Goal 2 Goal, the cockpit arcade game EarthBomber, the shoot-’em-up Alien Splatter Fest, a Chronicles of Narnia game, and two music mixers for playing with beats and sounds.",
      "We also built a nutrition visualizer that turned food facts into something visitors could explore."
    ],
    "highlights": [
      "BackCourt, a timed basketball shooting game",
      "Goal 2 Goal, a two-player table-hockey game",
      "EarthBomber and Alien Splatter Fest arcade games",
      "A Chronicles of Narnia game",
      "The DJ Mixer and Deep Forest Mixer",
      "An interactive nutrition visualizer"
    ],
    "tags": [
      "Web games",
      "Data visualization",
      "Interactive"
    ],
    "images": [
      ["img/work/mbi-hoops.webp", "BackCourt basketball game"],
      ["img/work/mbi-goal-2-goal.webp", "Goal 2 Goal table-hockey game"],
      ["img/work/mbi-earth-bomber.webp", "EarthBomber arcade game"]
    ]
  },
  {
    "slug": "snack-o-matic",
    "client": "Phys.com",
    "title": "The Snack-o-Matic: a personal treat tracker",
    "category": "media",
    "years": "",
    "role": "Design & programming",
    "summary": "Pick a taste or texture you’re craving, and the Snack-o-Matic serves up snack choices, some healthy and some not so healthy, with calorie counts and nutrition data.",
    "body": [
      "Phys.com wanted a fun way to get people thinking about what they snack on.",
      "The Snack-o-Matic asked visitors what they were craving: sweet, salty, spicy, smooth, crunchy, chewy, hot or cold. It then compiled a list of matching snacks, some healthy and some not so healthy, complete with calorie counts and nutritional data, and rated each one from good to bad."
    ],
    "highlights": [
      "Eight cravings, from sweet and salty to hot and cold",
      "Snack lists with calorie counts and nutrition data",
      "A good-to-bad meter for each choice"
    ],
    "tags": [
      "Interactive guide",
      "Nutrition",
      "Web game"
    ],
    "images": [
      ["img/work/snack-o-matic.webp", "The Snack-o-Matic"]
    ]
  },
  {
    "slug": "stc-certification",
    "client": "Securities Training Corporation · Brain8",
    "title": "Computer-based certification training for securities professionals",
    "category": "web",
    "years": "",
    "role": "Design & programming",
    "credit": "Produced through Brain8",
    "summary": "Training and testing software that prepared financial professionals for their securities certification exams, made for Securities Training Corporation through Brain8.",
    "body": [
      "Securities Training Corporation (STC) prepares financial professionals for the exams they need to work in the securities industry.",
      "Working through Brain8, we designed and programmed computer-based certification training and testing software, so candidates could study the material and take practice exams on screen."
    ],
    "highlights": [
      "Computer-based training for securities certification",
      "Practice exams taken on screen",
      "Made for STC through Brain8"
    ],
    "tags": [
      "E-learning",
      "Testing",
      "Finance"
    ],
    "images": [
      ["img/work/stc-certification.webp", "A practice certification exam (illustration)"]
    ]
  },
  {
    slug: 'abc-press',
    client: 'ABC Television Network',
    title: 'Interactive press kits for network TV',
    category: 'media',
    years: '',
    role: 'Design & programming',
    summary: 'A long run of interactive press kits highlighting ABC’s productions and specials, designed and programmed for the press.',
    body: [
      'Every TV season brings a wave of photos, program notes and clips that editors need before a show airs. Working with Tumble Interactive, we designed and programmed a long run of interactive press kits highlighting ABC’s productions and specials, in place of folders of prints and paper.',
      'Each kit put that material in one place, where an editor could look through it on a computer and pull out what a story needed.'
    ],
    highlights: [
      'About ten press kits over several years, for productions and specials',
      'High-resolution program photography',
      'Production notes and biographies',
      'Video clips to preview on screen'
    ],
    tags: ['Interactive press kits', 'Broadcast TV', 'Promotion'],
    images: [['img/work/abc-press.webp', 'An interactive press kit (illustration)']]
  },
  {
    slug: 'smithsonian-150',
    client: 'Smithsonian Institution',
    title: 'Smithsonian 150th anniversary interactive guide',
    category: 'media',
    years: "",
    role: 'Design & programming',
    summary: "An interactive guide to the treasures of America’s Smithsonian, with over four million copies distributed with Mac computers.",
    body: [
      "For its 150th anniversary, the Smithsonian sent some of its best-known treasures around the country in a traveling exhibition, America’s Smithsonian. The official multimedia guide, “150 Years of America’s Smithsonian: Discovering, Imagining, Remembering”, turned the exhibition into an interactive experience.",
      "People could explore the objects from the tour on a Mac or PC, with photography, animation, audio and video. Working with Runtime, Inc., we designed and programmed it and a second title, Smithsonian’s America, one of them award-winning. Over four million copies were distributed with Mac computers."
    ],
    highlights: [
      "Photos of all 336 objects on the anniversary tour",
      "Animation, audio and video alongside the photography",
      "Ran on both Mac and PC",
      "Two interactive titles: 150 Years of America’s Smithsonian and Smithsonian’s America",
      "Over four million copies distributed with Mac computers"
    ],
    tags: ['Interactive guide', 'Multimedia', 'Museum'],
    images: [['img/work/smithsonian-150.webp', '150 years in one interactive guide (illustration)']]
  },
  {
    "slug": "chaos",
    "client": "HarperCollins Interactive · NYU",
    "title": "Chaos: a fantasy adventure game",
    "category": "media",
    "years": "",
    "role": "Programming",
    "credit": "Stuart Hunt, through NYU",
    "summary": "A fantasy adventure game from HarperCollins Interactive, with programming by Stuart through NYU.",
    "body": [
      "Chaos was a fantasy adventure game published by HarperCollins Interactive.",
      "Working through NYU, Stuart did programming for the game."
    ],
    "highlights": [
      "Fantasy adventure game",
      "Published by HarperCollins Interactive",
      "Programming through NYU"
    ],
    "tags": [
      "Adventure game",
      "Interactive media",
      "Publishing"
    ],
    "images": [
      ["img/work/chaos.webp", "A fantasy adventure (illustration)"]
    ]
  },
  {
    slug: 'knows-your-name',
    client: 'Fisher-Price',
    title: 'Elmo Knows Your Name: setup tools for a talking toy',
    category: 'media',
    years: '2005',
    role: 'Installation & setup tools',
    credit: 'Produced through Marshad Technology Group',
    summary: 'The installation and setup tools that let Elmo, and Pooh in Pooh Knows Your Name, say a child’s own name when talking to them.',
    body: [
      'Elmo Knows Your Name and Pooh Knows Your Name are plush dolls that talk to a child by name. Working through Marshad Technology Group, we made the installation and setup tools that get the name from a family’s computer into the doll.',
      'Parents installed the program on the family computer, picked from a list of more than 15,000 names, and added details like a birthday or favorite color. Then they connected the doll with a USB cable and downloaded the settings, and could come back to change them at any time.'
    ],
    highlights: [
      'Guided installation on the family computer',
      'More than 15,000 names to choose from',
      'Step-by-step personalization, from favorite color to songs, stories, games and a daily planner',
      'Settings downloaded to the doll over USB',
      'Made for both the Elmo and Pooh dolls'
    ],
    tags: ['Desktop software', 'Connected toy', 'Personalization'],
    images: [['img/work/knows-your-name.webp', 'How it worked: install, personalize, download (illustration)']]
  },
  {
    slug: 'phoebetv',
    client: 'PhoebeTV',
    title: 'Video entertainment network',
    category: 'media',
    years: "2010",
    role: 'Web design & development',
    summary: 'An online video network with show pages, episode players and editorial features for a slate of original series.',
    body: [
      'PhoebeTV needed a home for its original web series. We built a video-first site with a featured carousel, most-popular and new-episode rails, show pages with cast and episode lists, and an embedded player for every episode.',
      "We converted PhoebeTV’s website to a content management system, so its team could publish new shows and episodes themselves."
    ],
    highlights: ['Show and episode templates', 'Video player integration', 'Editorial homepage rails', "Conversion to a CMS-based site"],
    tags: ['Video', 'Web design', 'CMS'],
    images: [
      ['img/work/phoebetv-home.webp', 'Homepage'],
      ['img/work/phoebetv-show.webp', 'Show pages'],
      ['img/work/phoebetv-series.webp', 'Series page'],
      ['img/work/phoebetv-player.webp', 'Episode player']
    ]
  },
  {
    slug: 'purestream',
    client: 'PureStream · Whisperings Solo Piano Radio',
    title: 'Streaming radio player with member accounts',
    category: 'media',
    years: "2009 – 2010s",
    role: 'Set up online streaming radio station with auto-customized playlists; streaming player design & development',
    summary: 'A pop-out streaming player for an internet radio station, with now-playing info, track history, buy links and a members-only ad-free stream.',
    body: [
      'Whisperings Solo Piano Radio wanted listeners to stay with the music. We designed and built a compact player that shows the current track and album, lists previous songs with links to buy, and invites listeners to sign up for PureStream — an ad-free, members-only stream with more playlist features.',
      'Behind the player, we built an integration for managing the station’s streaming radio content.',
      "We also built the back-end publishing system, and reverse-engineered technologies the station had acquired so it could expand in the future."
    ],
    highlights: ['Now-playing and track-history display', 'Member login and subscription upsell', 'Pop-out player that keeps playing while you browse', 'Online radio station streaming media integration using SAM Broadcaster and StreamGuys feeds', 'Integration for managing the streaming radio content', "Back-end publishing system"],
    tags: ['Audio streaming', 'Membership', 'UI'],
    images: [
      ['img/work/purestream-player.webp', 'Free player'],
      ['img/work/purestream-login.webp', 'Login and sign-up']
    ]
  },
  {
    slug: 'bicycling',
    client: 'Bicycling Magazine · Rodale',
    title: 'Tour of California race coverage hub',
    category: 'sites',
    years: '',
    role: 'Web design & development',
    summary: 'A dedicated race site for the Tour of California with daily blog coverage, stage video, top-riders features and integrated sponsor placements.',
    body: [
      'Bicycling Magazine’s coverage of the Tour of California needed to move as fast as the race. The hub paired a daily blog with a video player, rider features and stage guides, plus sponsor placements designed into the layout rather than bolted on.',
      "We built the hub as a CMS site. It was part of our work for Rodale from 2005 to 2010, which also included Prevention.com microsites and sweepstakes."
    ],
    highlights: ['Daily blog and video coverage', 'Sponsor integration built into the design', "CMS site the editorial team could update daily"],
    tags: ['Publishing', 'Video', 'Advertising'],
    images: [
      ['img/work/bicycling-toc.webp', 'Tour of California homepage'],
      ['img/work/bicycling-blog.webp', 'Blog coverage'],
      ['img/work/bicycling-video.webp', 'Stage video']
    ]
  },
  {
    slug: 'myrateplan',
    client: 'MyRatePlan',
    title: 'MyPhoneFinder: compare every phone at once',
    category: 'web',
    years: "2003 – 2007",
    role: 'Interactive application development',
    summary: 'A visual phone-finder: enter a zip code, then slide filters for camera, keyboard, price and more while matching phones light up across a wall of devices.',
    body: [
      'Choosing a phone from a list of hundreds is painful. MyPhoneFinder showed every available handset at once, then narrowed the wall in real time as shoppers set their zip code, plan type and must-have features — with details and pricing a click away.',
      "We built MyRatePlan’s cell phone and plan comparison tools, and a similar phone finder also ran on Queak.com."
    ],
    highlights: ['Real-time faceted filtering', 'Zip-code-aware availability', 'Visual “wall of phones” results', "Phone and plan comparison tools"],
    tags: ['Interactive app', 'Filtering', 'E-commerce'],
    images: [
      ['img/work/myrateplan-finder.webp', 'Phone finder'],
      ['img/work/myrateplan-results.webp', 'Filtered results']
    ]
  },
  {
    slug: 'vpr',
    client: 'Vermont Public Radio',
    title: 'Rich-media campaign for a new schedule',
    category: 'media',
    years: "2007",
    role: "Ad design & animation, podcast and streaming setup",
    summary: 'Animated display ads that walked listeners through VPR’s new program lineup, hour by hour.',
    body: [
      'To launch a new weekday schedule, VPR ran an animated ad campaign that scrolls through the lineup like a program guide — Morning Edition, BBC News Hour, On Point and more — with a clear call to listen live.',
      "Working with the agency Kelliher Samets Volk, we also set up a podcast jukebox and VPR’s streaming server."
    ],
    highlights: ['Animated schedule ticker', 'Multiple ad sizes', 'Brand-consistent illustration', "Podcast jukebox and streaming server setup"],
    tags: ['Advertising', 'Animation'],
    images: [['img/work/vpr-ad.webp', 'Campaign ads in context']]
  },
  {
    slug: 'ift',
    client: 'Resourceful Recordings · IFT',
    title: 'Conference session archive for IFT 2009',
    category: 'media',
    years: '2009',
    role: 'Interface design & development',
    summary: 'A navigable archive of recorded sessions from the Institute of Food Technologists’ Annual Meeting & Food Expo, with an online store for orders.',
    body: [
      'Resourceful Recordings captures conference sessions and sells them to attendees. For the IFT 2009 Annual Meeting & Food Expo, we designed the menu-driven interface for browsing presentations by track and topic, alongside the online store used to order them.',
      "Resourceful Recordings was a client from 2003 to 2010. Along with event interfaces like this one, we built its online store, content management and streaming, and produced its recordings of conference sessions."
    ],
    highlights: ['Track-based session navigation', 'Branded event interface', 'Online ordering'],
    tags: ['Interface design', 'E-commerce'],
    images: [
      ['img/work/ift-menu.webp', 'Session menu'],
      ['img/work/ift-main.webp', 'Main screen']
    ]
  },
  {
    slug: 'client-sites',
    client: 'Various clients',
    title: 'Websites for businesses and artists',
    category: 'sites',
    years: "2002 – 2010s",
    role: 'Design & programming',
    summary: 'Sites for a day spa, a dermatology office, an historic inn, a baseball center, an investment firm, a recruiting firm and several fine artists.',
    "images": [
      ["img/work/client-sites.webp", "A site for every kind of client (illustration)"],
      ["img/work/archive/mezspa.jpg", "The Mezzanine Spa"],
      ["img/work/archive/sohoderm.jpg", "SoHo Skin & Laser Dermatology"],
      ["img/work/archive/inn.jpg", "The Inn at Longshore"],
      ["img/work/archive/gptg.jpg", "Greenwich Prime Trading Group"]
    ],
    body: [
      "A spa, a doctor’s office and a painter each need something different from a website. Over the years we have designed and built sites for all kinds of clients, each one shaped around what that client does and who they want to reach.",
      "In the early 2000s these included the Mezzanine Spa in SoHo, with an email newsletter and podcast; SoHo Skin & Laser Dermatology, with a guide to treatments and a detailed map; the Inn at Longshore, an historic estate on the Connecticut shore; and Greenwich Prime Trading Group, with a custom logo. Later clients included The Baseball Center NYC, the recruiter Janou Pakter and Walker Norris Capital Partners."
    ],
    highlights: [
      "Health and wellness: the Mezzanine Spa, SoHo Skin & Laser Dermatology and Orentreich Medical Group",
      "Places to visit: the Inn at Longshore and The Baseball Center NYC",
      "Professional services: Greenwich Prime Trading Group, Walker Norris Capital Partners and the recruiter Janou Pakter",
      "The arts: sites for several fine artists"
    ],
    tags: ['Web development', 'Small business', 'Artists'],
  },
  {
    slug: 'small-business',
    client: '911 Consulting · Richmond Family Medicine',
    title: 'Responsive sites for local organizations',
    category: 'sites',
    years: "2022 – 2026",
    role: 'Web design & development',
    summary: 'Clean, mobile-first websites that load fast, read clearly and are easy for small teams to keep current.',
    body: [
      'Not every project is a data platform. For 911 Consulting — an emergency-management consultancy — and Richmond Family Medicine, a Vermont primary-care practice, we built responsive sites with clear service information, patient-portal access and layouts that work on any device.',
      "For 911 Consulting we also handle CMS management, SEO and ads management."
    ],
    highlights: ['Mobile-first responsive layouts', 'Patient portal link-up', 'Clear, scannable service information', "CMS, SEO and ads management for 911 Consulting"],
    tags: ['Responsive', 'Small business'],
    images: [
      ['img/work/nine11-consulting.webp', '911 Consulting'],
      ['img/work/richmond-family-medicine.webp', 'Richmond Family Medicine']
    ]
  },

  {
    "slug": "reuters-health",
    "client": "Reuters Health",
    "title": "One homepage for three audiences",
    "category": "sites",
    "years": "2001",
    "role": "Web design",
    "summary": "Template-driven pages that gave consumers, industry readers and clinicians each a column of health news, plus an animated promotional module.",
    "body": [
      "Reuters Health ran a large database of medical news articles. Its homepage gave consumers, industry readers and clinicians each a dedicated column of health news.",
      "Stuart designed the homepage and news page templates. They updated automatically from the article database and grew or shrank to fit however much news there was. Triggerfish also produced an interactive animated module that showed health professionals what a subscription offered."
    ],
    "tags": [
      "Publishing",
      "Page templates",
      "Promotion"
    ],
    "highlights": [
      "Templates fed automatically from a medical article database",
      "Columns for consumer, industry and clinical news",
      "Animated promotional module for potential subscribers"
    ],
    "images": [
      [
        "img/work/archive/reuters_site.gif",
        "Reuters Health homepage with three news columns"
      ],
      [
        "img/work/archive/reuters_promo.jpg",
        "Archived Reuters Health promotional graphic"
      ]
    ],
    "credit": "Stuart Hunt"
  },
  {
    "slug": "nysc",
    "client": "New York Sports Clubs",
    "title": "A virtual walk through the club",
    "category": "exhibits",
    "years": "",
    "role": "Interactive development",
    "summary": "A QuickTime VR tour let visitors look around the club from the reception desk.",
    "body": [
      "A QuickTime VR tour let visitors look around the club from the reception desk.",
      "Stuart also built a networked information kiosk and an online squash ladder where tournament players could follow the standings."
    ],
    "tags": [
      "QuickTime VR",
      "Kiosks",
      "Web apps"
    ],
    "highlights": [
      "Virtual club tour",
      "Networked information kiosk",
      "Online squash ladder"
    ],
    "images": [
      [
        "img/work/archive/nysc.jpg",
        "Club reception desk in the virtual tour"
      ]
    ],
    "credit": "Stuart Hunt"
  },
  {
    "slug": "accenture",
    "client": "Accenture",
    "title": "An intranet and a virtual office tour",
    "category": "web",
    "years": "2000–2001",
    "role": "Intranet, VR tour and web module development",
    "summary": "Intranet portal modules, a VR tour of an Accenture office, and a web module that explained the technology services of its RemoteDev division.",
    "body": [
      "For Accenture, Stuart programmed portal modules for the company’s intranet and built a VR tour that let people walk through an Accenture office on screen.",
      "Triggerfish also produced a web module for RemoteDev, an Accenture division, to help potential clients understand how its technology services could solve their problems."
    ],
    "tags": [
      "Intranet",
      "VR tour",
      "Web module"
    ],
    "highlights": [
      "Intranet portal modules",
      "Virtual walkthrough of the office",
      "RemoteDev web module promoting technology services"
    ],
    "images": [
      [
        "img/work/archive/accenture.jpg",
        "Archived RemoteDev technology development menu"
      ]
    ],
    "credit": "Stuart Hunt"
  },
  {
    "slug": "ibm-history",
    "client": "IBM",
    "title": "Computing history at a kiosk",
    "category": "exhibits",
    "years": "1999–2002",
    "role": "Kiosk development",
    "summary": "An interactive kiosk brought computing history into an on-site IBM exhibit.",
    "body": [
      "An interactive kiosk brought computing history into an on-site IBM exhibit.",
      "Working through Savant, Stuart built the software visitors used to explore the exhibit at their own pace."
    ],
    "tags": [
      "Museum software",
      "Kiosks"
    ],
    "highlights": [
      "On-site visitor interface",
      "Computing history exhibit"
    ],
    "images": [
      [
        "img/work/archive/ibm-history.svg",
        "Illustration of a computing history kiosk"
      ]
    ],
    "credit": "Stuart Hunt via Savant LLC"
  },
  {
    "slug": "ipnetwork",
    "client": "IPnetwork",
    "title": "An exchange for intellectual property",
    "category": "sites",
    "years": "1999–2001",
    "role": "Website development",
    "summary": "An online exchange for patents, copyrights and trademarks, from the first website that helped win investors to a pocket-sized interactive promo for trade shows.",
    "body": [
      "IPnetwork.com was an internet startup that brought patents, copyrights and trademarks together on one site, with auctions, registration and listings.",
      "Triggerfish produced the company’s first website, which showed investors how the business worked and helped it raise funding. Stuart then helped launch the full site, with database development and automated news feeds.",
      "For trade shows, we also made an interactive promo the size of a business card. It explained the service, linked straight to the website and installed an IPnetwork screen saver."
    ],
    "tags": [
      "Publishing",
      "News feeds",
      "Promotion"
    ],
    "highlights": [
      "First website, built to win investors",
      "Site launch, database development and automated news feeds",
      "Business-card-sized interactive promo with web links and a screen saver"
    ],
    "images": [
      ["img/work/archive/ipnetwork_site.jpg", "IP Network homepage with auction and registration links"],
      ["img/work/archive/ipnetwork_bcard.jpg", "Business-card interactive promo for IPnetwork.com"]
    ],
    "credit": "Stuart Hunt"
  },
  {
    "slug": "thezog",
    "client": "Robert M. Herzog",
    "title": "A home for a writer’s books, films and essays",
    "category": "sites",
    "years": "2026",
    "role": "Website design & development",
    "summary": "A website for a novelist, screenwriter, essayist and filmmaker, bringing his books, films, stories and latest articles together in one place.",
    "body": [
      "Robert M. Herzog writes novels, screenplays, plays and essays, and makes films. His work was spread across publishers, magazines, film festivals and Substack.",
      "We designed and built thezog.com to bring it together, with sections for his film work, published books, short fiction and essays, an about page and a way to subscribe."
    ],
    "highlights": [
      "Film, books, writing and about sections on one page",
      "Book pages with reviews and buying links",
      "Latest articles from Persuasion, Substack and his own essays",
      "Subscribe sign-up"
    ],
    "tags": [
      "Author website",
      "Web design",
      "Responsive"
    ],
    "images": [
      ["img/work/thezog-home.webp", "thezog.com homepage"],
      ["img/work/thezog-books.webp", "Books section"]
    ]
  },
  {
    "slug": "wayneherpich",
    "client": "Wayne Herpich",
    "title": "An online gallery for an abstract artist",
    "category": "sites",
    "years": "2026",
    "role": "Website redesign",
    "summary": "A gallery site for a Connecticut abstract artist, organizing five decades of painting, drawing, photography and rope sculpture into series.",
    "body": [
      "Wayne Herpich is a Connecticut-based abstract artist with an MFA from Yale, and five decades of painting, drawing, photography and rope sculpture behind him.",
      "In 2026 we redesigned wayneherpich.com as an online gallery. Works are grouped into series, each with its own count of pieces, so visitors can move from large marker and oil works to portraits and sculpture."
    ],
    "highlights": [
      "Work organized into series",
      "Clean, image-first layout",
      "About and contact pages with social media links"
    ],
    "tags": [
      "Artist website",
      "Gallery",
      "Web design"
    ],
    "images": [
      ["img/work/wayneherpich-home.webp", "wayneherpich.com homepage"],
      ["img/work/wayneherpich-work.webp", "Work, organized by series"]
    ]
  },
  {
    "slug": "vcet",
    "client": "Vermont Center for Emerging Technologies",
    "title": "A Vermont technology center online",
    "category": "sites",
    "years": "2007",
    "role": "Website development",
    "summary": "Stuart built a promotional website for the Vermont Center for Emerging Technologies.",
    "body": [
      "Stuart built a promotional website for the Vermont Center for Emerging Technologies.",
      "The site introduced the center to people exploring Vermont’s technology community."
    ],
    "tags": [
      "Vermont",
      "Web development"
    ],
    "highlights": [
      "Promotional site for a local organization"
    ],
    "images": [
      [
        "img/work/archive/client_vcet_200.png",
        "Archived Vermont Center for Emerging Technologies website thumbnail"
      ]
    ],
    "credit": "Stuart Hunt"
  },
  {
    "slug": "yorb",
    "client": "NYU · Yorb",
    "title": "A television show you could call into",
    "category": "media",
    "years": "",
    "role": "Interactive programming improvements",
    "summary": "Viewers of NYU’s public-access TV show could influence on-screen animations by phone.",
    "body": [
      "Viewers of NYU’s public-access TV show could influence on-screen animations by phone.",
      "Stuart worked on improvements to the show’s existing virtual world, including live chat that gave viewers another way to take part during the broadcast."
    ],
    "tags": [
      "Interactive TV",
      "Live chat"
    ],
    "highlights": [
      "Phone-controlled animations",
      "Live audience chat"
    ],
    "images": [
      [
        "img/work/archive/yorb.svg",
        "Illustration of a telephone connected to a television"
      ]
    ],
    "credit": "Stuart Hunt"
  }

];
