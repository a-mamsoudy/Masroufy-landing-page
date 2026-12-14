import { contactEmail } from "@/lib/site";

/** One legal page. In `body`, a string is a paragraph and a list of strings is a bulleted list. */
export type LegalDoc = {
  title: string;
  intro: string;
  sections: { heading: string; body: (string | string[])[] }[];
};

export type Legal = {
  updatedLabel: string;
  updated: string;
  back: string;
  privacy: LegalDoc;
  terms: LegalDoc;
};

// The privacy policy and the terms of service. They describe what the app and the API really do
// (Masroufy Mobile interface, MasroufyBackend): change them here when that changes, in all three languages.
export const en: Legal = {
  updatedLabel: "Last updated",
  updated: "9 December 2026",
  back: "Back to Masroufy",
  privacy: {
    title: "Privacy policy",
    intro:
      "This policy explains what personal data Masroufy collects when you use the Masroufy app and the masroufy.tn website, why we use it, who sees it, and the choices you have. We follow the Tunisian law on personal data protection (Organic Law No. 2004-63) and give every user the rights of the European GDPR.",
    sections: [
      {
        heading: "Who we are",
        body: [
          `Masroufy (“we”, “us”) runs the Masroufy app and the masroufy.tn website. For any question about your data, write to ${contactEmail}.`,
        ],
      },
      {
        heading: "What we collect",
        body: [
          [
            "Your account: full name, email address, phone number and password. The password is stored only in a scrambled form that nobody can read. If you continue with Google, Google gives us your name and email address.",
            "Your budget: your income, the profile and lifestyle answers you give, fixed charges, expenses, categories, weekly limits, savings goals and balances. You type all of this in: Masroufy never connects to your bank account.",
            "Receipts you scan: the photo and what is read from it, such as the place, the date and the amount.",
            "Rewards and offers: your coins, check-ins, the offers you use and the reservations you make at partner places.",
            "Savings transfer orders (Épargne): if you ask Masroufy to prepare a transfer order for your bank, the two banks and account numbers (RIB), the account holder’s name and national ID card number (CIN), your phone number and your signature. They are saved only after you agree to it and confirm with the code we send you by email.",
            "Your location: only if you allow it, to show places and offers near you. We use it for that search and do not keep a history of where you have been.",
            "Your device: a notification token if you allow notifications and, if “Anonymous usage analytics” is on, which features are used, never your amounts.",
            "Business requests: when a business owner asks for our price list or a demo on masroufy.tn, the name, business details, email address and phone number typed in the form.",
          ],
          "The masroufy.tn website uses no cookies, no advertising and no tracking tools. Its host keeps the usual technical logs (such as IP address and pages requested) for security.",
        ],
      },
      {
        heading: "Why we use it",
        body: [
          [
            "To run your plan: estimate your bills, split what is left across the weeks and show what you can still spend.",
            "To keep your account safe: sign-in codes, limits on repeated tries, and spotting misuse.",
            "To check receipts before giving coins. Photos are read automatically and, when needed, checked by the Masroufy team, only to check that receipt.",
            "To run rewards, offers and reservations with partner places.",
            "To prepare your savings transfer order and send it to you as a PDF.",
            "To send the reminders and notifications you switched on, and service emails such as sign-in codes.",
            "To give you personalised suggestions in the savings advisor, only if “Personalised suggestions” is on.",
            "To improve Masroufy, from anonymous statistics.",
            "To answer businesses and send them our offers.",
          ],
          "We never sell your personal data and we never show you advertising from other companies.",
        ],
      },
      {
        heading: "Who sees it",
        body: [
          [
            "Partner places: when you make a reservation, the place sees your name and phone number, for that reservation only. When staff scan one of your offers, they see your first name only if you agreed to it; otherwise they see a number.",
            "Your bank: only through the signed order you choose to give it.",
            "The services that run Masroufy for us: Supabase (database and file storage), OVH (hosting of masroufy.tn and our email), Google (sign-in with Google) and Expo (delivery of notifications). They may use the data only to provide their service to us. When VIP becomes paid, we will add the payment provider to this list.",
            "Authorities, when the law requires it.",
          ],
          "Some of these services keep data on servers outside Tunisia. We only use providers that protect it to a standard comparable to Tunisian and European law.",
        ],
      },
      {
        heading: "How long we keep it",
        body: [
          "We keep your data while your account exists. When you delete your account, your name, email address, phone number, bank details, signature and photos are erased and you can no longer sign in. What you recorded is kept only as anonymous statistics, with nothing that identifies you. Business requests are kept while we are in contact with the business, and deleted when it asks.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          [
            "See and take your data: Settings → Data & privacy → Export your data.",
            "Correct it: change it in the app at any time, or ask us.",
            "Delete it: Settings → Data & privacy → Delete account.",
            "Change your mind: switch off analytics, personalised suggestions or showing your first name to shops in Settings → Data & privacy.",
            "Object to a use of your data or ask us to limit it.",
          ],
          `Write to ${contactEmail} for anything the app does not do for you. We answer within one month. You can also complain to the Tunisian data protection authority, the INPDP (Instance Nationale de Protection des Données Personnelles).`,
        ],
      },
      {
        heading: "Security",
        body: [
          "All connections are encrypted (HTTPS). Passwords are never stored in readable form, sensitive actions are confirmed with a code sent by email, and only the team members who need it can see your data, with two-step sign-in. No system is perfect: if a breach affects your data, we will tell you and the INPDP.",
        ],
      },
      {
        heading: "Children",
        body: ["Masroufy is made for adults. If you are under 18, use it only with the permission of a parent or guardian."],
      },
      {
        heading: "Changes to this policy",
        body: [
          "When we change this policy, we update the date at the top. If the change is important, we tell you in the app or by email before it applies.",
        ],
      },
      {
        heading: "Contact",
        body: [`Masroufy · ${contactEmail}`],
      },
    ],
  },
  terms: {
    title: "Terms of service",
    intro:
      "These terms are the agreement between you and Masroufy when you use the Masroufy app and the masroufy.tn website. By creating an account, you accept them. Please read them together with our privacy policy.",
    sections: [
      {
        heading: "What Masroufy does",
        body: [
          "Masroufy helps you plan your spending. It turns your monthly income into a weekly plan, estimates your fixed bills from Tunisian prices, shows what you can still spend, and offers savings tools (Épargne), rewards and offers from partner places.",
        ],
      },
      {
        heading: "Not financial advice",
        body: [
          "Masroufy’s estimates, limits and suggestions are guides, based on what you enter and on average prices. They are not financial, tax or investment advice, and you remain responsible for your decisions. Masroufy is not a bank: it never holds or moves your money.",
        ],
      },
      {
        heading: "Your account",
        body: [
          [
            "Give true information and keep it up to date.",
            "Keep your password and sign-in codes to yourself. What is done with your account is your responsibility.",
            "One account per person. If you are under 18, you need the permission of a parent or guardian.",
          ],
        ],
      },
      {
        heading: "Free and VIP",
        body: [
          "The free plan stays free. Masroufy VIP adds the Épargne tools and other advantages, at the price shown in the app and on masroufy.tn before you subscribe. During the launch, VIP is open to all members at no cost. We will tell you before VIP becomes paid, and you will never be charged unless you choose to subscribe.",
          "A paid plan renews at the end of each period unless you cancel it before. If you cancel, you keep VIP until the end of the period already paid. Paid periods are not refunded, except where the law requires it.",
        ],
      },
      {
        heading: "Coins, rewards and offers",
        body: [
          [
            "Coins have no cash value. They cannot be sold, transferred or exchanged for money, and the ways to earn and use them can change.",
            "Offers come from partner places, on their conditions. Each one works once, for the time shown. The partner is responsible for its products and services.",
            "If you reserve, come or cancel in the app, so the place can give the table to someone else.",
            "Scan only your own, genuine receipts. Fake receipts, several accounts or any other trick to get coins or offers lead to the coins being cancelled and the account being suspended.",
          ],
        ],
      },
      {
        heading: "Savings transfer orders",
        body: [
          "Masroufy prepares a transfer order from the details you give and your signature, confirmed with a code sent by email. It is your bank that accepts and carries out the order. Check the details before you sign. Masroufy is not responsible for a bank refusing an order, for its fees or for its delays.",
        ],
      },
      {
        heading: "Using Masroufy fairly",
        body: [
          "Do not use Masroufy for anything illegal, do not try to get into other accounts or our systems, do not copy the app or its data automatically, and do not disrupt it for other people.",
        ],
      },
      {
        heading: "Our content and yours",
        body: [
          "The app, the website, the Masroufy name, logo and designs belong to Masroufy. You may use them only to use Masroufy for yourself. The data you enter stays yours: see the privacy policy.",
        ],
      },
      {
        heading: "Changes and availability",
        body: [
          "We keep improving Masroufy, so features may change, be added or be removed. The app may sometimes be unavailable, for example during maintenance. We do our best to warn you in advance.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "Masroufy is provided as it is. As far as the law allows, we are not responsible for indirect losses, or for decisions you make based on the estimates and suggestions. Nothing in these terms limits a responsibility that the law does not allow us to limit.",
        ],
      },
      {
        heading: "Ending",
        body: [
          "You can delete your account at any time in Settings → Data & privacy. We may suspend or close an account that breaks these terms, telling you why when we can.",
        ],
      },
      {
        heading: "Businesses",
        body: [
          "These terms are for people who use the app. A place or a brand that subscribes to Masroufy for its offers does so under a separate agreement.",
        ],
      },
      {
        heading: "Changes to these terms",
        body: [
          "When we change these terms, we update the date at the top. If the change is important, we tell you in the app or by email before it applies. Continuing to use Masroufy after that means you accept the new terms.",
        ],
      },
      {
        heading: "Law and disputes",
        body: [
          `These terms follow Tunisian law. If you disagree with us, write to ${contactEmail} first: we will try to settle it together. Otherwise, the Tunisian courts will decide.`,
        ],
      },
      {
        heading: "Contact",
        body: [`Masroufy · ${contactEmail}`],
      },
    ],
  },
};
