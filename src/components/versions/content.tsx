// All page copy, taken verbatim from the approved V2 design (the content base).
// Versions V3-V6 render this content with their own layouts and imagery.
import type { ReactNode } from "react";

export const IMAGE_BASE = "/v2/images";

export function imageUrl(name: string) {
  return `${IMAGE_BASE}/${name}.jpg`;
}

export const email = "divya@consciousnest.co";

export const home = {
  hero: {
    kicker: "Conscious parenting for working mothers",
    title: "Raise connected kids without quitting your career",
    sub: "Your child isn't the problem. Stress and autopilot are. Conscious parenting gives you the pause between trigger and reaction, so you can stay calm, close and connected, even on your busiest weeks.",
    primaryCta: "Learn more",
    primaryHref: "#approach",
    secondaryCta: "Book a free discovery call",
  },
  trust: [
    "Certified Conscious Coaching Practitioner",
    "Online sessions, worldwide",
    "Free 20-minute discovery call",
  ],
  soundTitle: "Motherhood is already hard. Doing it while working full time is a whole other level.",
  soundMark: "Does this sound like you?",
  signs: [
    { strong: "Stretched thin.", rest: "Work, school runs, endless calendars. And somewhere in there, you disappeared." },
    { strong: "Not the parent you planned to be.", rest: "The tantrums or the teen attitude have you wondering, \u201cWho is this child?\u201d" },
    { strong: "Patient in theory. Snapping in practice.", rest: "You're exhausted and stressed, and the yelling comes out before you realise it." },
    { strong: "Parenting solo, even with a partner.", rest: "You're stuck as the \u201cbad cop\u201d while the rules get undone behind you." },
    { strong: "Calm until your buttons get pushed.", rest: "Then your own childhood takes the wheel." },
  ],
  seen: [
    "I see you. I understand you. Because I am you, navigating this journey too, with my two kids.",
    "Let's make parenting less about controlling your child's behaviour and more about understanding what is happening beneath the surface, in them and in you.",
  ],
  battle: {
    title: "You have these stressful moments every single day.",
    story: "Same battle. Different day. Shoes not on. Homework not done. Screen still glowing. Then the back talk, the eye roll, the \u201cno.\u201d The slammed door. The \u201cYou don't understand!\u201d And just like that, you snap.",
    turn: "In that split second, you weren't responding to your child. You were reacting to something much deeper.",
    blueprintQ: "What if the next battle ended differently?",
    blueprintTitle: "We are not parenting from a blank slate. We are parenting from a blueprint.",
    blueprintBody: "Every one of us carries an invisible script, shaped by our childhood experiences, the way we were parented, inherited beliefs, cultural conditioning and expectations we may never have consciously questioned, or are not even aware of.",
  },
  struggleMark: "Be honest with yourself",
  struggleTitle: "You're afraid to admit it: parenting is a lot harder than you ever imagined.",
  struggles: [
    { title: "You react, then regret it", body: "You know what to say and you want to stay patient, but frustration wins. The same triggers and arguments keep coming back." },
    { title: "A strong-willed child", body: "Your child has a mind of their own. Every request turns into a negotiation, a battle or a slammed door." },
    { title: "Screens are the third parent", body: "You don't know where to draw the line, and you're worried about your child's relationship with technology and AI. Maybe your own too." },
    { title: "Not on the same team", body: "One of you is \u201ctoo soft,\u201d the other \u201ctoo strict,\u201d and your child is caught in the middle or learns to play you off each other." },
    { title: "Everything is changing at once", body: "A new baby, school or country. Puberty or menopause. You're both adjusting, and neither of you knows quite how." },
    { title: "Your teenager feels like a stranger", body: "The conversations are shorter and the doors close more often. You want to stay close without feeling pushed away." },
    { title: "You carry the invisible load", body: "School emails, activities, appointments, birthdays, meals, work, and everyone's emotions, while still somehow looking after yourself." },
  ],
  regMark: "A different starting point",
  regTitle: "The best gift you can give your child is an emotionally regulated parent.",
  regSub: "Your child does not need a perfect parent, but a regulated one.",
  oldWays: [
    "Starts with the child|and their behaviour.",
    "Asks|\u201cHow do I get my child to listen?\u201d",
    "Relies on|rewards, punishments and consequences.",
    "Treats tantrums and back talk|as problems to shut down.",
    "Measures success|by how well your child obeys.",
    "Leaves your own triggers|out of the picture.",
  ],
  newWays: [
    "Starts with you,|your awareness and your own patterns.",
    "Asks|\u201cWhat is happening in me, and in my child, right now?\u201d",
    "Relies on|connection, clear boundaries and repair.",
    "Sees behaviour as communication,|often of an unmet need or a big feeling.",
    "Measures success|by trust, closeness and how you repair.",
    "Works on your triggers,|so you can respond rather than react.",
  ],
  notPermissive: "And it is not about being permissive, abandoning boundaries or getting everything right.",
  shift: [
    "When you understand why you react, the reaction loosens its grip.",
    "You stop parenting from fear, ego and old expectations.",
    "You start being attuned to the child actually in front of you, and stop expecting them to behave in the way you imagined.",
  ],
  imagineMark: "What becomes possible",
  imagineTitle: "Imagine being able to",
  imagine: [
    "Recognise your triggers|before they take over.",
    "Pause, regulate yourself|and respond rather than react.",
    "Hold boundaries|with warmth, clarity and consistency.",
    "Navigate difficult conversations|without every disagreement becoming a battle.",
    "Repair after difficult moments|without getting stuck in guilt and self-criticism.",
    "Stay connected to your child|as they grow, change and become their own person.",
    "Make space for your own identity,|needs and emotional wellbeing|beyond motherhood.",
  ],
  reframe: ["This isn't about becoming a different mother.", "It's about becoming more conscious of the mother you already are."],
  servicesMark: "Services",
  servicesTitle: "Ways to work with me",
  coaching: {
    title: "1:1 Conscious Parenting Coaching",
    body: "Private sessions to understand your triggers, break inherited patterns and rebuild connection at home.",
    cta: "Learn more",
  },
  tilesLabel: "This is what I do with clients",
  tiles: [
    { image: "garden", title: "Healing yourself", body: "I help you rewrite the script you inherited, so your children can write their own." },
    { image: "piggyback", title: "Understanding your children", body: "I help parents see adolescence differently, so they can parent their teenagers differently." },
    { image: "beach-walk", title: "Reconnecting with your partner", body: "The best gift you can give your child is two parents who still love and support each other." },
  ],
  testimonialsMark: "Testimonials",
  testimonialsTitle: "What people say about Divya",
  testimonialsLead: "Real parents. Honest journeys. Meaningful shifts.",
  quotes: [
    { name: "Janet Philbin, LCSW", detail: "Certified Conscious Parenting Coach and author of Show Up For Yourself: A Guide to Inner Awareness and Growth", text: "Divya is a compassionate and empathetic coach. She coaches with an open heart and her full presence. As her advisor in Dr. Shefali's Conscious Parenting and Life Coaching Institute, I have witnessed her ability to coach others with skill and honesty. She creates a safe space for her clients to recognize patterns and achieve their goals." },
    { name: "Rosarmy Ramirez", detail: "Bali", text: "I found Divya to be incredibly insightful. She created a safe and welcoming space that allowed me to open up, share deeply, and explore things with honesty. What stood out most to me was her direct and honest feedback, her clarity, and the way she gently but firmly held me accountable. I truly appreciated her approach and the depth she brought to each session." },
    { name: "Mitika", detail: "Coached by Divya in triad sessions at Dr. Shefali's Institute", text: "Being coached by Divya was a truly beautiful and enriching experience. I felt so comfortable, heard, and supported throughout our sessions. What I especially appreciated was the warmth, empathy, and genuine presence she brought to each interaction. Her thoughtful questions helped me pause, look within, and discover perspectives I may not have explored otherwise. I never felt judged or rushed, but gently guided through my own process of self-discovery. I am deeply grateful for this experience and for the care and intention she brought to our coaching journey. Wishing Divya all the love and best wishes!!" },
  ],
  aboutSplit: {
    mark: "About Divya",
    opener: "I am not here to teach you how to be a perfect parent. I am here to help you become a more conscious one.",
    paras: [
      "I'm Divya, a Certified Conscious Coach Practitioner, a working mother of two and, like you, a parent navigating the beautiful, messy and often unpredictable journey of raising children.",
      "I have worked in the corporate world, balancing a demanding career with the many responsibilities of motherhood. I know what it feels like to move between work calls, school runs, family commitments and the constant mental checklist that comes with being a mother.",
    ],
    belief: "My work is rooted in one simple belief: when we become conscious of the patterns we carry, we create the possibility of a different story for the next generation.",
    afterBelief: "And that is where the real work, and the real connection, begins.",
    cta: "Read my story",
  },
  closing: {
    title: "Your child learns how to emotionally regulate themselves by watching you.",
    paras: [
      "There is no perfect script for raising children. But they are inheriting yours.",
      "The patterns you become aware of, heal and change will positively shape your child's future relationships and families.",
    ],
  },
  book: {
    mark: "Free 20-minute call",
    title: "You don't have to figure it all out on your own.",
    lead: "Let's start with a conversation. Book a free 20-minute call.",
    cta: "Book your free call",
  },
};

export const about = {
  hero: {
    mark: "About Divya",
    title: "Hi, I'm Divya.",
    lead: "I help working mothers stay calm in the chaos, reconnect with their kids and partner, rediscover who they are beyond \u201cmotherhood,\u201d and build a home that feels connected and peaceful again.",
    cta: "Book a free discovery call",
    image: "divya-with-son",
    imageAlt: "Divya playing with her son at home",
  },
  why: {
    title: "I was always the one asking, \u201cBut why?\u201d",
    subLine: "Certified Conscious Parenting and Life Coach. Working mother of two. Lifelong questioner of the things we accept as normal.",
    paras: [
      "I lost my father when I was six and was raised by my mother. I grew up as an unconventional child in a fairly conventional family, questioning rules, challenging expectations and often wondering why things had to be done a certain way.",
      "Let's just say I wasn't the easiest teenager to raise. I questioned, challenged and pushed boundaries, often beyond anyone's comprehension!",
      "Looking back, perhaps I was always searching for the freedom to be myself in a world that had already decided how I should be.",
      "Life took me across India, Singapore and Dubai. I built a career in the corporate world, spending over 15 years navigating professional responsibilities, ambition, relationships and the many expectations that come with adult life.",
    ],
    pull: "Then I became a mother.",
  },
  facts: [
    { strong: "Certified coach", rest: "Conscious Parenting and Life Coaching" },
    { strong: "Working mother", rest: "of two children" },
    { strong: "15+ years", rest: "in the corporate world" },
    { strong: "Lived across", rest: "India, Singapore and Dubai" },
  ],
  motherhood: {
    title: "Motherhood: my unexpected spiritual awakening",
    image: "close",
    imageAlt: "Divya holding her baby close",
    paras: [
      "Motherhood has been one of my greatest teachers and, at times, my greatest mirror.",
      "It brought me face to face with parts of myself I hadn't quite understood. My triggers, my expectations, my need for control, my fears and the beliefs I had carried for years without ever questioning them.",
      "Despite being someone who had questioned convention for most of my life, I found myself unconsciously falling back on some of the very patterns I had once challenged. And that made me curious.",
    ],
    pull: "How much of the way we parent is actually a conscious choice? How much is simply a reflection of how we were parented?",
    afterPull: "I began to realise that while we may consciously promise ourselves not to repeat certain things from our childhood, we can still find ourselves doing exactly that.",
  },
  questioning: {
    mark: "Turning the lens inward",
    title: "From questioning everything to questioning my own parenting",
    paras: [
      "My journey into conscious parenting was not about finding another parenting technique or learning how to get my children to listen.",
      "It was about turning the lens inward.",
      "I discovered the work of Dr. Shefali Tsabary, whose approach to Conscious Parenting brings together the wisdom of Eastern philosophy and the insights of Western psychology. It was a meeting of two worlds that felt incredibly familiar to me.",
      "Having grown up questioning conventional beliefs, and having always been drawn to mindfulness, self-awareness and looking beyond the obvious, I found myself deeply aligned with this way of thinking.",
      "I began to see my children differently, not as extensions of myself, not as projects to shape or mould, but as individuals with their own personalities, emotions, perspectives and journeys.",
    ],
    bigQuote: "Parenting isn't simply about raising children. It is also about becoming more aware of the adult we bring into the relationship. It's about raising ourselves too.",
    closer: "And perhaps that is the real awakening.",
  },
  workingMother: {
    title: "The working mother behind the coach",
    image: "garden",
    imageAlt: "Divya sitting in a flower-filled courtyard",
    paras: [
      "Before coaching became my calling, I spent over 15 years in the corporate world. I know what it means to build a career while raising a family, managing responsibilities and trying to be present in all the different roles life asks us to play.",
      "I know the school runs, the work calls, the endless calendars, the competing priorities and the guilt that can follow when you feel you haven't quite done enough at work or at home.",
      "I also know how easy it is to lose sight of yourself somewhere in the middle of it all. My experience as a working mother informs the way I coach. I understand that parenting doesn't happen in isolation. It happens alongside careers, relationships, family expectations, personal aspirations and the realities of everyday life.",
    ],
    pull: "I want this work to feel relevant to real parents living real lives.",
  },
  beliefsIntro: {
    mark: "My beliefs",
    title: "What I believe about parenting",
    paras: [
      "I don't believe there is one perfect way to parent. Nor do I believe that conscious parenting is about being endlessly patient, saying yes to everything or avoiding boundaries.",
      "I believe it begins with awareness.",
    ],
  },
  beliefs: [
    { title: "Our children are not here to fulfil our expectations.", body: "They are individuals who deserve to be seen, heard and understood." },
    { title: "Our reactions have a story.", body: "The things that trigger us can offer valuable insight into our own experiences, beliefs and unmet needs." },
    { title: "Patterns that remain unexamined can be passed on.", body: "Becoming aware gives us the opportunity to choose what we carry forward and what we leave behind." },
    { title: "Connection and boundaries belong together.", body: "We can hold limits while respecting our children's emotions and individuality." },
    { title: "Repair matters more than perfection.", body: "We will get things wrong. What matters is our willingness to acknowledge, reconnect and do things differently." },
  ],
  aboveAll: "Conscious parenting is not about fixing the child. It's about healing the patterns within ourselves that stand in the way of being the kind of parent we actually want to be.",
  who: {
    mark: "Who I work with",
    title: "Working parents, particularly mothers",
    pull: "Who love their children deeply but sometimes find themselves caught between the parent they want to be and the parent they become in challenging moments.",
    paras: [
      "Perhaps you find yourself reacting more than you would like. Perhaps you are navigating power struggles, emotional outbursts, boundaries, screen time or the changing dynamics of adolescence. Perhaps you are carrying the weight of expectations, guilt or the feeling that somewhere along the way you have lost a part of yourself.",
      "Through one-to-one coaching, I like to hold a space to pause, reflect and explore what may be happening beneath the surface.",
      "I am not here to tell you how to parent, prescribe a formula or promise a perfect family life. My role is to support you in finding your own awareness, understanding and way forward.",
    ],
    cta: "See how coaching works",
  },
  beyond: {
    title: "Beyond coaching",
    image: "beach-walk",
    imageAlt: "Divya walking on the beach with her family",
    paras: [
      "I am a mother of two, a curious mind and a lifelong learner. I enjoy meaningful conversations, thought-provoking books and connecting with people who are open to questioning, learning and seeing things differently.",
      "I also love creating spaces where parents can come together, share experiences and explore ideas without judgement.",
      "This is part of what inspired me to bring the Conscious Parenting Book Club and Conscious Circle to life, because sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.",
    ],
  },
  final: {
    mark: "A final thought",
    title: "There is no manual to parenting. But we are all parenting from one, often an unconscious one.",
    paras: [
      "The question is whether we continue following the script we inherited, or become conscious enough to let our child write their own.",
      "I invite you to begin that exploration with me.",
    ],
    serifLine: "Because motherhood is not just about raising children. It is also an invitation to raise ourselves.",
    cta: "Book a free discovery call",
    image: "beach-water",
  },
};

export const services = {
  hero: {
    mark: "1:1 Conscious Parenting Coaching",
    title: "Conscious parenting coach for working mothers",
    leads: [
      "This is a personalised space for you to pause, reflect and explore what lies beneath your parenting patterns. Together, we look at the beliefs, experiences, emotional patterns and expectations that shape the way you parent.",
      "Because when you become more aware of your own invisible script, you have the opportunity to choose a different one.",
    ],
    heroLine: "Not to become a perfect parent, but to become a more conscious one.",
    cta: "Book a free discovery call",
    image: "garden",
    imageAlt: "Divya sitting in a flower-filled courtyard",
  },
  forYouMark: "Is this right for you?",
  forYouTitle: "This coaching may be for you if",
  forYou: [
    "You want to|show up as a better parent|for your child.",
    "You find yourself|snapping, shouting or shutting down|, followed by guilt and regret.",
    "You feel caught in|power struggles|with your child or teenager.",
    "You struggle to|understand your child's emotional reactions|or behaviour.",
    "You and your partner have|different approaches|to discipline, boundaries or parenting.",
    "You find it difficult to|set limits|without feeling guilty or becoming controlling.",
    "You are navigating a|significant family transition|, such as a move, separation, a new sibling or adolescence.",
    "You feel|overwhelmed by the demands|of work, family and motherhood, and have lost touch with yourself somewhere along the way.",
    "You want to|break patterns from your own childhood|rather than unconsciously pass them on.",
    "You know there must be|another way to parent|, but aren't quite sure what that looks like.",
  ],
  change: {
    mark: "What to expect",
    title: "What can begin to change?",
    paras: [
      "Conscious parenting is not an overnight transformation, and it doesn't promise a home without conflict or difficult days.",
      "It is about creating a more enjoyable experience of parenting, both for yourself and your child, one conscious choice at a time.",
    ],
    accent: "The goal isn't to change your child into the child you imagined. It is to change the way you show up in the relationship, creating space for both of you to grow.",
    image: "beach-walk",
  },
  howMark: "The process",
  howTitle: "How does 1:1 coaching work?",
  steps: [
    { title: "Free discovery call", body: ["A complimentary 20-minute conversation to understand what brings you to coaching, what you are hoping to explore and whether we feel like the right fit to work together."] },
    { title: "Your personal coaching journey", body: ["We work through a series of private coaching sessions tailored to your needs, experiences and goals.", "Sessions take place in person or online via Google Meet, giving you the flexibility to participate from wherever you are."] },
    { title: "Reflection and integration", body: ["The work doesn't end when a session does. Through reflection prompts and small practices, you will have opportunities to bring your insights into everyday family life and explore new ways of responding."] },
  ],
  approach: {
    mark: "My approach",
    title: "Every parent carries a story, and that story influences how they parent.",
    image: "piggyback",
    imageAlt: "Divya laughing with her daughter on her back",
    paras: [
      "My approach to Conscious Parenting is influenced by the work of Dr. Shefali Tsabary and its integration of Eastern philosophical wisdom and Western psychological insights.",
      "As a certified Conscious Coaching and Conscious Parenting practitioner, and a working mother of two, I bring both my training and my own lived experience to this work.",
    ],
    cta: "Read my story",
  },
  book: {
    mark: "Free 20-minute call",
    title: "Ready to begin?",
    lead: "Start with a free discovery call to see whether we feel like the right fit.",
    cta: "Book a free discovery call",
  },
};

export const contact = {
  hero: {
    mark: "Contact",
    title: "Let's talk about where you are right now, with yourself and your children.",
    lead: "Whether you're navigating challenges with your children, feeling overwhelmed by the demands of parenting, or simply finding yourself at a point where you want to understand yourself better, this is a space to begin that conversation.",
    heroLine: "You don't need to have all the answers. Just bring yourself as you are.",
  },
  formIntro: {
    mark: "Send a message",
    title: "Prefer to write?",
    body: "You are welcome to send me a message instead. Share as much or as little as you feel comfortable with, and I'll get back to you.",
  },
  topics: ["1:1 Conscious Parenting Coaching", "I have a question", "I'm not quite sure yet"],
  thanks: "Thank you for reaching out. Taking the first step is often the hardest part. I'll reply within 1\u20132 working days.",
  draftNote: "Your email draft is ready \u2014 please send it from your email app.",
  draftAgain: "Open the draft again",
  callIntro: {
    mark: "Your first step",
    title: "Sometimes, the first step towards change is simply having a conversation.",
    image: "close",
    imageAlt: "Divya holding her baby close",
    paras: [
      "Whether you are ready to explore 1:1 Conscious Parenting Coaching or simply have a question, I'd love to hear from you.",
      "You don't need to have everything figured out before reaching out. You just need to be open to starting a conversation.",
      "It's an opportunity for us to get to know each other, understand whether my approach resonates with you and see whether working together feels like the right fit.",
    ],
    pull: "No pressure. No obligation. Just an honest conversation.",
    cta: "Book your free 20-minute call",
  },
  reminder: {
    title: "A little reminder",
    paras: [
      "You don't have to wait until things become difficult to seek support. Sometimes, the desire to understand yourself better and parent more consciously is reason enough to begin.",
      "I look forward to hearing from you.",
    ],
  },
  reachTitle: "Other ways to reach me",
  reach: [
    { strong: "Email:", rest: email },
    { strong: "Based in:", rest: "Dubai, working with families online worldwide" },
    { strong: "Instagram:", rest: "coming soon" },
  ],
  closingLine: "Every conscious family starts with one conscious step. I'm glad you're here.",
};

// Splits "bold|rest" strings into rendered text; used for compare/check lists.
export function strongRest(line: string): ReactNode {
  const [strong, ...rest] = line.split("|");
  if (rest.length === 0) return strong;
  return (
    <>
      <strong>{strong}</strong>
      {" "}{rest.join(" ")}
    </>
  );
}

// Splits "Lead text|strong part|rest" service strings into rendered spans.
export function forYouParts(line: string): ReactNode {
  const [before, strong, after] = line.split("|");
  return (
    <>
      {before} <strong>{strong}</strong> {after}
    </>
  );
}
