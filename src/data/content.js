import {
  Eye,
  FileCheck,
  HeartPulse,
  Hospital,
  Percent,
  Repeat,
  ShieldCheck,
  Users,
  Wallet,
  Zap,
} from 'lucide-react'

export const NAV_LINKS = [
  { href: '#loans', label: 'Loans' },
  { href: '#why-us', label: 'Why us' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#faqs', label: 'FAQs' },
  { href: '#contact', label: 'Contact' },
]

export const HERO_TRUST = [
  'Charges shared before you accept',
  'Guided, simple application',
  'Led by CA Rasik Agarwal',
]

export const HERO_STEPS = [
  { label: 'Enquiry submitted', state: 'done' },
  { label: 'Documents shared', state: 'done' },
  { label: 'Eligibility review', state: 'current' },
  { label: 'Approval & disbursement', state: 'todo' },
]

export const LOANS = [
  {
    title: 'Medical Emergency Loans',
    icon: HeartPulse,
    layout: 'feature',
    description:
      'Medical emergencies arrive without warning. We help you arrange funds for hospital admission, urgent treatment and related costs, so your family can stay focused on recovery.',
    tags: ['Hospital admission', 'Urgent treatment', 'Medical bills'],
  },
  {
    title: 'Surgery & Hospitalisation Loans',
    icon: Hospital,
    description:
      'Support for planned or urgent surgeries, hospital bills, treatment expenses and related medical requirements.',
  },
  {
    title: 'Personal Loans',
    icon: Wallet,
    description:
      'For essential expenses, unexpected commitments and the other financial needs that come up at every stage of life.',
  },
  {
    title: 'Urgent Financial Assistance',
    icon: Zap,
    layout: 'wide',
    description:
      'When timing matters, we work with you to find a suitable lending option based on your requirement and eligibility.',
  },
]

export const FEATURES = [
  {
    icon: Users,
    title: 'Customer-first approach',
    text: 'We start by understanding your situation and what you actually need.',
  },
  {
    icon: Eye,
    title: 'Transparent lending',
    text: 'Clear communication on loan amount, interest rate, repayment schedule and charges.',
  },
  {
    icon: Percent,
    title: 'Competitive interest rates',
    text: 'Affordable, competitive financing options, subject to eligibility and final loan terms.',
  },
  {
    icon: FileCheck,
    title: 'Simple application',
    text: 'A straightforward process, with our team guiding you at every step.',
  },
  {
    icon: Repeat,
    title: 'Flexible repayment',
    text: 'Repayment plans built around your loan terms and repayment capacity.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible lending',
    text: 'We help you borrow only what makes sense, so you can make informed decisions.',
  },
]

export const STEPS = [
  {
    title: 'Submit your enquiry',
    text: 'Share your basic details and the type of assistance you need.',
  },
  {
    title: 'Application & documents',
    text: 'Our team guides you through the application and required documents.',
  },
  {
    title: 'Eligibility assessment',
    text: 'Your application is reviewed against our eligibility criteria and lending policies.',
  },
  {
    title: 'Approval & disbursement',
    text: 'Once approved and formalities are complete, funds are disbursed as per the agreed terms.',
  },
]

export const VALUES = ['Trust', 'Integrity', 'Accountability', 'Customer satisfaction']

export const FAQS = [
  {
    q: 'What type of loans does Mysore Finlease provide?',
    a: 'We offer personal loans, medical emergency financing, support for surgery and hospitalisation expenses, and other urgent financial assistance. Final loan offerings are confirmed by the company.',
  },
  {
    q: 'Can I apply for a loan to cover hospital expenses?',
    a: 'Yes. Our focus includes financial assistance for eligible medical expenses, including hospitalisation and surgery-related costs, subject to the availability of the relevant loan product.',
  },
  {
    q: 'How can I apply for a loan?',
    a: 'Call or WhatsApp our team, or email us. Our representatives will guide you through the application process.',
  },
  {
    q: 'What documents are required?',
    a: 'This depends on the loan category and your profile. You may be asked for identity, address and income documents, along with other relevant papers.',
  },
  {
    q: 'What are the interest rates?',
    a: 'Interest rates depend on the loan product, your eligibility and the loan terms. The applicable rate and all charges are shared with you before you accept the loan.',
  },
]

export const DISCLAIMER =
  'All loan applications are subject to eligibility assessment, applicable lending policies and approval. Interest rates, fees, repayment terms and other conditions will be communicated before loan acceptance.'
