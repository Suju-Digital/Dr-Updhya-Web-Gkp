import {
  Droplets,
  HeartPulse,
  Leaf,
  Snowflake,
  Sparkles,
  Sprout,
  SunMedium,
  UserRound,
  Wind,
} from "lucide-react";
import type { PatientResult } from "@/components/site/ResultsShowcase";
import { clinic } from "@/lib/clinic";

export const navItems = [
  { href: "#concerns", label: "Concerns" },
  { href: "#approach", label: "Approach" },
  { href: "#results", label: "Results" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
  { href: "#faq", label: "Questions" },
] as const;

export const concernItems = [
  {
    icon: Wind,
    title: "Hair fall",
    text: "Daily shedding and hair fall treatment tailored to stop ongoing loss.",
  },
  {
    icon: Leaf,
    title: "Thinning hair",
    text: "Hair that feels lighter, finer or less dense over time.",
  },
  {
    icon: Sparkles,
    title: "Early baldness & hairline",
    text: "Care for receding hairlines and baldness starting at a young age.",
  },
  {
    icon: UserRound,
    title: "Hair loss in women",
    text: "Targeted diagnosis and care for female thinning and baldness.",
  },
  {
    icon: Snowflake,
    title: "Dandruff",
    text: "Flaking and itching that keeps coming back.",
  },
  {
    icon: Droplets,
    title: "Scalp concerns",
    text: "Oiliness, dryness, irritation or patches.",
  },
  {
    icon: Sprout,
    title: "Hair care & regrowth",
    text: "Customised hair treatment plans to restore, strengthen and regrow.",
  },
  {
    icon: HeartPulse,
    title: "Pimples treatment",
    text: "Dermatologist-guided care for acne, breakouts and skin clarity.",
  },
  {
    icon: SunMedium,
    title: "Vitiligo",
    text: "Dedicated evaluation and ongoing dermatology care for vitiligo.",
  },
] as const;

export const careSteps = [
  {
    number: "01",
    phase: "First visit",
    title: "Look at the cause",
    text: "Your visit starts with your hair and scalp, and with what may be behind the problem.",
  },
  {
    number: "02",
    phase: "Your diagnosis",
    title: "A plan made for you",
    text: "Treatment is customised to your diagnosis rather than one routine for everyone.",
  },
  {
    number: "03",
    phase: "Over time",
    title: "Follow your progress",
    text: "Hair takes time. Plans run over months, with results that vary from person to person.",
  },
] as const;

export const patientResults: PatientResult[] = [
  {
    id: "result-1",
    label: "Hair regrowth case",
    title: "Hair regrowth follow-up",
    summary: "Real in-clinic progression alongside the patient follow-up video.",
    beforeImage: "/images/results/result-1-before.jpg",
    afterImage: "/images/results/result-1-after.jpg",
    video: "/videos/result-1.mp4",
  },
  {
    id: "result-2",
    label: "Jitendra Kumar",
    summary: "In-clinic feedback video paired with before & after comparison.",
    title: "Jitendra Kumar",
    beforeImage: "/images/results/result-2-before.jpg",
    afterImage: "/images/results/result-2-after.jpg",
    video: "/videos/result-2.mp4",
  },
  {
    id: "result-3",
    label: "4-month follow-up",
    title: "4-month hair regrowth",
    summary: "Four-month treatment progression alongside patient feedback video.",
    beforeImage: "/images/results/result-3-before.jpg",
    afterImage: "/images/results/result-3-after.jpg",
    video: "/videos/result-3.mp4",
  },
];

export const googleReviews = [
  {
    name: "Nikhil Singh",
    date: "a week ago",
    text: "Dr upadhyay clinic se dawa chal rahai hai mera course complete hua hai aaj mera bal pahle bahut jhad rahe the treatment start kiye hai bal sahi hogya hai mera dhanyawad sir",
  },
  {
    name: "Paramhans Chaurasiya",
    date: "a week ago",
    text: "Dr upadhyay ka dawa acha result deta hai bahut acha hai medicine unke waha ka shoot bhi karta hai acha thank you sir apki medicine se bal sahi hogye hai mere",
  },
  {
    name: "Akash Patel",
    date: "a week ago",
    text: "Dr upadhyay se dawa 6 mahina use Kiya hu mai pahle bal bahut jhad rahe the jabse dawa lena suru kiya hu bal ache hogye hai mere",
  },
  {
    name: "Shivam Gupta",
    date: "4 months ago",
    text: "Dr upadhyay clinic se treatment chal raha hai 5 mahine se pahle bal bahut jhadta tha kafi hair thinning hogya tha jabse treatment start Kiya hu bahut acha result Mila hai mujhe bal ab pahle se acha hai mera 🙏",
  },
  {
    name: "Santosh Singh",
    date: "4 months ago",
    text: "Dr. Upadhyay Hair Clinic ka experience really amazing raha. Doctor bahut knowledgeable hain aur patients ki problem ko patiently samajhte hain. Staff bhi bahut friendly, polite aur cooperative hai.",
  },
  {
    name: "Anant Nandan",
    date: "4 months ago",
    text: "Dr Upadhyay clinic me Mera experience bahut positive raha. Treatment ke baad hair fall mein noticeable difference mila. Proper guidance aur regular follow-up bhi milta hai",
  },
] as const;

export const reviewMentions = [
  "A clear reduction in hair fall",
  "Early regrowth at around three months",
  "The cause explained in plain words",
] as const;

export const faqItems = [
  {
    q: "Do I need an appointment?",
    a: "Appointments are recommended. Send a request above on WhatsApp or call the clinic to confirm a time.",
  },
  {
    q: "Do you offer online consultations?",
    a: "No. Consultations are held in person at our Taramandal clinic so the doctor can examine your hair, scalp or skin.",
  },
  {
    q: "What conditions do you treat?",
    a: "Hair fall, thinning hair, receding hairlines, early baldness, hair loss in women, dandruff, scalp concerns, hair regrowth, pimples and vitiligo.",
  },
  {
    q: "Do you treat hair loss in women and young adults?",
    a: "Yes. Dr. Vaibhaw Upadhyay evaluates both female thinning and early-age baldness before recommending a customised plan.",
  },
  {
    q: "When is the clinic open?",
    a: `${clinic.hours}. ${clinic.closed}.`,
  },
  {
    q: "Where is the clinic?",
    a: `${clinic.address}.`,
  },
  {
    q: "How soon will I see results?",
    a: "It depends on your diagnosis. Patients often mention changes at around three months, though results differ for each person.",
  },
  {
    q: "What should I bring to my first visit?",
    a: "Bring any medicines, shampoos or previous prescriptions you have used — or keep clear photos on your phone.",
  },
] as const;
