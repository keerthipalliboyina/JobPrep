const quizData = {

    "Quantitative Aptitude": [
        {
            question: "A man bought an article for ₹500 and sold it for ₹600. What is his Profit %?",
            options: ["15%", "20%", "25%", "30%"],
            answer: "20%",
            explanation: "Profit = 600 - 500 = ₹100. Profit % = (100 / 500) × 100 = 20%."
        },
        {
            question: "What is 25% of 200 plus 50% of 80?",
            options: ["70", "80", "90", "100"],
            answer: "90%",
            explanation: "(0.25 × 200) + (0.50 × 80) = 50 + 40 = 90."
        },
        {
            question: "A can do a work in 10 days and B in 15 days. In how many days can they complete it together?",
            options: ["5 days", "6 days", "8 days", "9 days"],
            answer: "6 days",
            explanation: "Combined 1-day work = 1/10 + 1/15 = 5/30 = 1/6. Total days = 6 days."
        },
        {
            question: "Find the angle between the hour hand and minute hand of a clock at 3:30.",
            options: ["60°", "75°", "85°", "90°"],
            answer: "75°",
            explanation: "Angle = |30(3) - (11/2)(30)| = |90 - 165| = 75°."
        },
        {
            question: "What is the HCF of 24, 36, and 60?",
            options: ["6", "8", "12", "18"],
            answer: "12",
            explanation: "Factors of 24 (2³×3), 36 (2²×3²), 60 (2²×3×5). Common lowest powers = 2²×3 = 12."
        }
    ],

    "Logical Reasoning": [
        {
            question: "Pointing to a man, a woman says: 'His mother is the only daughter of my mother.' How is the woman related to the man?",
            options: ["Mother", "Sister", "Aunt", "Grandmother"],
            answer: "Mother",
            explanation: "Only daughter of my mother = myself. So, his mother is the woman herself."
        },
        {
            question: "Find the next number in the series: 2, 6, 12, 20, 30, ?",
            options: ["40", "42", "44", "48"],
            answer: "42",
            explanation: "Differences are +4, +6, +8, +10, so next is +12. 30 + 12 = 42 (or 1×2, 2×3, 3×4, 4×5, 5×6, 6×7=42)."
        },
        {
            question: "If in a code language, 'CAT' is written as '3120', how will 'DOG' be written?",
            options: ["4157", "4158", "4147", "3157"],
            answer: "4157",
            explanation: "Letters converted to alphabet positions: D=4, O=15, G=7 -> 4157."
        },
        {
            question: "A person walks 5 km North, turns right and walks 12 km. What is the shortest distance from the starting point?",
            options: ["13 km", "15 km", "17 km", "10 km"],
            answer: "13 km",
            explanation: "Using Pythagoras theorem: √(5² + 12²) = √(25 + 144) = √169 = 13 km."
        }
    ],

    "Verbal Ability": [
        {
            question: "Choose the synonym for 'METICULOUS':",
            options: ["Careless", "Thorough & Careful", "Rapid", "Arrogant"],
            answer: "Thorough & Careful",
            explanation: "Meticulous means showing great attention to detail; very careful and precise."
        },
        {
            question: "Find the error: 'Neither of the two candidates (A) / are eligible (B) / for the software job (C) / No error (D)'",
            options: ["A", "B", "C", "D"],
            answer: "B",
            explanation: "'Neither' takes a singular verb. 'are eligible' should be 'is eligible'."
        },
        {
            question: "Choose the antonym for 'BENEVOLENT':",
            options: ["Kind", "Malevolent", "Generous", "Helpful"],
            answer: "Malevolent",
            explanation: "Benevolent means kind and well-meaning; Malevolent means having or showing a wish to do evil to others."
        }
    ],

    "Coding & DSA": [
        {
            question: "What is the worst-case time complexity of QuickSort?",
            options: ["O(N log N)", "O(N)", "O(N²)", "O(log N)"],
            answer: "O(N²)",
            explanation: "QuickSort degrades to O(N²) when the selected pivot is the extreme (smallest or largest) element in an already sorted array."
        },
        {
            question: "Which data structure is used to implement Breadth-First Search (BFS) in a graph?",
            options: ["Stack", "Queue", "Priority Queue", "Binary Search Tree"],
            answer: "Queue",
            explanation: "BFS explores neighbor vertices level by level using a FIFO Queue."
        },
        {
            question: "What is the time complexity of searching an element in a balanced Binary Search Tree (AVL / Red-Black)?",
            options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
            answer: "O(log N)",
            explanation: "In a balanced BST of height h, search takes O(h) = O(log N)."
        },
        {
            question: "Which problem can be solved in O(N) using a Monotonic Stack?",
            options: ["Next Greater Element", "Binary Search", "Dijkstra Algorithm", "Kruskal Algorithm"],
            answer: "Next Greater Element",
            explanation: "A monotonic decreasing stack keeps potential next greater candidates and resolves each element in amortized O(1) time."
        }
    ],

    "SQL & DBMS": [
        {
            question: "Which clause in SQL is used to filter aggregated group records?",
            options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"],
            answer: "HAVING",
            explanation: "WHERE filters rows before aggregation; HAVING filters aggregated groups (e.g. HAVING COUNT(*) > 5)."
        },
        {
            question: "Which normal form requires the removal of transitive dependencies (X -> Y and Y -> Z)?",
            options: ["1NF", "2NF", "3NF", "BCNF"],
            answer: "3NF",
            explanation: "3NF requires the relation to be in 2NF and contain no transitive dependencies of non-prime attributes on candidate keys."
        },
        {
            question: "What is the difference between DELETE and TRUNCATE in SQL?",
            options: [
                "DELETE is DDL while TRUNCATE is DML",
                "DELETE can be rolled back row-by-row; TRUNCATE is faster DDL that deallocates pages",
                "TRUNCATE requires a WHERE clause",
                "There is no difference"
            ],
            answer: "DELETE can be rolled back row-by-row; TRUNCATE is faster DDL that deallocates pages",
            explanation: "DELETE is a DML statement logging individual row deletions; TRUNCATE is a DDL statement that resets the table storage."
        },
        {
            question: "Which ACID property ensures that transactions are either fully committed or completely rolled back?",
            options: ["Atomicity", "Consistency", "Isolation", "Durability"],
            answer: "Atomicity",
            explanation: "Atomicity ('all or nothing') ensures that if any operation fails, the entire transaction is aborted."
        }
    ],

    "OOPS (Java)": [
        {
            question: "Which OOPS concept binds data and methods together into a single unit and restricts direct access using private access modifiers?",
            options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
            answer: "Encapsulation",
            explanation: "Encapsulation is the bundling of data and methods that operate on that data within a class, hiding internal state via getters and setters."
        },
        {
            question: "Can an abstract class in Java have a constructor?",
            options: ["No, abstract classes cannot have constructors", "Yes, called via super() during subclass instantiation", "Only if it is static", "Only if it implements an interface"],
            answer: "Yes, called via super() during subclass instantiation",
            explanation: "Abstract classes have constructors to initialize fields when a concrete subclass object is created via super()."
        },
        {
            question: "Which keyword prevents a class from being inherited in Java?",
            options: ["static", "final", "abstract", "const"],
            answer: "final",
            explanation: "A class declared as 'final' cannot be extended or subclassed (e.g., java.lang.String)."
        }
    ],

    "Computer Networks": [
        {
            question: "At which OSI layer does the TCP protocol operate?",
            options: ["Network Layer", "Transport Layer", "Data Link Layer", "Application Layer"],
            answer: "Transport Layer",
            explanation: "TCP and UDP are Transport Layer (Layer 4) protocols responsible for end-to-end communication."
        },
        {
            question: "What is the default port number for secure HTTPS communication?",
            options: ["80", "22", "443", "8080"],
            answer: "443",
            explanation: "HTTP operates on port 80; secure HTTPS (HTTP over TLS/SSL) operates on port 443."
        },
        {
            question: "Which protocol resolves an IP address to a physical MAC address on a local network?",
            options: ["DNS", "DHCP", "ARP", "ICMP"],
            answer: "ARP",
            explanation: "Address Resolution Protocol (ARP) translates a Layer 3 IPv4 address to a Layer 2 MAC address."
        },
        {
            question: "What is the sequence of packets in a standard TCP 3-Way Handshake?",
            options: ["ACK -> SYN -> SYN-ACK", "SYN -> SYN-ACK -> ACK", "FIN -> ACK -> FIN-ACK", "SYN -> ACK -> DATA"],
            answer: "SYN -> SYN-ACK -> ACK",
            explanation: "Connection begins with Client sending SYN, Server replying with SYN-ACK, and Client acknowledging with ACK."
        }
    ],

    "Operating Systems": [
        {
            question: "What is the condition where increasing the number of page frames results in an increased number of page faults under FIFO?",
            options: ["Thrashing", "Belady's Anomaly", "Convoy Effect", "Starvation"],
            answer: "Belady's Anomaly",
            explanation: "Belady's Anomaly is a counter-intuitive phenomenon where allocating more physical frames increases page faults in FIFO replacement."
        },
        {
            question: "Which algorithm is used by an OS for Deadlock Avoidance by checking for a Safe State?",
            options: ["Round Robin", "Dijkstra SPF", "Banker's Algorithm", "Peterson's Algorithm"],
            answer: "Banker's Algorithm",
            explanation: "Banker's Algorithm simulates resource allocation for maximum possible claims to ensure the system never enters an unsafe state."
        },
        {
            question: "What is a major advantage of Threads over Processes?",
            options: [
                "Threads have isolated address spaces",
                "Lower creation and context switching overhead due to shared memory",
                "Threads do not need CPU scheduling",
                "Threads cannot crash each other"
            ],
            answer: "Lower creation and context switching overhead due to shared memory",
            explanation: "Threads within the same process share code, data, and heap, making creation and context switching significantly faster."
        }
    ]

};