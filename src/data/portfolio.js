export const profile = {
  name: 'Vipul Madavi',
  location: 'Pune, India',
  headline: 'Python Developer | Backend Engineering & AWS Cloud Security',
  summary: 'I build Python backends and AWS security tools that help teams find risky permissions and protect cloud storage.',
  availability: 'Open to internships and full-time roles',
  email: 'vipulmadavi1509@gmail.com',
  github: 'https://github.com/VipulMadavi',
  linkedin: 'https://www.linkedin.com/in/vipul-madavi1509/',
  blog: 'https://vipulnotes.hashnode.dev/',
  resume: './resume.pdf',
};

export const education = {
  degree: 'B.E. Computer Science',
  college: 'Dr. D. Y. Patil Technical Campus, Pune',
  graduation: 'August 2027',
  cgpa: '9.1/10',
};

export const experience = [{
  company: 'QSkill',
  role: 'Python Developer Intern',
  dates: 'Jan–Feb 2026',
  location: 'Remote',
  highlights: [
    'Built a Flask app for sentiment analysis and Python tools for exploring CSV data.',
    'Trained and evaluated a house-price prediction model on 1,460+ records using pandas and scikit-learn.',
  ],
}];

export const achievement = 'Smart India Hackathon 2025 — Top 5 National Finalist (Healthcare & MedTech)';

export const credentials = [
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco', date: 'July 2025' },
  { name: 'Cybersecurity Fundamentals', issuer: 'IBM', date: 'February 2025',
    url: 'https://www.credly.com/badges/19abfaf3-5d42-4331-95c1-ddc960059416' },
  { name: 'Google Cybersecurity Professional Certificate', issuer: 'Google', date: 'August 2024',
    url: 'https://www.coursera.org/account/accomplishments/specialization/N2W4XDKAPKSV' },
];

export const skills = {
  'Languages': ['Python', 'SQL', 'TypeScript', 'JavaScript', 'Bash', 'C++'],
  'Backend & Web': ['Flask', 'React', 'Next.js', 'MySQL', 'pytest', 'Git'],
  'Cloud & Security': ['AWS IAM', 'S3', 'EC2', 'boto3', 'Docker', 'Linux', 'Terraform', 'Network Security', 'Log Analysis'],
  'Data & ML': ['pandas', 'NumPy', 'scikit-learn', 'TensorFlow', 'Matplotlib', 'Jupyter'],
};

export const projects = [
  {
    title: 'IAM-Hunter', repo: 'IAM-Hunter', featured: true,
    description: 'Ranks excessive permissions, privilege escalation paths and risky trust relationships in AWS IAM by severity.',
    tags: ['Python', 'AWS IAM', 'boto3', 'Docker', 'pytest'],
  },
  {
    title: 'S3 Sentinel', repo: 'S3-Sentinel', featured: true,
    description: 'Checks S3 bucket policies, access control lists, encryption and versioning. Reports explain how to fix each finding.',
    tags: ['Python', 'AWS S3', 'boto3', 'Docker'],
  },
  {
    title: 'SignalPath', repo: 'signal-path', featured: true,
    description: 'Ranks startups against an investment thesis using weighted criteria. Caching and rate limits control requests across AI providers.',
    tags: ['TypeScript', 'Next.js', 'React'],
    demo: 'https://signalpath-ai.vercel.app/',
  },
  {
    title: 'MineControl', repo: 'MineControl', featured: true,
    description: 'Starts, stops and monitors a Minecraft server on EC2 from a private web dashboard without opening the AWS console.',
    tags: ['TypeScript', 'AWS EC2'],
    demo: 'https://mine-control-eta.vercel.app/', loginRequired: true,
  },
  {
    title: 'MarkRender', repo: 'MarkRender', tags: ['JavaScript', 'Markdown'],
    description: 'Turns Markdown study notes into printable PDFs.',
    demo: 'https://mark-render.vercel.app/',
  },
  {
    title: 'SmartClaimr', repo: 'SmartClaimr', tags: ['OCR', 'Automation'],
    description: 'Scans receipts and routes multi-currency expense claims for approval.',
  },
  {
    title: 'AEStego', repo: 'AEStego', tags: ['Python', 'Steganography'],
    description: 'Encrypts messages with AES-128 and embeds them in images.',
  },
  {
    title: 'Library Analytics DAVIS', repo: 'Library-Analytics-DAVIS', tags: ['Python', 'Flask'],
    description: 'Tracks library inventory and visualizes borrowing trends.',
  },
  {
    title: 'Solar-Scheduler', repo: 'Solar-Scheduler', tags: ['JavaScript', 'Vite'],
    description: 'Schedules power loads around predicted solar generation.',
    demo: 'https://solar-scheduler.vercel.app/',
  },
  {
    title: 'Network Intrusion Detection', repo: 'Network-Intrusion-Detection-System-using-Python-MySQL',
    tags: ['Python', 'MySQL'], description: 'Analyzes network logs to flag potential threats.',
  },
].map(project => ({ ...project, github: profile.github + '/' + project.repo }));
