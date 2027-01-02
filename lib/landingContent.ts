// Everything you may want to edit on the landing page lives in this one file.
// Open it in Notepad, change the text between the quote marks, save, then commit and push.

export const LINKS = {
  builder: "/free", // free program builder sign-up page
  instagram: "https://www.instagram.com/_imethan/",
  tiktok: "https://www.tiktok.com/@coach_ethan_",
  video: "https://video.egohlift.com/hero.mp4", // intro video: a Cloudflare Stream / YouTube embed link, or a direct .mp4 link
  videoPoster: "https://video.egohlift.com/hero-poster.jpg", // optional: link to a still picture shown before the video plays (only used for .mp4 links)
  stripe: "", // Stripe payment link for 1:1 coaching
  program: "", // Stripe payment link for the $75 Custom Program Template
  team: "", // Stripe payment page for Online Training Teams (3, 4 or 5 day split)
  tally: "vXY1bv", // Tally form ID (the short code at the end of your Tally form link, e.g. wA1b2C)
};

// Which coaching photos sit in the centre and right columns behind the hero (laptop). 1 = centre uses
// c2.jpg and right uses c3.jpg; 2 = swapped. Preview either with ?hero=1 or ?hero=2 on the page address.
export const HERO_MOBILE: 1 | 2 | 3 | 4 = 3; // phone: which photo (1 arm-wrestle, 2 spotting at the green machine, 3 lat pulldown, 4 lat pulldown with the black ekko shirt). Preview with ?hm=1..4

export const HERO_FIT: 0 | 1 = 1; // phone: 1 = tighten the hero on short phones so the buttons fit the first screen, 0 = off. Preview with ?hf=0 or ?hf=1

export const RESULT_CLIENTS = 5; // before/after pairs (5 clients = 10 photos)
export const MESSAGE_COUNT = 10; // client message screenshots
export const SIDE_PHOTOS = 4; // photos in the chapter 6 stacked deck (images/side/side-01.jpg ...)

export const NAV: [string, string][] = [
  ["Home", "ch1"],
  ["Transformations", "ch2"],
  ["What you get", "ch3"],
  ["Next steps", "ch4"],
  ["FAQ", "faq"],
];

export const FEATURES = [
  { i: "phone", t: "Direct access to Ethan", d: "Your very own personal coach in your back pocket (that doesn’t take days to respond). Text Ethan directly anytime about the gym, meals, tweaks or anything you need coach for. You will never navigate your journey alone." },
  { i: "trend", t: "Custom training programs", d: "Periodized training splits tailored to your goals, calibrated as required, programmed weekly by Ethan. Track every metric - lifts, nutrition, activity, sleep - all in one place." },
  { i: "video", t: "Form checks", d: "Send in your lift videos for review - Ethan will break down your technique, identify weaknesses, and provide detailed cues to ensure your lifts will only improve." },
  { i: "cliplist", t: "Weekly check-ins", d: "Weekly feedback and program adjustments based on your progress, adherence, and lifestyle as assessed by Ethan. Check-ins help ensure both coach and client are on the same page." },
  { i: "fork", t: "Nutrition guidance", d: "Flexible dieting strategies that support your goals and fit your lifestyle. No rigid meal plans or crash diets - just a structured approach, for long-term sustainable habits." },
  { i: "shield", t: "Real accountability", d: "Missed sessions, lazy tracking, losing motivation, dieting struggles will not fly unnoticed. Ethan will be there every step of the way to help you work through whatever is getting in the way, including calling you out on your BS - because that’s where real coaching happens." },
];

export const STEPS = [
  { i: "check", t: "Apply", l: "Take your first step into your transformation.", d: "Apply for your desired service & let’s get to work" },
  { i: "dumbbell", t: "Get your program", l: "Receive a fully customized program sheet designed specifically for your goals and lifestyle", d: "(includes video walkthrough)" },
  { i: "trend", t: "The work", l: "The transformation begins.", br: true, d: "Execute the plan with ongoing support, form checks, and weekly check-ins. Ethan oversees everything and makes continuous adjustments as required - all to keep you progressing." },
];

// Version 2 of the page uses this for step 1 (the other two steps stay the same).
export const STEP1_V2 = { i: "check", t: "Apply", l: "Take the first step into your transformation.", d: "Fill out a short application and Ethan will reach out.", br: true };

export const INCLUDED = [
  "All-access premium 1:1 coaching",
  "24/7 direct communication with Ethan",
  "Individualized program - form checks, nutrition guidance, metrics tracking, on-going adjustments.",
  "Weekly check-ins - structured feedback and weekly review",
  "Continuously calibrated, designed for your best progress.",
];

export const TEAM_INCLUDED = [
  "Custom programming by Ethan",
  "Pick from your desired training split - 3, 4 or 5 training days.",
  "Programs updated weekly, new training cycle released every 8-12 weeks.",
  "Uses the same 1:1 coaching sheets (includes exercise demos/substitutes)",
  "New priority muscle focus every training block, start wherever you join.",
];

export const PROGRAM_STEPS = [
  ["Book", "Make one-time payment to book consultation. Zoom conference details will be provided upon confirmation.", ""],
  ["Discuss", "Discuss your training goals, struggles, history, equipment access, and lifestyle 1-on-1 with Ethan. This is your time to pick his brain about all things training.", ""],
  ["Your program (includes exercise demos)", "Receive a fully individualized training program (in 2-3 days).", "You can repeat the template indefinitely to see remarkable progress."],
];

export const SIDE_EFFECTS = [
  "Missing the stress of picking out what clothes to wear.. because everything fits effortlessly now",
  "Having to pretend to ignore all the side-eyes, second glances, and head turns anytime your top is slightly fitted (or worse.. off)",
  "Never and I mean never.. being able to find a mirror you don’t like",
];

// In answers: a line starting with "- " becomes a ticked bullet, **text** becomes bold.
// v1Only: true means the question is left out of version 2 of the page (the one with no prices).
export const FAQ: { q: string; a: string[]; v1Only?: boolean }[] = [
  { q: "How does the 60-day guarantee work?", a: [
    "Follow & execute the plan for 60 days. If you don’t progress a lift or lose weight, you get 100% of your money back, no questions asked.",
    "“Following the plan” means:",
    "- Showing up for your training (with min. 3 form checks per session)",
    "- Never missing your training logs or weekly check-ins",
    "- Adhering to your nutrition protocol",
    "If you put in the work but don’t see results, I don’t deserve your money.",
    "*the guarantee applies to 1:1 Coaching (online/in-person) with a minimum 8-week commitment period."] },
  { q: "Who is this for?", a: [
    "**Everyone.**",
    "From the skinny-fat 9 to 5 working adult, to the parent who let themselves go, to the competitive bodybuilder, or the complete newbie who has never stepped foot in a gym - everyone will benefit from a second pair of eyes overseeing their training (I too have my own coach). Regardless of experience level, EGOHLIFT coaching will be tailored for your best experience.",
    "If you feel like you’re putting in the work, but you’re not seeing the results you want... this is exactly what this is for."] },
  { q: "Why can’t I just do this myself?", a: [
    `You certainly can, heck I encourage you do (and you even have a [free program builder](${LINKS.builder}) now, sweet!)`,
    "But if you’ve been spinning your wheels, training consistently for some time now, and yet your physique still doesn’t match the time and effort you’ve put in.. unfortunately a one-size-fits-all program template can only help so much. Because you’ll soon realize, effort is not your problem.. guesswork is.",
    "As I said in the video, the information is out there if you care to figure things out for yourself - same way I educated myself, there are no secret hacks. The journey’s the same, I just help clients get on track and on their way faster than they would themselves.. while most people are either lost or stuck in the middle of the road. Crawl, walk, or drive - you decide."] },
  { q: "How many times per week will I need to train to see results?", a: [
    "This will be discussed further as your program will be tailored to fit your schedule, but you can expect 3-4 training days per week for 45-60mins a time, which will be plenty for most to maximize results. Some of the transformations you see above were from 2 training days a week (yes **twice** per week, not a typo)",
    "Whatever your schedule/preference, we will design one that works for you."] },
  { q: "What happens when I sign-on for 1:1 Coaching?", a: [
    "- **Onboarding (ready)** - Upon successful payment, you will be sent an onboarding form for your submission. You will then receive your program (within 48hrs) alongside a comprehensive video walkthrough on how to navigate your custom sheets.",
    "- **Plan (aim)** - We set your goals, identify potential constraints, establish structure, and draw up the game plan.",
    "- **Execute (fire)** - We put the plan into action, track, adjust, progress. No wasted time - we charge straight towards your goals and get you results, as a team."] },
  { q: "What happens when I sign-on for Online Training Teams?", v1Only: true, a: [
    "Select your desired training split, read through the terms and proceed with subscription.",
    "Upon successful payment, you will receive a confirmation email to gain access to your selected training team sheets (including a video walkthrough and FAQ on how to navigate the team sheets)."] },
  { q: "Why EGOHLIFT COACHING?", a: [
    "- **I’m in your pocket, 24/7.** Not a PDF file, not a Ched Gipeeti 4x12 program, not a “how’re things” once every 2 weeks. You get a personal coach - one who communicates, provides consistent feedback, and focuses on the few variables that actually move the needle.",
    "- **I’m as invested as you are.** My goal is to impart all I know into a few key principles so you’re not just taking orders blindly. You’ll learn the why behind each cue, adjustment, decision - and keep the habits we’ve built so you can continue making progress for life, with or without me. There will be no spoon-feeding here just to keep you around.. you’ll learn how to fish, and I pass you the rod.",
    "- **I will be the bad guy.** I will call out your BS, I will challenge your mentality, I will initiate difficult conversations if necessary. If that is what is needed for you to take ownership over your health & wellness, I will gladly play the role of that one wake-up call before your epic hero transformation montage scene."] },
];
