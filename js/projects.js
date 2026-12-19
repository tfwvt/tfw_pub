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
    years: '2016 – present',
    role: 'Front-end development, data visualization, third-party data integration',
    caseStudy: 'work/270towin.html',
    summary: 'Interactive President, Senate, House and Governor maps, polling dashboards and real-time Kalshi prediction-market visuals for one of the web’s best-known election sites.',
    body: [
      '270toWin is one of the web\u2019s go-to places to build your own electoral map. We help keep that experience fast, accurate and engaging — from the classic click-to-color map to a new generation of data-driven features.',
      'For the 2026 midterm cycle we built prediction-market content in partnership with Kalshi: candidate treemaps that resize with live trading prices, side-by-side odds comparisons, and market probabilities layered directly onto the Senate, House and Governor maps.'
    ],
    highlights: [
      'Live Kalshi treemaps — three on one page, each updating independently',
      'Senate, House & Governor maps with consensus and market overlays',
      'State-by-state polling averages with sortable pie-chart grids',
      'Odds-spread dumbbell chart comparing markets with forecaster ratings'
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
    years: '',
    role: 'Information architecture, WordPress development, support portal, UI design, tablet kiosk management, IT administration',
    caseStudy: 'work/ecaring.html',
    summary: 'A complete digital presence for a home-healthcare platform — from sitemap to WordPress build, help center, internal wiki and the CareTracker touchscreen interface, plus remote management of about 1,000 locked-down tablets in patients’ homes.',
    body: [
      'eCaring gives home-care teams real-time insight into patients’ daily lives. They needed a web presence that could speak to health systems and payers, plus the tools to support the caregivers and clinicians using the product.',
      'We planned the information architecture, built the marketing site on a custom WordPress setup their team can edit, launched a self-serve help portal and wiki, designed interface graphics for the CareTracker app, and managed their Google Workspace.',
      'We also set up the system for managing eCaring’s tablets: about 1,000 of them, in patients’ homes. Each one was locked down as a kiosk and managed remotely with Samsung Knox.'
    ],
    highlights: [
      'Sitemap and content architecture for marketing and product audiences',
      'Editable WordPress site with custom page templates',
      '“Get started in 6 simple steps” help portal with manuals, FAQs and video',
      'Touch-friendly CareTracker icon system for caregivers',
      'About 1,000 locked-down tablet kiosks in patients’ homes, managed remotely with Samsung Knox'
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
    years: '',
    role: 'Interactive application design & development',
    summary: 'A six-step configurator where buyers pick a model, hopper, funnel, spouts and accessories, and watch a picture of their machine change with each choice.',
    body: [
      'Logical Machines builds weigh-and-fill systems for small businesses, and every packaging application is different. The Cost Estimator lets buyers put together the right machine themselves as the first step toward a confirmed quote.',
      'Each step explains the options in plain language, and the machine pictured alongside updates to match. A spout calculator works out the right size from the customer’s own bag, bottle or jar, and the finished configuration goes to the Logical Machines team to follow up.'
    ],
    highlights: [
      'Live picture of the customized machine, with front and side views',
      'Spout calculator for flat bags, four-sided bags, bottles and jars',
      'Options matched to each machine model',
      'Cost estimate summary with shipping details and quote request'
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
    years: '2001',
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
    years: 'Early 2000s',
    role: 'Design & programming',
    summary: 'Online courses for adults learning English, from beginning to advanced, made for Pearson Education in the early 2000s.',
    body: [
      'Longman English Success was the online course division of Pearson Education’s English language teaching group. Its courses let adults keep learning English beyond the classroom, on their own, at a distance or alongside a class.',
      'We designed and programmed online training materials for it. The planned suite covered general English at several levels, Business English, and preparation for the TOEFL and TOEIC exams.'
    ],
    highlights: [
      'Online training materials for adults learning English',
      'For beginning, intermediate and advanced students',
      'Made for self-study, distance learning or use with a class'
    ],
    tags: ['E-learning', 'Language learning', 'Online courses'],
    images: [['img/work/longman-english-success.webp', 'An online English lesson (illustration)']]
  },
  {
    slug: 'theknot-publishing',
    client: 'The Knot',
    title: 'Online publishing system for TheKnot.com',
    category: 'web',
    years: '',
    role: 'Design & programming',
    summary: 'The system behind the pages: an online publishing system for one of the web’s best-known wedding sites.',
    body: [
      'The Knot started in 1996 and grew into one of the web’s best-known places to plan a wedding. A site like that runs on a steady supply of new articles and ideas.',
      'We designed and programmed the online publishing system for TheKnot.com, the tool for getting that content onto the site.'
    ],
    highlights: [
      'A publishing system that runs online',
      'Made for a busy, content-driven site'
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
    role: 'Interactive software & content management, with Moey, Inc.',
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
    credit: 'Interpretation and design by Argyle Design, Inc. Photos courtesy of Moey, Inc.',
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
    role: 'Kiosk software, with Moey, Inc.',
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
    credit: 'Interpretation and design by Argyle Design, Inc. Photos courtesy of Moey, Inc.',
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
    role: 'Interactive media, with Moey, Inc. and RedPeg Marketing',
    summary: 'Earth, Wind, Fire and Water zones with touch tables and custom interactives that teach high-school students about energy use and conservation.',
    body: [
      'Energy Lab was created for the National Guard and produced by RedPeg Marketing, with exhibit design, media and technology by Moey. The exhibit is split into four zones — Earth, Wind, Fire and Water — each teaching a different lesson about energy and conservation through hands-on interactives.',
      'Geared toward high-school students, the whole lab travels the country inside a truck, so every piece of hardware and software had to be tough, fast to set up and reliable on the road.'
    ],
    highlights: [
      'Multi-user touch tables and custom control consoles',
      'Four themed zones with their own interactives and media',
      'Road-ready hardware built for a touring truck'
    ],
    tags: ['Touch tables', 'Custom hardware', 'Touring exhibit'],
    credit: 'Photos courtesy of Moey, Inc.',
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
    role: 'RFID interactive & hardware integration, with Moey, Inc.',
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
    credit: 'Photos courtesy of Moey, Inc.',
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
    title: 'A streaming jukebox with 27,000 songs',
    category: 'exhibits',
    years: '1998',
    role: 'Kiosk software, streaming & screen design',
    summary: 'A streaming media jukebox exhibit, sponsored by AT&T, where visitors could listen to virtually any song recorded by the Hall of Fame’s inductees.',
    body: [
      'When the Rock and Roll Hall of Fame and Museum in Cleveland opened its expanded Hall of Fame in April 1998, the new space included a jukebox unlike any other: a computerized kiosk where visitors could listen to virtually any song recorded by the inductees.',
      'AT&T sponsored the new Hall, and its audio compression technology made the 27,000-song library possible, years before streaming music became an everyday thing.'
    ],
    highlights: [
      'A library of 27,000 songs',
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
    role: 'Kiosk software & database, with Moey, Inc.',
    summary: 'Four touchscreen kiosks give visitors quick access to the museum’s inductees, all fed from a custom database curators can update at any time.',
    body: [
      'Four kiosks let visitors browse the Hall of Fame’s whoopin’ and hollerin’ inductees by name, occupation, home state and year inducted.',
      'Each touchscreen runs from a networked computer that reads from a custom-built database, designed so museum curators can monitor and update content themselves.'
    ],
    highlights: ['Networked touchscreen kiosks', 'Custom content database for curators', 'Themed UI matching the museum’s brand'],
    tags: ['Kiosks', 'Database', 'UI design'],
    credit: 'Images courtesy of Moey, Inc.',
    images: [
      ['img/work/cowgirl-home.webp', 'Kiosk home screen'],
      ['img/work/cowgirl-profile.webp', 'Honoree profile']
    ]
  },
  {
    slug: 'cell-table',
    client: 'Museum touch table',
    title: 'Explore an animal cell, layer by layer',
    category: 'exhibits',
    years: '',
    role: 'Illustration & interactive design, with Moey, Inc.',
    summary: 'A richly illustrated animal cell for a multi-touch table, built in layers so visitors can peel back membranes and explore each organelle.',
    body: [
      'Science content works best when visitors can touch it. This illustrated animal cell was built in separate layers for a touch-table interactive, letting visitors uncover the nucleus, mitochondria, Golgi apparatus and more at their own pace.'
    ],
    highlights: ['Layered illustration built for interaction', 'Designed for large multi-touch displays'],
    tags: ['Illustration', 'Touch tables', 'Science'],
    images: [['img/work/cell-table.webp', 'Animal cell illustration']]
  },
  {
    slug: 'health-exhibits',
    client: 'Advanced Animations',
    title: 'Face Your Future & a family of health exhibit games',
    category: 'media',
    years: '',
    role: 'Interactive software',
    summary: 'Interactive software for traveling health exhibits — Face Your Future, Decisions Diner, Grab-a-Bite and Supersize — that make healthy choices playful.',
    body: [
      'Working with exhibit builders Advanced Animations, we developed the software behind a series of health and nutrition interactives: Face Your Future, Decisions Diner, Grab-a-Bite and Supersize.',
      'Each title is built for short, walk-up sessions on a busy exhibit floor.'
    ],
    highlights: ['Four exhibit titles for traveling health exhibitions', 'Walk-up gameplay tuned for museum floors'],
    tags: ['Exhibit games', 'Health education'],
    images: [['img/work/face-your-future.webp', 'Face Your Future exhibit']]
  },
  {
    slug: 'train-signs',
    client: 'Advanced Animations',
    title: 'Train Signs: a full-body motion game',
    category: 'media',
    years: '',
    role: 'Game design & development',
    summary: 'Players use their whole body to tag the right railroad-safety signs as they pop up around the screen — no controller required.',
    body: [
      'Train Signs turns rail-safety education into a workout. A camera tracks the player against the backdrop, and they reach, jump and wave to hit the correct signs as they appear around the edge of the screen. Scores tick up in real time.',
      'It’s a compact example of the kind of gesture-driven experience that keeps visitors at an exhibit long enough to learn something.'
    ],
    highlights: ['Camera-based body tracking', 'Real-time scoring and feedback', 'Safety messaging built into play'],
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
    years: 'Late 1990s',
    role: 'Design & programming',
    summary: 'A hockey game that fans played online as part of an NHL contest in the late 1990s.',
    body: [
      'In the late 1990s, when playing a game on a website was still a novelty, we designed and programmed an online hockey game for the NHL. Fans played it as part of a contest.'
    ],
    highlights: [
      'A hockey game played online',
      'Made for an NHL fan contest'
    ],
    tags: ['Online game', 'Contest', 'Sports'],
    images: [['img/work/nhl-game.webp', 'An online hockey game (illustration)']]
  },
  {
    slug: 'abc-press',
    client: 'ABC Television Network',
    title: 'CD-ROM press kits for network TV',
    category: 'media',
    years: '1995 – 1998',
    role: 'Design & programming',
    summary: 'A long run of promotional CD-ROMs highlighting ABC’s productions and specials, designed and programmed for the press from 1995 to 1998.',
    body: [
      'Every TV season brings a wave of photos, program notes and clips that editors need before a show airs. From 1995 to 1998 we designed and programmed a long run of CD-ROMs highlighting ABC’s productions and specials, back when most press kits still arrived as folders of prints and paper.',
      'The discs put that material in one place, where an editor could look through it on a computer and pull out what a story needed.'
    ],
    highlights: [
      'Many discs over several years, for productions and specials',
      'High-resolution program photography',
      'Production notes and biographies',
      'Video clips to preview on screen'
    ],
    tags: ['CD-ROM', 'Broadcast TV', 'Promotion'],
    images: [['img/work/abc-press.webp', 'A press kit on CD-ROM (illustration)']]
  },
  {
    slug: 'smithsonian-150',
    client: 'Smithsonian Institution',
    title: 'Smithsonian 150th anniversary CD-ROM',
    category: 'media',
    years: '1996',
    role: 'Design & programming',
    summary: 'An interactive guide to the treasures of America’s Smithsonian, with millions of copies distributed along with Macintosh computers.',
    body: [
      'For its 150th anniversary in 1996, the Smithsonian sent some of its best-known treasures around the country in a traveling exhibition, America’s Smithsonian. The official multimedia guide, “150 Years of America’s Smithsonian: Discovering, Imagining, Remembering”, put the exhibition on a CD-ROM.',
      'People could explore the objects from the tour at home on a Mac or PC, with photography, animation, audio and video. Millions of copies were distributed along with Macintosh computers.'
    ],
    highlights: [
      'Photos of all 336 objects on the anniversary tour',
      'Animation, audio and video alongside the photography',
      'Ran on both Mac and PC',
      'Millions of copies distributed with Macintosh computers'
    ],
    tags: ['CD-ROM', 'Multimedia', 'Museum'],
    images: [['img/work/smithsonian-150.webp', '150 years on one disc (illustration)']]
  },
  {
    slug: 'knows-your-name',
    client: 'Fisher-Price',
    title: 'Elmo Knows Your Name: setup tools for a talking toy',
    category: 'media',
    years: '2005',
    role: 'Installation & setup tools',
    summary: 'The installation and setup tools that let Elmo, and Pooh in Pooh Knows Your Name, say a child’s own name when talking to them.',
    body: [
      'Elmo Knows Your Name and Pooh Knows Your Name are plush dolls that talk to a child by name. We made the installation and setup tools that get the name from a family’s computer into the doll.',
      'Parents installed the program from a CD-ROM, picked from a list of more than 15,000 names, and added details like a birthday or favorite color. Then they connected the doll with a USB cable and downloaded the settings, and could come back to change them at any time.'
    ],
    highlights: [
      'Guided installation from CD-ROM',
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
    years: '2014',
    role: 'Web design & development',
    summary: 'An online video network with show pages, episode players and editorial features for a slate of original series.',
    body: [
      'PhoebeTV needed a home for its original web series. We built a video-first site with a featured carousel, most-popular and new-episode rails, show pages with cast and episode lists, and an embedded player for every episode.'
    ],
    highlights: ['Show and episode templates', 'Video player integration', 'Editorial homepage rails'],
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
    years: '',
    role: 'Set up online streaming radio station with auto-customized playlists; streaming player design & development',
    summary: 'A pop-out streaming player for an internet radio station, with now-playing info, track history, buy links and a members-only ad-free stream.',
    body: [
      'Whisperings Solo Piano Radio wanted listeners to stay with the music. We designed and built a compact player that shows the current track and album, lists previous songs with links to buy, and invites listeners to sign up for PureStream — an ad-free, members-only stream with more playlist features.'
    ],
    highlights: ['Now-playing and track-history display', 'Member login and subscription upsell', 'Pop-out player that keeps playing while you browse', 'Online radio station streaming media integration using SAM Broadcaster and StreamGuys feeds'],
    tags: ['Audio streaming', 'Membership', 'UI'],
    images: [
      ['img/work/purestream-player.webp', 'Free player'],
      ['img/work/purestream-login.webp', 'Login and sign-up']
    ]
  },
  {
    slug: 'bicycling',
    client: 'Bicycling Magazine',
    title: 'Tour of California race coverage hub',
    category: 'sites',
    years: '',
    role: 'Web design & development',
    summary: 'A dedicated race site for the Tour of California with daily blog coverage, stage video, top-riders features and integrated sponsor placements.',
    body: [
      'Bicycling Magazine’s coverage of the Tour of California needed to move as fast as the race. The hub paired a daily blog with a video player, rider features and stage guides, plus sponsor placements designed into the layout rather than bolted on.'
    ],
    highlights: ['Daily blog and video coverage', 'Sponsor integration built into the design'],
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
    years: '',
    role: 'Interactive application development',
    summary: 'A visual phone-finder: enter a zip code, then slide filters for camera, keyboard, price and more while matching phones light up across a wall of devices.',
    body: [
      'Choosing a phone from a list of hundreds is painful. MyPhoneFinder showed every available handset at once, then narrowed the wall in real time as shoppers set their zip code, plan type and must-have features — with details and pricing a click away.'
    ],
    highlights: ['Real-time faceted filtering', 'Zip-code-aware availability', 'Visual “wall of phones” results'],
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
    years: '',
    role: 'Ad design & animation',
    summary: 'Animated display ads that walked listeners through VPR’s new program lineup, hour by hour.',
    body: [
      'To launch a new weekday schedule, VPR ran an animated ad campaign that scrolls through the lineup like a program guide — Morning Edition, BBC News Hour, On Point and more — with a clear call to listen live.'
    ],
    highlights: ['Animated schedule ticker', 'Multiple ad sizes', 'Brand-consistent illustration'],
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
      'Resourceful Recordings captures conference sessions and sells them to attendees. For the IFT 2009 Annual Meeting & Food Expo, we designed the menu-driven interface for browsing presentations by track and topic, alongside the online store used to order them.'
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
    years: '',
    role: 'Design & programming',
    summary: 'Sites for a day spa, a dermatology office, an historic inn, a baseball center, an investment firm, a recruiting firm and several fine artists.',
    body: [
      'A spa, a doctor’s office and a painter each need something different from a website. Over the years we have designed and built sites for all kinds of clients, each one shaped around what that client does and who they want to reach.'
    ],
    highlights: [
      'Health and wellness: a day spa and a dermatology office',
      'Places to visit: an historic inn and a baseball center',
      'Professional services: an investment firm and a recruiting firm',
      'The arts: several fine artists'
    ],
    tags: ['Web development', 'Small business', 'Artists'],
    images: [['img/work/client-sites.webp', 'A site for every kind of client (illustration)']]
  },
  {
    slug: 'small-business',
    client: '911 Consulting · Richmond Family Medicine',
    title: 'Responsive sites for local organizations',
    category: 'sites',
    years: '2023',
    role: 'Web design & development',
    summary: 'Clean, mobile-first websites that load fast, read clearly and are easy for small teams to keep current.',
    body: [
      'Not every project is a data platform. For 911 Consulting — an emergency-management consultancy — and Richmond Family Medicine, a Vermont primary-care practice, we built responsive sites with clear service information, patient-portal access and layouts that work on any device.'
    ],
    highlights: ['Mobile-first responsive layouts', 'Patient portal link-up', 'Clear, scannable service information'],
    tags: ['Responsive', 'Small business'],
    images: [
      ['img/work/nine11-consulting.webp', '911 Consulting'],
      ['img/work/richmond-family-medicine.webp', 'Richmond Family Medicine']
    ]
  }
];
