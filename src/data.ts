import { AvengerProfile } from './types';

export const avengerProfiles: AvengerProfile[] = [
  {
    id: 'iron-man',
    universe: 'marvel',
    codename: 'Iron Man',
    name: 'Anthony Edward Stark',
    alterEgo: 'Tony Stark',
    role: 'Tactical Futurist & Tech Pioneer',
    alignment: 'Tech Command / Global Defense',
    quote: "I am Iron Man. The suit and I are one.",
    quoteAuthor: "Tony Stark, 2008",
    activeYears: "2008 - 2019",
    biography: "Genius, billionaire, playboy, philanthropist. Tony Stark revolutionized global security by abandoning weapons manufacturing to build his legendary high-tech armored suits. Armed with an Arc Reactor in his chest, his singular engineering genius became the foundational shield of the Avengers, paving the way for cosmic defense protocols and advanced nanotech interfaces.",
    profilePic: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(239, 68, 68)', // crimson
      secondary: 'rgb(234, 179, 8)', // gold
      accent: 'rgb(34, 211, 238)', // cyan arc
      glowColor: 'rgba(239, 68, 68, 0.5)',
      themeClass: 'theme-ironman',
      bannerStyle: 'from-amber-950 via-red-950 to-slate-950',
      hudStyle: 'border-cyan-500/30 text-cyan-400 bg-cyan-950/20',
      effectType: 'hud'
    },
    stats: {
      intelligence: 100,
      strength: 85,
      speed: 80,
      durability: 85,
      energyProjection: 95,
      combatSkills: 75
    },
    timeline: [
      {
        year: "2008",
        title: "Escaping the Cave",
        description: "Built the Mark I armor in captivity to escape insurgents, powered by the prototype miniature Arc Reactor.",
        location: "Kunar Province, Afghanistan",
        opponents: ["The Ten Rings"],
        keyOutcome: "Discovered true purpose, shut down Stark Industries weapons division."
      },
      {
        year: "2012",
        title: "The Battle of New York",
        description: "Carried a nuclear missile through a wormhole to intercept the Chitauri fleet, saving Manhattan.",
        location: "New York City, USA",
        opponents: ["Loki", "Chitauri Army"],
        keyOutcome: "Established the Avengers as a planetary defense team, suffered severe PTSD."
      },
      {
        year: "2015",
        title: "The Ultron Incident",
        description: "Accidentally created the rogue artificial intelligence Ultron, then corrected the error by initiating the Vision protocol.",
        location: "Sokovia",
        opponents: ["Ultron"],
        keyOutcome: "Sokovian Accords pushed forward due to catastrophic collateral damage."
      },
      {
        year: "2018",
        title: "Encounter on Titan",
        description: "Fought Thanos directly on his ruined home world using advanced Mark L nanotech armor.",
        location: "Planet Titan",
        opponents: ["Thanos"],
        keyOutcome: "Lost the battle, watched half of the universe dissolve."
      },
      {
        year: "2019",
        title: "The Snap & Sacrifice",
        description: "Forged the Nano Gauntlet, wrestled the Infinity Stones from Thanos, and snapped his fingers to restore the universe.",
        location: "Avengers Compound, Upstate NY",
        opponents: ["Thanos", "Black Order", "Outriders"],
        keyOutcome: "Saved the cosmos at the cost of his own life."
      }
    ],
    assets: [
      { name: "Mark 85 Nanotech Armor", type: "Combat Suit", spec: "Direct mind-link neural mesh, laser blades, energy shields, heavy cannon integration." },
      { name: "Arc Reactor Model IX", type: "Core Power", spec: "Zero-point clean energy generator running on elements synthesized in a particle accelerator." },
      { name: "F.R.I.D.A.Y. OS", type: "Tactical AI", spec: "Hypercomputing heuristic support agent executing localized threat prediction and nanoshield dynamics." }
    ],
    movies: [
      { title: "Iron Man Trilogy", year: 2008, iconName: "Shield" },
      { title: "The Avengers Saga", year: 2012, iconName: "Users" },
      { title: "Captain America: Civil War", year: 2016, iconName: "Swords" },
      { title: "Spider-Man: Homecoming", year: 2017, iconName: "Compass" }
    ],
    allies: [
      { name: "James Rhodes", role: "War Machine / Best Friend" },
      { name: "Peter Parker", role: "Spider-Man / Protégé" },
      { name: "Pepper Potts", role: "Rescue / Wife & Confidant" },
      { name: "Bruce Banner", role: "Science Bro / Fellow Avenger" }
    ],
    enemies: [
      { name: "Obadiah Stane / Iron Monger", dangerLevel: "Medium", description: "Aggressive business rival who hijacked arc tech to build a heavier weaponized mech." },
      { name: "Justin Hammer / Whiplash", dangerLevel: "Medium", description: "Synergistic threat combining high funding with rogue plasma-whip arc tech." },
      { name: "Thanos", dangerLevel: "Omega", description: "The Mad Titan who sought to balance the cosmos by wiping out 50% of all living matter." }
    ]
  },
  {
    id: 'captain-america',
    universe: 'marvel',
    codename: 'Captain America',
    name: 'Steven Grant Rogers',
    alterEgo: 'Steve Rogers',
    role: 'Super-Soldier & Vanguard Commander',
    alignment: 'Tactical Ground Leader',
    quote: "I can do this all day.",
    quoteAuthor: "Steve Rogers, 1943",
    activeYears: "1941 - 2023",
    biography: "An inspirational symbol of pure grit, Steve Rogers volunteered for the secret Rebirth Project during WWII, transcending his physical limits into a peak human Super-Soldier. Frozen in arctic ice for nearly 70 years, he awoke in a modern world to organize and lead the Avengers. Guided by unflinching morality, he wields his legendary Vibranium shield as an extension of his own indomitable will.",
    profilePic: "https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(59, 130, 246)', // cobalt blue
      secondary: 'rgb(239, 68, 68)', // red stripes
      accent: 'rgb(248, 250, 252)', // star silver white
      glowColor: 'rgba(59, 130, 246, 0.5)',
      themeClass: 'theme-captain',
      bannerStyle: 'from-blue-950 via-slate-900 to-slate-950',
      hudStyle: 'border-indigo-500/20 text-indigo-300 bg-indigo-950/10',
      effectType: 'shield'
    },
    stats: {
      intelligence: 85,
      strength: 45,
      speed: 40,
      durability: 50,
      energyProjection: 10,
      combatSkills: 100
    },
    timeline: [
      {
        year: "1943",
        title: "Infiltrating Hydra Bases",
        description: "Breached fortified Hydra facilities behind enemy lines to rescue captured 107th Regiment infantrymen.",
        location: "Austria / Germany",
        opponents: ["Red Skull", "Hydra Corps"],
        keyOutcome: "Recovered Bucky Barnes, consolidated the Howling Commandos."
      },
      {
        year: "1945",
        title: "The Arctic Crash",
        description: "Steered the Valkyrie aircraft packed with warheads into the deep ice to protect the American eastern seaboard.",
        location: "Arctic Ocean",
        opponents: ["Red Skull"],
        keyOutcome: "Frozen preserved in cryogenic stasis for 66 years."
      },
      {
        year: "2014",
        title: "S.H.I.E.L.D. Infiltration",
        description: "Uncovered that Hydra had integrated into S.H.I.E.L.D. administration for decades; dismantled the compromised Insight helicarriers.",
        location: "Washington, D.C., USA",
        opponents: ["Alexander Pierce", "The Winter Soldier"],
        keyOutcome: "S.H.I.E.L.D. dissolved, began hunt for brainwashed Bucky Barnes."
      },
      {
        year: "2016",
        title: "Civil War Rift",
        description: "Refused to sign the Sokovian Accords to keep Avengers independent, split with Stark to defend the framed Winter Soldier.",
        location: "Leipzig Airport / Siberia",
        opponents: ["Iron Man's Accords Faction"],
        keyOutcome: "Became a global fugitive, operating underground with secret commandos."
      },
      {
        year: "2019",
        title: "Wielding Mjolnir",
        description: "Demonstrated true worthiness by lifting Mjolnir, leading the standard charge against Thanos with the legendary phrase 'Avengers... Assemble'.",
        location: "Avengers Compound, Upstate NY",
        opponents: ["Thanos' Armada"],
        keyOutcome: "Restored timeline stones, retired to live out a full life in the 1940s."
      }
    ],
    assets: [
      { name: "Vibranium Shield", type: "Vanguard Guard", spec: "Circular concave alloy, 2.5 feet diameter, absorbs kinetic energy, perfect aerodynamics." },
      { name: "Super-Soldier Serum", type: "Enhancement", spec: "Amplified cell structure, immunity to physical fatigue, instant cellular regeneration." },
      { name: "Modified Mjolnir (Temporary)", type: "Divine Strike", spec: "Lent divine lightning control, weather warping, and crushing weight authority." }
    ],
    movies: [
      { title: "Captain America Trilogy", year: 2011, iconName: "Shield" },
      { title: "The Avengers Saga", year: 2012, iconName: "Users" },
      { title: "Spider-Man: Homecoming (Cam)", year: 2017, iconName: "Compass" }
    ],
    allies: [
      { name: "Bucky Barnes", role: "Winter Soldier / Lifelong Friend" },
      { name: "Sam Wilson", role: "Falcon / Current Captain Shield Bearer" },
      { name: "Natasha Romanoff", role: "Black Widow / Trusted Partner" },
      { name: "Peggy Carter", role: "Agent Carter / True Love" }
    ],
    enemies: [
      { name: "Johann Schmidt / Red Skull", dangerLevel: "High", description: "Vicious commander of Hydra who sought cosmic mastery using the Tesseract." },
      { name: "The Winter Soldier (Formerly)", dangerLevel: "High", description: "Brainwashed Soviet assassin weaponizing cybernetic limb enhancement." },
      { name: "Helmut Zemo", dangerLevel: "Medium", description: "Intellectual mastermind who fueled internal fractures to tear the team apart from within." }
    ]
  },
  {
    id: 'thor',
    universe: 'marvel',
    codename: 'Thor',
    name: 'Thor Odinson',
    alterEgo: 'Thor',
    role: 'God of Thunder & Galactic Warden',
    alignment: 'Cosmic Affinity / Thunder Striker',
    quote: "Bring me Thanos!",
    quoteAuthor: "Thor, 2018",
    activeYears: "965 AD - Present",
    biography: "The mighty Crown Prince of Asgard, Thor Odinson spent centuries as a cocky combatant before learning true humility. Stripped of his powers and banished to Earth, he discovered what it truly means to be a hero. Armed with the lightning-channeling mallet Mjolnir (and later the bifrost-warper Stormbreaker), Thor defends both Earth and the remaining cosmos from multi-dimensional apocalypse.",
    profilePic: "https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(6, 182, 212)', // electric cyan
      secondary: 'rgb(148, 163, 184)', // silver hammer slate
      accent: 'rgb(234, 179, 8)', // Asgard raw gold
      glowColor: 'rgba(6, 182, 212, 0.5)',
      themeClass: 'theme-thor',
      bannerStyle: 'from-sky-950 via-slate-900 to-black',
      hudStyle: 'border-cyan-500/10 text-cyan-200 bg-sky-950/20',
      effectType: 'lightning'
    },
    stats: {
      intelligence: 75,
      strength: 95,
      speed: 85,
      durability: 98,
      energyProjection: 95,
      combatSkills: 90
    },
    timeline: [
      {
        year: "2011",
        title: "Earth Banishing & Humility",
        description: "Banished by Odin to New Mexico; took a mortal form and sacrificed himself to prove worthiness of Mjolnir.",
        location: "Puente Antiguo, New Mexico",
        opponents: ["The Destroyer"],
        keyOutcome: "Recovered divine heritage, reconciled duties to humankind."
      },
      {
        year: "2013",
        title: "The Battle of Greenwich",
        description: "Engaged Malekith in combat across dimensional tears, preventing Convergence of Dark Elves.",
        location: "London, UK",
        opponents: ["Malekith", "Dark Elves"],
        keyOutcome: "Defended Aether (Reality Stone), rejected the Asgardian crown."
      },
      {
        year: "2017",
        title: "Ragnarok Eclipse",
        description: "Unleashed full internal thunder core without Mjolnir, sacrificed original Asgard structures to banish Hela.",
        location: "Asgard Core World",
        opponents: ["Hela", "Fenris Wolf"],
        keyOutcome: "Asgard collapsed, established colony ship targeting Earth."
      },
      {
        year: "2018",
        title: "Stormbreaker Siege",
        description: "Forged a devastating king's weapon at Nidavellir and arrived on Earth to decimate Thanos' armies.",
        location: "Wakanda",
        opponents: ["Thanos", "Outriders"],
        keyOutcome: "Failed to aim for head; Thanos achieved the Snap."
      },
      {
        year: "2019",
        title: "The Decapitation & Reclamation",
        description: "Executed Thanos in exile, spiraled into deep depression, then recovered his self-worth during the Time Heist.",
        location: "The Garden / NY 2012 / NY Upstate",
        opponents: ["Thanos"],
        keyOutcome: "Defeated Thanos' armada, handed New Asgard to Valkyrie to join Guardians."
      },
    ],
    assets: [
      { name: "Mjolnir", type: "Divine Mallet", spec: "Forged in the heart of a dying star, returns on command, channels cosmic storm energy." },
      { name: "Stormbreaker", type: "Cosmic Axe", spec: "Empowered by Uru steel, capable of summoning the Bifrost bridge directly." },
      { name: "Megingjörð", type: "Mythic Belt", spec: "Doubles physical strength capacity under massive cosmic atmospheric compression." }
    ],
    movies: [
      { title: "Thor Tetralogy", year: 2011, iconName: "Cloud" },
      { title: "The Avengers Saga", year: 2012, iconName: "Users" },
      { title: "Guardians of the Galaxy (Cam)", year: 2022, iconName: "Compass" }
    ],
    allies: [
      { name: "Loki", role: "God of Mischief / Sibling & Dynamic Ally" },
      { name: "Heimdall", role: "Gatekeeper / All-Seeing Protector" },
      { name: "Valkyrie", role: "King of New Asgard / Shield Maiden" },
      { name: "Korg", role: "Kronan Warrior / True Companion" }
    ],
    enemies: [
      { name: "Loki (Formerly)", dangerLevel: "Medium", description: "Mischievous brother who attempted to rule Earth using the Mind Stone scepter." },
      { name: "Hela", dangerLevel: "Omega", description: "Sister & Goddess of Death who fueled conquest power directly from original Asgard land." },
      { name: "Gorr the God Butcher", dangerLevel: "Omega", description: "Grief-maddened zealot carrying Necrosword to eliminate all pantheons." }
    ]
  },
  {
    id: 'spiderman',
    universe: 'marvel',
    codename: 'Spider-Man',
    name: 'Peter Benjamin Parker',
    alterEgo: 'Peter Parker',
    role: 'Vigilant Protector & Web-Slinger',
    alignment: 'Neighborhood Safety & High Agility',
    quote: "When you can do the things that I can, but you don't, and then the bad things happen... they happen because of you.",
    quoteAuthor: "Peter Parker, 2016",
    activeYears: "2015 - Present",
    biography: "Bitten by a genetically modified spider, Queens high-school student Peter Parker gained wall-crawling capabilities and a preternatural danger warning system. Scouted by Stark as an active reserve asset, Peter's extreme youthful heart and sheer sense of responsibility pushed him to become a foundational street-level hero and planetary defender.",
    profilePic: "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(239, 68, 68)', // spiders red
      secondary: 'rgb(29, 78, 216)', // cobalt blue
      accent: 'rgb(251, 191, 36)', // yellow lens sensors
      glowColor: 'rgba(239, 68, 68, 0.5)',
      themeClass: 'theme-spiderman',
      bannerStyle: 'from-amber-950 via-blue-950 to-slate-950',
      hudStyle: 'border-red-500/20 text-red-300 bg-red-950/10',
      effectType: 'sense'
    },
    stats: {
      intelligence: 90,
      strength: 55,
      speed: 75,
      durability: 50,
      energyProjection: 15,
      combatSkills: 80
    },
    timeline: [
      {
        year: "2016",
        title: "The Battle of Leipzig",
        description: "Drafted into Stark's Accords coalition, utilizing web binds to neutralize Giant-Man and Falcon.",
        location: "Leipzig, Germany",
        opponents: ["Captain America", "Falcon", "Giant-Man"],
        keyOutcome: "Confirmed status as extremely versatile combat asset."
      },
      {
        year: "2017",
        title: "The Washington Monument Rescue",
        description: "Scaled the Washington Monument exterior to rescue classmates locked in a plummeting elevator shaft.",
        location: "Washington, D.C., USA",
        opponents: ["Gravity / Chitauri Power Core Malfunction"],
        keyOutcome: "Demonstrated true street-level heroism, rejected immediate Avengers membership."
      },
      {
        year: "2018",
        title: "Titan Space Assault",
        description: "Traveled aboard Q-Ship toward Titan, saved Doctor Strange, and wrestled Thanos with Iron Spider limb upgrades.",
        location: "Space / Titan",
        opponents: ["Thanos", "The Black Order"],
        keyOutcome: "Dissolved in the Snap."
      },
      {
        year: "2019",
        title: "The London Illusion",
        description: "Utilized raw instinct 'Peter Tingle' to navigate high-fidelity projection drones built by Mysterio.",
        location: "London, UK",
        opponents: ["Mysterio", "Stark Industries Drone Swarm"],
        keyOutcome: "Anonymity compromised via a global broadcast."
      },
      {
        year: "2021",
        title: "The Multiverse Fracture",
        description: "Reconciled fractures in physical space-time by drawing in and curing five multiversal entities.",
        location: "Statue of Liberty, New York",
        opponents: ["Green Goblin", "Doc Ock", "Electro"],
        keyOutcome: "Initiated a spell making the world forget he ever existed; transitioned back to true street isolation."
      }
    ],
    assets: [
      { name: "Integrated Web Shooters", type: "Mobility Gear", spec: "Wrist-mounted high pressure cartridges firing synthesized polymer formulas that dissolve in hours." },
      { name: "Iron Spider Suit", type: "Exo-Armor", spec: "Nanotech body wrap featuring retractable spider appendages, atmospheric hazard filters, and drag glides." },
      { name: "Spidey-Sense Heuristic", type: "Sixth Sense", spec: "Neurological danger-warning response linking vestibular tracking with omnidirectional spatial awareness." }
    ],
    movies: [
      { title: "Spider-Man MCU Trilogy", year: 2017, iconName: "Shield" },
      { title: "Avengers: Infinity War / Endgame", year: 2018, iconName: "Users" },
      { title: "Captain America: Civil War", year: 2016, iconName: "Swords" }
    ],
    allies: [
      { name: "Ned Leeds", role: "Tech Assistant / Guy in the Chair" },
      { name: "MJ", role: "Classmate / Girlfriend & Grounding Force" },
      { name: "Happy Hogan", role: "Stark Liaison / Security Support" },
      { name: "Aunt May", role: "Guardian / Moral Anchor" }
    ],
    enemies: [
      { name: "Adrian Toomes / Vulture", dangerLevel: "Medium", description: "Salvage merchant who built high-end flying wings using stolen alien scrap." },
      { name: "Quentin Beck / Mysterio", dangerLevel: "High", description: "Disgruntled employee utilizing complex tech projectors to simulate elemental world threats." },
      { name: "Norman Osborn / Green Goblin", dangerLevel: "High", description: "Psychotic multiversal industrialist wielding raw super-soldier madness." }
    ]
  },
  {
    id: 'hulk',
    universe: 'marvel',
    codename: 'The Hulk',
    name: 'Robert Bruce Banner',
    alterEgo: 'Bruce Banner',
    role: 'Gamma Physicist & Unstoppable Force',
    alignment: 'Brute Striker / Bio-Engineering',
    quote: "That's my secret, Cap. I'm always angry.",
    quoteAuthor: "Bruce Banner, 2012",
    activeYears: "2003 - Present",
    biography: "Exposed to lethal levels of gamma radiation, soft-spoken physicist Bruce Banner became subject to a physical manifestation of his deep subconscious rage. For years, Banner ran from the green monster within, before slowly coming to terms with the beast. In Smart Hulk form, his profound scientific understanding integrates perfectly with the unmatched strength of his radioactive alter-ego.",
    profilePic: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(34, 197, 94)', // gamma green
      secondary: 'rgb(147, 51, 234)', // purple shorts
      accent: 'rgb(244, 63, 94)', // heart rage red
      glowColor: 'rgba(34, 197, 94, 0.5)',
      themeClass: 'theme-hulk',
      bannerStyle: 'from-green-950 via-purple-950 to-slate-950',
      hudStyle: 'border-green-500/20 text-green-300 bg-green-950/10',
      effectType: 'gamma'
    },
    stats: {
      intelligence: 98,
      strength: 100,
      speed: 60,
      durability: 100,
      energyProjection: 40,
      combatSkills: 65
    },
    timeline: [
      {
        year: "2008",
        title: "The Battle of Harlem",
        description: "Intercepted Emil Blonsky (Abomination) by unleashing rage forces to restrict catastrophic collateral damage.",
        location: "Harlem, NYC, USA",
        opponents: ["The Abomination"],
        keyOutcome: "Restricted immediate military hunt, withdrew to remote medical refuge."
      },
      {
        year: "2012",
        title: "Stopping the Leviathan",
        description: "Transformed at will to halt a massive armored Chitauri flying cruiser with a single barehanded blow.",
        location: "New York City, USA",
        opponents: ["Chitauri Leviathan"],
        keyOutcome: "Cemented status as the ultimate kinetic defense force."
      },
      {
        year: "2015",
        title: "The Hulkbuster Rumble",
        description: "Succumbed to Scarlet Witch's telepathic hex hallucinations, tearing through central commercial structures.",
        location: "Johannesburg, South Africa",
        opponents: ["Iron Man (Veronica Shield mk XLIV)"],
        keyOutcome: "Subdued with massive property damage, chose cosmic escape aboard the Quinjet."
      },
      {
        year: "2017",
        title: "Gladiator of Sakaar",
        description: "Served as Grandmaster's reigning champion, living purely as the Hulk green behemoth for two continuous years.",
        location: "Sakaar Trash World",
        opponents: ["Thor Odinson"],
        keyOutcome: "Recovered personality control, boarded Asgard refugee fleet."
      },
      {
        year: "2019",
        title: "Reversing The Snap",
        description: "Merged Banner's brain with Hulk's strength; wore the Nano Gauntlet to withstand raw gamma radiation snaps.",
        location: "Avengers Compound, Upstate NY",
        opponents: ["Infinity Stones Internal Bio-Strain"],
        keyOutcome: "Saved the galaxy's dead populations at the cost of his right arm."
      }
    ],
    assets: [
      { name: "Gamma-Reinforced Cellular Mesh", type: "Bio-Shield", spec: "Instantly absorbs infinite kinetic impact, converting force into muscle mass density." },
      { name: "Vibranium-Mesh Smart Suit", type: "Tactical Wear", spec: "Reinforced elastic dynamic suit built by Stark that stretches dynamically during growth surges." },
      { name: "Brain-Beast Neural Balance", type: "Mental Fusion", spec: "Blends Stark-level science comprehension with deep gamma engine strength thresholds." }
    ],
    movies: [
      { title: "The Incredible Hulk", year: 2008, iconName: "User" },
      { title: "The Avengers Saga", year: 2012, iconName: "Users" },
      { title: "Thor: Ragnarok", year: 2017, iconName: "Flame" }
    ],
    allies: [
      { name: "Tony Stark", role: "Science Bro / Fellow Avenger" },
      { name: "Natasha Romanoff", role: "Black Widow / Safe Harbor Connection" },
      { name: "Betty Ross", role: "Biologist / Former Love Interests" },
      { name: "She-Hulk / Jennifer Walters", role: "Cousin / Fellow Practitioner" }
    ],
    enemies: [
      { name: "Thaddeus Ross", dangerLevel: "Medium", description: "Obsessive military general who launched multiple secret hunt structures." },
      { name: "Emil Blonsky / Abomination", dangerLevel: "High", description: "Power-mad commando who injected bio-serum mixed with Banner's blood." },
      { name: "The Leader / Samuel Sterns", dangerLevel: "Medium", description: "Hyper-intelligent scientist infected with bio-agents, seeking genetic dominion." }
    ]
  },
  {
    id: 'scarlet-witch',
    universe: 'marvel',
    codename: 'Scarlet Witch',
    name: 'Wanda Maximoff',
    alterEgo: 'Wanda Maximoff',
    role: 'Chaos Sorceress & Reality Manipulator',
    alignment: 'Cosmic Mysticism / Mental Force',
    quote: "You have no idea how reasonable I've been.",
    quoteAuthor: "Wanda Maximoff, 2022",
    activeYears: "2015 - 2022",
    biography: "Orphaned in Sokovia, Wanda Maximoff volunteered for HYDRA experiments with the Mind Stone, unlocking immense telekinetic, mental telepathy, and chaotic magic capabilities. At first a weaponized tool, she found redemption as an Avenger. Her unstable grief makes her one of the most unpredictable, powerhouse heroes in the universe, wielding pure reality-binding Nexus magic.",
    profilePic: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(225, 29, 72)', // deep crimson hex
      secondary: 'rgb(88, 28, 135)', // dark purple shadow
      accent: 'rgb(244, 63, 94)', // radiant hex glow
      glowColor: 'rgba(225, 29, 72, 0.6)',
      themeClass: 'theme-witch',
      bannerStyle: 'from-fuchsia-950 via-rose-950 to-slate-950',
      hudStyle: 'border-rose-500/20 text-rose-300 bg-rose-950/10',
      effectType: 'magic'
    },
    stats: {
      intelligence: 80,
      strength: 40,
      speed: 55,
      durability: 45,
      energyProjection: 100,
      combatSkills: 75
    },
    timeline: [
      {
        year: "2015",
        title: "The Battle of Sokovia",
        description: "Subdued massive robotic swarms after Hawkeye convinced her to pick a side and officially declare herself an Avenger.",
        location: "Sokovia",
        opponents: ["Ultron Sentries"],
        keyOutcome: "Lost twin brother Pietro, officially enlisted in Avengers training."
      },
      {
        year: "2018",
        title: "Wakanda Infinity Siege",
        description: "Engaged the Black Order directly, destroyed the Mind Stone in Vision's forehead, yet held off Thanos singlehanded.",
        location: "Wakanda",
        opponents: ["Thanos", "Proxima Midnight"],
        keyOutcome: "Vision perished; dissolved in the subsequent Snap."
      },
      {
        year: "2019",
        title: "Assaulting Thanos' Armor",
        description: "Unleashed full grief-stricken raw hex energy in close combat, fracturing Thanos' cosmic blade and armor plate.",
        location: "Avengers Compound, Upstate NY",
        opponents: ["Thanos"],
        keyOutcome: "Forced Thanos to fire-bomb his own field position to escape."
      },
      {
        year: "2020",
        title: "The Westview Hex",
        description: "Unconsciously warped local dimensional space-time to build an idyllic sitcom-style neighborhood based on grief.",
        location: "Westview, New Jersey",
        opponents: ["Agatha Harkness", "S.W.O.R.D. Command"],
        keyOutcome: "Accepted identity as the prophecy's Scarlet Witch; studied Darkhold."
      },
      {
        year: "2022",
        title: "The Illuminati Incursion",
        description: "Warped spaces across multiversal lanes, breaching the Kamar-Taj temple to reclaim lost children.",
        location: "Mount Wundagore / Universe-838",
        opponents: ["Doctor Strange", "Wong", "The Illuminati"],
        keyOutcome: "Overturned dark influence, brought down Wundagore structure to restore balance."
      }
    ],
    assets: [
      { name: "Chaos Hex Manifestation", type: "Hex Magic", spec: "Direct mental control of macro-matter, kinetic projectiles, energy flight shield bounds." },
      { name: "The Darkhold (Formerly)", type: "Spell Codex", spec: "Unprecedented dark magic reference guiding interdimensional dream walking." },
      { name: "Nexus Potential", type: "Energy Node", spec: "Direct reality-altering connection representing an anchor node for this space-time coordinate." }
    ],
    movies: [
      { title: "Avengers Tril/Endgame", year: 2015, iconName: "Users" },
      { title: "Captain America: Civil War", year: 2016, iconName: "Swords" },
      { title: "Doctor Strange in the Multiverse", year: 2022, iconName: "Flame" }
    ],
    allies: [
      { name: "Vision", role: "Synthezoid / Deceased Husband & Soulmate" },
      { name: "Clint Barton", role: "Hawkeye / Mentor & Lifelong Anchor" },
      { name: "Monica Rambeau", role: "Photon / Sympathizer" },
      { name: "Agatha Harkness", role: "Sorceress / Antidotal Rival" }
    ],
    enemies: [
      { name: "Agatha Harkness", dangerLevel: "High", description: "Ancient Salem witch intent on harvesting pure raw chaos magic." },
      { name: "Tyler Hayward", dangerLevel: "Medium", description: "Ruthless S.W.O.R.D. director who weaponized White Vision to hunt Wanda." },
      { name: "The Illuminati (Earth-838)", dangerLevel: "Omega", description: "Arrogant inter-universal defense council trying to seal off incursions." }
    ]
  },
  {
    id: 'batman',
    universe: 'dc',
    codename: 'Batman',
    name: 'Bruce Wayne',
    alterEgo: 'Bruce Wayne',
    role: 'World\'s Greatest Detective & Tactical Strategist',
    alignment: 'Batcave Command / Gotham Protection',
    quote: "I am vengeance. I am the night. I am Batman.",
    quoteAuthor: "Batman, 1992",
    activeYears: "2001 - Present",
    biography: "Following the tragic loss of his parents, billionaire Bruce Wayne traveled the globe to master physical combat, advanced detective craftsmanship, and forensic neuroscience. Returning to Gotham, he assumed the costume and identity of Batman to wage a cybernetic and psychological war on crime. Relying on pristine intelligence, a peak human body, and a state-of-the-art arsenal of vehicles, he serves as the primary strategist of Earth's defense protocols.",
    profilePic: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(59, 130, 246)', // Royal Blue
      secondary: 'rgb(15, 23, 42)', // Slate dark grey
      accent: 'rgb(234, 179, 8)', // Gold
      glowColor: 'rgba(59, 130, 246, 0.4)',
      themeClass: 'theme-batman',
      bannerStyle: 'from-slate-950 via-[#131b2e] to-black',
      hudStyle: 'border-blue-500/30 text-blue-400 bg-blue-950/20',
      effectType: 'hud'
    },
    stats: {
      intelligence: 100,
      strength: 42,
      speed: 44,
      durability: 48,
      energyProjection: 5,
      combatSkills: 100
    },
    timeline: [
      {
        year: "2005",
        title: "Beginning the Hooded War",
        description: "Returned to Gotham to construct the Batcave and intercept the League of Shadows' toxic vapor plot.",
        location: "Gotham City, USA",
        opponents: ["Ra's al Ghul", "Scarecrow"],
        keyOutcome: "Saved Gotham from collapse, established Batman as a permanent urban symbol."
      },
      {
        year: "2008",
        title: "The Clown Prince Incursion",
        description: "Faced psychological warfare from the Joker while trying to preserve District Attorney Harvey Dent's legacy.",
        location: "Gotham City, USA",
        opponents: ["The Joker", "Two Face"],
        keyOutcome: "Assumed blame for Dent's crimes to maintain local legal unity, entering exile."
      },
      {
        year: "2012",
        title: "The Pit Rehabilitation",
        description: "Escaped a subterranean prison in the Middle East with a fractured vertebrae to defeat Bane's nuclear threat.",
        location: "The Pit / Gotham City",
        opponents: ["Bane", "Talia al Ghul"],
        keyOutcome: "Defeated the mercenaries, faked his death to pass the mantle."
      },
      {
        year: "2016",
        title: "Kryptonian Deterrence",
        description: "Engineered heavy power armor and synthetic Kryptonite dust to subdue the out-of-control alien Kal-El.",
        location: "Metropolis / Gotham",
        opponents: ["Superman"],
        keyOutcome: "Reconciled conflicts, teamed up to neutralize the monster Doomsday."
      },
      {
        year: "2017",
        title: "Staging the League",
        description: "Synthesized direct planetary threat profiles to coordinate Earth's mightiest heroes against Parademon legions.",
        location: "Chernobyl Ground Zero",
        opponents: ["Steppenwolf"],
        keyOutcome: "Resurrected Superman, repelled Steppenwolf's Motherbox consolidation."
      }
    ],
    assets: [
      { name: "Bat-Exoskeleton Armor Mk VIII", type: "Vanguard Exo", spec: "Direct-weave titanium polymer with thermal dampening, impact absorption, and reinforced gauntlets." },
      { name: "Batcomputer Mainframe Node", type: "Command AI", spec: "Distributed multi-lane heuristic node monitoring satellite feeds, forensic databases, and threat vectors." },
      { name: "The Batmobile Tactical Interceptor", type: "Vehicle", spec: "Jet-turbine powered heavy pursuit craft featuring automatic grappling systems and plasma shields." }
    ],
    movies: [
      { title: "Dark Knight Trilogy", year: 2005, iconName: "Shield" },
      { title: "Batman v Superman", year: 2016, iconName: "Swords" },
      { title: "Justice League Saga", year: 2017, iconName: "Users" }
    ],
    allies: [
      { name: "Alfred Pennyworth", role: "Butler / Tactical Support & Lifelong Guardian" },
      { name: "Clark Kent", role: "Superman / Sincere Combat Partner" },
      { name: "Diana Prince", role: "Wonder Woman / Fellow League Commander" },
      { name: "Dick Grayson / Nightwing", role: "First Robin / Protégé" }
    ],
    enemies: [
      { name: "The Joker", dangerLevel: "Omega", description: "Psychopathic anarchist who deploys chemically-engineered toxins and psychological chaos." },
      { name: "Bane", dangerLevel: "High", description: "Vicious mercenary commander using Venom serum to amplify muscle density and brute force." },
      { name: "Lex Luthor", dangerLevel: "High", description: "Machiavellian industrialist with vast wealth and intellect dedicated to eradicating alien life." }
    ]
  },
  {
    id: 'superman',
    universe: 'dc',
    codename: 'Superman',
    name: 'Kal-El / Clark Joseph Kent',
    alterEgo: 'Clark Kent',
    role: 'Man of Steel & Solar Defender',
    alignment: 'Justice League Vanguard / Metropolis Guard',
    quote: "There is a superhero in all of us, we just need the courage to put on the cape.",
    quoteAuthor: "Clark Kent, 1978",
    activeYears: "2013 - Present",
    biography: "Sent to Earth as an infant from the dying core of planet Krypton, Kal-El was raised as Clark Kent by loving farmers in Smallville. Powered by Earth's yellow solar radiation, he possess near-limitless strength, total invulnerability, supersonic flight, thermal heat vision, and incredible reaction speed. Guided by human compassion, Superman serves as the shining beacon of hope and ultimate cosmic defense for the multiverse.",
    profilePic: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(239, 68, 68)', // Crimson
      secondary: 'rgb(37, 99, 235)', // Cobalt Blue
      accent: 'rgb(250, 204, 21)', // Amber yellow
      glowColor: 'rgba(239, 68, 68, 0.4)',
      themeClass: 'theme-superman',
      bannerStyle: 'from-[#152e75] via-[#521313] to-slate-950',
      hudStyle: 'border-red-500/30 text-red-400 bg-red-950/20',
      effectType: 'shield'
    },
    stats: {
      intelligence: 94,
      strength: 100,
      speed: 100,
      durability: 100,
      energyProjection: 96,
      combatSkills: 88
    },
    timeline: [
      {
        year: "2013",
        title: "Kryptonian Incursion Defense",
        description: "Engaged General Zod in Metropolis to restrict a terraforming engine (World Engine) from wiping out Earth's biosphere.",
        location: "Metropolis, USA",
        opponents: ["General Zod", "Kryptonian Rebels"],
        keyOutcome: "Saved humanity, established Superman as a planetary defense authority."
      },
      {
        year: "2016",
        title: "Sacrifice of Doomsday",
        description: "Fought alongside Batman and Wonder Woman to pierce Doomsday's Kryptonian genetic mutation with a Kryptonite spear.",
        location: "Stryker's Island, Metropolis",
        opponents: ["Doomsday"],
        keyOutcome: "Neutralized the menace, perished due to close radiation contact.",
      },
      {
        year: "2017",
        title: "The Resurrection Link",
        description: "Returned to life via Motherbox electrical charging in the Kryptonian Ship, recovering cellular stability.",
        location: "Metropolis / Heroes Park",
        opponents: ["Temporary Post-Resurrection Disorientation"],
        keyOutcome: "Restored psychological balance, arrived to repel Steppenwolf."
      },
      {
        year: "2021",
        title: "Multiverse S-Shield Flight",
        description: "Divided Steppenwolf's weapons, demonstrating total invulnerability while saving a massive local civilian population.",
        location: "Pozharnov, Russia",
        opponents: ["Steppenwolf"],
        keyOutcome: "Established the Justice League permanent roster."
      }
    ],
    assets: [
      { name: "Kryptonian Solar Core Physiology", type: "Bio-Engine", spec: "Absorbs solar radiation from yellow stars to foster super-strength, freeze-breath and heat-beam projection." },
      { name: "Fortress of Solitude Databank", type: "Intelligence", spec: "Interactive crystalline intelligence core containing decades of Kryptonian science and history." },
      { name: "Bio-Electric Aura Shell", type: "Shield", spec: "Muted skin-level forcefield protecting his suit and surrounding close contacts from friction burns." }
    ],
    movies: [
      { title: "Man of Steel", year: 2013, iconName: "Shield" },
      { title: "Batman v Superman", year: 2016, iconName: "Swords" },
      { title: "Justice League Saga", year: 2017, iconName: "Users" }
    ],
    allies: [
      { name: "Lois Lane", role: "Pulitzer Journalist / Wife & Grounding Anchor" },
      { name: "Bruce Wayne", role: "Batman / High Strategy Comrade" },
      { name: "Diana Prince", role: "Wonder Woman / Divine Ally" },
      { name: "Kara Zor-El / Supergirl", role: "Cousin / Fellow Kryptonian Star" }
    ],
    enemies: [
      { name: "Lex Luthor", dangerLevel: "High", description: "Arrogant CEO who plans deep cosmic traps utilizing synthetic Kryptonite grids." },
      { name: "General Zod", dangerLevel: "Omega", description: "Ruthless military general from extinct Krypton, determined to rebuild his world on dead human bone." },
      { name: "Doomsday", dangerLevel: "Omega", description: "Unstoppable genetic abomination engineered from Kryptonian DNA that adapts to all physical impacts." }
    ]
  },
  {
    id: 'wonderwoman',
    universe: 'dc',
    codename: 'Wonder Woman',
    name: 'Diana Prince / Princess of Themyscira',
    alterEgo: 'Diana Prince',
    role: 'Demigod & Amazonian Champion',
    alignment: 'Amazonian Elite / Defensive Commander',
    quote: "I will fight for those who cannot fight for themselves.",
    quoteAuthor: "Diana of Themyscira, 1917",
    activeYears: "1917 - Present",
    biography: "An immortal Amazon princess and daughter of Zeus, Diana was trained in secret on the hidden paradise island of Themyscira. Equipped with ancient mystical weapons forged by Greek gods, she entered the world of mortals during the First World War to promote peace and challenge godlike hostile forces. Wielding her indestructible gauntlets and the truth-compelling Lasso of Hestia, her master combat skills are unrivaled.",
    profilePic: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(225, 29, 72)', // Crimson Red
      secondary: 'rgb(202, 138, 4)', // Gold
      accent: 'rgb(29, 78, 216)', // Deep Royal Blue
      glowColor: 'rgba(225, 29, 72, 0.4)',
      themeClass: 'theme-wonderwoman',
      bannerStyle: 'from-[#4a0e2e] via-[#4d3d03] to-neutral-950',
      hudStyle: 'border-amber-500/30 text-amber-400 bg-amber-950/20',
      effectType: 'magic'
    },
    stats: {
      intelligence: 88,
      strength: 95,
      speed: 85,
      durability: 96,
      energyProjection: 80,
      combatSkills: 100
    },
    timeline: [
      {
        year: "1917",
        title: "The Battle of No Man's Land",
        description: "Breached the fortified German trenches single-handed on the Western Front, liberating local villages.",
        location: "Flanders, Belgium",
        opponents: ["Ares", "Ludendorff Army Division"],
        keyOutcome: "Defeated Ares, accepted permanent duty as a mortal guardian."
      },
      {
        year: "1984",
        title: "Cold War Deception",
        description: "Neutralized a global catastrophic wish-granting Dreamstone that threw major super-powers into pre-nuclear alert.",
        location: "Washington, D.C., USA",
        opponents: ["Maxwell Lord", "The Cheetah"],
        keyOutcome: "Restored societal balance, relinquished Steve Trevor hologram link."
      },
      {
        year: "2016",
        title: "Subduing Doomsday",
        description: "Arrived at Metropolis Field with shield and blade to sever Doomsday's limbs and anchor the monster.",
        location: "Metropolis, USA",
        opponents: ["Doomsday"],
        keyOutcome: "Demonstrated demigod combat supremacy, allied with Batman and Superman."
      },
      {
        year: "2017",
        title: "The Unity Crisis",
        description: "Shattered Steppenwolf's primary battle-axe, decapitating the alien general to halt the unity detonation.",
        location: "Siberia, Russia",
        opponents: ["Steppenwolf", "Parademon Swarms"],
        keyOutcome: "Repelled Steppenwolf, emerged as a public savior."
      }
    ],
    assets: [
      { name: "Lasso of Hestia", type: "Divine Asset", spec: "Golden weave generated by Hephaestus, compels absolute truth and captures cosmic entities." },
      { name: "Bracelets of Submission", type: "Gauntlets", spec: "Feminum alloy shields capable of absorbing kinetic energy attacks and releasing massive sonic shockwaves." },
      { name: "Sword of Athena & Aegis", type: "Armament", spec: "Divine magical blade sharp enough to slice sub-atomic structures, paired with an indestructible buckler." }
    ],
    movies: [
      { title: "Wonder Woman Duology", year: 2017, iconName: "Shield" },
      { title: "Batman v Superman", year: 2016, iconName: "Swords" },
      { title: "Justice League Saga", year: 2017, iconName: "Users" }
    ],
    allies: [
      { name: "Steve Trevor", role: "Pilot / True Love & Tactical Inspiration" },
      { name: "Clark Kent", role: "Superman / Sincere Comradery Mate" },
      { name: "Bruce Wayne", role: "Batman / Trusted Defense Peer" },
      { name: "Queen Hippolyta", role: "Queen of Amazons / Mother & Mentor" }
    ],
    enemies: [
      { name: "Ares", dangerLevel: "Omega", description: "God of War who fuels human conflict and constructs apocalyptic weapon programs." },
      { name: "The Cheetah / Barbara Ann Minerva", dangerLevel: "Medium", description: "Apex predator hybrid possessing supernatural agility, speed, and lethal claws." },
      { name: "Maxwell Lord", dangerLevel: "Medium", description: "Cunning media mogul who acquired reality-bending wish powers to hijack societal safety." }
    ]
  },
  {
    id: 'flash',
    universe: 'dc',
    codename: 'The Flash',
    name: 'Bartholomew Henry Allen',
    alterEgo: 'Barry Allen',
    role: 'Forensic Speedster & Multiverse Explorer',
    alignment: 'Central City Guard / Speed Force Nexus',
    quote: "Life doesn't give us purpose. We give life purpose.",
    quoteAuthor: "Barry Allen, 2017",
    activeYears: "2014 - Present",
    biography: "Struck by lightning containing hyper-charged chemicals inside his crime lab, police scientist Barry Allen became the conduit for the cosmic Speed Force. Barry can run, perceive, and react at near-light speeds, vibrate his molecular bonds through solid walls, and run backward in time to heal temporal rifts. Serving as the ultimate tactical scout, his high speed creates a unique universal rating.",
    profilePic: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80",
    theme: {
      primary: 'rgb(234, 179, 8)', // Gold Lightning
      secondary: 'rgb(220, 38, 38)', // Red
      accent: 'rgb(249, 115, 22)', // Neon orange sparks
      glowColor: 'rgba(234, 179, 8, 0.4)',
      themeClass: 'theme-flash',
      bannerStyle: 'from-amber-950 via-red-950 to-black',
      hudStyle: 'border-yellow-500/30 text-yellow-400 bg-yellow-950/20',
      effectType: 'lightning'
    },
    stats: {
      intelligence: 92,
      strength: 35,
      speed: 100,
      durability: 42,
      energyProjection: 85,
      combatSkills: 75
    },
    timeline: [
      {
        year: "2014",
        title: "The Lightning Incident",
        description: "Inundated with dark matter during a STAR Labs accelerator explosion, awake from a 9-month coma as a speedster.",
        location: "Central City, USA",
        opponents: ["Storm-manipulating Meta-humans"],
        keyOutcome: "Constructed stabilization suit, initiated urban rescue operations."
      },
      {
        year: "2017",
        title: "Chernobyl Direct Rescue",
        description: "Engaged in localized tactical evacuation of families from Pozharnov, Russia, during Parademon Motherbox assembly.",
        location: "Chernobyl Ground Zero",
        opponents: ["Parademon Patrols"],
        keyOutcome: "Assisted League in establishing tactical control."
      },
      {
        year: "2021",
        title: "Chrono-Lapse Reversal",
        description: "Accelerated far past speed-of-light boundaries to enter the Speed Force, rewriting time by 10 seconds to recover a failed battle.",
        location: "Chernobyl Ground Zero, Russia",
        opponents: ["The Collapse of Reality"],
        keyOutcome: "Restored Steppenwolf's position, allowing the League to execute the winning hit."
      },
      {
        year: "2023",
        title: "Temporal Incursion Paradox",
        description: "Ran backward to prevent his mother's murder, accidentally creating a branch where General Zod occupies Earth without Superman.",
        location: "The Bowl of Time / Branch Earth",
        opponents: ["General Zod", "Dark Flash"],
        keyOutcome: "Let go of past events, restoring the main prime chronological universe."
      }
    ],
    assets: [
      { name: "Speed Force Aura Physiometry", type: "Energy Core", spec: "Harnesses friction-free cosmic energy to run past Mach speeds, generate lightning beams and travel through timespaces." },
      { name: "Ring-Housed Compression Armor", type: "Tactical Suit", spec: "Friction-resistant advanced polymers compressed inside a custom gold ring, deployable instantly on contact." },
      { name: "Chrono-Friction Target Goggles", type: "Tactical Sensor", spec: "Special polarized tracking lenses with real-time speed velocity and heart-monitoring overlays." }
    ],
    movies: [
      { title: "The Flash Movie", year: 2023, iconName: "Shield" },
      { title: "Justice League Saga", year: 2017, iconName: "Users" },
      { title: "Suicide Squad (Cam)", year: 2016, iconName: "Swords" }
    ],
    allies: [
      { name: "Iris West", role: "Journalist / Wife & Life Grounding Anchor" },
      { name: "Bruce Wayne", role: "Batman / High Wealth Mentor" },
      { name: "Cisco Ramon / Vibe", role: "STAR Labs Scientist / Tech Engineer" },
      { name: "Caitlin Snow / Killer Frost", role: "Bio-Genetical Doctor / Healer" }
    ],
    enemies: [
      { name: "Eobard Thawne / Reverse Flash", dangerLevel: "Omega", description: "Temporal speed assassin from the future carrying negative speed force who seeks Barry's destruction." },
      { name: "Leonard Snart / Captain Cold", dangerLevel: "Low", description: "Vigilante thief using a absolute-zero freeze gun to solid-state the air." },
      { name: "Gorilla Grodd", dangerLevel: "High", description: "Telepathic mega-intelligent gorilla of Gorilla City with deep psycho-kinetic powers." }
    ]
  }
];

// Rich custom strengths & weaknesses data for tactical comparison
const strengthsAndWeaknessesData: Record<string, { strengths: string[]; weaknesses: string[] }> = {
  'iron-man': {
    strengths: ["Unmatched tactical high-tech engineering", "Universal nanotech weapon adaptation", "Heuristic combat analysis systems"],
    weaknesses: ["Requires external arc reactor power source", "Vulnerable neural transmitters if suit is bypassed"]
  },
  'captain-america': {
    strengths: ["Indestructible Vibranium shield defense", "Enhanced cellular stamina & regeneration", "Legendary combat tactical leadership"],
    weaknesses: ["Susceptible to high-level magical attacks", "Vulnerable to extreme planetary gravitational forces"]
  },
  'thor': {
    strengths: ["God of Thunder thermal-lightning energy", "Mjolnir/Stormbreaker aerodynamic control", "Supernatural Asgardian longevity"],
    weaknesses: ["Prone to emotional and reckless impulses", "Extreme dark magic seals can drain god power"]
  },
  'spiderman': {
    strengths: ["Precognitive spider-sense danger detection", "Proportional spider strength & agility", "Synthetic biological web maneuvers"],
    weaknesses: ["Emotional vulnerability to loved ones", "Lacks heavy outer heavy armor shielding"]
  },
  'hulk': {
    strengths: ["Near-infinite physical rage strength amplification", "Complete biological immunity to poisons & toxins", "Dense cellular kinetic energy absorption"],
    weaknesses: ["Rage-induced cognitive breakdown", "Vulnerable to high-frequency emotional pacifiers"]
  },
  'scarlet-witch': {
    strengths: ["Unbounded Chaos Hex reality warping", "Infinite telekinetic kinetic barrier force", "Psionic mind control and illusions"],
    weaknesses: ["Extreme physiological stress vulnerability", "Spells require fine hand kinetic focus"]
  },
  'batman': {
    strengths: ["Ultimate preparedness plans & kryptonite reserves", "Omniscience-level intelligence & deduction", "Flawless physical combat mastery"],
    weaknesses: ["No inherent biological superpowers", "Deep psychological scars of past traumas"]
  },
  'superman': {
    strengths: ["Near-limitless solar-amplified physical strength", "Complete ballistic & energy invulnerability", "Supersonic flight and thermal heat-beams"],
    weaknesses: ["Severe vulnerability to Kryptonite radiation", "Susceptible to magic and red sun energies"]
  },
  'wonderwoman': {
    strengths: ["Divine demigod strength and immortality", "Truth-compelling Lasso of Hestia", "Flawless Amazonian sword & shield combat"],
    weaknesses: ["Vulnerable to concentrated piercing weapons if unshielded", "Can be overwhelmed by extreme cosmic energy depletion"]
  },
  'flash': {
    strengths: ["Supersonic Speed Force spatial velocity", "Quantum phasing through solid molecular bonds", "Chronological temporal reversibility"],
    weaknesses: ["Extreme metabolic calorie consumption needs", "Susceptible to extreme temperature freezing traps"]
  }
};

avengerProfiles.forEach(profile => {
  const extra = strengthsAndWeaknessesData[profile.id];
  if (extra) {
    profile.strengths = extra.strengths;
    profile.weaknesses = extra.weaknesses;
  }
});


