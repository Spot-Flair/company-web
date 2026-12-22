import { photos } from "@/data/media";

type Pair = [title: string, text: string];

/** One article. Every article fills the same page layout (see ArticleBody). */
export type Article = {
  /** Follows the post's excerpt in the first paragraph; together they answer the title. */
  lead: string;
  opening: string;
  first: { title: string; text: string; quote: Pair; after: string };
  points: { title: string; intro: string; items: [point: string, detail: string, detail: string][] };
  steps: { title: string; intro: string; items: Pair[] };
  risks: { title: string; items: Pair[] };
  gains: { title: string; intro: string; items: string[] };
  final: { title: string; text: string };
  /** One wide picture, then a pair. */
  shots: [string, string, string];
};

export const articles: Record<string, Article> = {
  "choosing-a-web-stack": {
    lead: "For most new products, that means a well-known framework, one main language and a managed database.",
    opening: "A web stack is the set of tools a product is built and run with: the frontend framework, the backend, the database and the hosting. The right one depends less on what is newest and more on what your team can run with confidence.",
    first: { title: "Start with the product, not the tools", text: "Write down what the product has to do in its first year. A content site, a dashboard and a live chat place very different demands on the same tools.", quote: ["Choose the tools your team can fix on a bad day.", "A familiar stack beats a fashionable one when something breaks."], after: "Then list the limits you already have: the skills in the team, the budget, and any system the product must connect to." },
    points: { title: "What to compare", intro: "Three questions separate good options from risky ones:", items: [["Can you hire for it?", "Look at how many developers already use it.", "Rare tools make every handover harder."], ["Is it well looked after?", "Check for recent releases and clear upgrade guides.", "Read how security fixes are announced."], ["Can you leave it?", "Prefer standard SQL and open formats.", "Keep business rules out of vendor-only features."]] },
    steps: { title: "A simple way to decide", intro: "You can settle most stacks in a few days:", items: [["Shortlist", "Pick two options at most. More than that turns a decision into a research project."], ["Build one real screen", "Make the same small feature in each: sign in, load data, save a change. Problems show up quickly."], ["Write it down", "Record what you chose, what you rejected and why. The note saves the same debate next year."]] },
    risks: { title: "Common mistakes", items: [["Planning for millions.", "Build for the users you expect this year, and keep the parts easy to replace."], ["Too many services.", "One application is easier to change and debug than ten small ones."], ["Ignoring hosting.", "Check the running cost and the deployment steps before you commit."]] },
    gains: { title: "When Next.js is a good fit", intro: "Next.js, which this site is built with, suits products that need:", items: ["pages that load fast and can be found in search;", "public pages and a signed-in app in one codebase;", "a team that already knows React."] },
    final: { title: "In short", text: "Pick proven tools, test them on one real feature and write down the reason. If you would like a second opinion on your stack," },
    shots: [photos.code, photos.webdev, photos.laptop],
  },
  "frontend-performance-and-user-journeys": {
    lead: "Start with the pages where people decide to stay, sign up or pay.",
    opening: "Frontend performance is how quickly a page appears, responds and stays still while someone uses it. Google describes it with three measurements called Core Web Vitals, and they are a sensible place to begin.",
    first: { title: "Follow the journey, not the homepage", text: "People rarely judge a product by one page. They arrive, look around, compare and act, and a slow step anywhere can end the visit.", quote: ["Measure the steps that matter to the visitor.", "A fast homepage does not help if the checkout is slow."], after: "Write the main journey as a list of screens, then measure each one on a mid-range phone with a normal mobile connection." },
    points: { title: "The three numbers to know", intro: "Core Web Vitals measure loading, response and stability:", items: [["Largest Contentful Paint", "How long the main content takes to appear.", "Good is 2.5 seconds or less."], ["Interaction to Next Paint", "How quickly the page reacts to a tap or key press.", "Good is 200 milliseconds or less."], ["Cumulative Layout Shift", "How much the page jumps while it loads.", "Good is a score of 0.1 or less."]] },
    steps: { title: "Where to look first", intro: "Most slow pages have the same few causes:", items: [["Images", "Serve them at the size they are shown, in a modern format, and load the main one first."], ["JavaScript", "Send less of it. Split code by page and question every third-party script."], ["Fonts and layout", "Reserve space for images and text so nothing moves when they arrive."]] },
    risks: { title: "Traps to avoid", items: [["Testing on a fast laptop.", "It hides the delays that phone users feel."], ["Chasing a perfect score.", "A lab score is a guide. Data from real visitors is the result."], ["Fixing it once.", "Pages slow down again as features are added, so keep checking."]] },
    gains: { title: "What small fixes give you", intro: "Work on speed pays off in several places. It:", items: ["keeps visitors moving on slow connections;", "makes the product feel more reliable;", "supports search, where page experience is one of many signals."] },
    final: { title: "In short", text: "Pick one journey, measure each step on a real phone and fix the slowest one first. If you want help finding it," },
    shots: [photos.screens, photos.phone, photos.charts],
  },
  "design-systems-for-small-teams": {
    lead: "Begin with colours, type, spacing and a handful of components you already repeat.",
    opening: "A design system is a shared set of visual rules and ready-made components, with short notes on when to use them. Large companies staff whole teams for this. A small team needs far less.",
    first: { title: "Start from what you have", text: "Take screenshots of every screen and put similar parts side by side. You will probably find several buttons that should be one.", quote: ["Collect first, design second.", "The best first components are the ones you have already built three times."], after: "Agree on one version of each repeated part, name it clearly, and replace the others as you touch those screens." },
    points: { title: "What to include first", intro: "Three layers are enough to begin:", items: [["Design tokens", "Named values for colour, type and spacing.", "Change one value and every screen follows."], ["Core components", "Buttons, fields, cards and messages.", "Include hover, focus, error and disabled states."], ["Short guidance", "One or two sentences on when to use each.", "An example is better than a long rule."]] },
    steps: { title: "Keeping it alive", intro: "A system is only useful while people trust it:", items: [["Name an owner", "One person approves changes. It can be a small part of their week."], ["Keep one source", "Match the names in design files and in code, so nobody has to translate."], ["Change it openly", "Announce updates in a line or two and say what to do about old screens."]] },
    risks: { title: "What goes wrong", items: [["Building too much.", "Components nobody has asked for still need maintenance."], ["No room for exceptions.", "Allow one-off designs, then review them. A repeated exception is a new component."], ["Skipping accessibility.", "Contrast, focus and labels belong in the component, so every screen gets them."]] },
    gains: { title: "What you get back", intro: "Even a small system:", items: ["ends repeated debates about colours and spacing;", "helps new people build correct screens sooner;", "makes a redesign a change of values, not a rewrite."] },
    final: { title: "In short", text: "Start with tokens and five or six components, give them an owner and grow only when something repeats. If your screens have drifted apart," },
    shots: [photos.designer, photos.wireframe, photos.screens],
  },
  "shipping-ai-features-responsibly": {
    lead: "Keep the scope narrow, test with real examples and give people a way to check the answer.",
    opening: "An AI feature uses a model to write, summarise, classify or search. The model can be confidently wrong, so the product around it has to expect mistakes and handle them well.",
    first: { title: "Choose a job where mistakes are cheap", text: "Drafting a reply that a person reviews is a good first feature. Sending that reply automatically is not.", quote: ["Decide what happens when the model is wrong.", "If the answer is unclear, the feature is not ready."], after: "Write one sentence that says who the feature helps and what they do with the result. It keeps the scope small." },
    points: { title: "What to settle before you build", intro: "Three decisions shape everything that follows:", items: [["Data", "List exactly what is sent to the model.", "Leave out personal details it does not need."], ["Quality", "Collect real examples with the answers you expect.", "Agree on the score that is good enough to ship."], ["Responsibility", "Name who reviews complaints and errors.", "Keep a switch that turns the feature off."]] },
    steps: { title: "From test to release", intro: "Move in stages, and stop if a stage fails:", items: [["Evaluate", "Run your examples through every prompt or model change, the same way you run automated tests."], ["Release to a few", "Start with a small group, read the results and fix the patterns you see."], ["Monitor", "Track cost, speed and user corrections. Quality can change when inputs or models change."]] },
    risks: { title: "Risks to plan for", items: [["Invented facts.", "Ground answers in your own documents and link to the source."], ["Hidden instructions.", "Text from users or web pages can try to steer the model, so limit what it is able to do."], ["Surprise bills.", "Set limits per user and cache repeated requests."]] },
    gains: { title: "Tell people it is AI", intro: "Clear labelling is honest, and it is useful. It helps people:", items: ["know when to double-check a result;", "understand why an answer may vary;", "report a problem with the right detail."] },
    final: { title: "In short", text: "Pick a low-risk job, measure it against real examples and keep a person in control. If you are planning an AI feature," },
    shots: [photos.shapes, photos.codeB, photos.review],
  },
  "mobile-native-or-cross-platform": {
    lead: "Cross-platform suits most business apps; native is worth it when the app depends on the device itself.",
    opening: "A native app is written separately for each platform, usually in Swift for iOS and Kotlin for Android. A cross-platform app shares most of one codebase, with tools such as Flutter or React Native.",
    first: { title: "Look at what the app does", text: "Booking, ordering, messaging and account screens work well in either approach. Heavy graphics, background work and new device features favour native.", quote: ["Let the hardest feature decide.", "Everything else can be built well both ways."], after: "Find the most demanding feature on your list and build a small test of it first. It tells you more than any comparison table." },
    points: { title: "How they compare", intro: "The differences show up in three places:", items: [["Cost and time", "Cross-platform shares work between iOS and Android.", "Native means two codebases to build and maintain."], ["Feel and speed", "Native follows each platform by default.", "Cross-platform can match it, with care and testing."], ["Device access", "Native gets new system features first.", "Cross-platform may wait for a plugin, or need one written."]] },
    steps: { title: "How to choose", intro: "Answer these in order:", items: [["Do you need an app at all?", "If people visit rarely, a fast website may serve them better and costs less to keep up."], ["Who will maintain it?", "Choose what your team can support for years, not only what it can launch."], ["Which platform comes first?", "If one platform covers most of your users, a single native app is a fair start."]] },
    risks: { title: "Costs people forget", items: [["Store reviews.", "Plan time for approval, and for changes the reviewer asks for."], ["Yearly updates.", "New system versions need testing and small fixes, even if you add nothing."], ["Real devices.", "Simulators miss problems with cameras, memory and older phones."]] },
    gains: { title: "Signs cross-platform is right", intro: "It is usually the better choice when:", items: ["you need iOS and Android at the same time;", "most screens are forms, lists and content;", "one small team will look after everything."] },
    final: { title: "In short", text: "Test your hardest feature, then pick the approach your team can maintain. If you are weighing up an app idea," },
    shots: [photos.phone, photos.wireframe, photos.developer],
  },
  "ci-cd-basics-for-startups": {
    lead: "One pipeline that tests every change and one safe way to release are enough to start.",
    opening: "CI/CD stands for continuous integration and continuous delivery. In plain terms, every code change is checked automatically, and a change that passes can be released with little manual work.",
    first: { title: "Automate the checks you already do", text: "Think about what happens before a release today. Someone runs the app, clicks through the main screens and copies files. Each step can be forgotten.", quote: ["If a step matters, a machine should do it.", "People are better at judging results than at repeating steps."], after: "Start with the step that has caused the most trouble. One useful check is better than a long pipeline nobody trusts." },
    points: { title: "What a first pipeline needs", intro: "Three checks catch a large share of problems:", items: [["Build", "Prove that the project compiles from a clean copy.", "It ends the \"works on my machine\" problem."], ["Test", "Cover sign-in, payment and anything that loses data.", "Fix or remove tests that fail at random."], ["Lint and types", "Catch simple mistakes before a person reviews.", "Keep the rules short enough to respect."]] },
    steps: { title: "Adding safe releases", intro: "Once the checks are reliable, automate the release:", items: [["Preview", "Give every change its own temporary address, so others can try it before it is merged."], ["Release small", "Ship often. A small change is easier to understand when something goes wrong."], ["Roll back", "Practise returning to the last version before you need to do it in a hurry."]] },
    risks: { title: "Mistakes to avoid", items: [["Slow pipelines.", "If checks take too long, people work around them. Run the quick ones first."], ["Secrets in code.", "Keep passwords and keys in the secret store of your CI service."], ["Risky database changes.", "Make them work with both the old and the new version of the app."]] },
    gains: { title: "What changes for the team", intro: "With a basic pipeline in place:", items: ["releases stop being an event;", "reviews focus on ideas instead of typos;", "new developers can ship safely in their first week."] },
    final: { title: "In short", text: "Automate the build, a few key tests and the release, in that order. If your releases still depend on one person," },
    shots: [photos.codeB, photos.rack, photos.officeA],
  },
  "accessible-interfaces-from-day-one": {
    lead: "Good contrast, real buttons, clear labels and full keyboard support cover a lot of ground.",
    opening: "An accessible interface can be used by people with different sight, hearing, movement and attention. The common reference is WCAG, the Web Content Accessibility Guidelines, and level AA is the usual target.",
    first: { title: "Use what the browser gives you", text: "A real button can already be reached with a keyboard and announced by a screen reader. A styled box that looks like a button does neither.", quote: ["Use the right element before you add anything to it.", "Correct HTML solves many problems for free."], after: "The same goes for headings, lists, links and form fields. Choose them for what they mean, then style them." },
    points: { title: "Habits worth building", intro: "Three habits prevent many common problems:", items: [["Check contrast early", "Normal text needs a ratio of at least 4.5 to 1.", "Never use colour as the only signal."], ["Label every field", "Placeholder text disappears when people type.", "Say what went wrong, and how to fix it."], ["Respect settings", "Reduce motion for people who ask for it.", "Let text grow to 200% without breaking."]] },
    steps: { title: "A quick test for any screen", intro: "You can do this in a few minutes, without special tools:", items: [["Put the mouse away", "Use Tab, Enter and Escape. You should always see where you are and never get stuck."], ["Zoom in", "Set the browser to 200% and check that nothing is cut off or hidden."], ["Listen", "Turn on the screen reader built into your phone or computer, and complete one task."]] },
    risks: { title: "Common misunderstandings", items: [["A tool will catch it all.", "Automated checks find some problems. They cannot tell whether a label makes sense."], ["It looks plain.", "Accessible products can be as bold as any other design."], ["It can wait.", "Changing colours and structure late touches every screen."]] },
    gains: { title: "Who benefits", intro: "Accessible design helps more people than many teams expect:", items: ["someone holding a child and using one hand;", "someone reading a phone in bright sunlight;", "search engines, which read the same structure."] },
    final: { title: "In short", text: "Use real HTML elements, check contrast and try every screen with a keyboard. If you want your product reviewed," },
    shots: [photos.desk, photos.designer, photos.phone],
  },
  "cloud-costs-without-surprises": {
    lead: "Set an alert first, then find out what each part of the bill is for.",
    opening: "Cloud providers charge for what you use, so costs move with traffic, storage and small forgotten experiments. Keeping them under control is mostly a matter of seeing changes early.",
    first: { title: "Set alerts before anything else", text: "Create a budget in your cloud account and send alerts to a place the team reads. Use several levels, such as half, most and all of the budget.", quote: ["A surprise on the bill is a late alert.", "The goal is to hear about it the same day."], after: "A budget alert usually warns you and does not stop the spending, so decide in advance who acts on it." },
    points: { title: "Know what you are paying for", intro: "Most bills come down to three groups:", items: [["Computing", "Servers and functions that run your code.", "Look for machines that sit mostly idle."], ["Storage", "Databases, files, logs and backups.", "Set old logs and backups to expire."], ["Data transfer", "Traffic leaving the provider's network.", "Cache files closer to your visitors."]] },
    steps: { title: "A monthly review that works", intro: "Half an hour a month is enough for a small product:", items: [["Compare", "Put this month beside the last one and explain every large change."], ["Label", "Tag resources by project and environment, so each cost has an owner."], ["Remove", "Delete unused disks, old test environments and addresses nobody uses."]] },
    risks: { title: "Where bills grow quietly", items: [["Test environments.", "Turn them off at night and at weekends."], ["Endless logs.", "Keep the detail you use and shorten how long you store it."], ["Automatic scaling.", "Always set an upper limit, so a bug cannot scale without end."]] },
    gains: { title: "Save without slowing down", intro: "Once usage is steady, you can:", items: ["choose smaller machines and watch the effect;", "commit to a longer term for a lower rate;", "move rarely used files to cheaper storage."] },
    final: { title: "In short", text: "Set alerts today, label what you run and review it every month. If your bill has become hard to explain," },
    shots: [photos.datacenter, photos.servers, photos.charts],
  },
  "clean-data-before-dashboards": {
    lead: "Agree on definitions, fix problems where the data is created, and only then draw charts.",
    opening: "Clean data is complete, consistent and means the same thing to everyone who reads it. Without that, a dashboard only makes wrong numbers easier to look at.",
    first: { title: "Agree on what the words mean", text: "Ask three people what counts as an active customer. If you get three answers, no chart can be right for all of them.", quote: ["Define the number before you draw it.", "Two teams using one word in two ways is a data problem."], after: "Write each definition in plain language, say who owns it, and keep the list where everyone can find it." },
    points: { title: "What to check first", intro: "Three checks reveal most problems:", items: [["Missing values", "Count the empty fields in the columns you rely on.", "Find out whether empty means no, or unknown."], ["Duplicates", "Look for the same customer under two spellings.", "Choose one field that identifies a record."], ["Odd formats", "Store dates and currencies in one standard form.", "Record the time zone."]] },
    steps: { title: "Fixing it in the right order", intro: "Work from the source towards the chart:", items: [["Fix the source", "Add validation to the form or system that creates the record, so the problem stops growing."], ["Automate the cleaning", "Put corrections in a repeatable script. Manual edits in a spreadsheet are lost next month."], ["Test the data", "Check row counts and allowed ranges each time new data arrives, and alert someone when a check fails."]] },
    risks: { title: "What to watch for", items: [["Cleaning everything.", "Start with the few fields behind your most important decision."], ["Changing the original.", "Keep raw data untouched, so you can always start again."], ["Too many charts.", "Each one should answer a question that somebody actually asks."]] },
    gains: { title: "Signs you are ready", intro: "Build the dashboard once:", items: ["two people can calculate the same number and agree;", "you can trace a figure back to its source;", "someone is told when the data stops arriving."] },
    final: { title: "In short", text: "Define the numbers, fix them at the source and test them every day. If your reports do not agree with each other," },
    shots: [photos.charts, photos.planning, photos.datacenter],
  },
  "prototypes-that-save-months": {
    lead: "Test the riskiest idea first, with the roughest version that can still answer your question.",
    opening: "A prototype is a quick model of a product that people can look at, click or react to. It is made to learn something, and then it is usually thrown away.",
    first: { title: "Begin with a question", text: "Before drawing anything, write down what you need to know. Will people understand this step? Would they trust it with a payment?", quote: ["A prototype without a question is only a drawing.", "Know what you want to learn before you make it."], after: "One question for each prototype is enough. It tells you what to include, and what to leave out." },
    points: { title: "Pick the right level", intro: "More polish is not always better:", items: [["Paper sketches", "Good for comparing ideas in an afternoon.", "Nobody is afraid to criticise a sketch."], ["Clickable screens", "Good for testing steps and wording.", "Made in a design tool, without code."], ["Coded prototypes", "Good for live data, motion or device features.", "Label them clearly as not ready for launch."]] },
    steps: { title: "Running a useful test", intro: "A short session with a few people shows a lot:", items: [["Give a task", "Ask people to do something, such as booking a visit. Do not explain the screen first."], ["Stay quiet", "Watch where they pause. Helping them hides the problem you came to find."], ["Decide the same day", "Write down what you saw and what will change, while it is still fresh."]] },
    risks: { title: "Mistakes to avoid", items: [["Asking for opinions.", "What people do is more reliable than what they say they like."], ["Testing with friends.", "Find people who have the problem you want to solve."], ["Shipping the prototype.", "Quick code skips security and error handling, so rebuild it properly."]] },
    gains: { title: "What it saves", intro: "Time spent here pays back later. A tested prototype:", items: ["finds confusing steps before they are built;", "gives everyone the same picture of the product;", "makes estimates more realistic."] },
    final: { title: "In short", text: "Choose one risky question, build the simplest thing that answers it and watch people use it. If you have an idea to test," },
    shots: [photos.wireframe, photos.whiteboard, photos.review],
  },
};
