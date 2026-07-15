/* ==========================================================================
   VOCATIONAL TEST — ST. JAMES INSTITUTE — CORE ENGINE (script.js)
   Blocks 1-4: Myers-Briggs (MBTI) personality model
   Block 5: Holland (RIASEC) vocational model
   ========================================================================== */

/* ==========================================================================
   1. FACULTY AND CAREER DATABASE (61 careers)
   ========================================================================== */
const baseDatosFacultades = [
    {
        nombre: "Exact Sciences and Technology", color: "var(--exactas)",
        materiasExamen: "Mathematics (30 pts), Physics (30 pts), Chemistry (25 pts), Language and Literature (15 pts)",
        carreras: [
            { nombre: "Process Control Engineering", descripcion: "Designs and automates the systems that control entire industrial plants, from sensors to supervisory software. Ideal for those who enjoy understanding how a factory works from the inside and making it more efficient and safe.", aptitudes: ["Logical-mathematical thinking", "Curiosity about automated systems", "Precision and attention to detail", "Ability to solve technical problems under pressure"], vec: "ING" },
            { nombre: "Environmental Engineering", descripcion: "Focuses on measuring, preventing, and reducing human impact on air, water, and soil, designing technical solutions for more sustainable development. Combines science, environmental regulation, and fieldwork.", aptitudes: ["Ecological awareness", "Scientific rigor", "Environmental data analysis skills", "Fieldwork and laboratory work"], vec: "ING" },
            { nombre: "Civil Engineering", descripcion: "Trains professionals capable of calculating structures, designing foundations, and directing the construction of bridges, buildings, and roads, ensuring they withstand the loads they were designed for.", aptitudes: ["Strong mathematical calculation skills", "Spatial vision", "Responsibility for the safety of others", "Leadership on site"], vec: "ING" },
            { nombre: "Food Engineering", descripcion: "Oversees the industrial processes that turn raw materials into safe, quality food, applying chemistry, biology, and quality-control principles on a large scale.", aptitudes: ["Interest in chemistry and microbiology", "Meticulousness in quality control", "Process-oriented thinking", "Hygiene and technical discipline"], vec: "ING" },
            { nombre: "Electromechanical Engineering", descripcion: "Integrates the design of mechanical, electrical, and thermal systems to create and maintain complex industrial machinery, from motors to automated production lines.", aptitudes: ["Ability to combine several technical disciplines", "Practical skill with machinery", "Fault-diagnosis ability", "Systemic thinking"], vec: "ING" },
            { nombre: "Electrical Engineering", descripcion: "Designs and maintains the networks that generate, transmit, and distribute electrical energy on a large scale, including substations and high-voltage lines.", aptitudes: ["Command of physical-mathematical concepts", "Extreme care with safety", "Long-term planning ability", "Work under strict technical regulations"], vec: "ING" },
            { nombre: "Electronic Engineering", descripcion: "Develops microcircuits, embedded hardware, and industrial robotics systems, working at the frontier between electronics and programming.", aptitudes: ["Detailed analytical thinking", "Enjoyment of building and testing prototypes", "Patience for debugging technical errors", "Interest in technological innovation"], vec: "ING" },
            { nombre: "Mechanical Engineering", descripcion: "Designs, calculates, and optimizes heavy machinery and heat-transfer systems, applying physics and mathematics to problems of force, motion, and energy.", aptitudes: ["Solid foundation in physics and calculus", "Three-dimensional vision of mechanisms", "Practical skill with tools", "Rigor in design and safety"], vec: "ING" },
            { nombre: "Industrial Engineering", descripcion: "Mathematically optimizes an organization's logistics, timing, and resources so it produces more and better with less waste.", aptitudes: ["Analytical and statistical thinking", "Organization and planning skills", "Process leadership skills", "Continuous-improvement orientation"], vec: "ING" },
            { nombre: "Chemical Engineering", descripcion: "Transforms raw materials into mass-consumption products on an industrial scale, applying mass and energy balances in chemical plants.", aptitudes: ["Strength in chemistry and mathematics", "Stage-based process thinking", "Precision and responsibility for industrial safety", "Laboratory analytical skills"], vec: "ING" },
            { nombre: "Petroleum Engineering", descripcion: "Models underground reservoirs and designs hydrocarbon extraction methods, combining geology, fluid physics, and process engineering.", aptitudes: ["Interest in geosciences", "Mathematical modeling ability", "Tolerance for remote fieldwork", "Technical thinking under uncertainty"], vec: "ING" }
        ]
    },
    {
        nombre: "Polytechnic", color: "var(--politecnica)",
        materiasExamen: "Mathematics (30 pts), Physics (30 pts), Chemistry (25 pts), Language and Literature (15 pts)",
        carreras: [
            { nombre: "Civil Construction", descripcion: "Trains technicians who directly supervise the execution of civil works on site, interpreting blueprints and monitoring construction progress.", aptitudes: ["Practical on-site skill", "Precise blueprint reading", "Personnel-supervision ability", "Physical stamina for fieldwork"], vec: "ING" },
            { nombre: "Industrial Electricity", descripcion: "Trains for the assembly, diagnosis, and repair of power panels and electrical systems in industrial plants and buildings.", aptitudes: ["Manual and technical dexterity", "Practical knowledge of circuits", "Rigorous care with electrical safety", "Fast fault-resolution ability"], vec: "ING" },
            { nombre: "Electronics", descripcion: "Trains technicians specialized in programming and maintaining programmable logic controllers (PLCs) and automated systems used in industry.", aptitudes: ["Basic programming logic", "Skill with measuring instruments", "Patience for testing and adjustments", "Interest in automation"], vec: "ING" },
            { nombre: "Industrial Mechanics", descripcion: "Prepares professionals in the precise turning, milling, and grinding of mechanical parts and spares for industrial maintenance.", aptitudes: ["Manual precision", "Good handling of machine tools", "Ability to read technical tolerances", "Patience and persistence"], vec: "ING" },
            { nombre: "Production Mechanics", descripcion: "Trains technical operators capable of running machining and stamping lines in mass-production metalworking processes.", aptitudes: ["Sustained attention in repetitive processes", "Fine motor coordination", "Discipline with quality standards", "Plant teamwork"], vec: "ING" },
            { nombre: "Automotive Mechanics", descripcion: "Specializes in the predictive diagnosis and maintenance of modern engines with electronic injection and computerized vehicle systems.", aptitudes: ["Practical and diagnostic skill", "Enjoyment of mechanics and vehicle technology", "Patience for fault detection", "Constant updating in new technologies"], vec: "ING" },
            { nombre: "Office Systems", descripcion: "Trains professionals in the advanced management of databases, spreadsheets, and digital document workflows for office environments.", aptitudes: ["Digital order and organization", "Fluent use of office software", "Attention to administrative detail", "Clear written communication"], vec: "CON" },
            { nombre: "Surveying Engineering", descripcion: "Trains in digital topographic land surveying and the geographic modeling used in civil works and land registry.", aptitudes: ["Measurement precision", "Handling of surveying equipment and GIS software", "Constant fieldwork", "Geometric thinking"], vec: "ING" },
            { nombre: "Metallurgical Engineering", descripcion: "Studies the smelting, refining, and alloying processes of metals for industry, controlling their physical and chemical properties.", aptitudes: ["Interest in materials chemistry", "Rigor in thermal-process control", "Laboratory analytical skills", "Tolerance for industrial environments"], vec: "ING" },
            { nombre: "Materials Engineering", descripcion: "Researches and develops advanced polymers and composite materials for industrial and technological applications.", aptitudes: ["Scientific curiosity", "Experimental precision", "Innovative thinking", "Persistence in applied research"], vec: "ING" }
        ]
    },
    {
        nombre: "Veterinary Sciences", color: "var(--exactas)",
        materiasExamen: "Mathematics (20 pts), Chemistry (30 pts), Biology (40 pts), Language and Literature (10 pts)",
        carreras: [
            { nombre: "Veterinary Medicine and Animal Science", descripcion: "Trains professionals who diagnose, surgically treat, and prevent diseases in animals, while also responsibly managing livestock production.", aptitudes: ["Love and respect for animals", "Emotional stability in difficult situations", "Manual dexterity for clinical procedures", "Solid biological foundation"], vec: "MED" }
        ]
    },
    {
        nombre: "Human Health Sciences", color: "var(--salud)",
        materiasExamen: "Physics (35 pts), Chemistry (35 pts), Biology (30 pts) — annual exam",
        carreras: [
            { nombre: "Medicine", descripcion: "Trains doctors capable of diagnosing, treating, and preventing disease, combining deep scientific knowledge with direct, human patient care in clinics, hospitals, and operating rooms.", aptitudes: ["Vocation of service and empathy", "Excellent memory and sustained study capacity", "Emotional stability under pressure", "Ethics and responsibility toward human life"], vec: "MED" },
            { nombre: "Nursing", descripcion: "Trains for continuous patient monitoring, treatment administration, and close human support within the healthcare team.", aptitudes: ["Empathy and patience", "Ability to work as a team under pressure", "Meticulous attention to vital signs", "Physical and emotional endurance"], vec: "MED" },
            { nombre: "Dentistry", descripcion: "Trains specialists in oral and maxillofacial health, rehabilitation, and aesthetics, combining surgical manual skill with biomedical knowledge.", aptitudes: ["Fine motor skills and manual precision", "Clinical eye for visual diagnosis", "Close patient relationships", "Patience for detailed procedures"], vec: "MED" }
        ]
    },
    {
        nombre: "Biochemical and Pharmaceutical Sciences", color: "var(--salud)",
        materiasExamen: "Mathematics (25 pts), Physics (25 pts), Chemistry (25 pts), Biology (25 pts)",
        carreras: [
            { nombre: "Biochemistry", descripcion: "Trains specialists in the clinical laboratory analysis of body samples, a fundamental pillar for precise medical diagnosis.", aptitudes: ["Laboratory rigor and precision", "Analytical thinking", "Patience for meticulous procedures", "Interest in the chemistry of life processes"], vec: "MED" },
            { nombre: "Pharmacy", descripcion: "Trains in the chemical design, quality control, and responsible dispensing of medications, acting as a bridge between chemistry and public health.", aptitudes: ["Solid foundation in chemistry", "Ethical responsibility in handling drugs", "Attention to detail in dosing", "Vocation for patient guidance"], vec: "MED" }
        ]
    },
    {
        nombre: "Economic, Administrative and Financial Sciences", color: "var(--economicas)",
        materiasExamen: "Mathematics (40 pts), Physics (20 pts), History and Geography (20 pts), Language and Literature (20 pts)",
        carreras: [
            { nombre: "Business Administration", descripcion: "Trains leaders capable of strategically planning an organization's human, financial, and operational resources to achieve its goals.", aptitudes: ["Leadership and decision-making", "Strategic vision", "Communication skills", "Organizational ability"], vec: "FIN" },
            { nombre: "Commercial Engineering", descripcion: "Specializes in understanding consumer behavior, designing marketing strategies, and positioning brands in competitive markets.", aptitudes: ["Commercial creativity", "Analytical market thinking", "Persuasion skills", "Results orientation"], vec: "FIN" },
            { nombre: "Economics", descripcion: "Analyzes the behavior of markets, production, and macroeconomic policy to explain and project a country's economic activity.", aptitudes: ["Mathematical and statistical thinking", "Critical analysis ability", "Interest in economic and social affairs", "Rigor in data interpretation"], vec: "FIN" },
            { nombre: "International Trade", descripcion: "Trains specialists in shipping logistics, customs procedures, and import/export strategies in global markets.", aptitudes: ["Global business vision", "Logistics organization", "Handling of regulations and procedures", "Adaptability to different markets"], vec: "FIN" },
            { nombre: "Financial Engineering", descripcion: "Designs advanced mathematical models to manage investment portfolios, risk, and capital strategies in financial markets.", aptitudes: ["Strong quantitative ability", "Tolerance for calculated risk", "Analytical thinking under uncertainty", "Discipline in tracking markets"], vec: "FIN" }
        ]
    },
    {
        nombre: "Financial Auditing / Management Control", color: "var(--economicas)",
        materiasExamen: "Mathematics (30 pts), Physics (20 pts), History and Geography (40 pts), Language and Literature (10 pts)",
        carreras: [
            { nombre: "Public Accounting", descripcion: "Trains professionals responsible for accounting oversight, preparing financial statements, and ensuring companies meet their tax obligations.", aptitudes: ["Numerical precision and order", "Professional ethics", "Sustained attention to detail", "Ability to work with tax regulations"], vec: "CON" },
            { nombre: "Public Accounting (Online)", descripcion: "Offers the same general accounting training in distance format, designed for those who need flexible scheduling and self-directed study.", aptitudes: ["Self-discipline for distance study", "Numerical precision and order", "Use of digital tools", "Personal consistency and organization"], vec: "CON" },
            { nombre: "IT and Management Control", descripcion: "Combines internal corporate auditing with the use of digital systems, verifying that an organization's processes comply with controls and regulations.", aptitudes: ["Analytical and digital thinking", "Rigor in process verification", "Interest in information systems", "Objectivity and independent judgment"], vec: "CON" }
        ]
    },
    {
        nombre: "Habitat, Design and Art Sciences", color: "var(--habitat)",
        materiasExamen: "Mathematics (20 pts), Physics (20 pts), History and Geography (30 pts), Language and Literature (30 pts)",
        carreras: [
            { nombre: "Architecture", descripcion: "Trains designers of livable spaces, capable of planning buildings that are functional, aesthetic, and technically viable under construction codes.", aptitudes: ["Creativity and aesthetic sense", "Three-dimensional spatial vision", "Technical drawing skill", "Balance between art and functionality"], vec: "ART" },
            { nombre: "Art", descripcion: "Develops artistic and sculptural production and visual research, training creators capable of expressing ideas through different artistic languages.", aptitudes: ["Aesthetic sensitivity", "Originality and personal expression", "Persistence in creative practice", "Cultural openness"], vec: "ART" },
            { nombre: "Integral Design", descripcion: "Trains designers of modern products, brands, and packaging, combining visual creativity with functional and market criteria.", aptitudes: ["Applied creativity", "Aesthetic and compositional sense", "Use of digital design tools", "User-centered thinking"], vec: "ART" },
            { nombre: "Territorial Planning", descripcion: "Focuses on managing urban and demographic growth sustainably, balancing development, environment, and quality of life.", aptitudes: ["Systemic view of territory", "Long-term thinking", "Negotiation skills with public stakeholders", "Social and environmental sensitivity"], vec: "ART" }
        ]
    },
    {
        nombre: "Humanities", color: "var(--humanidades)",
        materiasExamen: "Biology (20 pts), Psychology (40 pts), History and Geography (20 pts), Language and Literature (20 pts)",
        carreras: [
            { nombre: "Education Sciences", descripcion: "Trains teachers and curriculum designers capable of planning effective teaching-learning processes adapted to different school contexts.", aptitudes: ["Pedagogical vocation", "Patience and listening skills", "Didactic creativity", "Positive leadership in front of groups"], vec: "ART" },
            { nombre: "Communication Sciences", descripcion: "Trains journalists and communicators capable of researching, writing, and analyzing public opinion across different media.", aptitudes: ["Curiosity and investigative drive", "Good writing and speaking skills", "Critical thinking", "Journalistic ethics"], vec: "ART" },
            { nombre: "Sociology", descripcion: "Studies collective dynamics, social structures, and political phenomena that explain the behavior of human groups.", aptitudes: ["Critical and analytical thinking", "Genuine interest in social issues", "Qualitative research ability", "Objectivity on sensitive topics"], vec: "ART" },
            { nombre: "Psychology", descripcion: "Trains professionals capable of assessing and intervening in mental and behavioral processes, supporting people's emotional wellbeing.", aptitudes: ["Empathy and active listening", "Personal emotional stability", "Analytical thinking about human behavior", "Ethics and confidentiality"], vec: "MED" },
            { nombre: "Tourism Management", descripcion: "Trains in planning tour circuits, hospitality, and destination development, promoting tourism as a regional economic driver.", aptitudes: ["Social and service skills", "Event and logistics organization", "Cultural and geographic interest", "Languages and cross-cultural communication"], vec: "ART" },
            { nombre: "Modern Languages (English)", descripcion: "Trains translators and teachers specialized in linguistic analysis and English-language teaching.", aptitudes: ["Facility for languages", "Good linguistic memory", "Pedagogical patience", "Cultural interest"], vec: "ART" },
            { nombre: "Modern Languages (French)", descripcion: "Trains translators and teachers specialized in linguistic analysis and French-language teaching.", aptitudes: ["Facility for languages", "Good linguistic memory", "Pedagogical patience", "Cultural interest"], vec: "ART" },
            { nombre: "Modern Languages (Spanish)", descripcion: "Focuses on Hispanic philology, teaching, and linguistic proofreading of the Spanish language in different contexts.", aptitudes: ["Excellent command of one's own language", "Enjoyment of reading and grammar", "Precision in text editing", "Pedagogical patience"], vec: "ART" },
            { nombre: "Physical Activity", descripcion: "Trains specialists in planning sports training and human physical performance, combining sports science and pedagogy.", aptitudes: ["Interest in sports and the human body", "Motivational ability", "Basic knowledge of physiology", "Discipline and consistency"], vec: "MED" }
        ]
    },
    {
        nombre: "Legal, Political, Social Sciences and International Relations", color: "var(--humanidades)",
        materiasExamen: "Psychology (20 pts), Philosophy (30 pts), History and Geography (30 pts), Language and Literature (20 pts)",
        carreras: [
            { nombre: "International Relations", descripcion: "Trains specialists in diplomacy, geopolitics, and negotiation between states and international organizations.", aptitudes: ["Broad geopolitical vision", "Negotiation skills", "Command of languages", "Strategic thinking"], vec: "ART" },
            { nombre: "Political Science and Public Administration", descripcion: "Trains in the design and management of public policy and in the functioning of state government structures.", aptitudes: ["Interest in how the State works", "Critical thinking about public affairs", "Management and negotiation skills", "Ethical commitment to the collective good"], vec: "ART" },
            { nombre: "Law", descripcion: "Trains lawyers capable of defending, litigating, and providing legal counsel before the courts, applying the current legal framework to real cases.", aptitudes: ["Argumentative and oratory skill", "Excellent reading comprehension", "Sense of justice and ethics", "Memory for extensive regulations"], vec: "ART" },
            { nombre: "Law (Online)", descripcion: "Offers the same general legal training in distance format, aimed at those already working or needing flexible study.", aptitudes: ["Self-discipline for distance study", "Argumentative ability", "Solid reading comprehension", "Personal organization"], vec: "ART" },
            { nombre: "Social Work", descripcion: "Trains professionals who intervene directly in vulnerable communities, supporting processes of inclusion and social wellbeing.", aptitudes: ["Empathy and social commitment", "Conflict-mediation ability", "Emotional resilience", "Community fieldwork"], vec: "ART" }
        ]
    },
    {
        nombre: "Computer Science and Telecommunications", color: "var(--computacion)",
        materiasExamen: "Mathematics (30 pts), Physics (30 pts), Computer Science (20 pts), English (20 pts)",
        carreras: [
            { nombre: "Computer Engineering", descripcion: "Trains developers capable of designing software, algorithms, and complex system architectures to solve real-world problems.", aptitudes: ["Logical and algorithmic thinking", "Patience for debugging errors", "Constant self-taught learning", "Creativity for problem-solving"], vec: "ING" },
            { nombre: "Computer Engineering (Online)", descripcion: "Offers the same software and systems development training in distance format, with flexible scheduling.", aptitudes: ["Self-discipline for distance study", "Logical and algorithmic thinking", "Autonomous time management", "Self-taught learning"], vec: "ING" },
            { nombre: "Systems Engineering", descripcion: "Specializes in managing the technological infrastructure and corporate databases that support an organization's operations.", aptitudes: ["Structured thinking", "Incident-resolution ability", "Systems organization and planning", "Interest in technological infrastructure"], vec: "ING" },
            { nombre: "Network and Telecommunications Engineering", descripcion: "Designs and maintains the data networks and communication systems that enable connectivity between people and devices.", aptitudes: ["Technical network thinking", "Precision in system configuration", "Connection fault-diagnosis ability", "Constant technological updating"], vec: "ING" }
        ]
    },
    {
        nombre: "Agricultural Sciences", color: "var(--economicas)",
        materiasExamen: "Mathematics (20 pts), Chemistry (30 pts), Natural Resources (30 pts), Language and Literature (20 pts)",
        carreras: [
            { nombre: "Biology", descripcion: "Trains scientific researchers of living organisms and ecosystems, providing foundational knowledge for health, agriculture, and the environment.", aptitudes: ["Scientific curiosity", "Rigorous research methodology", "Patience for field and laboratory work", "Detailed observation skills"], vec: "MED" },
            { nombre: "Agronomic Engineering", descripcion: "Focuses on sustainable agricultural production and the technical management of crops, seeking to maximize yield while respecting the soil.", aptitudes: ["Interest in biological and soil sciences", "Enjoyment of fieldwork", "Sustainability-oriented thinking", "Ability to plan production cycles"], vec: "ING" },
            { nombre: "Forestry Engineering", descripcion: "Manages and conserves forest resources technically, balancing economic use with environmental protection.", aptitudes: ["Environmental awareness", "Enjoyment of working in natural terrain", "Long-term planning ability", "Knowledge of ecosystems"], vec: "ING" },
            { nombre: "Agricultural Environmental Engineering", descripcion: "Specializes in soil management, irrigation systems, and controlling the environmental impact of agricultural activities.", aptitudes: ["Interest in the water-soil-crop relationship", "Technical and environmental rigor", "Constant fieldwork", "Sustainability-oriented thinking"], vec: "ING" }
        ]
    },
    {
        nombre: "Security and Defense Fields", color: "var(--fuerzas)",
        materiasExamen: "Physical fitness, discipline, psychometric evaluation, and personal interview",
        carreras: [
            { nombre: "Military Career", descripcion: "Trains officers prepared for the strategic planning of national defense, combat tactics, and the logistics of armed operations, within a hierarchical and disciplined structure.", aptitudes: ["Discipline and capacity for hierarchical obedience", "Physical and mental strength", "Leadership under extreme pressure", "Commitment to service and the defense of the country"], vec: "MIL" },
            { nombre: "Police Career", descripcion: "Prepares officers for preventive urban patrol, forensic scene preservation, and the maintenance of public order and citizen safety.", aptitudes: ["Sense of duty and justice", "Composure in risky situations", "Fast reaction ability", "Vocation of service to the community"], vec: "POL" }
        ]
    }
];

/* ==========================================================================
   2. BANK OF 100 QUESTIONS
   ========================================================================== */

// BLOCK 1: Extraversion (E) vs. Introversion (I) — agree = Introversion
const textosBloque1 = [
    "After an intense social day, you feel the need to be alone to recharge your energy.",
    "At a party full of strangers, you prefer to stay close to the few people you already know.",
    "Before speaking up in a meeting, you tend to think your ideas through quietly first.",
    "You'd rather spend a quiet evening reading or watching something than go out to a crowded place.",
    "You find it hard to keep small talk going for long with people you've just met.",
    "You'd rather write a detailed message than make an unplanned phone call.",
    "You feel more comfortable working on individual tasks than in constant group interaction.",
    "You avoid being the one who starts a conversation when you arrive somewhere you don't know anyone.",
    "You need quiet moments during the day in order to concentrate well.",
    "You'd rather have a few close friends than a wide social circle.",
    "Being around a lot of people for several hours in a row is exhausting for you.",
    "Before speaking in public, you prefer to prepare and rehearse what you're going to say.",
    "You enjoy activities you can do alone, like walking, drawing, or studying.",
    "You prefer to observe how a social situation unfolds before joining in.",
    "You feel that reflecting privately helps you more than thinking out loud with others.",
    "You prefer calm environments over noisy, crowded places.",
    "You find it hard to share personal thoughts with people you don't know well.",
    "You prefer small, intimate gatherings over large events.",
    "You tend to keep your opinions to yourself until you feel confident sharing them.",
    "You recharge your energy by being alone rather than by being around other people."
];

// BLOCK 2: Sensing (S) vs. Intuition (N) — agree = Sensing
const textosBloque2 = [
    "You trust what you can verify with your own senses more than hunches.",
    "You prefer clear, step-by-step instructions over general ideas that need interpreting.",
    "You focus on the concrete details of a task before thinking about its general idea.",
    "You prefer tried-and-tested methods over experimenting with something completely new.",
    "You easily remember specific facts, figures, and data.",
    "You feel more secure with a realistic plan than with an undefined, futuristic vision.",
    "You enjoy hands-on or technical activities that produce visible, immediate results.",
    "You prefer direct explanations over metaphors or abstract comparisons.",
    "You judge a new idea by how useful it is in practice, more than by how original it is.",
    "You adapt better to familiar routines than to unproven experimental processes.",
    "You prefer learning by doing, with concrete examples, over pure theory.",
    "You trust your accumulated experience more than a gut feeling in the moment.",
    "It matters more to you that something works well now than its future potential.",
    "You prefer working with verifiable information over hypothetical possibilities.",
    "You feel that practical details are just as important as the main idea.",
    "You find it more comfortable to follow an established procedure than to invent your own.",
    "You prefer tasks with measurable results over abstract projects without a clear shape.",
    "You look at the facts first and draw your own conclusions afterward.",
    "You enjoy solving problems with tools or methods you already know well.",
    "You prefer a literal, direct explanation over one full of symbolism."
];

// BLOCK 3: Thinking (T) vs. Feeling (F) — agree = Thinking
const textosBloque3 = [
    "When making an important decision, you prioritize objective facts over how others feel.",
    "You'd rather give an honest, direct opinion even if it might make someone uncomfortable.",
    "You calmly weigh the pros and cons before letting compassion take over.",
    "You believe rules should apply equally to everyone, without sentimental exceptions.",
    "It comes more naturally to you to point out a mistake than to soften how you say it.",
    "You'd rather resolve a disagreement with solid arguments than with conciliatory gestures.",
    "You value a plan being logically coherent more than the emotional impact it creates.",
    "You find it hard to understand decisions based only on feelings, with no objective backing.",
    "You prefer an environment where real merit is recognized, beyond keeping the group's harmony.",
    "You feel that being fair matters more than being accommodating in a difficult situation.",
    "You'd rather debate your ideas firmly, even if the other person feels challenged.",
    "You coolly analyze a conflict before letting the emotion of the moment take over.",
    "You focus on how efficient the outcome is more than on how those involved feel.",
    "You believe emotions shouldn't weigh too heavily on an important decision.",
    "You prefer honest feedback, even if uncomfortable, over insincere praise.",
    "You make tough decisions based on facts, even if they affect someone close to you.",
    "You feel comfortable questioning an idea even if it comes from someone with more experience.",
    "You measure the success of something by concrete results rather than good intentions.",
    "You find it hard to back down in an argument just to avoid an uncomfortable conflict.",
    "You trust the logic of a decision more than the instinct or sympathy it generates."
];

// BLOCK 4: Judging (J) vs. Perceiving (P) — agree = Judging
const textosBloque4 = [
    "You feel relieved when you finish your pending tasks before the deadline.",
    "You prefer having a planned schedule over improvising as you go.",
    "It bothers you when coordinated plans get changed at the last minute.",
    "You prefer to fully close one topic before starting a new one.",
    "You organize things in advance to avoid last-minute surprises.",
    "You prefer an orderly workspace over a messy one, even if the mess is creative.",
    "You make decisions fairly quickly and prefer not to overthink them afterward.",
    "You feel that goals need clear deadlines in order to be achieved.",
    "You prefer to know in advance what's going to happen on a trip or an important plan.",
    "You feel more productive following a fixed routine than a completely free one.",
    "You prefer to leave everything settled before allowing yourself to rest or get distracted.",
    "It's hard for you to relax if you know you have an unfinished task pending.",
    "You prefer to confirm the details ahead of time rather than sort them out on the fly.",
    "You make lists or plans so nothing is left to chance.",
    "You prefer a well-executed plan over letting yourself be carried away by improvisation.",
    "You feel uncomfortable when a project is left open-ended or without a closing date.",
    "You prefer to decide ahead of time rather than keep several options open until the end.",
    "You tend to anticipate problems by carefully planning each step.",
    "It's hard for you to enjoy the moment if you have unresolved pending tasks.",
    "You deeply value punctuality and keeping your commitments."
];

// dichotomy: [agreeLetter, disagreeLetter]
function generarBloqueLikert(textos, idInicial, dicotomia) {
    const preguntas = [];
    for (let i = 0; i < 20; i++) {
        preguntas.push({
            id: idInicial + i,
            tipo: "likert",
            texto: textos[i],
            dicotomia: dicotomia
        });
    }
    return preguntas;
}

// BLOCK 5: 20 practical scenarios based on the Holland (RIASEC) model.
const bloque5Preguntas = [
    {
        texto: "You're assigned to lead a new project with no prior instructions. What would you do first?",
        opciones: [
            { vec: "ING", texto: "I would design, step by step, the technical process needed to build it from scratch." },
            { vec: "MED", texto: "I would make sure no one on the team is overloaded before moving forward." },
            { vec: "MIL", texto: "I would set a clear hierarchy and a disciplined action plan from the start." },
            { vec: "FIN", texto: "I would look for a way to make it profitable and pitch the idea to get support." },
            { vec: "ART", texto: "I would explore an original, creative idea before settling on a final shape." },
            { vec: "POL", texto: "I would make sure everything follows the rules without putting anyone at risk." },
            { vec: "CON", texto: "I would start by organizing a detailed schedule and an ordered task list." }
        ]
    },
    {
        texto: "You have to handle an unexpected emergency under time pressure. How do you react?",
        opciones: [
            { vec: "ING", texto: "I would quickly analyze the technical cause of the problem to fix it on the spot." },
            { vec: "MED", texto: "My priority would be checking that no one has been hurt." },
            { vec: "MIL", texto: "I would take control of the situation with clear, firm orders." },
            { vec: "FIN", texto: "I would calculate which decision causes the least losses before acting." },
            { vec: "ART", texto: "I would look for an unconventional solution nobody else had thought of." },
            { vec: "POL", texto: "I would focus on keeping order and calming the people involved." },
            { vec: "CON", texto: "I would follow the established protocol step by step, without skipping any." }
        ]
    },
    {
        texto: "You're asked to explain a complicated topic to a group of beginners. What's your strategy?",
        opciones: [
            { vec: "ING", texto: "I would explain it with a practical example or a step-by-step demonstration." },
            { vec: "MED", texto: "I would focus on making everyone feel comfortable enough to ask questions." },
            { vec: "MIL", texto: "I would structure the explanation into firm, easy-to-follow steps." },
            { vec: "FIN", texto: "I would try to grab their attention with an example tied to concrete results." },
            { vec: "ART", texto: "I would use a story or creative analogy to make it easier to remember." },
            { vec: "POL", texto: "I would make sure everyone understands the rules before moving on." },
            { vec: "CON", texto: "I would prepare organized material, structured point by point." }
        ]
    },
    {
        texto: "A conflict arises between two members of your team. What would you do?",
        opciones: [
            { vec: "ING", texto: "I would look for the specific cause of the problem to solve it in a practical way." },
            { vec: "MED", texto: "I would care first about how each person feels before looking for a solution." },
            { vec: "MIL", texto: "I would step in firmly so the conflict doesn't affect the rest of the team." },
            { vec: "FIN", texto: "I would look for an agreement that benefits both sides without wasting more time." },
            { vec: "ART", texto: "I would let each person express their view freely before mediating." },
            { vec: "POL", texto: "I would make sure it's resolved fairly and in line with the rules." },
            { vec: "CON", texto: "I would document what happened before making any decision." }
        ]
    },
    {
        texto: "You need to optimize a process that's currently slow and inefficient. Where do you start?",
        opciones: [
            { vec: "ING", texto: "I would redesign the technical process step by step to make it faster." },
            { vec: "MED", texto: "I would first check whether the current pace is affecting people's wellbeing." },
            { vec: "MIL", texto: "I would set strict timelines and owners for each stage." },
            { vec: "FIN", texto: "I would calculate how much money or time is being lost and where to cut." },
            { vec: "ART", texto: "I would propose a completely different, more innovative way of doing it." },
            { vec: "POL", texto: "I would verify that the changes still comply with current regulations." },
            { vec: "CON", texto: "I would organize each step of the process into a clear, measurable list." }
        ]
    },
    {
        texto: "You're asked to design something entirely new from an abstract idea. How do you approach it?",
        opciones: [
            { vec: "ING", texto: "I would first think about how to build it technically so it works." },
            { vec: "MED", texto: "I would think about how that idea could improve people's lives." },
            { vec: "MIL", texto: "I would define concrete objectives and a disciplined execution plan." },
            { vec: "FIN", texto: "I would assess whether the idea has commercial potential before developing it." },
            { vec: "ART", texto: "I would let inspiration guide me and explore different creative forms." },
            { vec: "POL", texto: "I would consider how the idea would affect safety or social order." },
            { vec: "CON", texto: "I would organize the idea into clear stages before starting development." }
        ]
    },
    {
        texto: "You find a critical error that no one else has noticed yet. What do you do?",
        opciones: [
            { vec: "ING", texto: "I would technically investigate the exact cause of the error before reporting it." },
            { vec: "MED", texto: "My first concern would be whether that error could affect someone's health." },
            { vec: "MIL", texto: "I would report the finding immediately, following the chain of command." },
            { vec: "FIN", texto: "I would calculate the cost or financial impact that error could cause." },
            { vec: "ART", texto: "I would look for a creative, unconventional way to fix it." },
            { vec: "POL", texto: "I would check that protocols are being followed before it becomes a bigger problem." },
            { vec: "CON", texto: "I would carefully document the error before reporting it to others." }
        ]
    },
    {
        texto: "You have to make a quick decision with incomplete information. What do you rely on?",
        opciones: [
            { vec: "ING", texto: "I would rely on logic and the data available, even if it's partial." },
            { vec: "MED", texto: "I would prioritize whichever option poses the least risk to the people involved." },
            { vec: "MIL", texto: "I would decide firmly and take responsibility immediately." },
            { vec: "FIN", texto: "I would quickly weigh the cost-benefit of each possible option." },
            { vec: "ART", texto: "I would trust my intuition to find an original solution." },
            { vec: "POL", texto: "I would choose the option that guarantees the most safety and order." },
            { vec: "CON", texto: "I would rely on the information I do have organized before deciding." }
        ]
    },
    {
        texto: "You're asked to organize an event involving several different areas. What do you prioritize?",
        opciones: [
            { vec: "ING", texto: "I would design the technical logistics needed for everything to run without failures." },
            { vec: "MED", texto: "I would focus on the wellbeing and comfort of all attendees." },
            { vec: "MIL", texto: "I would coordinate each area with clear orders and strict timing." },
            { vec: "FIN", texto: "I would look for sponsorships or ways to make the event profitable." },
            { vec: "ART", texto: "I would take care that the aesthetics and overall experience are memorable." },
            { vec: "POL", texto: "I would make sure the event has security and order control." },
            { vec: "CON", texto: "I would keep a detailed record of every task, schedule, and owner." }
        ]
    },
    {
        texto: "You have to negotiate favorable terms with a demanding counterpart. How do you approach it?",
        opciones: [
            { vec: "ING", texto: "I would present concrete technical data to back up my position." },
            { vec: "MED", texto: "I would try to understand the other party's real needs first." },
            { vec: "MIL", texto: "I would hold a firm position without giving in easily." },
            { vec: "FIN", texto: "I would look for the best possible deal, calculating gains for both sides." },
            { vec: "ART", texto: "I would use my communication and persuasion skills to convince them." },
            { vec: "POL", texto: "I would make sure the agreement respects the rules and is fair to everyone." },
            { vec: "CON", texto: "I would review every clause of the agreement in detail before signing." }
        ]
    },
    {
        texto: "You have to closely care for and follow up on someone else's wellbeing. How would you do it?",
        opciones: [
            { vec: "ING", texto: "I would look for concrete, practical solutions to whatever that person needs." },
            { vec: "MED", texto: "I would stay attentive to their physical and emotional state at all times." },
            { vec: "MIL", texto: "I would set up a disciplined routine to ensure their consistent care." },
            { vec: "FIN", texto: "I would organize the resources needed to guarantee their wellbeing." },
            { vec: "ART", texto: "I would look for creative ways to accompany them and make them feel better." },
            { vec: "POL", texto: "I would make sure they're protected from any outside risk." },
            { vec: "CON", texto: "I would keep an organized record of their progress and needs." }
        ]
    },
    {
        texto: "A rule or regulation needs to be strictly enforced. What would your stance be?",
        opciones: [
            { vec: "ING", texto: "I would verify that the rule is technically met in every detail." },
            { vec: "MED", texto: "I would assess whether strict enforcement could negatively affect someone." },
            { vec: "MIL", texto: "I would enforce it without exceptions, respecting hierarchy and established order." },
            { vec: "FIN", texto: "I would analyze whether the rule has any economic impact worth considering." },
            { vec: "ART", texto: "I would look for the most humane way to apply it without losing its original purpose." },
            { vec: "POL", texto: "I would enforce it while ensuring everyone's respect and safety." },
            { vec: "CON", texto: "I would apply it exactly as written in the regulation." }
        ]
    },
    {
        texto: "You're asked to audit and verify the accuracy of a data set. How do you proceed?",
        opciones: [
            { vec: "ING", texto: "I would review the technical logic and consistency behind each data point." },
            { vec: "MED", texto: "I would make sure the data isn't hiding a health risk for anyone." },
            { vec: "MIL", texto: "I would follow a strict, orderly procedure without skipping steps." },
            { vec: "FIN", texto: "I would look for inconsistencies that could represent a financial loss." },
            { vec: "ART", texto: "I would look for subtle patterns others might not have noticed." },
            { vec: "POL", texto: "I would verify that everything complies with the corresponding regulations." },
            { vec: "CON", texto: "I would review every figure with extreme precision and method." }
        ]
    },
    {
        texto: "You have to coordinate the logistics of a deployment with limited resources. What do you prioritize?",
        opciones: [
            { vec: "ING", texto: "I would optimize the available technical resources to the maximum." },
            { vec: "MED", texto: "I would prioritize making sure no one is left unattended despite the shortage." },
            { vec: "MIL", texto: "I would distribute the resources following a strict strategic plan." },
            { vec: "FIN", texto: "I would look for the most efficient way to invest what little is available." },
            { vec: "ART", texto: "I would find a creative solution to make up for what's missing." },
            { vec: "POL", texto: "I would prioritize keeping the operation safe and under control." },
            { vec: "CON", texto: "I would organize the resources into a detailed, ordered inventory." }
        ]
    },
    {
        texto: "You have to protect the safety of a group in a public space. What do you focus on?",
        opciones: [
            { vec: "ING", texto: "I would technically assess the possible risks of the location before acting." },
            { vec: "MED", texto: "I would stay alert so no one suffers a health issue." },
            { vec: "MIL", texto: "I would keep strict, disciplined watch over the entire environment." },
            { vec: "FIN", texto: "I would calculate which security measures are viable within the budget." },
            { vec: "ART", texto: "I would try to keep the group calm with a warm, approachable attitude." },
            { vec: "POL", texto: "I would focus directly on preventing any risky situation." },
            { vec: "CON", texto: "I would keep an organized log of who enters and leaves the location." }
        ]
    },
    {
        texto: "You're assigned an in-depth investigation into a little-explored problem. How do you approach it?",
        opciones: [
            { vec: "ING", texto: "I would analyze the problem methodically with verifiable technical data." },
            { vec: "MED", texto: "I would investigate how the problem affects people's health or wellbeing." },
            { vec: "MIL", texto: "I would define a clear, step-by-step research strategy." },
            { vec: "FIN", texto: "I would look for whether there's an economic opportunity behind the problem." },
            { vec: "ART", texto: "I would explore the topic from an original, unconventional angle." },
            { vec: "POL", texto: "I would analyze what social or legal implications the problem has." },
            { vec: "CON", texto: "I would organize all the gathered information systematically." }
        ]
    },
    {
        texto: "You have to present a creative proposal to an evaluation panel. What do you highlight?",
        opciones: [
            { vec: "ING", texto: "I would back it up with solid, functional technical data." },
            { vec: "MED", texto: "I would explain how the proposal directly benefits people." },
            { vec: "MIL", texto: "I would present it with confidence, discipline, and a firm execution plan." },
            { vec: "FIN", texto: "I would highlight its profitability and growth potential." },
            { vec: "ART", texto: "I would give it a visual, innovative approach that grabs attention." },
            { vec: "POL", texto: "I would explain how it guarantees order and regulatory compliance." },
            { vec: "CON", texto: "I would present it with organized, well-structured data." }
        ]
    },
    {
        texto: "You need to precisely calculate the costs of a large project. How do you do it?",
        opciones: [
            { vec: "ING", texto: "I would calculate the technical costs of the materials and processes needed." },
            { vec: "MED", texto: "I would make sure the budget doesn't compromise anyone's safety." },
            { vec: "MIL", texto: "I would strictly control that there's no deviation from the assigned budget." },
            { vec: "FIN", texto: "I would analyze every figure looking to maximize the return on investment." },
            { vec: "ART", texto: "I would look for a creative way to get a good result without overspending." },
            { vec: "POL", texto: "I would verify that the expenses comply with the corresponding regulations." },
            { vec: "CON", texto: "I would put together a detailed spreadsheet recording every expense." }
        ]
    },
    {
        texto: "You have to step in directly to resolve a health issue. What do you do first?",
        opciones: [
            { vec: "ING", texto: "I would look for the exact technical or physical cause of the problem." },
            { vec: "MED", texto: "I would act immediately, prioritizing direct care for the person." },
            { vec: "MIL", texto: "I would stay calm and act with discipline, following clear protocols." },
            { vec: "FIN", texto: "I would assess what economic resources are needed to resolve it." },
            { vec: "ART", texto: "I would look to emotionally support the person through the process." },
            { vec: "POL", texto: "I would make sure the situation doesn't pose a greater risk to others." },
            { vec: "CON", texto: "I would carefully record every detail of the case for follow-up." }
        ]
    },
    {
        texto: "You have to plan a long-term strategy to reach an ambitious goal. How do you build it?",
        opciones: [
            { vec: "ING", texto: "I would design the plan based on solid, measurable technical processes." },
            { vec: "MED", texto: "I would make sure the path to the goal doesn't harm my wellbeing or others'." },
            { vec: "MIL", texto: "I would structure the strategy into disciplined phases with firm objectives." },
            { vec: "FIN", texto: "I would look for ways to maximize available resources to get there faster." },
            { vec: "ART", texto: "I would give the path toward it a creative, original approach." },
            { vec: "POL", texto: "I would make sure every step stays within what's allowed." },
            { vec: "CON", texto: "I would organize each stage into a detailed, orderly schedule." }
        ]
    }
];

function generarBloque5(idInicial) {
    const preguntas = [];
    for (let i = 0; i < 20; i++) {
        preguntas.push({
            id: idInicial + i,
            tipo: "multiple",
            texto: `Scenario No. ${i + 1}: ${bloque5Preguntas[i].texto} Select (2 to 3) the answers you most identify with:`,
            opciones: bloque5Preguntas[i].opciones
        });
    }
    return preguntas;
}

const bancoPreguntas = [
    ...generarBloqueLikert(textosBloque1, 1, ["I", "E"]),
    ...generarBloqueLikert(textosBloque2, 21, ["S", "N"]),
    ...generarBloqueLikert(textosBloque3, 41, ["T", "F"]),
    ...generarBloqueLikert(textosBloque4, 61, ["J", "P"]),
    ...generarBloque5(81)
];

const bloquesInfo = [
    { nombre: "Extraversion (E) vs. Introversion (I)", inicio: 1, fin: 20 },
    { nombre: "Sensing (S) vs. Intuition (N)", inicio: 21, fin: 40 },
    { nombre: "Thinking (T) vs. Feeling (F)", inicio: 41, fin: 60 },
    { nombre: "Judging (J) vs. Perceiving (P)", inicio: 61, fin: 80 },
    { nombre: "Vocational Aptitudes (Holland — RIASEC model)", inicio: 81, fin: 100 }
];

const PREGUNTAS_POR_PAGINA = 5;

/* ==========================================================================
   3. THE 16 PERSONALITY TYPES (MBTI)
   ========================================================================== */
const perfilesMBTI = [
    { cod: "INTJ", cat: "cat-analistas", titulo: "The Architect", desc: "A strategic mind with a long-term vision. Combines imagination with firm determination to design complex systems and put them into practice with precision." },
    { cod: "INTP", cat: "cat-analistas", titulo: "The Logician", desc: "An innovative thinker with an insatiable thirst for knowledge. Enjoys exploring theories and abstract ideas until finding the most elegant explanation possible." },
    { cod: "ENTJ", cat: "cat-analistas", titulo: "The Natural Commander", desc: "A born leader with an exceptional ability to organize people and resources. Combines strategic vision with executive skill. Drives change and demands results." },
    { cod: "ENTP", cat: "cat-analistas", titulo: "The Innovator", desc: "A curious, resourceful thinker who enjoys intellectual challenges. Questions the status quo and finds solutions where others only see obstacles." },
    { cod: "INFJ", cat: "cat-diplomaticos", titulo: "The Advocate", desc: "A calm, perceptive idealist with strong principles and a great ability to inspire others toward causes they believe are just." },
    { cod: "INFP", cat: "cat-diplomaticos", titulo: "The Mediator", desc: "A thoughtful, kind person guided by inner values. Always ready to help when they sense a noble cause behind it." },
    { cod: "ENFJ", cat: "cat-diplomaticos", titulo: "The Protagonist", desc: "A charismatic, inspiring leader capable of captivating and motivating a group. Genuinely connects with the needs of the people they lead." },
    { cod: "ENFP", cat: "cat-diplomaticos", titulo: "The Activist", desc: "An enthusiastic, creative spirit who finds energy in connecting ideas and people. Motivates others with an optimistic view of the future." },
    { cod: "ISTJ", cat: "cat-centinelas", titulo: "The Inspector", desc: "A practical, responsible person with a strong sense of duty. Follows through on commitments and maintains order even under pressure." },
    { cod: "ISFJ", cat: "cat-centinelas", titulo: "The Protector", desc: "A dedicated, warm defender, always attentive to the wellbeing of those around them. Prefers steady action over recognition." },
    { cod: "ESTJ", cat: "cat-centinelas", titulo: "The Executive", desc: "An excellent administrator, with a natural talent for organizing people, processes, and resources efficiently and in an orderly way." },
    { cod: "ESFJ", cat: "cat-centinelas", titulo: "The Consul", desc: "A warm, sociable person, very attentive to the group's needs. Builds community and makes sure everyone feels included." },
    { cod: "ISTP", cat: "cat-exploradores", titulo: "The Virtuoso", desc: "A practical, observant experimenter with a talent for understanding how things work and solving technical problems hands-on." },
    { cod: "ISFP", cat: "cat-exploradores", titulo: "The Adventurer", desc: "A sensitive, flexible person guided by their own aesthetic judgment. Prefers to express ideas through action rather than words." },
    { cod: "ESTP", cat: "cat-exploradores", titulo: "The Entrepreneur", desc: "An energetic, highly perceptive person who acts quickly in the face of challenges and enjoys living in constant motion." },
    { cod: "ESFP", cat: "cat-exploradores", titulo: "The Entertainer", desc: "Spontaneous, warm, and enthusiastic. Spreads positive energy to the group and enjoys living fully in the here and now." }
];

// Standout traits per type, used as "badges" on the result card
const rasgosPorTipo = {
    INTJ: ["Analytical", "Strategic", "Independent", "Perfectionist", "Visionary"],
    INTP: ["Curious", "Innovative", "Analytical", "Objective", "Reflective"],
    ENTJ: ["Leader", "Efficient", "Strategic", "Charismatic", "Decisive"],
    ENTP: ["Resourceful", "Debater", "Curious", "Adaptable", "Bold"],
    INFJ: ["Idealistic", "Intuitive", "Committed", "Reserved", "Inspiring"],
    INFP: ["Empathetic", "Creative", "Idealistic", "Authentic", "Sensitive"],
    ENFJ: ["Charismatic", "Inspiring", "Empathetic", "Persuasive", "Altruistic"],
    ENFP: ["Enthusiastic", "Creative", "Sociable", "Spontaneous", "Optimistic"],
    ISTJ: ["Responsible", "Organized", "Meticulous", "Loyal", "Practical"],
    ISFJ: ["Loyal", "Warm", "Helpful", "Detail-oriented", "Protective"],
    ESTJ: ["Organized", "Direct", "Efficient", "Disciplined", "Practical"],
    ESFJ: ["Sociable", "Helpful", "Warm", "Organized", "Loyal"],
    ISTP: ["Practical", "Observant", "Independent", "Bold", "Resourceful"],
    ISFP: ["Sensitive", "Creative", "Flexible", "Curious", "Spontaneous"],
    ESTP: ["Energetic", "Bold", "Practical", "Persuasive", "Spontaneous"],
    ESFP: ["Spontaneous", "Sociable", "Enthusiastic", "Warm", "Fun-loving"]
};

const nombreGrupoPorCategoria = {
    "cat-analistas": "Analysts",
    "cat-diplomaticos": "Diplomats",
    "cat-centinelas": "Sentinels",
    "cat-exploradores": "Explorers"
};

// Dominant vocational vector suggested per type (used for the cross-validation check)
const vectorSugeridoPorTipo = {
    INTJ: "ING", INTP: "ING", ENTJ: "FIN", ENTP: "ART",
    INFJ: "ART", INFP: "ART", ENFJ: "ART", ENFP: "ART",
    ISTJ: "CON", ISFJ: "MED", ESTJ: "FIN", ESFJ: "MED",
    ISTP: "ING", ISFP: "ART", ESTP: "MIL", ESFP: "POL"
};

const nombresVector = {
    ING: "Engineering and Technology", MED: "Medicine and Health", MIL: "Military Tactics and Defense",
    FIN: "Finance and Administration", ART: "Arts, Humanities and Social Sciences",
    POL: "Police Protection and Civil Security", CON: "Accounting and Auditing"
};

// "Archetype" title for the vocational area, in the same style as the MBTI profiles
const tituloPorVector = {
    ING: "The Technical Builder",
    MED: "The Vocational Healer",
    MIL: "The Disciplined Strategist",
    FIN: "The Visionary Negotiator",
    ART: "The Expressive Creator",
    POL: "The Civic Guardian",
    CON: "The Meticulous Organizer"
};

// Holland (RIASEC) letters associated with each vocational vector
const letraRiasecPorVector = {
    ING: "R-I", MED: "S-I", MIL: "R-C", FIN: "E", ART: "A-S", POL: "R-S", CON: "C"
};

// RIASEC dimensions involved in each vector (used as badges / dimension chart)
const dimensionesRiasecPorVector = {
    ING: ["Realistic", "Investigative"],
    MED: ["Social", "Investigative"],
    MIL: ["Realistic", "Conventional"],
    FIN: ["Enterprising"],
    ART: ["Artistic", "Social"],
    POL: ["Realistic", "Social"],
    CON: ["Conventional"]
};

// Full name for each RIASEC single-letter dimension, used to build the dimension chart
const nombresCompletosRIASEC = {
    R: "Realistic", I: "Investigative", A: "Artistic",
    S: "Social", E: "Enterprising", C: "Conventional"
};

// General aptitudes associated with each vector, used in the results section
const aptitudesGeneralesPorVector = {
    ING: "logical-mathematical thinking, a knack for solving technical problems, and attention to detail",
    MED: "a vocation for service, empathy, and emotional stability for caring for others",
    MIL: "discipline, leadership under pressure, and commitment to service and defense",
    FIN: "strategic vision, quantitative thinking, and negotiation skills",
    ART: "creativity, social sensitivity, and ease of expression and communication",
    POL: "a sense of duty, composure under risk, and a vocation for community service",
    CON: "numerical precision, order, and rigor with regulations"
};

// Color assigned to each vocational vector — used to color-code the Top 5 ranking
// and the Holland (RIASEC) result card background.
const colorPorVector = {
    ING: "#2563eb", MED: "#0891b2", MIL: "#92400e",
    FIN: "#047857", ART: "#ea580c", POL: "#b91c1c", CON: "#7c3aed"
};

/* ==========================================================================
   4. GLOBAL APPLICATION STATE
   ========================================================================== */
const estado = {
    respuestas: {},        // { questionId: likertValue }  likertValue from -3 to 3
    seleccionMultiple: {}, // { questionId: ["ING","MED"] }
    paginaActual: 0        // global page index (0 to 19 -> 100 questions / 5 per page)
};

const TOTAL_PAGINAS = Math.ceil(bancoPreguntas.length / PREGUNTAS_POR_PAGINA);

// Flat career index (facultyIdx-careerIdx) used to open the detail modal
let indiceCarreraAbierta = null;

/* ==========================================================================
   5. NAVIGATION BETWEEN SECTIONS
   ========================================================================== */
function navegarASeccion(idSeccion) {
    document.querySelectorAll(".seccion-vista").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(idSeccion).classList.remove("hidden");

    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    const tabCorrespondiente = document.getElementById("tab-" + idSeccion);
    if (tabCorrespondiente) tabCorrespondiente.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });

    if (idSeccion === "catalogo" && document.getElementById("contenedor-facultades").children.length === 0) {
        renderizarCatalogo();
    }
    if (idSeccion === "personalidades" && document.getElementById("contenedor-mbti").children.length === 0) {
        renderizarMBTI();
    }
    if (idSeccion === "test" && document.getElementById("contenedor-preguntas").children.length === 0) {
        renderizarPaginaActual();
    }
}

/* ==========================================================================
   6. RENDERING: CAREER CATALOG + DETAIL MODAL
   ========================================================================== */
function renderizarCatalogo() {
    filtrarCarreras("");
}

function filtrarCarreras(textoBusqueda) {
    const contenedor = document.getElementById("contenedor-facultades");
    const contador = document.getElementById("buscador-contador");
    const termino = (textoBusqueda || "").trim().toLowerCase();

    let totalEncontradas = 0;
    let html = "";

    baseDatosFacultades.forEach((facultad, indiceFacultad) => {
        const carrerasCoincidentes = facultad.carreras
            .map((carrera, indiceCarrera) => ({ carrera, indiceCarrera }))
            .filter(({ carrera }) => {
                if (!termino) return true;
                const textoCompleto = (
                    carrera.nombre + " " + carrera.descripcion + " " +
                    facultad.nombre + " " + (carrera.aptitudes || []).join(" ")
                ).toLowerCase();
                return textoCompleto.includes(termino);
            });

        if (carrerasCoincidentes.length === 0) return;
        totalEncontradas += carrerasCoincidentes.length;

        html += `<div class="facultad-block">
            <div class="facultad-header" style="border-color:${facultad.color}; color:${facultad.color};">${facultad.nombre}</div>
            <p class="section-desc" style="margin-bottom:15px;">Entrance exam subjects: ${facultad.materiasExamen}</p>
            <div class="carreras-grid">`;
        carrerasCoincidentes.forEach(({ carrera, indiceCarrera }) => {
            html += `<div class="tarjeta-carrera-din" onclick="abrirModalCarrera(${indiceFacultad}, ${indiceCarrera})">
                <h4>${resaltarCoincidencia(carrera.nombre, termino)}</h4>
                <p>${carrera.descripcion}</p>
                <ul><li>Affinity vector: ${nombresVector[carrera.vec]}</li></ul>
                <span class="ver-mas">See full detail →</span>
            </div>`;
        });
        html += `</div></div>`;
    });

    if (termino && totalEncontradas === 0) {
        contenedor.innerHTML = `<div class="sin-resultados-busqueda">We couldn't find any careers matching "<strong>${textoBusqueda}</strong>". Try a different keyword.</div>`;
    } else {
        contenedor.innerHTML = html;
    }

    if (contador) {
        contador.textContent = termino
            ? `${totalEncontradas} career${totalEncontradas === 1 ? "" : "s"} found for "${textoBusqueda}"`
            : `${baseDatosFacultades.reduce((acc, f) => acc + f.carreras.length, 0)} careers available in the catalog`;
    }
}

function resaltarCoincidencia(texto, termino) {
    if (!termino) return texto;
    const indice = texto.toLowerCase().indexOf(termino);
    if (indice === -1) return texto;
    return texto.slice(0, indice) + `<mark class="resaltado">${texto.slice(indice, indice + termino.length)}</mark>` + texto.slice(indice + termino.length);
}

function abrirModalCarrera(indiceFacultad, indiceCarrera) {
    const facultad = baseDatosFacultades[indiceFacultad];
    const carrera = facultad.carreras[indiceCarrera];
    indiceCarreraAbierta = { indiceFacultad, indiceCarrera };

    document.getElementById("modal-carrera-facultad").textContent = facultad.nombre;
    document.getElementById("modal-carrera-titulo").textContent = carrera.nombre;
    document.getElementById("modal-carrera-descripcion").textContent = carrera.descripcion;

    const listaAptitudes = document.getElementById("modal-carrera-aptitudes");
    listaAptitudes.innerHTML = (carrera.aptitudes || [])
        .map(apt => `<li>${apt}</li>`).join("");

    document.getElementById("modal-carrera-materias").textContent = facultad.materiasExamen;
    document.getElementById("modal-carrera-vector").textContent =
        `${nombresVector[carrera.vec]} — shares affinity with careers that require ${aptitudesGeneralesPorVector[carrera.vec]}.`;

    document.getElementById("modal-carrera").style.display = "block";
}

function cerrarModalCarrera() {
    document.getElementById("modal-carrera").style.display = "none";
    indiceCarreraAbierta = null;
}

/* ==========================================================================
   7. RENDERING: 16 PERSONALITY TYPES + MODAL
   ========================================================================== */
function renderizarMBTI() {
    const contenedor = document.getElementById("contenedor-mbti");
    let html = "";
    perfilesMBTI.forEach(perfil => {
        html += `<div class="card-p ${perfil.cat}" onclick="abrirModalFlotante('${perfil.cod}')">
            <h4>${perfil.cod}</h4>
            <p>${perfil.titulo}</p>
        </div>`;
    });
    contenedor.innerHTML = html;
}

function abrirModalFlotante(codigo) {
    const perfil = perfilesMBTI.find(p => p.cod === codigo);
    if (!perfil) return;
    const vecSugerido = vectorSugeridoPorTipo[codigo];
    const carrerasAfines = baseDatosFacultades
        .flatMap(f => f.carreras)
        .filter(c => c.vec === vecSugerido)
        .slice(0, 5)
        .map(c => c.nombre)
        .join(", ");

    document.getElementById("modal-titulo").textContent = `${perfil.cod} — ${perfil.titulo}`;
    document.getElementById("modal-descripcion").textContent = perfil.desc;
    document.getElementById("modal-badges").innerHTML =
        (rasgosPorTipo[codigo] || []).map(r => `<span class="trait-badge" style="background:#eff6ff; border-color:#dbeafe; color:var(--primary);">${r}</span>`).join("");
    document.getElementById("modal-carreras").textContent = carrerasAfines || "See the complete career catalog.";
    document.getElementById("modal-personalidad").style.display = "block";
}

function cerrarModalFlotante() {
    document.getElementById("modal-personalidad").style.display = "none";
}

window.addEventListener("click", function (evento) {
    const modalPersonalidad = document.getElementById("modal-personalidad");
    const modalCarrera = document.getElementById("modal-carrera");
    if (evento.target === modalPersonalidad) cerrarModalFlotante();
    if (evento.target === modalCarrera) cerrarModalCarrera();
});

/* ==========================================================================
   8. RENDERING: TEST (Likert and Block 5)
   ========================================================================== */
function obtenerBloqueDePregunta(idPregunta) {
    return bloquesInfo.findIndex(b => idPregunta >= b.inicio && idPregunta <= b.fin);
}

function renderizarPaginaActual() {
    const inicio = estado.paginaActual * PREGUNTAS_POR_PAGINA;
    const preguntasPagina = bancoPreguntas.slice(inicio, inicio + PREGUNTAS_POR_PAGINA);
    const contenedor = document.getElementById("contenedor-preguntas");
    const esBloque5 = preguntasPagina[0].tipo === "multiple";

    document.getElementById("contador-b5").classList.toggle("hidden", !esBloque5);

    let html = "";
    preguntasPagina.forEach(pregunta => {
        if (pregunta.tipo === "likert") {
            html += construirPreguntaLikert(pregunta);
        } else {
            html += construirPreguntaMultiple(pregunta);
        }
    });
    contenedor.innerHTML = html;

    if (esBloque5) actualizarContadorB5();

    // Progress bar and header
    const numeroBloqueActual = obtenerBloqueDePregunta(preguntasPagina[0].id) + 1;
    document.getElementById("progreso-texto").textContent =
        `Block ${numeroBloqueActual} of 5 — Question ${preguntasPagina[0].id} to ${preguntasPagina[preguntasPagina.length - 1].id} of 100`;
    const porcentaje = Math.round(((estado.paginaActual + 1) / TOTAL_PAGINAS) * 100);
    document.getElementById("barra-progreso").style.width = porcentaje + "%";

    // Navigation buttons
    document.getElementById("btn-anterior").disabled = estado.paginaActual === 0;
    const esUltimaPagina = estado.paginaActual === TOTAL_PAGINAS - 1;
    document.getElementById("btn-siguiente").style.display = esUltimaPagina ? "none" : "inline-block";
    document.getElementById("btn-finalizar").style.display = esUltimaPagina ? "inline-block" : "none";
}

function construirPreguntaLikert(pregunta) {
    const grupo = "p" + pregunta.id;
    const valorActual = estado.respuestas[pregunta.id];
    const escalas = [
        { clase: "c-g3", valor: 3 }, { clase: "c-g2", valor: 2 }, { clase: "c-g1", valor: 1 },
        { clase: "c-n", valor: 0 },
        { clase: "c-p1", valor: -1 }, { clase: "c-p2", valor: -2 }, { clase: "c-p3", valor: -3 }
    ];
    let circulos = "";
    escalas.forEach(escala => {
        const marcado = valorActual === escala.valor ? "checked" : "";
        circulos += `<input type="radio" class="circle-option ${escala.clase}" name="${grupo}" ${marcado}
            onclick="registrarRespuestaLikert(${pregunta.id}, ${escala.valor})">`;
    });

    return `<div class="pregunta-item">
        <div class="question-text">${pregunta.texto}</div>
        <div class="likert-scale">
            <span class="likert-label acuerdo">Agree</span>
            <div class="circles-row">${circulos}</div>
            <span class="likert-label desacuerdo">Disagree</span>
        </div>
    </div>`;
}

function construirPreguntaMultiple(pregunta) {
    const seleccionadas = estado.seleccionMultiple[pregunta.id] || [];
    let opciones = "";
    pregunta.opciones.forEach((opcion, indice) => {
        const activa = seleccionadas.includes(opcion.vec) ? "selected" : "";
        opciones += `<button type="button" class="option-card-b5 ${activa}"
            onclick="alternarOpcionB5(${pregunta.id}, '${opcion.vec}', this)">${opcion.texto}</button>`;
    });
    return `<div class="pregunta-item" style="margin-bottom:30px;">
        <div class="question-text">${pregunta.texto}</div>
        <div class="multiple-options-container">${opciones}</div>
    </div>`;
}

function registrarRespuestaLikert(idPregunta, valor) {
    estado.respuestas[idPregunta] = valor;
}

function alternarOpcionB5(idPregunta, vector, elementoBoton) {
    if (!estado.seleccionMultiple[idPregunta]) estado.seleccionMultiple[idPregunta] = [];
    const seleccionadas = estado.seleccionMultiple[idPregunta];
    const indiceExistente = seleccionadas.indexOf(vector);

    if (indiceExistente >= 0) {
        seleccionadas.splice(indiceExistente, 1);
        elementoBoton.classList.remove("selected");
    } else {
        if (seleccionadas.length >= 3) {
            alert("You can select a maximum of 3 options per question.");
            return;
        }
        seleccionadas.push(vector);
        elementoBoton.classList.add("selected");
    }
    actualizarContadorB5();
}

function actualizarContadorB5() {
    const inicio = estado.paginaActual * PREGUNTAS_POR_PAGINA;
    const preguntasPagina = bancoPreguntas.slice(inicio, inicio + PREGUNTAS_POR_PAGINA);
    let totalSeleccionadas = 0;
    preguntasPagina.forEach(p => {
        totalSeleccionadas += (estado.seleccionMultiple[p.id] || []).length;
    });
    document.getElementById("contador-b5").textContent =
        `Options selected on this page: ${totalSeleccionadas} (minimum 2, maximum 3 per question)`;
}

/* ==========================================================================
   9. VALIDATION AND PAGE NAVIGATION
   ========================================================================== */
function paginaEsValida() {
    const inicio = estado.paginaActual * PREGUNTAS_POR_PAGINA;
    const preguntasPagina = bancoPreguntas.slice(inicio, inicio + PREGUNTAS_POR_PAGINA);

    for (const pregunta of preguntasPagina) {
        if (pregunta.tipo === "likert") {
            if (estado.respuestas[pregunta.id] === undefined) {
                alert("Please answer all the questions before continuing.");
                return false;
            }
        } else {
            const seleccionadas = estado.seleccionMultiple[pregunta.id] || [];
            if (seleccionadas.length < 2) {
                alert("Each scenario requires a minimum of 2 selected options.");
                return false;
            }
        }
    }
    return true;
}

function cambiarPaginaBloque(direccion) {
    if (direccion === 1 && !paginaEsValida()) return;

    const nuevaPagina = estado.paginaActual + direccion;
    if (nuevaPagina < 0 || nuevaPagina >= TOTAL_PAGINAS) return;

    estado.paginaActual = nuevaPagina;
    renderizarPaginaActual();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==========================================================================
   10. RESULTS CALCULATION AND CROSS-EVALUATION
   Both methods below are expressed on the SAME 0-100% compatibility scale:
     - compatibilidadMBTI    -> overall match % for the Myers-Briggs card
     - compatibilidadRIASEC  -> overall match % for the Holland RIASEC card
     - item.puntaje          -> individual match % for every career in Top 5
   All three use the same "curve" transform (45 + rawStrength * 0.55, capped
   at 100) so a barely-defined answer pattern lands near the middle of the
   scale and a strongly-defined one climbs close to 100%, keeping the results
   consistent and comparable across the whole results page.
   ========================================================================== */
function calcularEvaluacionCruzada() {
    if (!paginaEsValida()) return;

    // --- MBTI calculation (Blocks 1-4) ---
    const puntajes = { EI: 0, SN: 0, TF: 0, JP: 0 };
    const clavesPorBloque = ["EI", "SN", "TF", "JP"];

    bancoPreguntas.forEach(pregunta => {
        if (pregunta.tipo !== "likert") return;
        const indiceBloque = obtenerBloqueDePregunta(pregunta.id);
        const clave = clavesPorBloque[indiceBloque];
        const valor = estado.respuestas[pregunta.id] || 0;
        puntajes[clave] += valor;
    });

    const letra1 = puntajes.EI >= 0 ? "I" : "E";
    const letra2 = puntajes.SN >= 0 ? "S" : "N";
    const letra3 = puntajes.TF >= 0 ? "T" : "F";
    const letra4 = puntajes.JP >= 0 ? "J" : "P";
    const tipoResultante = letra1 + letra2 + letra3 + letra4;

    const perfil = perfilesMBTI.find(p => p.cod === tipoResultante) || perfilesMBTI[0];

    const maxPorDicotomia = 20 * 3; // 20 questions x max value 3
    const intensidad = {
        EI: Math.round((Math.abs(puntajes.EI) / maxPorDicotomia) * 100),
        SN: Math.round((Math.abs(puntajes.SN) / maxPorDicotomia) * 100),
        TF: Math.round((Math.abs(puntajes.TF) / maxPorDicotomia) * 100),
        JP: Math.round((Math.abs(puntajes.JP) / maxPorDicotomia) * 100)
    };
    // Overall MBTI "match" score, 0-100%.
    const fuerzaPromedio = (intensidad.EI + intensidad.SN + intensidad.TF + intensidad.JP) / 4; // 0-100
    const promedioEscalaBarras = 50 + fuerzaPromedio / 2; // 50-100, same scale as the trait bars
    const compatibilidadMBTI = Math.min(100, Math.round(45 + promedioEscalaBarras * 0.55));

    // --- Vocational calculation (Block 5 — Holland RIASEC) ---
    const conteoVectores = { ING: 0, MED: 0, MIL: 0, FIN: 0, ART: 0, POL: 0, CON: 0 };
    let totalSelecciones = 0;
    Object.values(estado.seleccionMultiple).forEach(seleccion => {
        seleccion.forEach(vec => { conteoVectores[vec]++; totalSelecciones++; });
    });

    let vectorGanador = "ING", maxConteo = -1;
    Object.keys(conteoVectores).forEach(vec => {
        if (conteoVectores[vec] > maxConteo) { maxConteo = conteoVectores[vec]; vectorGanador = vec; }
    });

    // Overall RIASEC "match" score, 0-100%, using the exact same curve as the MBTI card
    // above, so both methods are shown on a directly comparable scale.
    const rawPctRIASEC = totalSelecciones > 0 ? (maxConteo / totalSelecciones) * 100 : 0;
    const compatibilidadRIASEC = Math.min(100, Math.round(45 + rawPctRIASEC * 0.55));
    const dimensionesRIASEC = calcularDimensionesRIASEC(conteoVectores, totalSelecciones);

    // --- Paint the personality profile card (MBTI) ---
    const tarjetaMBTI = document.getElementById("res-mbti-card");
    tarjetaMBTI.classList.remove("cat-analistas", "cat-diplomaticos", "cat-centinelas", "cat-exploradores");
    tarjetaMBTI.classList.add(perfil.cat);

    document.getElementById("res-mbti-categoria").textContent = nombreGrupoPorCategoria[perfil.cat] || "";
    document.getElementById("res-mbti-intensidad").textContent = compatibilidadMBTI + "%";
    document.getElementById("res-mbti-tag").textContent = tipoResultante;
    document.getElementById("res-mbti-titulo").textContent = perfil.titulo;
    document.getElementById("res-mbti-desc").textContent = perfil.desc;
    document.getElementById("res-mbti-traits").innerHTML = construirBarrasDicotomias(puntajes, maxPorDicotomia);

    // --- Paint the vocational profile card (Holland RIASEC) ---
    const tarjetaRIASEC = document.getElementById("res-riasec-card");
    tarjetaRIASEC.style.background = `linear-gradient(135deg, #0b1626 0%, ${colorPorVector[vectorGanador]} 150%)`;
    document.getElementById("res-riasec-categoria").textContent = "Holland (RIASEC) Model";
    document.getElementById("res-riasec-intensidad").textContent = compatibilidadRIASEC + "%";
    document.getElementById("res-riasec-tag").textContent = letraRiasecPorVector[vectorGanador];
    document.getElementById("res-riasec-titulo").textContent = tituloPorVector[vectorGanador];
    document.getElementById("res-riasec-desc").textContent =
        `Your practical answers show the strongest orientation toward ${nombresVector[vectorGanador]}. This area is linked to ${aptitudesGeneralesPorVector[vectorGanador]}.`;
    document.getElementById("res-riasec-traits").innerHTML = construirBarrasRIASEC(dimensionesRIASEC);

    // --- TOP 5 most compatible careers (cross-evaluation Holland + MBTI) ---
    renderizarTop5Carreras(conteoVectores, totalSelecciones, vectorSugeridoPorTipo[tipoResultante]);

    // --- Cross-validation (alert if the MBTI type doesn't match the chosen vector) ---
    const alertaDiv = document.getElementById("alerta-cruce");
    const vectorEsperado = vectorSugeridoPorTipo[tipoResultante];
    if (vectorEsperado && vectorEsperado !== vectorGanador) {
        alertaDiv.classList.remove("hidden");
        alertaDiv.textContent = `Cross-validation note: your ${tipoResultante} personality profile (${compatibilidadMBTI}% match) is usually associated with the ${nombresVector[vectorEsperado]} area, however your practical Holland-model answers (${compatibilidadRIASEC}% match) point more strongly toward ${nombresVector[vectorGanador]}. We recommend exploring both areas in the catalog before deciding.`;
    } else {
        alertaDiv.classList.add("hidden");
    }

    // Reveal the results content and hide the empty state
    document.getElementById("resultados-vacio").classList.add("hidden");
    document.getElementById("resultados-contenido").classList.remove("hidden");

    navegarASeccion("resultados");
}

// Builds the 4 dichotomy bars shown on the Myers-Briggs card, in the style of:
// [pole A]   [Winning pole XX%]   [pole B]
function construirBarrasDicotomias(puntajes, maxPorDicotomia) {
    const ejes = [
        { clave: "EI", poloIzq: "Introversion", poloDer: "Extraversion" },
        { clave: "SN", poloIzq: "Sensing", poloDer: "Intuition" },
        { clave: "TF", poloIzq: "Thinking", poloDer: "Feeling" },
        { clave: "JP", poloIzq: "Judging", poloDer: "Perceiving" }
    ];

    return ejes.map(eje => {
        const puntaje = puntajes[eje.clave];
        const esIzquierda = puntaje >= 0;
        const pct = Math.min(100, 50 + Math.round((Math.abs(puntaje) / maxPorDicotomia) * 50));
        const poloDominante = esIzquierda ? eje.poloIzq : eje.poloDer;
        const estiloFill = esIzquierda
            ? `width:${pct}%; left:0;`
            : `width:${pct}%; right:0;`;

        return `<div class="trait-row">
            <div class="trait-labels">
                <span class="trait-pole-muted">${eje.poloIzq}</span>
                <span class="trait-pole-dominant">${poloDominante} ${pct}%</span>
                <span class="trait-pole-muted">${eje.poloDer}</span>
            </div>
            <div class="trait-track"><div class="trait-fill" style="${estiloFill}"></div></div>
        </div>`;
    }).join("");
}

// Calculates, for each of the 6 Holland (RIASEC) dimensions (Realistic,
// Investigative, Artistic, Social, Enterprising, Conventional), what
// percentage of your Block 5 selections point toward that dimension.
// Every vocational vector maps to one or two RIASEC letters (see
// dimensionesRiasecPorVector), so a selection is added to every letter
// it represents.
function calcularDimensionesRIASEC(conteoVectores, totalSelecciones) {
    const letras = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
    Object.keys(conteoVectores).forEach(vec => {
        const dimensiones = dimensionesRiasecPorVector[vec] || [];
        const cuenta = conteoVectores[vec];
        dimensiones.forEach(nombreDim => {
            const letra = nombreDim.charAt(0);
            letras[letra] += cuenta;
        });
    });

    const resultado = {};
    Object.keys(letras).forEach(letra => {
        resultado[letra] = totalSelecciones > 0
            ? Math.min(100, Math.round((letras[letra] / totalSelecciones) * 100))
            : 0;
    });
    return resultado;
}

// Builds the 6 dimension bars shown on the Holland (RIASEC) card, following
// the standard R-I-A-S-E-C order.
function construirBarrasRIASEC(dimensiones) {
    const orden = ["R", "I", "A", "S", "E", "C"];
    return orden.map(letra => {
        const pct = dimensiones[letra] || 0;
        return `<div class="riasec-dim-row">
            <div class="riasec-dim-label">
                <span>${nombresCompletosRIASEC[letra]}</span>
                <span class="riasec-dim-pct">${pct}%</span>
            </div>
            <div class="riasec-dim-track"><div class="riasec-dim-fill" style="width:${pct}%;"></div></div>
        </div>`;
    }).join("");
}

// Calculates, for every career in the catalog, a compatibility score based on:
// 1) the % that its vocational vector obtained in your Block 5 answers (Holland RIASEC)
// 2) a small boost if that vector matches the one suggested by your Myers-Briggs profile
// (cross-validation). With that, it builds the Top 5 most compatible careers, each with
// its own individual 0-100% compatibility percentage.
function renderizarTop5Carreras(conteoVectores, totalSelecciones, vectorSugeridoMBTI) {
    const contenedorTop5 = document.getElementById("top5-lista");
    const badgeTop5 = document.getElementById("top5-badge");
    if (!contenedorTop5 || totalSelecciones === 0) return;

    const listaCompleta = [];
    baseDatosFacultades.forEach((facultad, indiceFacultad) => {
        facultad.carreras.forEach((carrera, indiceCarrera) => {
            const rawPct = (conteoVectores[carrera.vec] / totalSelecciones) * 100; // 0-100
            // Same curve used for the two method cards above: keeps the ranking
            // order intact while spreading the results across the full 0-100% scale.
            let puntaje = 45 + rawPct * 0.55;
            if (carrera.vec === vectorSugeridoMBTI) puntaje += 5; // cross-validation boost
            puntaje = Math.min(100, Math.round(puntaje));
            listaCompleta.push({
                nombre: carrera.nombre,
                facultad: facultad.nombre,
                vec: carrera.vec,
                puntaje,
                indiceFacultad,
                indiceCarrera
            });
        });
    });

    listaCompleta.sort((a, b) => b.puntaje - a.puntaje);
    const top5 = listaCompleta.slice(0, 5);

    if (badgeTop5) badgeTop5.textContent = `🏆 ${listaCompleta.length} careers analyzed`;

    contenedorTop5.innerHTML = top5.map((item, i) => `
        <div class="top5-item" style="--vector-color:${colorPorVector[item.vec]};" onclick="abrirModalCarrera(${item.indiceFacultad}, ${item.indiceCarrera})">
            <div class="top5-rank">${i + 1}</div>
            <div class="top5-info">
                <div class="top5-nombre">${item.nombre}</div>
                <div class="top5-facultad">${item.facultad}</div>
                <div class="top5-barra"><div class="top5-barra-fill" style="width:${item.puntaje}%;"></div></div>
            </div>
            <div class="top5-porcentaje">${item.puntaje}%</div>
        </div>
    `).join("");
}

/* ==========================================================================
   11. RESET THE TEST
   ========================================================================== */
function reiniciarCuestionarioCompleto() {
    estado.respuestas = {};
    estado.seleccionMultiple = {};
    estado.paginaActual = 0;
    document.getElementById("alerta-cruce").classList.add("hidden");
    document.getElementById("resultados-contenido").classList.add("hidden");
    document.getElementById("resultados-vacio").classList.remove("hidden");
    navegarASeccion("test");
    renderizarPaginaActual();
}