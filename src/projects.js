// Newest first. The homepage features the first three entries.
export const projects = [
  {
    slug: "unity-grid",
    title: "Unity-Grid",
    repo: "Unity-Grid",
    image: "unity-grid",
    demo: "https://unity-grid-qqev.vercel.app/",
    team: true,
    contribution: "I built personal dashboards and department workspaces, added a faculty directory and forum member profiles, and improved account reviews and directory loading.",
    evidence: [
      ["Dashboard and account review changes", "commit/7c6fc6ef40a1bb601498a2ab4e40fea60b20dd82"],
      ["Department workspace", "commit/dd3069280baac55c2f9c25ed888a5bd353e8d621"],
      ["Faculty directory and member profiles", "commit/9ec7fddbb69a60288cbc1c83b98174f5a17f37fc"],
    ],
    architecture: ["React dashboard", "Express API", "MongoDB tickets", "Socket.IO chat"],
    tradeoff: "A ticket gives volunteers a durable record of responsibility and progress. A chat is faster for questions, but a new message alone cannot tell a coordinator whether a request has been resolved.",
    tags: ["React", "Express", "MongoDB", "Socket.IO"],
    summary:
      "A campus network for clubs, blood donors and relief teams. I built dashboards, department workspaces and the faculty directory.",
    problem:
      "A request for help can disappear in a busy campus group chat. During a flood, volunteers need to know which requests are urgent, which are already being handled and where help is still needed.",
    decision:
      "Our team built a React client and an Express API around a shared MongoDB database. We kept crisis tickets separate from chat messages. Each ticket records priority, status and field notes, while Socket.IO supports live conversations between participants.",
    flow: [
      "Submit a request",
      "Review priority",
      "Record field updates",
      "Resolve the ticket",
    ],
    result:
      "Coordinators can follow a request from Open to In Progress to Resolved without reconstructing its history from messages. The same platform also keeps records of relief donations and expenses.",
    next: "I would test how the team sees a ticket when two volunteers update it at once or one reconnects after losing mobile coverage.",
  },
  {
    slug: "eventsphere",
    title: "EventSphere",
    repo: "EventSphere",
    demo: "https://eventsphere-bd.onrender.com/",
    image: "eventsphere",
    gallery: [
      ["eventsphere.png", "Homepage", "Discover events and services by category."],
      ["eventsphere-explore.jpg", "Explore", "Compare listings before opening an event."],
      ["eventsphere-details.jpg", "Event details", "Inspect an individual listing and its booking options."],
    ],
    contribution: "I worked on the PHP booking repository, including how it checks inventory and handles repeat requests.",
    evidence: [
      ["Booking repository", "blob/51d52699e15af9c85c840d2cc9a9ae9ee65ef7fb/backend/src/Repositories/BookingRepository.php"],
      ["Booking implementation history", "commit/7a779541eeb63c5ea5d4ff63b38e637196632ae9"],
    ],
    architecture: ["Next.js booking form", "Slim API", "MySQL event lock", "Booking record"],
    tradeoff: "The API locks the event row before checking capacity. This serializes inventory changes for one event, even for separate service dates. A retry with the same customer, event and request ID returns the original booking if the date and quantity match.",
    tags: ["Next.js", "TypeScript", "PHP", "MySQL", "Better Auth"],
    summary:
      "An event marketplace for Bangladesh. Customers compare concerts, workshops, venues and wedding packages by date, location, budget and group size.",
    problem:
      "A venue that fits a customer’s budget may have no space on the requested date. Customers and organizers need a clear distinction between a booking request and a confirmed reservation.",
    decision:
      "The Next.js frontend handles sign-in with Better Auth. A PHP API built with Slim manages listings and reservations. Both services share a MySQL-compatible database. Each request starts as Pending until the organizer confirms or rejects it.",
    flow: [
      "Filter listings",
      "Request a booking",
      "Organizer reviews",
      "Track booking status",
    ],
    result:
      "Customers see prices in Bangladeshi taka and schedules in Dhaka time. They can track requests and review completed bookings. Administrators can verify organizers and moderate reviews.",
    next: "Submit two requests for the last ticket at the same time. Only one should reserve it. Replay the winning request ID and check that the booking count stays at one.",
  },
  {
    slug: "campuschat",
    title: "CampusChat",
    repo: "CampusChat",
    logo: true,
    contribution: "I built the Python server and browser client for a chat room that runs on a shared local network.",
    evidence: [
      ["Python server", "blob/7581373f56bb262adb88c86bc06deab56731638d/server.py"],
      ["Browser client", "blob/7581373f56bb262adb88c86bc06deab56731638d/static/app.js"],
    ],
    architecture: ["Browser · POST", "Python + SQLite", "SSE notification", "Browser · GET"],
    tradeoff: "The notification tells the recipient when to request a fresh conversation. That costs an extra HTTP request, but the receiving browser can use the same read path when it first joins and when new messages arrive.",
    guide: "DEMO_BANGLA.md",
    tags: ["Python", "SQLite", "JavaScript", "HTML", "CSS"],
    summary:
      "A browser-based chat app for a shared Wi-Fi network or mobile hotspot. A laptop hosts the room, and classmates join from their phones with a QR code.",
    problem:
      "For a networking demonstration, classmates needed to exchange messages between devices without a cloud server or a separate app installation. The project also needed to make the path of a message easy to explain.",
    decision:
      "The sender’s browser posts a message over HTTP. The Python server checks access and saves it in SQLite. A Server-Sent Event tells the receiving browser to fetch the updated conversation, so it does not have to poll continuously.",
    flow: [
      "Send HTTP POST",
      "Save to SQLite",
      "Notify via SSE",
      "Fetch with HTTP GET",
    ],
    result:
      "Guests join through a ten-minute invite and can use direct messages, groups, replies and attachments. The host can send announcements. The demo also runs on localhost. It uses unencrypted HTTP, so it is intended for trusted networks.",
    next: "I would disconnect a phone mid-conversation, reconnect it and check that messages appear in order without gaps or duplicates.",
  },
  {
    slug: "fitness-for-life",
    title: "Fitness For Life",
    image: "fitness-for-life-client",
    demo: "https://fitness-for-life-client.vercel.app/",
    repo: "Fitness-For-Life-Client",
    architecture: ["Next.js client", "Stripe Checkout", "Node.js verification", "MongoDB roster"],
    tradeoff: "A browser can close after payment. The server needs a durable payment reference to distinguish a retry from a second purchase and to reconcile the roster with completed transactions.",
    server: "fitness-for-life-server",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe", "Better Auth"],
    summary:
      "A fitness platform where members book classes, trainers manage rosters and admins approve programs.",
    problem:
      "A member can start checkout without finishing it. Counting that visit as a booking would leave the trainer with a roster that includes unpaid places.",
    decision:
      "I used Stripe Checkout for payment and kept booking confirmation on the server. The platform records a successful booking, updates the class count and shows the member that the class is already booked.",
    flow: [
      "Member selects a class",
      "Stripe Checkout",
      "Server confirms payment",
      "Roster and booking count",
    ],
    result:
      "Members can find paid classes in their dashboard. Trainers see enrolled students, while administrators can review payments and moderate listings.",
    next: "I would test repeated payment notifications and verify that a retry cannot increment the booking count twice.",
  },
  {
    slug: "studynook",
    title: "StudyNook",
    image: "studynook-hazel",
    demo: "https://studynook-hazel.vercel.app/",
    repo: "studynook",
    architecture: ["Next.js search", "Express API", "MongoDB bookings", "Availability response"],
    tradeoff: "Treat the end of a slot as exclusive. A 10–11 booking and an 11–12 booking can share a boundary. A read followed by a separate write still leaves a race if two people submit at once.",
    server: "studynook-server",
    tags: ["Next.js", "Express", "MongoDB", "JWT"],
    summary:
      "A study room finder with amenity filters, time conflict checks and personal reservation dashboards.",
    problem:
      "Two students can choose different start times and still request the same room for part of the same hour. A match on the start time alone misses that overlap.",
    decision:
      "I scoped the reservation check to the requested room and date, then compared the requested time range with existing slots. The Express API also checks ownership before allowing a listing to be edited or removed.",
    flow: [
      "Room and time selection",
      "Express booking API",
      "MongoDB overlap check",
      "Reservation or conflict",
    ],
    result:
      "Students can narrow rooms by amenities, floor and hourly rate, check a slot and manage their bookings from one dashboard.",
    next: "I would test simultaneous requests for the last available slot and add a database constraint for any race conditions.",
  },
  {
    slug: "book-hopper",
    title: "Book Hopper",
    image: "book-hopper-k",
    demo: "https://book-hopper-k.vercel.app/",
    repo: "Book-Hopper-k",
    architecture: ["Public catalog", "Search and filters", "Book details", "Authenticated profile"],
    tradeoff: "Keeping filters in the page makes browsing simple, but a copied link can lose the selected category. URL parameters would make those searches repeatable.",
    evidence: [["Catalog search component", "blob/HEAD/src/app/allbook/SearchBox.jsx"]],
    tags: ["Next.js", "Tailwind CSS", "Better Auth", "Swiper"],
    summary:
      "A digital library for discovering books by category, browsing featured titles and managing a reader profile.",
    problem:
      "Readers need to explore a catalog quickly on a phone. Requiring an account before showing the collection would add friction to every search.",
    decision:
      "I separated public browsing from protected profile pages. Category filters and search update the result count as readers refine a query, while Better Auth handles email and Google sign-in for account changes.",
    flow: [
      "Browse catalog",
      "Search and filter",
      "Choose a title",
      "View book details",
    ],
    result:
      "Readers can browse featured books with touch controls, clear a search and return to the collection. Signed-in users can also edit their profile.",
    next: "I would save filter state in the URL so a reader can share a search and return to the same results.",
  },
];
