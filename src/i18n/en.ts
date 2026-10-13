// English is the reference: fr.ts and ar.ts must have the same shape (checked by the Dictionary type).
// Wording follows the app (Masroufy Mobile interface/src/i18n/locales).
export const en = {
  meta: {
    title: "Masroufy — Your Budget, planned week by week",
    description:
      "Masroufy turns your monthly income into a weekly spending plan. See what you can still spend, per day and per category, and grow your savings with Épargne.",
  },
  unit: "TND",
  nav: {
    how: "How it works",
    features: "Features",
    plans: "Good plans",
    pricing: "Pricing",
    getStarted: "Get started",
    main: "Main",
    language: "Language",
  },
  hero: {
    tag: "Budgeting for Tunisia",
    title: ["Your ", "Budget", ",", "planned week", "by week."],
    body: "Tell Masroufy what you earn. It estimates your fixed bills, then shows how much you can still spend this week, per day and per category.",
    ctaPrimary: "Get started free",
    ctaSecondary: "See how it works",
    note: "Free forever. In English, Français and العربية.",
    thisWeek: "This week",
    weekOf: "Week 2 of 5",
    left: "TND left",
    ofBudget: "of 260",
    daily: "Daily spending vs. limit",
    limit: "limit 37 TND",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    today: "Today",
    canSpend: "You can spend 37 TND today",
    roundUp: "Round-up",
    roundUpSaved: "+4 TND saved this week",
  },
  how: {
    eyebrow: "How it works",
    title: "From payday to a weekly plan in three steps.",
    steps: [
      {
        title: "Enter what you earn",
        body: "Add your monthly income and pick the profile closest to you: student, single, couple, family, retiree or freelancer.",
      },
      {
        title: "Review your fixed bills",
        body: "Answer a few questions about housing, transport and eating out. Masroufy estimates your bills from Tunisian prices. Edit or remove any of them.",
      },
      {
        title: "Spend with a weekly limit",
        body: "What is left after bills is split across the weeks of the month. Each day you see what you can still spend.",
      },
    ],
  },
  features: {
    of: "of",
    planner: {
      eyebrow: "Weekly planner",
      title: "A limit for each category, reset every Monday.",
      body: "Food, transport, coffee and outings each get a weekly limit. Masroufy tells you when one goes over, and a 0 to 100 health score shows how the whole budget is holding up.",
      cardTitle: "Category limits · this week",
      categories: ["Food", "Transport", "Coffee", "Outings"],
      overTitle: "Coffee is over its weekly limit",
      overBody: "34 of 30 TND this week",
    },
    quick: {
      eyebrow: "Quick add",
      title: "Log an expense in seconds, even offline.",
      body: "One tap for a coffee, a bus ride or lunch. Before you save, you see what the expense does to your week. No signal? It is kept on your phone and synced later.",
      cardTitle: "New expense",
      quickAdd: "Quick add",
      chips: ["Coffee", "Bus", "Lunch", "Taxi"],
      impact: "Week 2 after this: 138.500 TND left",
      offline: "Works offline · syncs automatically",
    },
    savings: {
      eyebrow: "Épargne",
      title: "Savings that grow from spare change.",
      body: "Set a goal with a target and a deadline. Round-up sends the spare change from each expense to savings, and Masroufy suggests an amount to put aside each month, between 10 and 20% of what is left after bills.",
      goal: "Goal · Summer trip",
      ofTarget: "of 1 200 TND",
      milestone: "Milestone reached: 75%",
      suggested: "Suggested this month",
      suggestion: "Save 150 TND (15%)",
      apply: "Apply",
    },
  },
  plans: {
    eyebrow: "Good plans",
    title: "Going out, without breaking the week.",
    body: "Cafés, hangouts and nights out near you, each one checked against what you have left this week.",
    cards: [
      {
        title: "Fits your budget",
        body: "Each place shows the average spend per person and whether it fits this week's budget. Browse by distance or by zone.",
        tag: "~12 TND / person · Fits your budget",
      },
      {
        title: "Reserve and log it",
        body: "Get directions, call or reserve a table from the app. When you go, one tap adds the outing to your expenses.",
        tag: "I went here — log it",
      },
      {
        title: "Coins for good habits",
        body: "Earn coins for daily check-ins, no-spend days, streaks and scanned receipts. Open a Coin Drop each week and spend your coins on partner offers.",
        tag: "No-spend day · streak kept",
      },
    ],
  },
  madeFor: {
    eyebrow: "Made for here",
    title: "Built around how people in Tunisia earn and spend.",
    cards: [
      {
        title: "Your household, your plan",
        body: "Estimates follow your city, your household size and your income, so a student and a family of five get different plans.",
        tags: ["Student", "Single", "Couple", "Family", "Retiree", "Freelancer"],
      },
      {
        title: "Three languages",
        body: "Switch between English, French and Arabic at any time. In Arabic the whole app reads right to left.",
        tags: ["English", "Français", "العربية"],
      },
      {
        title: "Your data stays yours",
        body: "Export everything as CSV or PDF, or delete your account for good. Protect it with two-step verification and an app lock.",
        tags: ["Export", "Delete account", "Two-step sign-in"],
      },
    ],
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Free forever. VIP when you want more.",
    free: {
      name: "Free",
      body: "Everything you need to plan your month.",
      items: [
        "Weekly plan with daily and category limits",
        "Estimated fixed bills and due-date reminders",
        "Quick expense logging that works offline",
        "Insights by category and week over week",
        "Good plans, coins and rewards",
      ],
      cta: "Get started free",
    },
    vip: {
      name: "Masroufy VIP",
      tag: "Free during the launch",
      perMonth: "TND / month",
      orYear: (price: number) => `or ${price} TND / year`,
      body: "Every VIP advantage is open to all members today, at no cost.",
      items: [
        "Épargne tools: goals, round-up and savings suggestions",
        "VIP-only offers from partner places",
        "Your reservation is seen first, marked VIP",
        "More coins on every scanned receipt",
        "Milestone alerts and savings growth charts",
      ],
      cta: "Become VIP",
    },
  },
  get: {
    title: "Know what you can spend before you spend it.",
    body: "Set up your budget in a few minutes. Your first weekly plan is ready as soon as you add your income.",
    ios: "Download for iPhone",
    android: "Download for Android",
  },
  footer: {
    tagline: "My spending, in Tunisian Arabic.",
    nav: "Footer",
    privacy: "Privacy policy",
    contact: "Contact",
  },
};

export type Dictionary = typeof en;
