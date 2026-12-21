export interface NavItem {
  label: string;
  to?: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Terms of Use', to: '/terms' },
];

export const HERO_CONTENT = {
  heading: 'A Different Approach to Psychological Functioning',
  paragraphs: [
    'Our emotions are not necessarily symptoms of SOME UNDERLYING MENTAL ILLNES or psychological malfunction. They often provide valuable information about how we are experiencing our reality, our lives, our relationships, and the circumstances in which we find ourselves.',
    'Most of our emotional responses and many behavioral responses reflect what we have learned throughout our lives. Emotions are governed by the autonomic nervous mediated by cognition. When the response to feelings produces less than optimum behavioral results, the opportunity is not necessarily to correct a malfunction, but to learn something new.',
    'The purpose of this interactive AI educational program is to help you better understand your emotional responses, become more aware of how you process your emotions and chose your behavioral responses. The bottom line is broadening your perspective and thus increasing behavioral options.',
    'Our focus is on psychological awareness, learning, personal choice, and growth rather than the diagnosis or treatment of mental disorders.',
  ],
  primaryCta: 'Explore How It Works',
  secondaryCta: 'Get Started',
};

export const HOW_IT_WORKS_CONTENT = {
  heading: 'How Psychology101 Works',
  paragraphs: [
    'Psychology101 is an interactive psychological educational program that uses artificial intelligence to help you explore situations, feelings, relationships, and personal difficulties that concern you.',
    'Unlike simply reading a book or listening to a lecture on psychology, you participate in an interactive conversation. The program may ask you questions, introduce different perspectives, suggest cognitive exercises, or invite you to explore alternative options you have not previously considered or created because of being stuck in early developmental framing of reality.',
    'The objective is not necessarily to change how you feel, but to help you examine how you process your feelings and teach to create what your feelings may be communicating and discover behavioral options that you may not have previously considered.',
    'You determine what you wish to explore, how much you wish to disclose, and whether any of the perspectives or options presented are useful to you.',
  ],
  disclaimer:
    'Think of Psychology101 as an interactive resource for psychological learning, self-discovery, and personal growth rather than as a psychotherapist or a substitute for professional mental health care.',
  stages: [
    {
      step: '01',
      title: 'Explore situations, feelings, relationships, and personal difficulties.',
    },
    {
      step: '02',
      title: 'Engage in interactive conversations and explore different perspectives.',
    },
    {
      step: '03',
      title: 'Discover alternative behavioral options and broaden your perspective.',
    },
  ],
};

export interface PurposePillar {
  title: string;
  description: string;
}

export const PLATFORM_PURPOSE_PILLARS: PurposePillar[] = [
  {
    title: 'Psychological Awareness',
    description:
      'Become more aware of how you process your emotions and what your feelings may be communicating.',
  },
  {
    title: 'Learning',
    description:
      'Examine learned emotional and behavioral patterns through interactive psychological education.',
  },
  {
    title: 'Personal Choice',
    description:
      'Determine what you wish to explore, how much to disclose, and which behavioral responses you choose.',
  },
  {
    title: 'Personal Growth',
    description:
      'Broaden your perspective and discover alternative behavioral options for personal development.',
  },
];

export interface PricingPackage {
  id: string;
  minutesLabel: string;
  price: string;
  rate: string;
  badge?: string;
  ctaLabel: string;
  ctaTo: string;
}

export const PRICING_SUBHEADING =
  'Simple and transparent pricing for AI-assisted psychoeducational sessions.';

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'package-60',
    minutesLabel: '60 Session Minutes',
    price: '$20.00',
    rate: 'Rate: $0.33 per minute',
    ctaLabel: 'GET STARTED',
    ctaTo: '/register-login?mode=register',
  },
  {
    id: 'package-120',
    minutesLabel: '120 Session Minutes',
    price: '$30.00',
    rate: 'Rate: $0.25 per minute',
    badge: 'BEST VALUE',
    ctaLabel: 'GET STARTED',
    ctaTo: '/register-login?mode=register',
  },
];

export const FREE_PRACTICE_DEMO = {
  homeHeading: 'Try a Free Practice Demo',
  pricingHeading: 'FREE PRACTICE DEMO',
  content:
    'Before you purchase time, a 30-minute free practice demo is available automatically after you sign in.',
};

export const USAGE_RULES = {
  heading: 'USAGE RULES',
  rules: [
    {
      label: 'Auto-Reload Rule',
      description:
        'When remaining minutes drop below 15, user must purchase another session package.',
    },
    {
      label: 'Dashboard Display',
      description:
        'A "Minutes Remaining" display box is available in your user account/dashboard.',
    },
  ],
};

export const FINAL_CTA_CONTENT = {
  heading: 'Explore Your Emotional Responses',
  supportingText:
    'Discover different perspectives, explore your feelings, and broaden your behavioral options.',
  buttonLabel: 'GET STARTED',
  buttonTo: '/register-login?mode=register',
};

export const FOOTER_CONTENT = {
  brand: 'Psychology101',
  description:
    'An interactive psychological educational resource focused on awareness, learning, personal choice, and growth.',
  disclaimer:
    'Psychology101 is an educational resource and is not a substitute for professional mental health care.',
};

export const ABOUT_US_CONTENT = {
  mainHeading: 'ABOUT US',
  sectionHeading: 'WHO WE ARE',
  biography:
    "I'm Jonathan Kogen, PhD. I am a New York State Licensed Psychologist. I've been in the private practice of psychotherapy for over 50 years. The major influences on my approach to psychotherapy have been Fritz Perls, John Pierakkos, Alexander Lowen, Milton Erickson, NLP and the behavioral therapies in general. This website is my creation.",
  portraitName: 'Jonathan Kogen, PhD',
  portraitSubtitle: 'New York State Licensed Psychologist',
  portraitPlaceholderNote: 'Portrait space reserved for client-supplied photograph.',
};

export interface TermsSection {
  number: number;
  title?: string;
  paragraphs?: string[];
  isMissingPlaceholder?: boolean;
}

export const TERMS_OF_USE_SECTIONS: TermsSection[] = [
  {
    number: 1,
    title: 'Introduction',
    paragraphs: [
      'Welcome to Psychology101 (“Platform”). These Terms of Use govern your access to and use of the Platform. By accessing or using the Platform, you agree to be bound by these Terms.',
    ],
  },
  {
    number: 2,
    title: 'Nature of the Platform',
    paragraphs: [
      'Psychology101 is an AI-assisted interface designed to support SUBSCRIBERS BY PROMOTING INCREASED AWARENESS, CREATIVE RESPONDING IN DIFFERENT CONTEXTS, AND AND MORE EFFECTIVE DECISION MAKING.',
      'The Platform is a tool. It is not a provider of psychotherapy or medical care and does not deliver treatment, diagnosis, or clinical services. All outputs generated by the Platform are automated, informational and exploratory.',
    ],
  },
  {
    number: 3,
    isMissingPlaceholder: true,
  },
  {
    number: 4,
    isMissingPlaceholder: true,
  },
  {
    number: 5,
    isMissingPlaceholder: true,
  },
  {
    number: 6,
    title: 'No Clinical Services Provided',
    paragraphs: [
      'The Platform does not diagnose, treat, assess risk, or provide clinical recommendations. All outputs are generated by an artificial system and do not constitute professional advice.',
    ],
  },
  {
    number: 7,
    isMissingPlaceholder: true,
  },
  {
    number: 8,
    title: 'Data and Privacy',
    paragraphs: [
      'There is no storage of session transcripts, no PHI is asked for or recorded.',
    ],
  },
  {
    number: 9,
    isMissingPlaceholder: true,
  },
  {
    number: 10,
    title: 'Limitation of Liability',
    paragraphs: [
      'To the fullest extent permitted by law, the Platform and its operators shall not be liable for decisions you make, reliance on AI-generated content, or outcomes resulting from use. All responsibility remains with you.',
    ],
  },
  {
    number: 11,
    title: 'Indemnification',
    paragraphs: [
      'You agree to indemnify and hold harmless the Platform and its operators from any claims arising out of your use of the Platform, your clinical activities, or your interpretation of outputs.',
    ],
  },
  {
    number: 12,
    title: 'No Warranties',
    paragraphs: [
      'The Platform is provided “as is” and “as available.” No warranties are made regarding accuracy, reliability, or clinical usefulness.',
    ],
  },
  {
    number: 13,
    isMissingPlaceholder: true,
  },
  {
    number: 14,
    title: 'Termination',
    paragraphs: [
      'Access may be suspended or terminated if these Terms are violated, licensure is invalid or terminated, or misuse of the Platform is detected.',
    ],
  },
  {
    number: 15,
    title: 'Governing Law',
    paragraphs: [
      'These Terms shall be governed by the laws of the State of New York, without regard to conflict of law principles.',
    ],
  },
  {
    number: 16,
    title: 'Acceptance',
    paragraphs: [
      'By using the Platform, you confirm that you have read and understood these Terms, agree to be bound by them, and accept full responsibility.',
    ],
  },
];

export const MOCK_DASHBOARD_DATA = {
  welcomeHeading: 'Welcome to Your Account',
  welcomeSubtext:
    'Review your session minutes below or launch an interactive educational practice session.',
  minutesRemaining: 45,
  totalPurchasedMinutes: 60,
  minutesUsed: 15,
  usageNotice:
    'When remaining minutes drop below 15, user must purchase another session package.',
};

export const PRACTICE_ROOM_CONTENT = {
  heading: 'Psychology101',
  subtitle: 'AI Practice Room — Frontend Interface Preview',
  welcomeMessage:
    'Welcome to Psychology101. What situation, feeling, relationship, or personal difficulty would you like to explore today?',
  minutesRemainingLabel: 'Minutes Remaining: 45',
  disclaimer:
    'Educational resource preview only. Psychology101 is not a psychotherapist and does not provide diagnosis, treatment, or clinical services.',
};
