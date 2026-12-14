/**
 * TriviaPulse Question Bank
 * 90 curated questions across 6 categories (15 per category: 5 easy, 5 medium, 5 hard).
 */
window.QuizData = (() => {
  const CATEGORIES = [
    {
      id: 'all',
      name: 'All Categories',
      shortName: 'Mixed',
      description: 'A high-energy mix pulled from every subject in the vault.',
      accent: '#4f46e5',
      icon: 'sparkles',
    },
    {
      id: 'science',
      name: 'Science & Nature',
      shortName: 'Science',
      description: 'Physics, biology, chemistry, astronomy, and Earth science.',
      accent: '#059669',
      icon: 'atom',
    },
    {
      id: 'tech',
      name: 'Technology',
      shortName: 'Tech',
      description: 'Computing, the web, algorithms, hardware, and AI.',
      accent: '#2563eb',
      icon: 'cpu',
    },
    {
      id: 'history',
      name: 'World History',
      shortName: 'History',
      description: 'Ancient empires, revolutions, treaties, and historical icons.',
      accent: '#d97706',
      icon: 'landmark',
    },
    {
      id: 'geography',
      name: 'Geography',
      shortName: 'Geography',
      description: 'World capitals, oceans, borders, peaks, and landforms.',
      accent: '#e11d48',
      icon: 'globe',
    },
    {
      id: 'culture',
      name: 'Pop Culture & Arts',
      shortName: 'Culture',
      description: 'Cinema, literature, music, fine art, and mythology.',
      accent: '#9333ea',
      icon: 'film',
    },
    {
      id: 'sports',
      name: 'Sports & Games',
      shortName: 'Sports',
      description: 'Olympics, football, basketball, chess, and iconic records.',
      accent: '#0891b2',
      icon: 'trophy',
    },
  ];

  const QUESTIONS = [
    // ======================== SCIENCE (15) ========================
    {
      id: 'sci-1',
      category: 'science',
      difficulty: 'easy',
      question: 'Which planet in our solar system is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
      correctIndex: 1,
      explanation: 'Mars appears reddish because iron oxide (rust) is abundant across its dusty surface.',
    },
    {
      id: 'sci-2',
      category: 'science',
      difficulty: 'easy',
      question: 'What is the chemical symbol for gold?',
      options: ['Gd', 'Go', 'Ag', 'Au'],
      correctIndex: 3,
      explanation: 'Au comes from the Latin word "aurum," meaning gold, while Ag stands for silver ("argentum").',
    },
    {
      id: 'sci-3',
      category: 'science',
      difficulty: 'easy',
      question: 'Which gas do plants primarily absorb from the atmosphere during photosynthesis?',
      options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
      correctIndex: 2,
      explanation: 'Plants take in carbon dioxide and water, using sunlight to convert them into glucose and oxygen.',
    },
    {
      id: 'sci-4',
      category: 'science',
      difficulty: 'easy',
      question: 'How many bones are in the typical adult human body?',
      options: ['186', '206', '226', '256'],
      correctIndex: 1,
      explanation: 'Babies are born with around 270 bones, many of which fuse during growth to leave 206 in adulthood.',
    },
    {
      id: 'sci-5',
      category: 'science',
      difficulty: 'easy',
      question: 'What force keeps planets in orbit around the Sun?',
      options: ['Magnetism', 'Friction', 'Gravity', 'Nuclear force'],
      correctIndex: 2,
      explanation: 'The gravitational attraction between the Sun and each planet continuously pulls planets into orbital paths.',
    },
    {
      id: 'sci-6',
      category: 'science',
      difficulty: 'medium',
      question: 'Which part of a eukaryotic cell is primarily responsible for producing ATP energy?',
      options: ['Golgi apparatus', 'Ribosome', 'Mitochondrion', 'Lysosome'],
      correctIndex: 2,
      explanation: 'Mitochondria perform cellular respiration to generate most of the cell\'s adenosine triphosphate (ATP).',
    },
    {
      id: 'sci-7',
      category: 'science',
      difficulty: 'medium',
      question: 'At standard atmospheric pressure, at what temperature are Celsius and Fahrenheit equal?',
      options: ['0°', '-32°', '-40°', '-273°'],
      correctIndex: 2,
      explanation: 'Using F = (9/5)C + 32, setting F = C solves to -40°C = -40°F.',
    },
    {
      id: 'sci-8',
      category: 'science',
      difficulty: 'medium',
      question: 'What is the hardest naturally occurring mineral on the Mohs hardness scale?',
      options: ['Quartz', 'Corundum', 'Topaz', 'Diamond'],
      correctIndex: 3,
      explanation: 'Diamond sits at 10 on the Mohs scale due to its rigid three-dimensional covalent carbon lattice.',
    },
    {
      id: 'sci-9',
      category: 'science',
      difficulty: 'medium',
      question: 'Which blood type is commonly known as the universal red blood cell donor?',
      options: ['AB positive', 'O negative', 'O positive', 'A negative'],
      correctIndex: 1,
      explanation: 'O negative red blood cells lack A, B, and Rh antigens, minimizing the risk of an immune reaction.',
    },
    {
      id: 'sci-10',
      category: 'science',
      difficulty: 'medium',
      question: 'Approximately how long does it take sunlight to travel from the Sun to Earth?',
      options: ['8 seconds', '8 minutes', '45 minutes', '8 hours'],
      correctIndex: 1,
      explanation: 'Light travels at ~300,000 km/s across Earth\'s ~150 million km average distance in about 8 minutes 20 seconds.',
    },
    {
      id: 'sci-11',
      category: 'science',
      difficulty: 'hard',
      question: 'Which subatomic particle mediates the electromagnetic force?',
      options: ['Gluon', 'Photon', 'W boson', 'Higgs boson'],
      correctIndex: 1,
      explanation: 'Photons are massless gauge bosons that carry electromagnetic interactions between charged particles.',
    },
    {
      id: 'sci-12',
      category: 'science',
      difficulty: 'hard',
      question: 'Which moon of Saturn is famous for its dense nitrogen atmosphere and liquid methane lakes?',
      options: ['Enceladus', 'Europa', 'Titan', 'Ganymede'],
      correctIndex: 2,
      explanation: 'Titan is the only known moon with a thick atmosphere and stable surface bodies of liquid hydrocarbons.',
    },
    {
      id: 'sci-13',
      category: 'science',
      difficulty: 'hard',
      question: 'What is the SI unit of electrical capacitance?',
      options: ['Henry', 'Farad', 'Weber', 'Siemens'],
      correctIndex: 1,
      explanation: 'Named after Michael Faraday, one farad equals one coulomb of charge stored per volt.',
    },
    {
      id: 'sci-14',
      category: 'science',
      difficulty: 'hard',
      question: 'Which enzyme synthesizes RNA from a DNA template during transcription?',
      options: ['DNA ligase', 'Helicase', 'RNA polymerase', 'Reverse transcriptase'],
      correctIndex: 2,
      explanation: 'RNA polymerase unwinds DNA locally and links ribonucleotides into a complementary RNA strand.',
    },
    {
      id: 'sci-15',
      category: 'science',
      difficulty: 'hard',
      question: 'What is the approximate escape velocity from Earth\'s surface?',
      options: ['7.9 km/s', '11.2 km/s', '16.7 km/s', '29.8 km/s'],
      correctIndex: 1,
      explanation: 'Ignoring air resistance, an object needs about 11.2 km/s (~40,270 km/h) to escape Earth\'s gravity well.',
    },

    // ======================== TECHNOLOGY (15) ========================
    {
      id: 'tech-1',
      category: 'tech',
      difficulty: 'easy',
      question: 'What does "HTTP" stand for in web addresses?',
      options: [
        'HyperText Transfer Protocol',
        'High-Tech Transmission Path',
        'Hyperlink Text Tracking Program',
        'Host Terminal Transfer Process',
      ],
      correctIndex: 0,
      explanation: 'HTTP (HyperText Transfer Protocol) is the foundational protocol used to transfer web pages and data.',
    },
    {
      id: 'tech-2',
      category: 'tech',
      difficulty: 'easy',
      question: 'Which company originally developed the Android operating system before Google acquired it in 2005?',
      options: ['Nokia', 'Android Inc.', 'Palm', 'Sun Microsystems'],
      correctIndex: 1,
      explanation: 'Android Inc. was founded in Palo Alto in 2003 by Andy Rubin, Rich Miner, Nick Sears, and Chris White.',
    },
    {
      id: 'tech-3',
      category: 'tech',
      difficulty: 'easy',
      question: 'In computing, how many bits make up a single byte?',
      options: ['4', '8', '16', '32'],
      correctIndex: 1,
      explanation: 'A standard byte consists of 8 bits, capable of representing 256 distinct values (0 to 255).',
    },
    {
      id: 'tech-4',
      category: 'tech',
      difficulty: 'easy',
      question: 'Which markup language structures the content of web pages?',
      options: ['CSS', 'SQL', 'HTML', 'YAML'],
      correctIndex: 2,
      explanation: 'HTML (HyperText Markup Language) defines semantic elements like headings, paragraphs, links, and forms.',
    },
    {
      id: 'tech-5',
      category: 'tech',
      difficulty: 'easy',
      question: 'What does "CPU" stand for?',
      options: [
        'Central Processing Unit',
        'Core Program Utility',
        'Computer Power Unit',
        'Central Peripheral Usage',
      ],
      correctIndex: 0,
      explanation: 'The Central Processing Unit executes program instructions by performing arithmetic, logic, and control operations.',
    },
    {
      id: 'tech-6',
      category: 'tech',
      difficulty: 'medium',
      question: 'Who is credited with inventing the World Wide Web in 1989 while working at CERN?',
      options: ['Vint Cerf', 'Tim Berners-Lee', 'Alan Turing', 'Linus Torvalds'],
      correctIndex: 1,
      explanation: 'Sir Tim Berners-Lee created HTML, HTTP, the first web browser, and the first web server at CERN.',
    },
    {
      id: 'tech-7',
      category: 'tech',
      difficulty: 'medium',
      question: 'Which HTTP status code indicates that a requested resource was not found on the server?',
      options: ['301', '401', '404', '503'],
      correctIndex: 2,
      explanation: '404 Not Found means the server could not locate the resource at the requested URI.',
    },
    {
      id: 'tech-8',
      category: 'tech',
      difficulty: 'medium',
      question: 'What data structure operates on a Last-In, First-Out (LIFO) principle?',
      options: ['Queue', 'Stack', 'Linked list', 'Hash map'],
      correctIndex: 1,
      explanation: 'In a stack, elements are pushed onto and popped from the same end—just like a stack of plates.',
    },
    {
      id: 'tech-9',
      category: 'tech',
      difficulty: 'medium',
      question: 'Which programming language was created by Guido van Rossum and first released in 1991?',
      options: ['Ruby', 'Java', 'Python', 'Perl'],
      correctIndex: 2,
      explanation: 'Guido van Rossum named Python after the British comedy troupe Monty Python, prioritizing code readability.',
    },
    {
      id: 'tech-10',
      category: 'tech',
      difficulty: 'medium',
      question: 'What does "DNS" do on the internet?',
      options: [
        'Encrypts browser passwords',
        'Translates domain names into IP addresses',
        'Compresses video streams',
        'Assigns MAC addresses to hardware',
      ],
      correctIndex: 1,
      explanation: 'The Domain Name System acts as the internet\'s phonebook, resolving human-friendly hostnames to IP addresses.',
    },
    {
      id: 'tech-11',
      category: 'tech',
      difficulty: 'hard',
      question: 'What is the worst-case time complexity of binary search on a sorted array of n elements?',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      correctIndex: 1,
      explanation: 'Binary search halves the remaining search interval on every comparison, yielding O(log n) steps.',
    },
    {
      id: 'tech-12',
      category: 'tech',
      difficulty: 'hard',
      question: 'Which 2017 paper introduced the Transformer architecture that underpins modern LLMs?',
      options: [
        'Deep Residual Learning',
        'Attention Is All You Need',
        'Generative Adversarial Nets',
        'Mastering the Game of Go',
      ],
      correctIndex: 1,
      explanation: 'Published by Vaswani et al. at Google, "Attention Is All You Need" replaced recurrence with self-attention.',
    },
    {
      id: 'tech-13',
      category: 'tech',
      difficulty: 'hard',
      question: 'In public-key cryptography, which mathematical problem underlies the security of RSA?',
      options: [
        'Graph isomorphism',
        'Integer factorization of large semiprimes',
        'Travelling salesman optimization',
        'Boolean satisfiability (3-SAT)',
      ],
      correctIndex: 1,
      explanation: 'RSA relies on the practical difficulty of factoring the product of two very large prime numbers.',
    },
    {
      id: 'tech-14',
      category: 'tech',
      difficulty: 'hard',
      question: 'Which OSI model layer is responsible for routing packets across different networks using IP?',
      options: ['Data Link Layer (Layer 2)', 'Network Layer (Layer 3)', 'Transport Layer (Layer 4)', 'Session Layer (Layer 5)'],
      correctIndex: 1,
      explanation: 'Layer 3 (Network Layer) handles logical addressing and packet routing across interconnected networks.',
    },
    {
      id: 'tech-15',
      category: 'tech',
      difficulty: 'hard',
      question: 'In distributed systems, what three properties are named in the CAP theorem?',
      options: [
        'Concurrency, Availability, Persistence',
        'Consistency, Availability, Partition tolerance',
        'Caching, Atomicity, Performance',
        'Consensus, Authentication, Portability',
      ],
      correctIndex: 1,
      explanation: 'The CAP theorem states that during a network partition, a distributed store must trade off Consistency or Availability.',
    },

    // ======================== HISTORY (15) ========================
    {
      id: 'his-1',
      category: 'history',
      difficulty: 'easy',
      question: 'In which year did humans first land on the Moon during the Apollo 11 mission?',
      options: ['1965', '1969', '1971', '1973'],
      correctIndex: 1,
      explanation: 'Neil Armstrong and Buzz Aldrin landed on the Moon on July 20, 1969, while Michael Collins orbited above.',
    },
    {
      id: 'his-2',
      category: 'history',
      difficulty: 'easy',
      question: 'Which ancient civilization built the citadel of Machu Picchu in the Andes?',
      options: ['Maya', 'Aztec', 'Inca', 'Olmec'],
      correctIndex: 2,
      explanation: 'Machu Picchu was constructed in the 15th century by the Inca Empire under emperor Pachacuti.',
    },
    {
      id: 'his-3',
      category: 'history',
      difficulty: 'easy',
      question: 'Who painted the ceiling of the Sistine Chapel in Vatican City?',
      options: ['Leonardo da Vinci', 'Raphael', 'Michelangelo', 'Donatello'],
      correctIndex: 2,
      explanation: 'Michelangelo painted the iconic Sistine Chapel frescoes between 1508 and 1512.',
    },
    {
      id: 'his-4',
      category: 'history',
      difficulty: 'easy',
      question: 'The Great Wall was primarily built to protect which empire\'s northern frontier?',
      options: ['Persian Empire', 'Chinese dynasties', 'Roman Empire', 'Ottoman Empire'],
      correctIndex: 1,
      explanation: 'Multiple Chinese dynasties—most famously the Qin and Ming—fortified and connected walls across northern China.',
    },
    {
      id: 'his-5',
      category: 'history',
      difficulty: 'easy',
      question: 'Which ship sank on its maiden voyage in April 1912 after striking an iceberg?',
      options: ['RMS Lusitania', 'RMS Titanic', 'HMHS Britannic', 'SS Andrea Doria'],
      correctIndex: 1,
      explanation: 'RMS Titanic sank in the North Atlantic on April 15, 1912, en route from Southampton to New York City.',
    },
    {
      id: 'his-6',
      category: 'history',
      difficulty: 'medium',
      question: 'In what year did the Berlin Wall fall, symbolizing the end of the Cold War division of Germany?',
      options: ['1985', '1987', '1989', '1991'],
      correctIndex: 2,
      explanation: 'On November 9, 1989, East German authorities opened the border crossings, and crowds dismantled the wall.',
    },
    {
      id: 'his-7',
      category: 'history',
      difficulty: 'medium',
      question: 'Which document, sealed by King John of England in 1215, established that the monarch was subject to the law?',
      options: ['Treaty of Westphalia', 'Magna Carta', 'Domesday Book', 'Edict of Nantes'],
      correctIndex: 1,
      explanation: 'Magna Carta ("Great Charter") was sealed at Runnymede in 1215 and became a cornerstone of constitutional law.',
    },
    {
      id: 'his-8',
      category: 'history',
      difficulty: 'medium',
      question: 'Which invention by Johannes Gutenberg around 1440 revolutionized the spread of knowledge in Europe?',
      options: ['Telescope', 'Movable-type printing press', 'Steam engine', 'Magnetic compass'],
      correctIndex: 1,
      explanation: 'Gutenberg\'s mechanical movable-type press dramatically lowered book costs and accelerated the Renaissance.',
    },
    {
      id: 'his-9',
      category: 'history',
      difficulty: 'medium',
      question: 'Who was the first woman to win a Nobel Prize, and the first person to win in two different sciences?',
      options: ['Rosalind Franklin', 'Ada Lovelace', 'Marie Curie', 'Lise Meitner'],
      correctIndex: 2,
      explanation: 'Marie Curie won the Nobel Prize in Physics in 1903 and the Nobel Prize in Chemistry in 1911.',
    },
    {
      id: 'his-10',
      category: 'history',
      difficulty: 'medium',
      question: 'The ancient city of Carthage, rival to Rome in the Punic Wars, was located in what modern-day country?',
      options: ['Greece', 'Egypt', 'Tunisia', 'Morocco'],
      correctIndex: 2,
      explanation: 'Founded by Phoenician settlers, Carthage stood near modern Tunis on the Mediterranean coast.',
    },
    {
      id: 'his-11',
      category: 'history',
      difficulty: 'hard',
      question: 'Which 1648 series of treaties ended the Thirty Years\' War and shaped modern state sovereignty?',
      options: ['Congress of Vienna', 'Peace of Westphalia', 'Treaty of Utrecht', 'Treaty of Tordesillas'],
      correctIndex: 1,
      explanation: 'The Peace of Westphalia (signed in Münster and Osnabrück) recognized territorial sovereignty in Europe.',
    },
    {
      id: 'his-12',
      category: 'history',
      difficulty: 'hard',
      question: 'Who was the 14th-century ruler of the Mali Empire renowned for his legendary wealth and pilgrimage to Mecca?',
      options: ['Sundiata Keita', 'Mansa Musa', 'Askia Muhammad', 'Shaka Zulu'],
      correctIndex: 1,
      explanation: 'Mansa Musa\'s 1324 hajj distributed so much gold in Cairo that it depressed gold prices for years.',
    },
    {
      id: 'his-13',
      category: 'history',
      difficulty: 'hard',
      question: 'Which Mesoamerican script was deciphered in the late 20th century as a logo-syllabic writing system?',
      options: ['Linear A', 'Maya hieroglyphs', 'Indus script', 'Rongorongo'],
      correctIndex: 1,
      explanation: 'Breakthroughs by Yuri Knorozov and later epigraphers proved Maya glyphs combine logograms and phonetic syllables.',
    },
    {
      id: 'his-14',
      category: 'history',
      difficulty: 'hard',
      question: 'In 1868, the Meiji Restoration ended shogunate rule in Japan and restored imperial authority under which emperor?',
      options: ['Emperor Hirohito', 'Emperor Mutsuhito', 'Emperor Taisho', 'Emperor Akihito'],
      correctIndex: 1,
      explanation: 'Emperor Mutsuhito (posthumously Emperor Meiji) presided over Japan\'s rapid modernization and industrialization.',
    },
    {
      id: 'his-15',
      category: 'history',
      difficulty: 'hard',
      question: 'Which Byzantine emperor commissioned the construction of the Hagia Sophia and the Corpus Juris Civilis?',
      options: ['Constantine I', 'Justinian I', 'Heraclius', 'Basil II'],
      correctIndex: 1,
      explanation: 'Justinian I (r. 527–565) oversaw the rebuilding of Hagia Sophia in Constantinople and the codification of Roman law.',
    },

    // ======================== GEOGRAPHY (15) ========================
    {
      id: 'geo-1',
      category: 'geography',
      difficulty: 'easy',
      question: 'What is the largest ocean on Earth by surface area?',
      options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
      correctIndex: 2,
      explanation: 'The Pacific Ocean covers about 165 million square kilometers—nearly a third of Earth\'s surface.',
    },
    {
      id: 'geo-2',
      category: 'geography',
      difficulty: 'easy',
      question: 'What is the capital city of Japan?',
      options: ['Kyoto', 'Osaka', 'Tokyo', 'Yokohama'],
      correctIndex: 2,
      explanation: 'Tokyo became Japan\'s imperial capital in 1868 when Edo was renamed Tokyo ("Eastern Capital").',
    },
    {
      id: 'geo-3',
      category: 'geography',
      difficulty: 'easy',
      question: 'Which desert is the largest hot desert in the world?',
      options: ['Gobi', 'Kalahari', 'Sahara', 'Arabian'],
      correctIndex: 2,
      explanation: 'The Sahara spans roughly 9.2 million square kilometers across North Africa (only polar deserts are larger).',
    },
    {
      id: 'geo-4',
      category: 'geography',
      difficulty: 'easy',
      question: 'On which continent would you find the Amazon Rainforest?',
      options: ['Africa', 'Asia', 'South America', 'Australia'],
      correctIndex: 2,
      explanation: 'The Amazon spans nine South American nations, with roughly 60% lying inside Brazil.',
    },
    {
      id: 'geo-5',
      category: 'geography',
      difficulty: 'easy',
      question: 'Mount Everest lies on the border between Nepal and which other country?',
      options: ['India', 'China', 'Bhutan', 'Pakistan'],
      correctIndex: 1,
      explanation: 'Everest straddles the border between Nepal and the Tibet Autonomous Region of China.',
    },
    {
      id: 'geo-6',
      category: 'geography',
      difficulty: 'medium',
      question: 'What is the capital city of Australia?',
      options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
      correctIndex: 2,
      explanation: 'Canberra was purpose-built in 1913 as a compromise between rivals Sydney and Melbourne.',
    },
    {
      id: 'geo-7',
      category: 'geography',
      difficulty: 'medium',
      question: 'Which narrow waterway separates Europe (Spain) from Africa (Morocco)?',
      options: ['Strait of Hormuz', 'Bosphorus Strait', 'Strait of Gibraltar', 'Strait of Malacca'],
      correctIndex: 2,
      explanation: 'At its narrowest point, the Strait of Gibraltar is only about 14 kilometers (8.7 miles) wide.',
    },
    {
      id: 'geo-8',
      category: 'geography',
      difficulty: 'medium',
      question: 'Which river flows through the highest number of countries (10) in Europe?',
      options: ['Rhine', 'Danube', 'Volga', 'Elbe'],
      correctIndex: 1,
      explanation: 'The Danube originates in Germany and flows through or borders 10 countries before reaching the Black Sea.',
    },
    {
      id: 'geo-9',
      category: 'geography',
      difficulty: 'medium',
      question: 'Which country has the longest coastline in the world?',
      options: ['Russia', 'Indonesia', 'Canada', 'Australia'],
      correctIndex: 2,
      explanation: 'Thanks to its vast Arctic archipelago and fjords, Canada\'s coastline exceeds 202,000 kilometers.',
    },
    {
      id: 'geo-10',
      category: 'geography',
      difficulty: 'medium',
      question: 'Lake Baikal, the world\'s deepest freshwater lake, is located in which country?',
      options: ['Kazakhstan', 'Mongolia', 'Russia', 'Canada'],
      correctIndex: 2,
      explanation: 'Located in southern Siberia, Russia, Lake Baikal plunges to a depth of 1,642 meters (5,387 feet).',
    },
    {
      id: 'geo-11',
      category: 'geography',
      difficulty: 'hard',
      question: 'Which is the only doubly landlocked country in the world besides Liechtenstein?',
      options: ['Andorra', 'Uzbekistan', 'Bolivia', 'Bhutan'],
      correctIndex: 1,
      explanation: 'Both Liechtenstein and Uzbekistan require crossing at least two national borders to reach an open ocean.',
    },
    {
      id: 'geo-12',
      category: 'geography',
      difficulty: 'hard',
      question: 'Which sovereign nation has the highest average elevation above sea level?',
      options: ['Nepal', 'Bhutan', 'Tajikistan', 'Lesotho'],
      correctIndex: 1,
      explanation: 'Bhutan has the highest mean elevation (~3,280 m), though Lesotho has the highest lowest point (1,400 m).',
    },
    {
      id: 'geo-13',
      category: 'geography',
      difficulty: 'hard',
      question: 'What is the capital city of Kazakhstan?',
      options: ['Almaty', 'Astana', 'Tashkent', 'Bishkek'],
      correctIndex: 1,
      explanation: 'Astana replaced Almaty as capital in 1997 (briefly named Nur-Sultan from 2019 to 2022 before reverting to Astana).',
    },
    {
      id: 'geo-14',
      category: 'geography',
      difficulty: 'hard',
      question: 'Which African country is completely surrounded by South Africa?',
      options: ['Eswatini', 'Lesotho', 'Botswana', 'Malawi'],
      correctIndex: 1,
      explanation: 'Lesotho is an enclave entirely enclosed by South Africa; Eswatini also borders Mozambique.',
    },
    {
      id: 'geo-15',
      category: 'geography',
      difficulty: 'hard',
      question: 'Which tectonic boundary is primarily responsible for the volcanic activity of Iceland?',
      options: [
        'Marianas Subduction Zone',
        'Mid-Atlantic Ridge',
        'East African Rift',
        'San Andreas Fault',
      ],
      correctIndex: 1,
      explanation: 'Iceland sits atop both a mantle plume and the divergent Mid-Atlantic Ridge between the North American and Eurasian plates.',
    },

    // ======================== POP CULTURE & ARTS (15) ========================
    {
      id: 'cul-1',
      category: 'culture',
      difficulty: 'easy',
      question: 'Who wrote the classic play "Romeo and Juliet"?',
      options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Christopher Marlowe'],
      correctIndex: 1,
      explanation: 'William Shakespeare wrote the tragedy early in his career, around 1595.',
    },
    {
      id: 'cul-2',
      category: 'culture',
      difficulty: 'easy',
      question: 'Which Dutch Post-Impressionist painter created "The Starry Night"?',
      options: ['Claude Monet', 'Pablo Picasso', 'Vincent van Gogh', 'Salvador Dalí'],
      correctIndex: 2,
      explanation: 'Van Gogh painted "The Starry Night" in June 1889 from the window of his room in Saint-Rémy-de-Provence.',
    },
    {
      id: 'cul-3',
      category: 'culture',
      difficulty: 'easy',
      question: 'In Studio Ghibli\'s "Spirited Away," what happens to Chihiro\'s parents early in the film?',
      options: ['They turn into stones', 'They turn into pigs', 'They vanish into clouds', 'They shrink to mouse size'],
      correctIndex: 1,
      explanation: 'After eating food meant for spirits at an abandoned amusement park, Chihiro\'s parents are transformed into pigs.',
    },
    {
      id: 'cul-4',
      category: 'culture',
      difficulty: 'easy',
      question: 'How many strings does a standard concert violin have?',
      options: ['4', '5', '6', '8'],
      correctIndex: 0,
      explanation: 'A standard violin has four strings tuned in perfect fifths: G, D, A, and E.',
    },
    {
      id: 'cul-5',
      category: 'culture',
      difficulty: 'easy',
      question: 'Which fictional detective lives at 221B Baker Street in London?',
      options: ['Hercule Poirot', 'Sherlock Holmes', 'Philip Marlowe', 'Miss Marple'],
      correctIndex: 1,
      explanation: 'Created by Sir Arthur Conan Doyle in 1887, Sherlock Holmes shares 221B Baker Street with Dr. Watson.',
    },
    {
      id: 'cul-6',
      category: 'culture',
      difficulty: 'medium',
      question: 'Which 2019 South Korean film became the first non-English language movie to win the Oscar for Best Picture?',
      options: ['Oldboy', 'Minari', 'Parasite', 'Burning'],
      correctIndex: 2,
      explanation: 'Directed by Bong Joon-ho, "Parasite" won four Academy Awards at the 92nd Oscars, including Best Picture.',
    },
    {
      id: 'cul-7',
      category: 'culture',
      difficulty: 'medium',
      question: 'Who composed the iconic "Four Seasons" violin concertos?',
      options: ['Johann Sebastian Bach', 'Antonio Vivaldi', 'Wolfgang Amadeus Mozart', 'Ludwig van Beethoven'],
      correctIndex: 1,
      explanation: 'Venetian Baroque composer Antonio Vivaldi published "The Four Seasons" in 1725.',
    },
    {
      id: 'cul-8',
      category: 'culture',
      difficulty: 'medium',
      question: 'In George Orwell\'s novel "1984," what is the name of the totalitarian surveillance figurehead?',
      options: ['The Architect', 'Big Brother', 'The Chancellor', 'O\'Brien'],
      correctIndex: 1,
      explanation: '"Big Brother Is Watching You" is the omnipresent slogan of Oceania\'s ruling Party.',
    },
    {
      id: 'cul-9',
      category: 'culture',
      difficulty: 'medium',
      question: 'Which album by Pink Floyd features a prism dispersing light into a rainbow on its cover?',
      options: ['The Wall', 'Wish You Were Here', 'The Dark Side of the Moon', 'Animals'],
      correctIndex: 2,
      explanation: 'Released in 1973, "The Dark Side of the Moon" cover was designed by Storm Thorgerson and George Hardie of Hipgnosis.',
    },
    {
      id: 'cul-10',
      category: 'culture',
      difficulty: 'medium',
      question: 'In Greek mythology, who is the goddess of wisdom and strategic warfare?',
      options: ['Hera', 'Artemis', 'Athena', 'Aphrodite'],
      correctIndex: 2,
      explanation: 'Athena, patron goddess of Athens, is traditionally associated with wisdom, crafts, and tactical strategy.',
    },
    {
      id: 'cul-11',
      category: 'culture',
      difficulty: 'hard',
      question: 'Which Japanese novelist wrote "Norwegian Wood" and "Kafka on the Shore"?',
      options: ['Yukio Mishima', 'Haruki Murakami', 'Kazuo Ishiguro', 'Banana Yoshimoto'],
      correctIndex: 1,
      explanation: 'Haruki Murakami\'s surreal, melancholic novels have been translated into more than 50 languages.',
    },
    {
      id: 'cul-12',
      category: 'culture',
      difficulty: 'hard',
      question: 'Which architectural movement is closely associated with Walter Gropius and functionalist design in Weimar Germany?',
      options: ['Art Nouveau', 'Bauhaus', 'Brutalism', 'Rococo'],
      correctIndex: 1,
      explanation: 'Founded in Weimar in 1919, the Bauhaus school unified fine art, craft, and modern industrial design.',
    },
    {
      id: 'cul-13',
      category: 'culture',
      difficulty: 'hard',
      question: 'Who directed the landmark 1954 Japanese samurai epic "Seven Samurai"?',
      options: ['Yasujirō Ozu', 'Akira Kurosawa', 'Kenji Mizoguchi', 'Masaki Kobayashi'],
      correctIndex: 1,
      explanation: 'Akira Kurosawa\'s "Seven Samurai" pioneered modern action choreography and inspired countless Western remakes.',
    },
    {
      id: 'cul-14',
      category: 'culture',
      difficulty: 'hard',
      question: 'Which Renaissance sculptor carved the bronze "David" in the 1440s, decades before Michelangelo\'s marble statue?',
      options: ['Bernini', 'Donatello', 'Ghiberti', 'Cellini'],
      correctIndex: 1,
      explanation: 'Donatello\'s freestanding bronze "David" was the first unsupported standing bronze sculpture of the Renaissance.',
    },
    {
      id: 'cul-15',
      category: 'culture',
      difficulty: 'hard',
      question: 'In music theory, what interval spans seven semitones (for example, C up to G)?',
      options: ['Major third', 'Perfect fourth', 'Perfect fifth', 'Major sixth'],
      correctIndex: 2,
      explanation: 'A perfect fifth consists of seven half-steps (semitones) and has a resonant 3:2 frequency ratio.',
    },

    // ======================== SPORTS & GAMES (15) ========================
    {
      id: 'spo-1',
      category: 'sports',
      difficulty: 'easy',
      question: 'How many players from one team are on the field at the start of a standard soccer (football) match?',
      options: ['9', '10', '11', '12'],
      correctIndex: 2,
      explanation: 'Each football team fields 11 players, including one goalkeeper.',
    },
    {
      id: 'spo-2',
      category: 'sports',
      difficulty: 'easy',
      question: 'In chess, which piece can move in an L-shape and jump over other pieces?',
      options: ['Bishop', 'Rook', 'Knight', 'Queen'],
      correctIndex: 2,
      explanation: 'The knight moves two squares in one cardinal direction and one square perpendicular, leaping over intervening pieces.',
    },
    {
      id: 'spo-3',
      category: 'sports',
      difficulty: 'easy',
      question: 'How many rings appear on the Olympic flag?',
      options: ['4', '5', '6', '7'],
      correctIndex: 1,
      explanation: 'The five interlocking rings (blue, yellow, black, green, red) represent the union of the five inhabited continents.',
    },
    {
      id: 'spo-4',
      category: 'sports',
      difficulty: 'easy',
      question: 'In basketball, how many points is a shot made from beyond the arc worth?',
      options: ['1', '2', '3', '4'],
      correctIndex: 2,
      explanation: 'Field goals made from outside the three-point line award 3 points.',
    },
    {
      id: 'spo-5',
      category: 'sports',
      difficulty: 'easy',
      question: 'Which sport uses a shuttlecock hit over a net with lightweight rackets?',
      options: ['Squash', 'Tennis', 'Badminton', 'Pickleball'],
      correctIndex: 2,
      explanation: 'Badminton uses a feathered or synthetic shuttlecock, which can reach smash speeds over 400 km/h.',
    },
    {
      id: 'spo-6',
      category: 'sports',
      difficulty: 'medium',
      question: 'Which country has won the most FIFA Men\'s World Cup titles?',
      options: ['Germany', 'Argentina', 'Italy', 'Brazil'],
      correctIndex: 3,
      explanation: 'Brazil holds the record with five World Cup titles (1958, 1962, 1970, 1994, and 2002).',
    },
    {
      id: 'spo-7',
      category: 'sports',
      difficulty: 'medium',
      question: 'What is the standard length of an Olympic marathon race?',
      options: ['26.2 kilometers', '40.0 kilometers', '42.195 kilometers', '50.0 kilometers'],
      correctIndex: 2,
      explanation: 'The modern marathon distance of 42.195 km (26 miles 385 yards) was standardized from the 1908 London Olympics.',
    },
    {
      id: 'spo-8',
      category: 'sports',
      difficulty: 'medium',
      question: 'In tennis, what is the score called when both players have 40 points in a game?',
      options: ['Advantage', 'Deuce', 'Love-all', 'Tiebreak'],
      correctIndex: 1,
      explanation: 'At 40–40 (deuce), a player must win two consecutive points to take the game.',
    },
    {
      id: 'spo-9',
      category: 'sports',
      difficulty: 'medium',
      question: 'Which Jamaican sprinter set the men\'s 100m world record of 9.58 seconds in 2009?',
      options: ['Yohan Blake', 'Asafa Powell', 'Usain Bolt', 'Carl Lewis'],
      correctIndex: 2,
      explanation: 'Usain Bolt ran 9.58 seconds at the 2009 World Championships in Berlin.',
    },
    {
      id: 'spo-10',
      category: 'sports',
      difficulty: 'medium',
      question: 'What is the maximum possible break in a single frame of snooker (without free balls)?',
      options: ['100', '127', '147', '155'],
      correctIndex: 2,
      explanation: 'A maximum 147 break requires potting all 15 reds with 15 blacks, followed by all six colored balls.',
    },
    {
      id: 'spo-11',
      category: 'sports',
      difficulty: 'hard',
      question: 'In chess, what is the name of the special pawn capture that can occur immediately after an opponent advances a pawn two squares?',
      options: ['Castling', 'Zugzwang', 'En passant', 'Fianchetto'],
      correctIndex: 2,
      explanation: 'En passant ("in passing") lets an adjacent pawn capture an enemy pawn as if it had moved only one square.',
    },
    {
      id: 'spo-12',
      category: 'sports',
      difficulty: 'hard',
      question: 'Which Formula 1 circuit is famous for its Eau Rouge and Raidillon corner complex?',
      options: ['Monza', 'Suzuka', 'Spa-Francorchamps', 'Silverstone'],
      correctIndex: 2,
      explanation: 'Circuit de Spa-Francorchamps in Belgium features the steep, high-speed Eau Rouge–Raidillon climb.',
    },
    {
      id: 'spo-13',
      category: 'sports',
      difficulty: 'hard',
      question: 'Who became the first gymnast to score a perfect 10.0 at the Olympic Games in Montreal 1976?',
      options: ['Olga Korbut', 'Nadia Comăneci', 'Simone Biles', 'Larisa Latynina'],
      correctIndex: 1,
      explanation: 'At age 14, Romania\'s Nadia Comăneci earned the first Olympic 10.0 on the uneven bars (displayed as "1.00" on the scoreboard).',
    },
    {
      id: 'spo-14',
      category: 'sports',
      difficulty: 'hard',
      question: 'In Go (Weiqi/Baduk), what is the standard full-size board grid?',
      options: ['13 × 13', '15 × 15', '17 × 17', '19 × 19'],
      correctIndex: 3,
      explanation: 'Tournament Go is played on the 361 intersections of a 19 × 19 grid.',
    },
    {
      id: 'spo-15',
      category: 'sports',
      difficulty: 'hard',
      question: 'Which city hosted the first modern Olympic Games in 1896?',
      options: ['Paris', 'London', 'Athens', 'Rome'],
      correctIndex: 2,
      explanation: 'Athens hosted the inaugural modern Olympic Games in April 1896 with 241 athletes from 14 nations.',
    },
  ];

  let webQuestions = [];

  function setWebQuestions(list) {
    if (!Array.isArray(list)) {
      webQuestions = [];
      return webQuestions;
    }
    const basePrompts = new Set(
      QUESTIONS.map((q) => String(q.question || '').toLowerCase().trim())
    );
    const seen = new Set();
    webQuestions = list.filter((q) => {
      if (!q || typeof q.question !== 'string' || !Array.isArray(q.options) || q.options.length !== 4) {
        return false;
      }
      const norm = q.question.toLowerCase().trim();
      if (!norm || basePrompts.has(norm) || seen.has(norm)) return false;
      seen.add(norm);
      return true;
    });
    return webQuestions;
  }

  function getWebQuestions() {
    return webQuestions.slice();
  }

  function getAllQuestions(includeWeb = true) {
    return includeWeb && webQuestions.length > 0
      ? [...webQuestions, ...QUESTIONS]
      : QUESTIONS.slice();
  }

  function getCategoryById(id) {
    return CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[0];
  }

  function countQuestions(categoryId, difficulty, includeWeb = true) {
    return getAllQuestions(includeWeb).filter((q) => {
      const matchCat = categoryId === 'all' || q.category === categoryId;
      const matchDiff = difficulty === 'all' || q.difficulty === difficulty;
      return matchCat && matchDiff;
    }).length;
  }

  /**
   * Deterministic daily challenge selector using today's date (YYYY-MM-DD).
   */
  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function seededShuffle(list, seedKey) {
    let seed = 0;
    for (let i = 0; i < seedKey.length; i++) {
      seed = (seed * 31 + seedKey.charCodeAt(i)) >>> 0;
    }
    const pool = list.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool;
  }

  function getDailyQuestions(count = 10, includeWeb = true) {
    const key = getTodayKey();
    if (includeWeb && webQuestions.length > 0) {
      const webPick = seededShuffle(webQuestions, `${key}-web`).slice(0, Math.min(5, count));
      const basePick = seededShuffle(QUESTIONS, key).slice(0, Math.max(0, count - webPick.length));
      return seededShuffle([...webPick, ...basePick], `${key}-mix`).slice(0, count);
    }
    return seededShuffle(QUESTIONS, key).slice(0, count);
  }

  return {
    CATEGORIES,
    QUESTIONS,
    setWebQuestions,
    getWebQuestions,
    getAllQuestions,
    getCategoryById,
    countQuestions,
    getTodayKey,
    getDailyQuestions,
  };
})();
