// ===================== QUESTION BANKS =====================

const questionBanks = {

  geography: [
    { question: "What is the capital of India?", options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"], answer: 1 },
    { question: "Which is the largest continent by area?", options: ["Africa", "Asia", "Europe", "North America"], answer: 1 },
    { question: "Which is the longest river in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: 1 },
    { question: "Which country has the largest population?", options: ["USA", "India", "China", "Indonesia"], answer: 2 },
    { question: "Mount Everest is located in which country?", options: ["India", "China", "Nepal", "Bhutan"], answer: 2 },
    { question: "Which is the smallest country in the world?", options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], answer: 1 },
    { question: "The Great Barrier Reef is located near which country?", options: ["Australia", "Brazil", "Thailand", "Indonesia"], answer: 0 },
    { question: "Which desert is the largest in the world?", options: ["Gobi", "Sahara", "Kalahari", "Antarctic"], answer: 3 },
    { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2 },
    { question: "Which country is known as the Land of the Rising Sun?", options: ["China", "Japan", "Thailand", "South Korea"], answer: 1 },
    { question: "Which is the tallest mountain in the world?", options: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"], answer: 2 },
    { question: "Which country has the most time zones?", options: ["USA", "Russia", "China", "France"], answer: 3 },
    { question: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: 2 },
    { question: "Which river flows through Egypt?", options: ["Amazon", "Nile", "Congo", "Niger"], answer: 1 },
    { question: "Which is the largest island in the world?", options: ["Madagascar", "Borneo", "Greenland", "New Guinea"], answer: 2 },
    { question: "Which country is both in Europe and Asia?", options: ["Turkey", "Egypt", "Russia", "Both Turkey and Russia"], answer: 3 },
    { question: "What is the capital of Canada?", options: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: 2 },
    { question: "Which mountain range separates Europe and Asia?", options: ["Alps", "Andes", "Ural Mountains", "Himalayas"], answer: 2 },
    { question: "Which country has the most natural lakes?", options: ["USA", "Canada", "Russia", "Finland"], answer: 1 },
    { question: "What is the capital of Brazil?", options: ["Rio de Janeiro", "Sao Paulo", "Brasilia", "Salvador"], answer: 2 },
    { question: "Which sea is the saltiest body of water in the world?", options: ["Red Sea", "Dead Sea", "Caspian Sea", "Black Sea"], answer: 1 },
    { question: "Which African country was never colonized?", options: ["Kenya", "Ethiopia", "Nigeria", "Ghana"], answer: 1 },
    { question: "What is the capital of South Korea?", options: ["Busan", "Seoul", "Incheon", "Daegu"], answer: 1 },
    { question: "Which is the driest continent on Earth?", options: ["Africa", "Australia", "Antarctica", "Asia"], answer: 2 },
    { question: "Which strait separates Asia and North America?", options: ["Bering Strait", "Strait of Gibraltar", "Strait of Malacca", "Bosphorus"], answer: 0 },
    { question: "What is the capital of Italy?", options: ["Milan", "Venice", "Rome", "Naples"], answer: 2 },
    { question: "Which country has the most volcanoes?", options: ["Japan", "Indonesia", "USA", "Iceland"], answer: 1 },
    { question: "Which is the highest waterfall in the world?", options: ["Niagara Falls", "Victoria Falls", "Angel Falls", "Iguazu Falls"], answer: 2 },
    { question: "What is the capital of Egypt?", options: ["Alexandria", "Cairo", "Giza", "Luxor"], answer: 1 },
    { question: "Which country is famous for the Eiffel Tower?", options: ["Italy", "Spain", "France", "Germany"], answer: 2 },
    { question: "Which is the largest hot desert in Africa?", options: ["Kalahari", "Sahara", "Namib", "Sahel"], answer: 1 },
    { question: "What is the capital of Spain?", options: ["Barcelona", "Madrid", "Seville", "Valencia"], answer: 1 },
    { question: "Which country has the city of Mecca?", options: ["UAE", "Saudi Arabia", "Qatar", "Jordan"], answer: 1 }
  ],

  history: [
    { question: "Who was the first Prime Minister of India?", options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Subhas Chandra Bose"], answer: 1 },
    { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], answer: 2 },
    { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], answer: 2 },
    { question: "The French Revolution began in which year?", options: ["1789", "1776", "1799", "1804"], answer: 0 },
    { question: "Who built the Taj Mahal?", options: ["Akbar", "Shah Jahan", "Aurangzeb", "Humayun"], answer: 1 },
    { question: "In which year did India gain independence?", options: ["1945", "1946", "1947", "1948"], answer: 2 },
    { question: "Who was known as the 'Iron Lady'?", options: ["Indira Gandhi", "Margaret Thatcher", "Angela Merkel", "Golda Meir"], answer: 1 },
    { question: "Which empire was ruled by Julius Caesar?", options: ["Greek Empire", "Roman Empire", "Persian Empire", "Ottoman Empire"], answer: 1 },
    { question: "Who discovered America?", options: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Marco Polo"], answer: 1 },
    { question: "The Berlin Wall fell in which year?", options: ["1987", "1989", "1991", "1993"], answer: 1 },
    { question: "Who was the leader of the Soviet Union during WWII?", options: ["Lenin", "Stalin", "Khrushchev", "Gorbachev"], answer: 1 },
    { question: "Which war was fought between North and South Vietnam?", options: ["Korean War", "Vietnam War", "Cold War", "Gulf War"], answer: 1 },
    { question: "Who wrote the Indian Constitution mainly?", options: ["Jawaharlal Nehru", "B.R. Ambedkar", "Mahatma Gandhi", "Rajendra Prasad"], answer: 1 },
    { question: "The Great Wall of China was built to protect against?", options: ["Mongols", "Romans", "Japanese", "Persians"], answer: 0 },
    { question: "Who was assassinated in Sarajevo in 1914, triggering WWI?", options: ["Tsar Nicholas II", "Archduke Franz Ferdinand", "Kaiser Wilhelm", "King George V"], answer: 1 },
    { question: "Which civilization built the pyramids of Giza?", options: ["Mesopotamians", "Egyptians", "Romans", "Greeks"], answer: 1 },
    { question: "Who was the first Emperor of unified China?", options: ["Qin Shi Huang", "Sun Tzu", "Confucius", "Liu Bang"], answer: 0 },
    { question: "The Battle of Plassey was fought in which year?", options: ["1757", "1761", "1857", "1764"], answer: 0 },
    { question: "Who led the Salt March in India?", options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "B.R. Ambedkar"], answer: 1 },
    { question: "Which country was formerly known as Persia?", options: ["Iraq", "Iran", "Syria", "Turkey"], answer: 1 },
    { question: "Who was the British monarch during WWI?", options: ["Queen Victoria", "King George V", "King Edward VII", "King George VI"], answer: 1 },
    { question: "The Magna Carta was signed in which country?", options: ["France", "England", "Germany", "Spain"], answer: 1 },
    { question: "Who founded the Mughal Empire in India?", options: ["Akbar", "Babur", "Humayun", "Shah Jahan"], answer: 1 },
    { question: "Which event started the Cold War tensions?", options: ["WWI", "WWII", "Korean War", "Russian Revolution"], answer: 1 },
    { question: "Who was the first man to circumnavigate the globe (expedition)?", options: ["Columbus", "Magellan", "Vasco da Gama", "Cook"], answer: 1 },
    { question: "The Renaissance began in which country?", options: ["France", "Italy", "Spain", "England"], answer: 1 },
    { question: "Who was the last Mughal Emperor of India?", options: ["Akbar II", "Bahadur Shah Zafar", "Shah Alam II", "Jahandar Shah"], answer: 1 },
    { question: "In which year did the Titanic sink?", options: ["1910", "1912", "1914", "1916"], answer: 1 },
    { question: "Who was the first woman Prime Minister of India?", options: ["Sonia Gandhi", "Indira Gandhi", "Pratibha Patil", "Sushma Swaraj"], answer: 1 }
  ],

  physics: [
    { question: "What is the SI unit of Force?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1 },
    { question: "Who proposed the theory of relativity?", options: ["Isaac Newton", "Albert Einstein", "Niels Bohr", "Max Planck"], answer: 1 },
    { question: "What is the speed of light in vacuum?", options: ["3 x 10^8 m/s", "3 x 10^6 m/s", "3 x 10^5 m/s", "3 x 10^10 m/s"], answer: 0 },
    { question: "What is the SI unit of electric current?", options: ["Volt", "Ohm", "Ampere", "Watt"], answer: 2 },
    { question: "Which law states 'for every action there is an equal and opposite reaction'?", options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravitation"], answer: 2 },
    { question: "What is the unit of electrical resistance?", options: ["Ohm", "Ampere", "Volt", "Farad"], answer: 0 },
    { question: "What type of lens is used to correct short-sightedness (myopia)?", options: ["Convex lens", "Concave lens", "Bifocal lens", "Cylindrical lens"], answer: 1 },
    { question: "What is the SI unit of power?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 2 },
    { question: "Sound cannot travel through which medium?", options: ["Air", "Water", "Vacuum", "Steel"], answer: 2 },
    { question: "What is the value of acceleration due to gravity on Earth (approx)?", options: ["8.9 m/s²", "9.8 m/s²", "10.8 m/s²", "11.2 m/s²"], answer: 1 },
    { question: "Which particle has a negative charge?", options: ["Proton", "Neutron", "Electron", "Positron"], answer: 2 },
    { question: "What is the SI unit of energy?", options: ["Newton", "Joule", "Watt", "Volt"], answer: 1 },
    { question: "Who discovered the electron?", options: ["J.J. Thomson", "Ernest Rutherford", "Niels Bohr", "James Chadwick"], answer: 0 },
    { question: "What is the phenomenon of bending of light called?", options: ["Reflection", "Refraction", "Diffraction", "Dispersion"], answer: 1 },
    { question: "Which scientist discovered the law of gravitation?", options: ["Galileo", "Isaac Newton", "Einstein", "Kepler"], answer: 1 },
    { question: "What is the unit used to measure frequency?", options: ["Hertz", "Decibel", "Watt", "Tesla"], answer: 0 },
    { question: "What is the main component of an atomic nucleus?", options: ["Protons and Electrons", "Protons and Neutrons", "Electrons and Neutrons", "Only Protons"], answer: 1 },
    { question: "Which mirror is used in vehicle headlights?", options: ["Plane mirror", "Concave mirror", "Convex mirror", "Cylindrical mirror"], answer: 1 },
    { question: "What does 'AC' stand for in electricity?", options: ["Active Current", "Alternating Current", "Applied Current", "Absolute Current"], answer: 1 },
    { question: "Which law explains floating bodies?", options: ["Newton's Law", "Archimedes' Principle", "Pascal's Law", "Boyle's Law"], answer: 1 },
    { question: "What is the unit of magnetic field strength?", options: ["Tesla", "Henry", "Weber", "Faraday"], answer: 0 },
    { question: "Who is known as the father of nuclear physics?", options: ["Albert Einstein", "Ernest Rutherford", "Niels Bohr", "Marie Curie"], answer: 1 },
    { question: "What causes a rainbow?", options: ["Reflection of light", "Refraction and dispersion of light", "Absorption of light", "Diffraction of sound"], answer: 1 },
    { question: "What is the SI unit of temperature?", options: ["Celsius", "Fahrenheit", "Kelvin", "Joule"], answer: 2 },
    { question: "Which type of energy is stored in a stretched rubber band?", options: ["Kinetic Energy", "Potential Energy", "Thermal Energy", "Chemical Energy"], answer: 1 },
    { question: "What is the speed of sound in air (approx)?", options: ["240 m/s", "330 m/s", "500 m/s", "1000 m/s"], answer: 1 },
    { question: "Who developed the quantum theory?", options: ["Max Planck", "Einstein", "Newton", "Bohr"], answer: 0 },
    { question: "What instrument is used to measure atmospheric pressure?", options: ["Thermometer", "Barometer", "Hygrometer", "Anemometer"], answer: 1 },
    { question: "What is the charge of a neutron?", options: ["Positive", "Negative", "Neutral", "Variable"], answer: 2 },
    { question: "What does a transformer do?", options: ["Stores electric charge", "Changes voltage levels", "Generates electricity", "Measures current"], answer: 1 }
  ],

  chemistry: [
    { question: "What is the chemical symbol for Gold?", options: ["Go", "Gd", "Au", "Ag"], answer: 2 },
    { question: "What is the most abundant gas in Earth's atmosphere?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], answer: 1 },
    { question: "What is the chemical formula for water?", options: ["H2O", "CO2", "O2", "H2O2"], answer: 0 },
    { question: "Which element has the atomic number 1?", options: ["Helium", "Hydrogen", "Lithium", "Oxygen"], answer: 1 },
    { question: "What is the pH value of pure water?", options: ["0", "5", "7", "14"], answer: 2 },
    { question: "What is the chemical symbol for Sodium?", options: ["So", "Sd", "Na", "S"], answer: 2 },
    { question: "Which gas is responsible for the greenhouse effect mainly?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"], answer: 2 },
    { question: "What is the process of converting a liquid to gas called?", options: ["Condensation", "Evaporation", "Sublimation", "Freezing"], answer: 1 },
    { question: "What is the chemical symbol for Iron?", options: ["Ir", "In", "Fe", "I"], answer: 2 },
    { question: "Which acid is found in the human stomach?", options: ["Sulfuric Acid", "Hydrochloric Acid", "Nitric Acid", "Acetic Acid"], answer: 1 },
    { question: "What is the atomic number of Carbon?", options: ["6", "8", "12", "14"], answer: 0 },
    { question: "What is the chemical name for table salt?", options: ["Sodium Carbonate", "Sodium Chloride", "Sodium Bicarbonate", "Potassium Chloride"], answer: 1 },
    { question: "Which gas do plants release during photosynthesis?", options: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Hydrogen"], answer: 2 },
    { question: "What is the chemical symbol for Silver?", options: ["Si", "Sv", "Ag", "Sl"], answer: 2 },
    { question: "Which element is known as the 'King of Chemicals'?", options: ["Nitric Acid", "Sulfuric Acid", "Hydrochloric Acid", "Acetic Acid"], answer: 1 },
    { question: "What is the chemical formula for Methane?", options: ["CH4", "C2H6", "CO2", "C2H4"], answer: 0 },
    { question: "Which metal is liquid at room temperature?", options: ["Lead", "Mercury", "Iron", "Zinc"], answer: 1 },
    { question: "What is the chemical symbol for Potassium?", options: ["Po", "Pt", "K", "P"], answer: 2 },
    { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Platinum"], answer: 2 },
    { question: "Which element has the chemical symbol 'O'?", options: ["Osmium", "Oxygen", "Oganesson", "Gold"], answer: 1 },
    { question: "What is the process called when a solid changes directly to gas?", options: ["Evaporation", "Condensation", "Sublimation", "Deposition"], answer: 2 },
    { question: "Which acid is present in vinegar?", options: ["Citric Acid", "Acetic Acid", "Lactic Acid", "Formic Acid"], answer: 1 },
    { question: "What is the chemical symbol for Copper?", options: ["Co", "Cp", "Cu", "Cr"], answer: 2 },
    { question: "Which gas is used in balloons to make them float?", options: ["Oxygen", "Nitrogen", "Helium", "Carbon Dioxide"], answer: 2 },
    { question: "What is the molecular formula of Glucose?", options: ["C6H12O6", "C12H22O11", "C2H5OH", "CH3COOH"], answer: 0 },
    { question: "Who is known as the father of modern chemistry?", options: ["Antoine Lavoisier", "John Dalton", "Dmitri Mendeleev", "Robert Boyle"], answer: 0 },
    { question: "What is the chemical symbol for Lead?", options: ["Le", "Ld", "Pb", "Pl"], answer: 2 },
    { question: "Which type of bond involves sharing of electrons?", options: ["Ionic bond", "Covalent bond", "Metallic bond", "Hydrogen bond"], answer: 1 },
    { question: "What is the common name for Sodium Bicarbonate?", options: ["Baking Soda", "Washing Soda", "Caustic Soda", "Lime"], answer: 0 },
    { question: "Which element is essential for photosynthesis and is found in chlorophyll?", options: ["Iron", "Magnesium", "Calcium", "Zinc"], answer: 1 }
  ],

  maths: [
    { question: "What is the value of Pi (approx)?", options: ["3.12", "3.14", "3.16", "3.18"], answer: 1 },
    { question: "What is the square root of 144?", options: ["10", "11", "12", "13"], answer: 2 },
    { question: "What is 7 multiplied by 8?", options: ["54", "56", "58", "60"], answer: 1 },
    { question: "What is the value of 2 to the power of 5?", options: ["16", "32", "64", "10"], answer: 1 },
    { question: "What is the sum of angles in a triangle?", options: ["90°", "180°", "270°", "360°"], answer: 1 },
    { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], answer: 2 },
    { question: "What is the formula for the area of a circle?", options: ["πr", "πr²", "2πr", "πd"], answer: 1 },
    { question: "What is 15% of 200?", options: ["20", "25", "30", "35"], answer: 2 },
    { question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
    { question: "What is the result of 9 squared?", options: ["72", "81", "90", "99"], answer: 1 },
    { question: "What is the value of 0 factorial (0!)?", options: ["0", "1", "Undefined", "Infinity"], answer: 1 },
    { question: "What is the LCM of 4 and 6?", options: ["8", "12", "16", "24"], answer: 1 },
    { question: "What is the HCF of 12 and 18?", options: ["2", "4", "6", "9"], answer: 2 },
    { question: "What is the next number in the sequence 2, 4, 8, 16, ...?", options: ["20", "24", "32", "30"], answer: 2 },
    { question: "What is the value of x in 2x + 4 = 10?", options: ["2", "3", "4", "5"], answer: 1 },
    { question: "What is the perimeter formula for a rectangle?", options: ["l x w", "2(l + w)", "l + w", "2l x 2w"], answer: 1 },
    { question: "What is the cube root of 27?", options: ["2", "3", "4", "9"], answer: 1 },
    { question: "What type of angle is exactly 90 degrees?", options: ["Acute", "Obtuse", "Right", "Straight"], answer: 2 },
    { question: "What is 100 divided by 4?", options: ["20", "25", "30", "40"], answer: 1 },
    { question: "What is the sum of the first 5 natural numbers?", options: ["10", "15", "20", "25"], answer: 1 },
    { question: "What is the value of sin(90°)?", options: ["0", "0.5", "1", "Undefined"], answer: 2 },
    { question: "What is a number called that has only two factors, 1 and itself?", options: ["Composite number", "Prime number", "Odd number", "Even number"], answer: 1 },
    { question: "What is the value of 5! (factorial)?", options: ["100", "120", "150", "60"], answer: 1 },
    { question: "What is the formula for the area of a triangle?", options: ["base x height", "1/2 x base x height", "2 x base x height", "base + height"], answer: 1 },
    { question: "What is the value of log base 10 of 100?", options: ["1", "2", "10", "100"], answer: 1 },
    { question: "How many degrees are there in a full circle?", options: ["180°", "270°", "360°", "90°"], answer: 2 },
    { question: "What is the result of -5 + 8?", options: ["-13", "3", "13", "-3"], answer: 1 },
    { question: "What is the value of pi multiplied by 0?", options: ["0", "1", "Pi", "Undefined"], answer: 0 },
    { question: "What is the median of 2, 4, 6, 8, 10?", options: ["4", "6", "8", "5"], answer: 1 },
    { question: "What is the place value system based on 10 called?", options: ["Binary", "Decimal", "Hexadecimal", "Octal"], answer: 1 }
  ],

  java: [
    { question: "Who developed the Java programming language?", options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"], answer: 0 },
    { question: "What is the extension of a compiled Java file?", options: [".java", ".class", ".jar", ".exe"], answer: 1 },
    { question: "Which keyword is used to create a class in Java?", options: ["class", "Class", "new", "object"], answer: 0 },
    { question: "Which of these is not a Java primitive type?", options: ["int", "float", "string", "boolean"], answer: 2 },
    { question: "What is the default value of a boolean variable in Java?", options: ["true", "false", "0", "null"], answer: 1 },
    { question: "Which method is the entry point of a Java program?", options: ["start()", "main()", "run()", "init()"], answer: 1 },
    { question: "Which keyword is used to inherit a class in Java?", options: ["implement", "extends", "inherits", "instance"], answer: 1 },
    { question: "What does JVM stand for?", options: ["Java Virtual Machine", "Java Variable Method", "Java Visual Machine", "Java Verified Module"], answer: 0 },
    { question: "Which collection class allows duplicate elements in Java?", options: ["Set", "Map", "List", "TreeSet"], answer: 2 },
    { question: "What is the size of an int data type in Java?", options: ["8 bits", "16 bits", "32 bits", "64 bits"], answer: 2 },
    { question: "Which keyword is used to prevent inheritance of a class?", options: ["static", "final", "private", "abstract"], answer: 1 },
    { question: "Which of these is used for exception handling in Java?", options: ["try-catch", "if-else", "switch", "for"], answer: 0 },
    { question: "What is the parent class of all classes in Java?", options: ["Main", "Object", "Class", "System"], answer: 1 },
    { question: "Which symbol is used for single-line comments in Java?", options: ["//", "/*", "#", "--"], answer: 0 },
    { question: "Which keyword is used to create an object in Java?", options: ["create", "new", "object", "make"], answer: 1 },
    { question: "What is method overloading in Java?", options: ["Same method name with different parameters", "Same method name with same parameters", "Different method names", "Overriding a method"], answer: 0 },
    { question: "Which interface is used to make a class iterable in Java?", options: ["Comparable", "Iterable", "Iterator", "Serializable"], answer: 1 },
    { question: "What does JDK stand for?", options: ["Java Development Kit", "Java Default Kit", "Java Designed Kit", "Java Distribution Kit"], answer: 0 },
    { question: "Which Java keyword is used for constant variables?", options: ["const", "final", "static", "constant"], answer: 1 },
    { question: "What is the default access modifier in Java if none is specified?", options: ["private", "public", "protected", "package-private"], answer: 3 },
    { question: "Which Java feature allows multiple methods with the same name?", options: ["Overriding", "Overloading", "Polymorphism", "Encapsulation"], answer: 1 },
    { question: "Which keyword is used to handle multiple exceptions in one block?", options: ["catch", "multi-catch", "finally", "throw"], answer: 0 },
    { question: "What is the use of the 'static' keyword in Java?", options: ["Creates instance variable", "Belongs to class not instance", "Makes variable constant", "Prevents inheritance"], answer: 1 },
    { question: "Which data structure does the Java Stack class follow?", options: ["FIFO", "LIFO", "Priority based", "Random access"], answer: 1 },
    { question: "What is the use of 'this' keyword in Java?", options: ["Refers to superclass", "Refers to current class instance", "Refers to static method", "Refers to interface"], answer: 1 },
    { question: "Which loop is guaranteed to execute at least once in Java?", options: ["for loop", "while loop", "do-while loop", "for-each loop"], answer: 2 },
    { question: "Which package contains the Scanner class in Java?", options: ["java.util", "java.io", "java.lang", "java.net"], answer: 0 },
    { question: "What is an interface in Java?", options: ["A class with constructors", "A blueprint of a class with abstract methods", "A method", "A variable type"], answer: 1 },
    { question: "Which keyword is used to call a parent class constructor?", options: ["this()", "super()", "parent()", "base()"], answer: 1 },
    { question: "What type of language is Java?", options: ["Compiled only", "Interpreted only", "Both compiled and interpreted", "Assembly"], answer: 2 }
  ],

  computer: [
    { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Processor Utility", "Control Processing Unit"], answer: 0 },
    { question: "What does RAM stand for?", options: ["Random Access Memory", "Read Access Memory", "Run Access Memory", "Rapid Access Memory"], answer: 0 },
    { question: "Which company developed the Windows operating system?", options: ["Apple", "Microsoft", "Google", "IBM"], answer: 1 },
    { question: "What does URL stand for?", options: ["Uniform Resource Locator", "Universal Resource Link", "United Resource Locator", "Uniform Reference Link"], answer: 0 },
    { question: "Which device is used to input handwritten data into a computer?", options: ["Mouse", "Scanner", "Printer", "Speaker"], answer: 1 },
    { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"], answer: 0 },
    { question: "What is the brain of the computer called?", options: ["RAM", "CPU", "Hard Disk", "Motherboard"], answer: 1 },
    { question: "Which is an example of an operating system?", options: ["MS Word", "Linux", "Photoshop", "Chrome"], answer: 1 },
    { question: "What does the acronym 'WWW' stand for?", options: ["World Wide Web", "World Wide Wire", "Wide World Web", "World Web Wide"], answer: 0 },
    { question: "Which key is used to delete a character to the left of the cursor?", options: ["Delete", "Backspace", "Escape", "Tab"], answer: 1 },
    { question: "What is the full form of 'USB'?", options: ["Universal Serial Bus", "Universal System Bus", "United Serial Bus", "Unique Serial Bus"], answer: 0 },
    { question: "Which company developed the Android OS?", options: ["Apple", "Microsoft", "Google", "Samsung"], answer: 2 },
    { question: "What does 'PDF' stand for?", options: ["Portable Document Format", "Printed Document File", "Personal Data File", "Public Document Format"], answer: 0 },
    { question: "Which is the fastest type of computer memory?", options: ["Hard Disk", "RAM", "Cache", "ROM"], answer: 2 },
    { question: "What does 'GUI' stand for?", options: ["Graphical User Interface", "General User Interface", "Graphic Utility Interface", "Global User Interface"], answer: 0 },
    { question: "Which device converts digital signals to analog and vice versa?", options: ["Router", "Modem", "Switch", "Hub"], answer: 1 },
    { question: "What is the full form of 'CD'?", options: ["Compact Disk", "Computer Disk", "Compressed Disk", "Central Disk"], answer: 0 },
    { question: "Which programming language is primarily used for web pages structure?", options: ["Python", "HTML", "Java", "C++"], answer: 1 },
    { question: "What does 'IP' stand for in IP address?", options: ["Internet Protocol", "Internal Protocol", "Internet Process", "Information Protocol"], answer: 0 },
    { question: "Which company created the first personal computer (widely recognized)?", options: ["Apple", "IBM", "Microsoft", "Dell"], answer: 1 },
    { question: "What is malware short for?", options: ["Malicious software", "Mail software", "Manual software", "Mass software"], answer: 0 },
    { question: "Which storage device has no moving parts?", options: ["HDD", "SSD", "CD-ROM", "Floppy Disk"], answer: 1 },
    { question: "What does 'OS' stand for?", options: ["Operating System", "Output System", "Online System", "Operation Software"], answer: 0 },
    { question: "Which symbol is used for email addresses?", options: ["#", "@", "&", "%"], answer: 1 },
    { question: "What is the full form of 'LAN'?", options: ["Local Area Network", "Large Area Network", "Linked Area Network", "Long Area Network"], answer: 0 },
    { question: "Which company owns the search engine Google?", options: ["Microsoft", "Meta", "Alphabet Inc.", "Amazon"], answer: 2 },
    { question: "What does 'Wi-Fi' commonly refer to?", options: ["Wireless Fidelity", "Wired Fidelity", "Wireless Field", "Wide Fidelity"], answer: 0 },
    { question: "Which key combination is used to copy text?", options: ["Ctrl + V", "Ctrl + C", "Ctrl + X", "Ctrl + Z"], answer: 1 },
    { question: "What is a firewall used for?", options: ["Speeding up internet", "Network security", "Printing documents", "Storing files"], answer: 1 },
    { question: "Which is an example of an input device?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], answer: 2 }
  ]
};

const categoryNames = {
  geography: "🌍 Geography",
  history: "🏛️ History",
  physics: "⚛️ Physics",
  chemistry: "🧪 Chemistry",
  maths: "➗ Maths",
  java: "☕ Java",
  computer: "💻 Computer"
};

const QUESTIONS_PER_QUIZ = 10;
const TIME_PER_QUESTION = 15;

// ===================== SHUFFLE HELPERS =====================

function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Shuffles a question's options and re-maps the correct answer index
function shuffleQuestionOptions(question) {
  const optionsWithIndex = question.options.map((opt, idx) => ({ opt, idx }));
  const shuffled = shuffleArray(optionsWithIndex);

  return {
    question: question.question,
    options: shuffled.map(item => item.opt),
    answer: shuffled.findIndex(item => item.idx === question.answer)
  };
}

// Picks N random questions from a category bank, then shuffles their options too
function getRandomQuestions(category, count) {
  const bank = questionBanks[category];
  const selected = shuffleArray(bank).slice(0, count);
  return selected.map(q => shuffleQuestionOptions(q));
}

// ===================== DOM ELEMENTS =====================

const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultScreen = document.getElementById('resultScreen');

const categoryButtons = document.querySelectorAll('.category-btn');
const restartBtn = document.getElementById('restartBtn');
const changeCategoryBtn = document.getElementById('changeCategoryBtn');

const categoryLabel = document.getElementById('categoryLabel');
const questionCounter = document.getElementById('questionCounter');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const progressFill = document.getElementById('progressFill');
const liveScore = document.getElementById('liveScore');
const timerDisplay = document.getElementById('timer');

const finalScore = document.getElementById('finalScore');
const totalQuestions = document.getElementById('totalQuestions');
const resultMessage = document.getElementById('resultMessage');

// ===================== STATE =====================

let currentCategory = null;
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timer;
let timeLeft = TIME_PER_QUESTION;

totalQuestions.textContent = QUESTIONS_PER_QUIZ;

// ===================== SCREEN SWITCHING =====================

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

// ===================== EVENT LISTENERS =====================

categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    currentCategory = btn.dataset.category;
    startQuiz();
  });
});

restartBtn.addEventListener('click', startQuiz);

changeCategoryBtn.addEventListener('click', () => {
  showScreen(startScreen);
});

// ===================== QUIZ LOGIC =====================

function startQuiz() {
  currentQuestions = getRandomQuestions(currentCategory, QUESTIONS_PER_QUIZ);
  currentIndex = 0;
  score = 0;
  liveScore.textContent = score;
  categoryLabel.textContent = categoryNames[currentCategory];
  showScreen(quizScreen);
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  timeLeft = TIME_PER_QUESTION;
  timerDisplay.textContent = timeLeft;

  const q = currentQuestions[currentIndex];
  questionCounter.textContent = `Question ${currentIndex + 1}/${currentQuestions.length}`;
  questionText.textContent = q.question;
  progressFill.style.width = `${(currentIndex / currentQuestions.length) * 100}%`;

  optionsContainer.innerHTML = '';

  q.options.forEach((optionText, idx) => {
    const btn = document.createElement('button');
    btn.classList.add('option-btn');
    btn.textContent = optionText;
    btn.addEventListener('click', () => selectAnswer(idx));
    optionsContainer.appendChild(btn);
  });

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      selectAnswer(-1);
    }
  }, 1000);
}

function selectAnswer(selectedIndex) {
  clearInterval(timer);

  const q = currentQuestions[currentIndex];
  const buttons = document.querySelectorAll('.option-btn');

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) {
      btn.classList.add('correct');
    } else if (idx === selectedIndex) {
      btn.classList.add('wrong');
    }
  });

  if (selectedIndex === q.answer) {
    score++;
    liveScore.textContent = score;
  }

  setTimeout(() => {
    currentIndex++;
    if (currentIndex < currentQuestions.length) {
      loadQuestion();
    } else {
      finishQuiz();
    }
  }, 1200);
}

function finishQuiz() {
  progressFill.style.width = '100%';
  finalScore.textContent = score;

  const percentage = (score / currentQuestions.length) * 100;
  let message = '';

  if (percentage === 100) {
    message = "Perfect score! You're a trivia master! 🏆";
  } else if (percentage >= 70) {
    message = "Great job! You really know your stuff! 👏";
  } else if (percentage >= 40) {
    message = "Not bad! A little more practice and you'll ace it. 💪";
  } else {
    message = "Keep trying! Practice makes perfect. 📚";
  }

  resultMessage.textContent = message;
  showScreen(resultScreen);
}