export const projects = [
  {
    slug: "fitness-for-life",
    title: "Fitness For Life",
    site: "fitness-for-life-client",
    repo: "Fitness-For-Life-Client",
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
    site: "studynook-hazel",
    repo: "studynook",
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
    site: "book-hopper-k",
    repo: "Book-Hopper-k",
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
