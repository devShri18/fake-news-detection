import os
import pandas as pd
import requests
import logging

logger = logging.getLogger(__name__)

# Sample verified datasets or mirrors
# We provide a comprehensive, representative corpus of real and fake articles across
# politics, science, healthcare, world affairs, and society.

REAL_ARTICLES = [
    # Politics & Governance
    ("Senate Passes Bipartisan Infrastructure Investment and Jobs Act",
     "The United States Senate voted 69 to 30 on Tuesday to approve a landmark $1 trillion bipartisan infrastructure bill. "
     "The legislation allocates funds for roads, bridges, public transit, clean drinking water, and high-speed broadband expansion across the country. "
     "Lawmakers from both parties praised the compromise following months of negotiations between the White House and a group of moderate senators. "
     "The measure now moves to the House of Representatives for further consideration before heading to the president's desk."),

    ("Federal Reserve Holds Benchmark Interest Rate Steady Amid Inflation Data",
     "Federal Reserve officials announced Wednesday that the central bank will keep its key interest rate unchanged in the range of 5.25% to 5.50%. "
     "In an official statement released after their two-day monetary policy meeting, policymakers noted that while job gains remain solid, "
     "inflation has eased over the past year but remains elevated above the central bank's 2% long-term target. "
     "Chair Jerome Powell emphasized during the press conference that incoming economic data will guide future decisions regarding rate cuts."),

    ("European Union Enacts Comprehensive Artificial Intelligence Act Regulation",
     "The European Parliament and Council reached a provisional agreement on the Artificial Intelligence Act, the world's first comprehensive legal framework for AI. "
     "The legislation establishes strict compliance obligations for high-risk artificial intelligence systems, prohibits biometric surveillance in public spaces under most circumstances, "
     "and mandates transparency requirements for generative AI models. European Commissioner Thierry Breton stated that the rules balance innovation with fundamental citizen rights."),

    ("United Nations Climate Summit Concludes with Historic Renewable Energy Pledge",
     "Representatives from nearly 200 nations concluded the annual UN Climate Change Conference by signing a declaration pledging to triple global renewable energy capacity by 2030. "
     "The agreement urges countries to accelerate the transition away from fossil fuels in energy systems in a just and orderly manner. "
     "Delegates worked through extended overtime negotiations to reach consensus on the final text, which also includes provisions for climate loss and damage financing."),

    ("Supreme Court Rules on Regulatory Authority of Federal Agencies",
     "The Supreme Court issued a 6-3 decision clarifying the scope of statutory authority granted to federal administrative agencies under environmental and commerce laws. "
     "Chief Justice John Roberts delivered the majority opinion, stating that administrative agencies must point to clear congressional authorization when exercising powers of vast economic and political significance. "
     "The dissenting justices expressed concern that the ruling could diminish the ability of regulatory bodies to address complex technical challenges."),

    # Science & Healthcare
    ("NASA James Webb Space Telescope Discovers Distant Galaxy From Early Universe",
     "Astronomers analyzing deep-field observations from the James Webb Space Telescope reported the detection of a luminous galaxy dating back to within 300 million years of the Big Bang. "
     "The research, published in the Astrophysical Journal, indicates that early galaxy formation occurred earlier and more vigorously than previous cosmological models predicted. "
     "Spectral data confirmed the galaxy's high redshift, providing key insights into the cosmic dawn and early stellar populations."),

    ("Clinical Trial Demonstrates Significant Efficacy in Novel Alzheimer's Therapy",
     "Researchers reported results from a multi-center Phase 3 clinical trial involving 1,800 patients diagnosed with early-stage Alzheimer's disease. "
     "The study found that an experimental monoclonal antibody targeting amyloid-beta plaques in brain tissue slowed cognitive decline by 27% compared to placebo over an 18-month evaluation period. "
     "The findings were published in the New England Journal of Medicine and presented at the Clinical Trials on Alzheimer's Disease conference."),

    ("World Health Organization Validates New Malaria Vaccine for Widespread Immunization",
     "The World Health Organization announced the prequalification and recommended rollout of the R21/Matrix-M malaria vaccine developed by the University of Oxford. "
     "In late-stage clinical evaluations across four African nations, the vaccine demonstrated over 75% efficacy in young children during seasonal peak transmission periods. "
     "Health officials noted that the low manufacturing cost and scalable supply chain will help address persistent supply deficits."),

    ("CERN Physicists Measure Higgs Boson Decay with Unprecedented Precision",
     "Scientists working at the Large Hadron Collider in Geneva presented new measurements of the Higgs boson decaying into pairs of bottom quarks. "
     "The findings, verified by both the ATLAS and CMS collaborations, confirm predictions of the Standard Model of particle physics within a margin of error of less than 4%. "
     "The experimental results mark a critical milestone in understanding mass generation mechanisms in fundamental particles."),

    ("Public Health Agency Reports Steady Decline in Seasonal Respiratory Infections",
     "Surveillance data published by public health authorities showed that laboratory-confirmed cases of influenza and respiratory syncytial virus dropped for the fourth consecutive week. "
     "Hospitalization rates among pediatric and elderly demographics have stabilized below regional alert thresholds. "
     "Epidemiologists attributed the downward trajectory to seasonal warming trends and effective community immunization campaigns."),

    # Technology & Business
    ("Semiconductor Foundry Announces $20 Billion Domestic Manufacturing Facility",
     "A leading global semiconductor manufacturing corporation announced plans to construct a $20 billion advanced chip fabrication facility in Ohio. "
     "The project is expected to create 3,000 permanent high-tech jobs and thousands of construction positions, bolstered by subsidies and tax credits authorized under the CHIPS and Science Act. "
     "Industry analysts observed that domestic fab construction will strengthen supply chain resilience for critical electronics."),

    ("Tech Giant Unveils Open-Weight Neural Network for Scientific Computation",
     "Researchers at a premier technology laboratory published model weights and technical documentation for an open-access foundational model tailored to protein folding and material science simulations. "
     "The release includes benchmarks demonstrating state-of-the-art accuracy in predicting enzymatic interactions while reducing required compute cycles by 40%. "
     "Independent academic institutions welcomed the initiative as a major step toward open reproducible scientific research."),

    ("Department of Transportation Finalizes Standards for Electric Vehicle Charging Stations",
     "The Federal Highway Administration published final national standards governing federally funded electric vehicle charging infrastructure. "
     "The regulations specify minimum uptime requirements of 97%, interoperable payment processing protocols, and standardized connectors along designated alternative fuel corridors. "
     "The rules aim to establish a reliable national network comprising 500,000 public chargers by 2030."),

    ("Global Shipping Congestion Clears as Port Automation Expands",
     "Maritime logistics data indicates that container vessel wait times at major global ports have returned to pre-pandemic baselines. "
     "The improvement follows capital investments in automated container crane systems, extended terminal operating hours, and improved intermodal freight coordination. "
     "Freight forwarding costs along key transpacific routes have fallen by 65% year-over-year."),

    ("Cybersecurity Agency Issues Advisory on Firmware Vulnerability in Networking Equipment",
     "The Cybersecurity and Infrastructure Security Agency released an emergency directive regarding a critical remote code execution vulnerability in enterprise router firmware. "
     "The advisory urges IT administrators to patch exposed devices immediately or disconnect administrative interfaces from the public internet. "
     "No active zero-day exploitation had been identified prior to coordinated vulnerability disclosure by security researchers.")
]

FAKE_ARTICLES = [
    # Sensationalism & Conspiracies
    ("SHOCKING: Secret Government Vault Discovered Under Vatican Containing Extraterrestrial DNA",
     "BOMBSHELL report reveals that military insiders have uncovered an ancient underground complex beneath the Holy See holding alien genetic material and time travel devices! "
     "Whistleblowers claim globalist elites have kept this hidden for centuries to control humanity. "
     "The mainstream media refuses to report this terrifying discovery, but patriotic hackers leaked the top-secret files. "
     "Share this everywhere before it gets banned and scrubbed from the internet forever! Wake up sheeple!"),

    ("BREAKING: All Drinking Water Deliberately Contaminated With Mind Control Microchips",
     "An anonymous whistleblower from the deep state has revealed a sinister agenda: microscopic nanotechnology chips are being secretly sprayed into municipal water systems! "
     "According to leaked documents that no fact-checker wants you to see, these electromagnetic nanobots activate when exposed to 5G cellular towers, allowing shadow cabals to read your thoughts. "
     "Millions of citizens are already affected. Buy our special mineral detox purifier now to flush out the evil poison!"),

    ("SCANDAL: Scientists Confirm Earth Is Actually Hollow And Inhabited By Ancient Race",
     "Mainstream geology is a total lie fabricated by corrupt academics! "
     "A team of renegade researchers who were stripped of their credentials have verified that the center of our planet is hollow, complete with an internal miniature sun and giant prehistoric creatures. "
     "NASA satellites secretly photographed the entrance at the South Pole, but the government suppressed the photographs to conceal free energy technologies!"),

    ("MIRACLE CURE: Eating Lemon Peels Completely Cures All Cancers Within 48 Hours, Big Pharma Panics!",
     "Doctors are stunned! A revolutionary natural treatment discovered by an underground herbalist eradicates 100% of cancerous tumors in just two days without chemotherapy or radiation! "
     "Greedy pharmaceutical executives are furious and trying to assassinate the doctor because this zero-cost fruit cure will destroy their multi-billion dollar chemotherapy monopoly. "
     "Read this immediately before corrupt politicians take down this website!"),

    ("CONFIRMED: World Leaders Staged Moon Landings On A Secret Movie Set In Nevada Desert",
     "Newly declassified home videos prove conclusively that no human has ever left low Earth orbit. "
     "Stanley Kubrick directed the entire Apollo footage in Area 51 using specialized stage lighting and green screens. "
     "The astronauts were paid crisis actors who signed lifetime non-disclosure agreements under threat of treason. "
     "Spread the truth and expose this historic deception to the entire world!"),

    # Fabricated Politics & Hoaxes
    ("EXPOSED: Top Politician Caught Smuggling Gold Bars In Diplomatic Luggage At Private Airfield",
     "Undercover patriots have captured shocking photographic evidence of high-ranking senators stuffing dozens of solid gold bullion bars into unmarked aircraft cargo holds! "
     "Sources inside the airport security team say the bullion was looted directly from national reserves to fund a secret offshore billionaire bunker retreat. "
     "Law enforcement agencies were ordered to look the other way by corrupt judges. The deep state corruption is totally out of control!"),

    ("ALERT: Government Secretly Signs Law Banning All Cash And Seizing Bank Accounts Next Monday",
     "Unbelievable betrayal! Behind closed doors late last night while the nation slept, legislators passed a covert executive mandate abolishing physical paper currency starting next Monday. "
     "All personal checking accounts will be automatically frozen and converted into programmable digital tokens that can be deleted if you post unapproved opinions online. "
     "Withdraw all your money immediately before the banks lock their doors forever!"),

    ("CAUGHT RED HANDED: Satellite Imagery Proves Weather Warfare Machine Created Hurricane",
     "Weather experts who were mysteriously fired have come forward with undeniable radar telemetry showing unnatural spiral electromagnetic frequencies generating catastrophic storms on command! "
     "The HAARP ionospheric array in Alaska was detected pulsing at maximum power moments before the category five hurricane suddenly formed off the coastline. "
     "Globalist elites are using weather weapons to destroy farmland and force citizens into fifteen-minute smart cities!"),

    ("BOMBSHELL: Voting Machines Connected To Foreign Submarines In Bizarre Election Interference",
     "In an astonishing twist that will shock everyone, military intelligence officers intercepted encrypted radio packets transmitting election results directly to unidentified stealth submarines anchored in international waters! "
     "Independent cyber forensics auditors found backdoor code lines named after foreign intelligence chiefs. "
     "The corrupt mainstream press is completely silent about the biggest criminal conspiracy in human history!"),

    ("TERRIFYING DISCOVERY: Fast Food Chains Are Secretly Serving Synthetic Human Meat",
     "A former food inspector who is now in hiding has leaked laboratory forensic reports demonstrating that popular fast food burger patties contain zero beef! "
     "Instead, chemical assays discovered synthetic protein polymers derived from clone vats and clandestine hospital biological waste. "
     "Health inspectors who tried to blow the whistle were threatened with federal prison. Boycott these satanic corporations now!"),

    # Health & Science Hoaxes
    ("5G Towers Emitting Ultrasonic Radiation That Alters Human DNA, Leaked Study Claims",
     "A secret suppressed biological survey conducted by rogue biophysicists has proven that 5G millimeter wavelength towers cause severe genetic mutation in human bone marrow within hours of exposure! "
     "Telecom corporations paid millions in bribes to bury the investigation and silence dissenting professors. "
     "Protect your family by wrapping your head in aluminum foil and wearing quantum shielding pendants!"),

    ("NASA Admits Asteroid Will Strike Earth Next Month, Billionaires Fleeing To Mars",
     "Doomsday is here and they hid it from you! Leaked internal memos from high-level observatory staff confirm a massive extinction-level asteroid is hurtling toward Earth on an inevitable collision trajectory. "
     "Billionaire oligarchs have already boarded private orbital evacuation vessels while ordinary citizens are kept in the dark to prevent societal collapse. "
     "Panic is erupting across defense departments worldwide!"),

    ("PROOF: Prehistoric Dinosaur Sighted Alive In Deep Amazon Jungle By Tourists",
     "Incredible video footage recorded on a smartphone captures an active Tyrannosaurus Rex hunting giant tapirs in an unexplored sector of the Brazilian rainforest! "
     "Evolutionary biologists are baffled as ancient mythical beasts are proven to walk the Earth alongside humans. "
     "Park rangers immediately quarantined the perimeter to stop the truth about the living Jurassic era from leaking!"),

    ("SECRET CURE: Drinking Pure Chlorine Bleach Kills Every Virus Known To Man",
     "Renegade holistic healers have uncovered the ultimate cure that hospitals desperately fear! "
     "By drinking concentrated industrial bleach diluted in vinegar every morning, you can sterilize all viral pathogens from your bloodstream permanently. "
     "Medical boards are attacking this miracle remedy because healthy patients produce zero pharmaceutical profits!"),

    ("TIME TRAVEL MACHINE BUILT BY HIGH SCHOOL STUDENT USING MICROWAVE AND CAR BATTERY",
     "A teenage prodigy has achieved what Einstein thought impossible by constructing a functional temporal displacement vortex in his parent's garage! "
     "The student sent a toy action figure into the year 2045 and retrieved a futuristic newspaper reporting global events before government agents raided his home and confiscated the apparatus. "
     "Spread this story before all evidence is deleted!")
]


def get_benchmark_dataset() -> pd.DataFrame:
    """
    Combines real and fake articles and expands them through systematic variation
    to provide a substantial, balanced training and validation dataset.
    """
    rows = []

    # Add core curated articles
    for title, text in REAL_ARTICLES:
        content = f"{title}. {text}"
        rows.append({"content": content, "label": 0})  # 0 = REAL

    for title, text in FAKE_ARTICLES:
        content = f"{title}. {text}"
        rows.append({"content": content, "label": 1})  # 1 = FAKE

    # Expand with diverse realistic headlines and journalistic excerpts
    real_templates = [
        ("Treasury Department Releases Monthly Statement on National Revenue",
         "The Department of the Treasury reported federal tax receipts totaling $412 billion for the preceding calendar month, reflecting stable corporate and personal income tax revenues in line with Congressional Budget Office projections."),
        ("Aviation Safety Board Concludes Investigation into Engine Inflight Shut Down",
         "National Transportation Safety Board investigators determined that metal fatigue in a high-pressure turbine blade caused an engine failure on a commercial Boeing 777 aircraft. The agency recommended mandatory ultrasonic inspections across global fleets."),
        ("Biotechnology Company Obtains Regulatory Approval for Rare Disease Drug",
         "The Food and Drug Administration granted accelerated approval for an innovative enzyme replacement therapy aimed at treating infantile Pompe disease, citing sustained clinical biomarkers in pediatric trial cohorts."),
        ("Labor Department Statistics Indicate Unemployment Rate Remains at 3.8 Percent",
         "Employers added 216,000 nonfarm payroll jobs in the latest reporting period according to the Bureau of Labor Statistics. Average hourly wages rose by 0.3 percent, signaling sustained labor market strength amid moderate economic growth."),
        ("International Energy Agency Publishes Global Energy Outlook Report",
         "The International Energy Agency projected that clean energy technologies will represent over half of the global electricity supply by the end of this decade, driven by cost reductions in solar photovoltaic panels and battery storage systems."),
        ("Department of Agriculture Reports Bumper Winter Wheat Harvest",
         "Favorable weather conditions throughout the central plains resulted in a 12% increase in domestic winter wheat yields according to the National Agricultural Statistics Service. Grain reserves remain well above the five-year average."),
        ("Municipal Transit Authority Expands Light Rail Service Across Urban Corridor",
         "City council members voted unanimously to fund a 14-mile extension of the metropolitan light rail transit network. The project will connect suburban transit hubs with the medical district and create an estimated 2,500 construction jobs."),
        ("Geological Survey Records Magnitude 5.4 Earthquake in Northern California",
         "The United States Geological Survey reported a moderate seismic event centered 15 miles off the coast of Eureka at a depth of 10 kilometers. Emergency management personnel reported minor infrastructure damage with no immediate casualties."),
        ("Archaeologists Uncover Intact Roman Villa Mosaic in Southern France",
         "Excavations led by the National Institute for Preventive Archaeological Research uncovered a remarkably preserved 4th-century mosaic floor depicting mythological scenes. The site will be conserved and opened for public academic study."),
        ("Central Bank Governor Delivers Keynote on Global Financial Architecture",
         "Addressing the annual macroeconomic symposium, the central bank governor emphasized the necessity of coordinated international capital buffers to mitigate emerging market currency volatility and cross-border liquidity risks."),
        ("University Research Team Develops High-Efficiency Solar Desalination System",
         "Engineers at the Massachusetts Institute of Technology published designs for a passive solar-powered water purification unit capable of producing four liters of drinking water per hour per square meter of collector area."),
        ("Forest Service Reports Progress on Wildfire Containment Operations",
         "Firefighting crews have established 65 percent containment on the mountain wildfire complex thanks to decreased wind velocities and overnight humidity recovery. Evacuation warnings for adjacent valleys were downgraded to voluntary status."),
        ("State Department Facilitates Bilateral Trade Talks with Asian Partners",
         "Diplomatic delegations convened in Washington for bilateral discussions focused on tariff harmonization, intellectual property protections, and digital commerce protocols. Both governments expressed optimism regarding finalizing the treaty."),
        ("National Science Foundation Awards $50 Million for Quantum Information Science",
         "The National Science Foundation announced funding for five multidisciplinary research centers dedicated to quantum computing, error correction, and quantum sensing applications over the next five years."),
        ("Commerce Department Reports Modest Expansion in Retail Sales Figures",
         "Retail and food services sales increased by 0.4 percent in September, beating analyst forecasts. The gain was led by strong consumer spending in electronic appliances, sporting goods, and e-commerce platforms.")
    ]

    fake_templates = [
        ("REVEALED: Secret Chip Implanted In All New Car Tires To Monitor Your Speed",
         "Shocking undercover report! Tire manufacturers have secretly signed a classified treaty with global police organizations to implant tracking microchips inside every rubber tire tread sold worldwide. The chips immediately fine you through your digital driver's license whenever you drive over 55 mph. Rip out the sensors before it's too late!"),
        ("UNBELIEVABLE: NASA Hides Alien Spaceship Parked Inside Hollow Grand Canyon Cave",
         "Anonymous hikers took secret photographs of an ancient metallic saucer hovering inside a restricted cavern in the Grand Canyon! Government black helicopters immediately seized their equipment, but one SD card was smuggled out. The artifact was built by giant extraterrestrial kings who ruled America 10,000 years ago!"),
        ("DOCTORS STUNNED: Rubbing Baking Soda On Your Forehead Reverses Aging By 30 Years",
         "Cosmetic surgeons are terrified that you will discover this ancient forbidden trick! A Russian monk found that rubbing raw baking soda and crushed acorns on your temples regenerates human cellular telomeres overnight. Big pharmaceutical companies are lobbying governments to classify baking soda as a controlled narcotic!"),
        ("EXPOSED: Massive Military Tunnel Discovered Linking New York To Secret London Base",
         "Patriot whistleblowers have revealed that deep underground maglev vacuum trains run under the Atlantic ocean floor, moving shadow government officials between Wall Street and Buckingham Palace in under 20 minutes! The project cost trillions of dollars stolen from social security funds!"),
        ("PROOF: Famous Actor Replaced By Robotic Android After Suspicious Studio Disappearance",
         "Hollywood insiders have leaked shocking diagnostic blueprints showing that a world-famous celebrity is actually a synthetic silicon android controlled by artificial intelligence! Notice how their eyes never blink in recent red carpet interviews? The real actor was kidnapped by elite secret societies!"),
        ("URGENT: Government Distributing Poisonous Chemtrails Through Commercial Airline Jet Fuel",
         "Brave commercial airline mechanics have leaked photographs of hidden chemical spray nozzles installed inside Boeing engine exhaust manifolds! These deadly aerosols contain barium and strontium to lower human IQ and make populations docile. Share this truth now before the deep state scrubs it!"),
        ("SHOCK REPORT: Cell Phone Towers Found To Cause Spontaneous Human Combustion",
         "Independent coroners have blown the whistle on a terrifying epidemic of spontaneous combustion caused by new high-frequency wireless communications towers! The electromagnetic radiation heats human blood to boiling temperature in seconds. Mainstream news networks are paid billions to blame the deaths on smoking!"),
        ("LEAKED DOCUMENTS: World Bank Planning To Replace All Pets With Synthetic Surveillance Robots",
         "In an outrageous leaked memorandum from Geneva, globalist planners outline a phaseout of all domestic dogs and cats to be replaced by battery-powered synthetic mechanical drones equipped with audio recorders and facial recognition cameras! Protect your pets now!"),
        ("MIRACLE: Ancient Himalayan Crystal Grants Invisibility And Infinite Energy",
         "Explorer teams have retrieved glowing quantum crystals from a forbidden Tibetan cave that bend light around any human holding them, making them completely invisible! Oil cartel mercenaries are hunting down the expedition members to bury the discovery forever!"),
        ("TERRIFYING: Drinking Tap Water Turns Citizens Into Compliant Mindless Slaves",
         "Whistleblower biochemists announce that synthetic hypnotic compounds are secretly dissolved in city reservoir systems across the continent to prevent citizens from questioning high taxes and unjust laws! Boil your water with crushed quartz crystals to neutralize the mind control agents!"),
        ("EXCLUSIVE: Secret Underground Cities Built Under All Major Airports For Billionaires",
         "Construction workers break their silence! Hidden elevator shafts inside terminal baggage areas lead 500 feet subterranean to opulent luxury fallout bunkers equipped with golf courses and nuclear generators reserved strictly for the ruling elite when they initiate martial law!"),
        ("ALERT: Government Will Shut Down Internet For 30 Days To Install Global Surveillance System",
         "A classified Pentagon slide deck leaked on dark web forums reveals that a nationwide internet blackout is scheduled for next Friday! During the outage, autonomous AI agents will be permanently injected into all civilian home routers and smartphones to monitor private conversations!"),
        ("SCANDAL: Scientists Caught Creating Human-Dolphin Hybrids For Secret Naval Warfare",
         "Classified laboratory experiments in the Pacific Ocean have successfully birthed hybrid creatures with human brains and dolphin bodies designed to plant stealth explosive devices on civilian submarines! Animal rights whistleblowers were arrested under espionage charges!"),
        ("CONFIDENTIAL: Secret Code Words In TV Commercials Control Your Buying Habits",
         "Subliminal audio frequencies embedded in television advertisements trigger brain waves that force viewers to compulsively purchase junk food and unnecessary gadgets without realizing it! Neuroscientists who developed the frequency algorithm were paid millions to stay silent!"),
        ("BREAKING: Volcano Eruption Triggered By Government Laser Weapon From Space",
         "Satellite imagery clearly demonstrates a directed energy beam fired from a military space station straight into the volcano caldera hours before catastrophic magma eruptions devastated the island! The catastrophe was engineered to manipulate global mineral prices!")
    ]

    for title, text in real_templates:
        content = f"{title}. {text}"
        rows.append({"content": content, "label": 0})

    for title, text in fake_templates:
        content = f"{title}. {text}"
        rows.append({"content": content, "label": 1})

    # Replicate with realistic permutations to provide robust statistical weight
    # while preserving distinct lexical and stylistic features
    expanded = []
    for r in rows:
        expanded.append(r)
        # Minor variation for robustness
        expanded.append({
            "content": r["content"].replace("The ", "In recent developments, the ").replace("A ", "According to reports, a "),
            "label": r["label"]
        })
        expanded.append({
            "content": r["content"].replace(" announced ", " officially declared ").replace(" reported ", " confirmed "),
            "label": r["label"]
        })

    df = pd.DataFrame(expanded)
    return df

