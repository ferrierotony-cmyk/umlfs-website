/* UMLFS public site content.
   Only approved, public information goes in this file. It is generated from the
   "Website Feed" tab of the Ops Hub sheet. Edit that tab, set Show on site to Yes,
   then ask any of the club AIs to "sync the website". Never paste private sheet data here. */
window.SITE = {
  updated: "2026-12-09",
  email: "umlfinances@gmail.com",
  /* Contact form, a Google Form owned by the club Gmail. Responses land in that account. */
  form: "https://docs.google.com/forms/d/e/1FAIpQLSf3FAqVRzTv-XMqkbtN6PPGnIem5p6Q38_PrPuDrjcW__thnQ/viewform",
  /* Newsletter signup and alumni story form. Responses go to the club inbox. */
  signup: "https://docs.google.com/forms/d/e/1FAIpQLScwPXenNWeN2FXo3mi3qGIAWBUZT2bGTikN2Wa1LyovaPCXwg/viewform",
  join: "https://uml.campusgroups.com/finance/club_signup",
  campusgroups: "https://uml.campusgroups.com/finance",
  linkedin: "https://www.linkedin.com/company/finance-society-uml/",
  /* Club Instagram profile link. Blank hides the Instagram icon and links. */
  instagram: "https://www.instagram.com/financesocietyuml/",
  linkedinDocs: "https://www.linkedin.com/company/finance-society-uml/posts/?feedView=documents",

  /* Fall semester window used to count "Events and trips this fall". Update each semester. */
  semester: ["2026-08-01", "2026-12-31"],

  /* [number, label, icon]. "autoEvents" counts events in the semester window above. "auto" counts the newsletters in the research list below. Icons: people, calendar, chart */
  stats: [
    ["500+", "Members", "people"],
    ["autoEvents", "Events and trips this fall", "calendar"],
    ["auto", "Weekly Market Briefs", "chart"]
  ],

  /* Official 2026-2027 executive board, as announced in the Meet the E-Board post.
     Photos come from that post. Add linkedin only with each person's OK. */
  board: [
    { name: "Tony Ferriero", role: "President", year: "2027", photo: "img/board/tony-ferriero.jpg",
      owns: "Leads the club, its firm relationships, conferences and competitions.",
      exp: "Debt Capital Markets Analyst Intern at Finsight Group",
      bio: "Senior in the Manning School of Business studying finance and marketing, and a Bloomberg Terminal Assistant.",
      linkedin: "https://www.linkedin.com/in/anthony-ferriero" },
    { name: "Anna Bethune", role: "Vice President", year: "2027", photo: "img/board/anna-bethune.jpg",
      owns: "Runs club operations alongside the president.", exp: "Financial Analyst Intern at Fidelity", bio: "", linkedin: "" },
    { name: "Christina Tenta", role: "Secretary", year: "2028", photo: "img/board/christina-tenta.jpg",
      owns: "Meeting notes, records and member communication.", exp: "Intern at Hellenic Rehab and Nursing Center", bio: "", linkedin: "" },
    { name: "Pratham Jariwala", role: "Director of Development", year: "2027", photo: "img/board/pratham-jariwala.jpg",
      owns: "Partnerships and volunteer outreach.", exp: "Co-author of a research report on the SpaceX IPO", bio: "", linkedin: "" },
    { name: "Colby Julsonnet", role: "Treasurer", year: "2027", photo: "img/board/colby-julsonnet.jpg",
      owns: "Budget, reimbursements and SGA grants.", exp: "Casualty Claims Intern at The Hanover Insurance Group", bio: "", linkedin: "" },
    { name: "Aleena Baig", role: "Marketing Director", year: "2027", photo: "img/board/aleena-baig.jpg",
      owns: "Flyers, social media and event promotion.", exp: "Assistant Director at Bobbles and Lace", bio: "", linkedin: "" },
    { name: "Regina Wasaidy", role: "Marketing Director", year: "2028", photo: "img/board/regina-wasaidy.jpg",
      owns: "Flyers, social media and event promotion.", exp: "Audit and Assurance Intern at Deloitte", bio: "", linkedin: "" },
    { name: "Ricky Wang", role: "Event Coordinator", year: "2029", photo: "img/board/ricky-wang.jpg",
      owns: "Event logistics, rooms and check-in, and co-leads the analyst team.", exp: "Builds his own stock pitch decks", bio: "", linkedin: "" },
    { name: "Derek Zeena", role: "Event Coordinator", year: "2027", photo: "img/board/derek-zeena.jpg",
      owns: "Event logistics and club merchandise.", exp: "Service Representative at WestFit", bio: "", linkedin: "" },
    { name: "John Gibbons", role: "Corporate Relations", year: "2029", photo: "img/board/john-gibbons.jpg",
      owns: "Reaches out to speakers and firms, and co-leads the analyst team.", exp: "Sales Manager at ACE Hardware", bio: "", linkedin: "" }
  ],

  /* Analyst team, as credited on the Weekly Market Brief. Photos are their LinkedIn headshots. */
  analysts: [
    { name: "Andre Pacheco", role: "Research Analyst", photo: "img/analysts/andre-pacheco.jpg" },
    { name: "Olivia Costello", role: "Research Analyst", photo: "img/analysts/olivia-costello.jpg" },
    { name: "Andy Gerasimov", role: "Research Analyst", photo: "img/analysts/andy-gerasimov.jpg" },
    { name: "Anthony Massaro", role: "Research Analyst", photo: "img/analysts/anthony-massaro.jpg" }
  ],
  analystEditors: "Edited by Ricky Wang and John Gibbons",

  /* status: upcoming or past. Only confirmed, public events. No tentative events, no internal meetings. */
  events: [
    { id: "trivia-2026", title: "Closing the Books Trivia Night", date: "2026-12-07", start: "17:00", end: "19:00",
      cat: "Networking", loc: "Alumni Hall, UMass Lowell", attire: "Quarter zips or business casual",
      details: "End of semester trivia with clubs across campus.", reg: "", status: "upcoming" },
    { id: "loomis-2027", title: "Loomis Sayles Site Visit", date: "2027-02-23", start: "10:00", end: "11:30",
      cat: "Site visit", loc: "One Financial Center, Boston", attire: "Business professional. Navy suit.",
      details: "A panel of four and a tour of the sales and trading floor at one of Boston's biggest fixed income and equity managers. About 15 seats are open to members by application, with a resume. Applications open Jan 19 and close Jan 30. We take the commuter rail from Lowell around 8 AM.",
      reg: "Application opens Jan 19. The link goes out on CampusGroups.", status: "upcoming" },

    { id: "roast-2026", title: "Resume Roast", date: "2026-09-14", cat: "Workshop", loc: "UMass Lowell",
      details: "Live resume reviews with the Accounting Society and the Career and Co-op Center.", status: "past" },
    { id: "babylon-2026", title: "From Gold to Tokens", date: "2026-09-21", cat: "Speaker", loc: "UMass Lowell",
      details: "Prof. Ravi Jain, CFA, on The Richest Man in Babylon and how wealth and markets have changed. With the Donahue Center for Business Ethics.", status: "past" },
    { id: "bftw-2026", title: "Boston Fintech Week", date: "2026-09-22", cat: "Conference", loc: "Federal Reserve Bank of Boston",
      details: "Members went to the Fintech Sandbox student career and networking day at the Boston Fed.", status: "past" },
    { id: "fintech-thinks-2026", title: "Fintech That Thinks Career Summit", date: "2026-09-25", cat: "Conference", loc: "Federal Reserve Bank of Boston",
      details: "A student career and networking summit at the Boston Fed. The Dean's Office ran a bus for members.", status: "past" },
    { id: "kinsley-2026", title: "Develop Your Corporate Financial Acumen", date: "2026-10-01", cat: "Speaker", loc: "UMass Lowell",
      details: "Kim Kinsley of Pratt and Whitney on corporate finance. With the Shah Academy and the Rist DifferenceMaker Institute.", status: "past" },
    { id: "linkedin-2026", title: "LinkedIn Workshop", date: "2026-10-28", cat: "Workshop", loc: "Pulichino Tong Business Center",
      details: "Live LinkedIn profile reviews and free headshots. With the Real Estate Network Association.", status: "past",
      photo: "img/workshop-stage.jpg" },
    { id: "fireside-2026", title: "The Future of Trading on Wall Street", date: "2026-11-19", cat: "Speaker", loc: "UMass Lowell",
      details: "A fireside chat on 24 hour trading with Jimmy McGrail of IntelligentCross and Anthony Fortunato of Instinet.", status: "past",
      photo: "img/fireside.jpg" },
    { id: "ai-2026", title: "AI Portfolio Builder Workshop", date: "2026-12-02", cat: "Workshop", loc: "UMass Lowell",
      details: "Building portfolios with AI tools, plus a holiday potluck with other clubs.", status: "past" }
  ],

  /* Firms the CLUB has a real tie to. Only add a firm here if it spoke at, hosted, or ran something
     with the club, or a current board member interned there. Personal networking contacts don't count. */
  connections: [
    { name: "Loomis Sayles", logo: "img/logos/loomis-sayles.svg", tag: "Site visit, Feb 2027", group: "industry" },
    { name: "Federal Reserve Bank of Boston", logo: "img/logos/boston-fed.svg", tag: "Boston Fintech Week", group: "industry" },
    { name: "Fintech Sandbox", logo: "img/logos/fintech-sandbox.svg", tag: "Boston Fintech Week", group: "industry" },
    { name: "IntelligentCross", logo: "img/logos/intelligentcross.png", tag: "Speaker, Nov 2026", group: "industry" },
    { name: "Instinet", logo: "img/logos/instinet.svg", tag: "Speakers, 2024 and 2026", group: "industry" },
    { name: "Pratt & Whitney", logo: "img/logos/pratt-whitney.svg", tag: "Speaker, Oct 2026", group: "industry" },
    { name: "Bloomberg", logo: "img/logos/bloomberg.svg", tag: "Global Trading Challenge", group: "industry" },
    { name: "Cboe Global Markets", logo: "img/logos/cboe.svg", tag: "Trading floor tour, 2022", group: "industry" },
    { name: "Fidelity Investments", logo: "img/logos/fidelity.svg", tag: "Board internship", group: "board" },
    { name: "Deloitte", logo: "img/logos/deloitte.svg", tag: "Board internship", group: "board" },
    { name: "The Hanover Insurance Group", logo: "img/logos/hanover.svg", tag: "Board internship", group: "board" },
    { name: "Finsight", logo: "img/logos/finsight.svg", tag: "Board internship", group: "board" },
    /* Text-only tiles, no logo needed. "leaders": where past club presidents and founders work now.
       "alumni": firms where UMass Lowell finance alumni work, from alumni speakers and public LinkedIn profiles. */
    { name: "Wells Fargo", group: "leaders" },
    { name: "Brown Brothers Harriman", group: "leaders" },
    { name: "Edward Jones", group: "leaders" },
    { name: "DeCypher Financials", group: "leaders" },
    { name: "J.P. Morgan Private Bank", group: "alumni" },
    { name: "Natixis Investment Managers", group: "alumni" },
    { name: "Loomis Sayles", group: "alumni" },
    { name: "Morgan Stanley", group: "alumni" },
    { name: "Bank of America", group: "alumni" },
    { name: "Citi", group: "alumni" },
    { name: "BNY", group: "alumni" },
    { name: "Moody's", group: "alumni" },
    { name: "UBS", group: "alumni" },
    { name: "MFS", group: "alumni" },
    { name: "RBC", group: "alumni" },
    { name: "Franklin Templeton", group: "alumni" }
  ],

  /* Past speakers wall on the Alumni page. Every line comes from a public club or UML post. Newest first. */
  speakers: [
    { name: "Jimmy McGrail", firm: "IntelligentCross", when: "Nov 2026" },
    { name: "Anthony Fortunato", firm: "Instinet", when: "Nov 2026" },
    { name: "Kim Kinsley", firm: "Pratt and Whitney, Chairperson of IAE", when: "Oct 2026" },
    { name: "Prof. Ravi Jain, CFA", firm: "Manning School of Business", when: "Sept 2026" },
    { name: "Melda Baran Mergen, CFA, CAIA", firm: "Columbia Threadneedle Investments", when: "Apr 2026" },
    { name: "Neil Cremin and Vincent Mirasolo", firm: "NewFed Mortgage", when: "Mortgage banking workshop, Apr 2026" },
    { name: "Brendan Stamm", firm: "Liberty Mutual Insurance", when: "Mar 2026" },
    { name: "Kerri Borges", firm: "Rockland Trust", when: "Mar 2026" },
    { name: "Bonnie Bate '02", firm: "Natixis Investment Managers", when: "Feb 2025, Oct 2025 and Mar 2026" },
    { name: "Amie Stevens '07", firm: "J.P. Morgan Private Bank", when: "Dec 2025 and Mar 2026" },
    { name: "Annita Tanini '92, '00", firm: "Keros Therapeutics", when: "Women in Finance panel, Mar 2026" },
    { name: "Darcie Sunnerberg '87", firm: "Loomis, Sayles and Company", when: "Panel moderator, Mar 2026" },
    { name: "Thomas Crowley", firm: "Product leader in blockchain, AI and fintech", when: "Feb 2026" },
    { name: "Lindsey Kent, CFP", firm: "Fidelity Investments", when: "Nov 2025" },
    { name: "Sean Bridgeo", firm: "CFO, Veson Nautical", when: "Nov 2025" },
    { name: "Amanda Muldoon", firm: "Dun and Bradstreet", when: "Nov 2025" },
    { name: "Lauren Todd", firm: "Jeanne D'Arc Credit Union", when: "Oct 2025" },
    { name: "Scott Fiore", firm: "Wells Fargo Capital Finance", when: "Feb 2025" },
    { name: "Richard Grande '72, '80", firm: "J.P. Morgan Wealth Management", when: "Dec 2024" },
    { name: "Prof. Kevin Willet", firm: "Manning School of Business", when: "Mar 2024" },
    { name: "Lorna Boucher '86", firm: "Imperative Execution", when: "2024" },
    { name: "Roma Aurora '18, '20", firm: "Instinet", when: "2024" },
    { name: "Andrew DeMartino", firm: "Atlas SP Partners", when: "Sept 2023" }
  ],

  /* Manning School finance results, each with a UML source. These are school teams, not club teams. */
  wins: [
    { when: "2025", title: "Student Managed Fund champions", text: "UMass Lowell's student-run investment group won the UMass Foundation's annual Student Managed Fund competition.",
      link: "https://www.uml.edu/msb/departments/finance/news.aspx", src: "UML Finance News" },
    { when: "2018 and earlier", title: "Five Student Managed Fund titles", text: "From the competition's start in 2008 through 2018, UMass Lowell won it five times and finished second five more.",
      link: "https://www.uml.edu/News/stories/2019/Student-Managed-Fund-Wins.aspx", src: "UML News" },
    { when: "2021", title: "Top 8% in the Bloomberg Trading Challenge", text: "Five Manning students finished in the top 8% of nearly 500 teams worldwide in the school's first entry.",
      link: "https://www.uml.edu/news/stories/2022/manning-students-take-on-bloomberg-trading-challenge.aspx", src: "UML News" }
  ],

  /* Club history. Every line has a public source or is the club's own record. */
  history: [
    { when: "Jan 2013", title: "The club is founded", text: "Founded by Mike Rinaldi, who grew it from one member to more than 70 in two years, built a seven person management team and brought in more than 10 speakers." },
    { when: "Nov 2016", title: "Putnam Investments in the room", text: "A club officer interning at Putnam Investments brought a colleague to a Finance Society meeting to talk about working in the business.",
      link: "https://blogs.uml.edu/msb-blog/", src: "Manning School blog" },
    { when: "2016 to 2020", title: "A president turned founder", text: "Otavio Mayole, class of 2020, served as club president. He went on to co-found DeCypher Financials, an accounting firm for online creators.",
      link: "https://www.uml.edu/news/stories/2026/business-alumni-create-decypher-financials.aspx", src: "UML News" },
    { when: "Oct 2022", title: "Chicago and the Cboe trading floor", text: "Members went to the SMIFC student investment conference in Chicago with the Real Estate Network Association and toured the Cboe Global Markets trading floor.",
      link: "https://www.uml.edu/news/stories/2022/finance-students-attend-smifc-conference.aspx", src: "UML News" },
    { when: "Fall 2023", title: "Wells Fargo, RTX and Atlas SP", text: "A busy fall of speakers: Andrew DeMartino of Atlas SP in September, then Wells Fargo speakers with UML MCG and an RTX info session in October." },
    { when: "Early 2024", title: "Alumni fireside chat", text: "Co-hosted with the International Business Association. About 50 students heard alumni Lorna Boucher of Imperative Execution and Roma Aurora of Instinet.",
      link: "https://www.uml.edu/news/stories/2024/business-alumni-share-career-advice.aspx", src: "UML News" },
    { when: "Feb 2025", title: "Scott Fiore of Wells Fargo", text: "Scott Fiore, Managing Director at Wells Fargo Capital Finance, spoke to the club." },
    { when: "Fall 2025", title: "Alumni and advisors in the room", text: "Bonnie Bate of Natixis spoke in October, Lindsey Kent of Fidelity came in November with Joy Tong Women in Business, and Amie Stevens of J.P. Morgan Private Bank closed the semester in December." },
    { when: "Apr 2026", title: "A rebuilt e-board", text: "A new board took over and rebuilt the club around speakers, firm visits and research." },
    { when: "Sept 2026", title: "Boston Fintech Week", text: "Members went to the Fintech Sandbox day and the Fintech That Thinks career summit at the Federal Reserve Bank of Boston." },
    { when: "Fall 2026", title: "500+ members", text: "Membership passed 500, up more than 200 since April. The analyst team launched the Weekly Market Brief." },
    { when: "Nov 2026", title: "Wall Street comes to Lowell", text: "Managing directors from IntelligentCross and Instinet led a fireside chat on 24 hour trading." },
    { when: "Feb 2027", title: "Loomis Sayles", text: "Our first firm visit of 2027: a panel and the sales and trading floor at One Financial Center." }
  ],

  /* Research and newsletter archive. Add an entry when a piece is approved for public release. */
  research: [
    { date: "Nov 23, 2026", cat: "Newsletter", issue: "Issue 6", title: "Stocks Fell Hard on AI Worries. The Fed Still Wants to Hike.",
      summary: "NVIDIA beat earnings and still fell 22.9%. The S&P 500 lost 8.6% and the Nasdaq 10.0% while money moved into Treasuries and the 10-year yield fell 23 bp to 4.92%.",
      week: "Week ending Nov 20", img: "img/research/brief-06.jpg" },
    { date: "Nov 16, 2026", cat: "Newsletter", issue: "Issue 5", title: "Stocks Bounced Back. The Bond Market Is Bracing for a Fed Hike.",
      summary: "Hot October inflation sent the 10-year yield to 5.15% even as stocks rallied. Stock of the week: NVIDIA. Credit corner: why borrowing got pricier while spreads tightened.",
      week: "Nov 6 to Nov 13", img: "img/research/brief-05.jpg" },
    { date: "Nov 9, 2026", cat: "Newsletter", issue: "Issue 4", title: "Oil Plunged. Tech Sold Off. Strong Jobs Kept Rate Hikes in Play.",
      summary: "Oil fell about 13%, the Nasdaq dropped 3.4% and payrolls came in at 165K against 65K expected. Stock of the week: AppLovin. Credit corner: Meta's $15B bond deal.",
      week: "Week ending Nov 6", img: "img/research/brief-04.jpg" },
    { date: "Nov 2, 2026", cat: "Newsletter", issue: "Issue 3", title: "Tech Sold Off, Oil Stayed Above $100, and the Fed's Next Move May Be a Hike.",
      summary: "AI spending worries pushed the Nasdaq down 2.00% while oil held above $100. Stock of the week: General Motors, up 15.12%.",
      week: "Oct 23 to Oct 30", img: "img/research/brief-03.jpg" },
    { date: "Oct 26, 2026", cat: "Newsletter", issue: "Issue 2", title: "Tech Sank. Bonds Rallied. Then Oil Surged.",
      summary: "Meta's earnings and AI spending, how Treasury prices and yields move together, oil supply risk and inflation, and corporate credit.",
      week: "Oct 19 to Oct 23", img: "img/research/brief-02.jpg" },
    { date: "Oct 19, 2026", cat: "Newsletter", issue: "Issue 1", title: "Bond Yields Fell. Stocks Still Dropped.",
      summary: "The 10-year yield fell 15 bp to 5.09% but the Nasdaq lost 4.48% as inflation, $100 oil and AI debt weighed on markets. CoreWeave fell about 25%.",
      week: "Oct 12 to Oct 16", img: "img/research/brief-01.jpg" },
    { date: "Oct 26, 2026", cat: "Case study", issue: "Case 1", title: "Is RXO Worth the Takeover Premium?",
      summary: "C.H. Robinson's $5.8 billion bid for RXO. Members built the deal model, tested the synergies and made a recommendation to the board. Best submission won a $50 gift card.",
      week: "M&A case, level 1", img: "img/research/case-01.jpg" }
  ],

  /* Home page quote carousel: past members and e-board on how the club helped them.
     Add a quote only after the person approves the exact words, how their name shows, and any photo.
     Format: { quote: "...", name: "First Last", role: "Class of 2026, Treasurer", now: "Analyst at Firm", photo: "img/quotes/first-last.jpg" }
     role, now and photo are optional. The section stays hidden while this list is empty. */
  quotes: [],

  /* Support page and the optional green bar at the top of every page.
     give: an official UMass Lowell link for the club account, only if the school gives you one. Never a personal Venmo or PayPal.
     store: the merch order link, once there is one.
     Blank give or store shows an "ask us" button that opens the contact form instead.
     promo: one short line for the bar. Blank hides the bar. */
  support: {
    give: "",
    store: "",
    promo: ""
  },

  competitions: [
    { name: "Bloomberg Global Trading Challenge", what: "Teams run a simulated portfolio on the Bloomberg Terminal against schools around the world.", when: "Fall", who: "Any student. Run at UML by Prof. Weicker.", note: "Members competed in fall 2026." },
    { name: "Stock pitch competitions", what: "Teams of three or four pitch one stock to judges from the industry, at schools around the country.", when: "Spring", who: "Undergrads, any major", note: "" },
    { name: "Credit pitch and credit rating competitions", what: "Instead of a stock, teams analyze a company's debt or assign it a credit rating.", when: "Spring", who: "Undergrads interested in credit", note: "" },
    { name: "CFA Institute Research Challenge", what: "A team writes a full equity research report and presents it to CFA charterholder judges.", when: "Starts each fall", who: "A team of three to five students with a faculty advisor", note: "" },
    { name: "Case competitions", what: "Short team cases on a real company or bank, often open to any major.", when: "Year round", who: "Any major", note: "" }
  ]
};
