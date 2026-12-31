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
    preview: { label: 'IAM analysis workflow', stages: ['IAM inventory', 'Policy graph', 'Ranked findings'] },
    study: {
      problem: 'A single policy rarely tells the whole story. Several individually permitted actions can combine into a path to higher privileges.',
      decision: 'Model identity and permission relationships as a graph in NetworkX. Keep detection rules and scoring weights in YAML so a reviewer can tune them independently.',
      result: 'Reviewers can trace why a finding was flagged and export the assessment as HTML, JSON or CSV.',
      example: 'A reporting role can read every S3 bucket, but its job uses one reports bucket. Review its permissions and scope access to the bucket it needs.',
      evidence: 'blob/master/docs/DESIGN_DECISIONS.md',
    },
    description: 'Ranks excessive permissions, privilege escalation paths and risky trust relationships in AWS IAM by severity.',
    tags: ['Python', 'AWS IAM', 'boto3', 'Docker', 'pytest'],
  },
  {
    title: 'S3 Sentinel', repo: 'S3-Sentinel', featured: true,
    preview: {
      label: 'Illustrative bucket finding',
      finding: 'Versioning disabled',
      resource: 's3://example-archive',
      remediation: 'Enable versioning to retain earlier object versions.',
    },
    study: {
      problem: 'Bucket access, encryption and recovery settings live in separate AWS controls. Checking them one at a time makes it hard to decide what to fix first.',
      decision: 'Collect findings by control and combine them into a weighted score from 0 to 100. Terraform fixtures provide known misconfigurations to check against.',
      result: 'One scan produces a prioritized report that can be reviewed in a browser or exported for further analysis.',
      evidence: 'blob/master/README.md',
    },
    description: 'Checks S3 bucket policies, access control lists, encryption and versioning. Reports explain how to fix each finding.',
    tags: ['Python', 'AWS S3', 'boto3', 'Docker'],
  },
  {
    title: 'MarkRender', repo: 'MarkRender', featured: true,
    preview: { image: './projects/markrender.webp', label: 'MarkRender editor with Markdown source on the left and a rendered preview with math and code on the right' },
    study: {
      problem: 'Technical study notes written in Markdown often turn into poorly formatted PDFs, or the tools that fix this require an account.',
      decision: 'Render everything in the browser with sanitized HTML, KaTeX for math and print styles for page size and margins. There is no backend.',
      result: 'Notes appear in a live preview and export through the browser print dialog as a PDF in A4, Letter or A3. Autosave lasts for the browser tab session.',
      evidence: 'blob/main/README.md',
    },
    description: 'Markdown editor for study notes with live preview, KaTeX math and print-ready PDF export.',
    tags: ['React', 'CodeMirror', 'KaTeX', 'Markdown'],
    demo: 'https://mark-render.vercel.app/',
  },
  {
    title: 'MineControl', repo: 'MineControl', featured: true,
    preview: { image: './projects/minecontrol.webp', label: 'MineControl public sign-in screen with its Discord login button' },
    study: {
      problem: 'Starting a Minecraft server on EC2 usually means giving someone console access or logging in to run commands.',
      decision: 'Gate the dashboard with Discord OAuth and an allowlist. Use EC2 and Systems Manager to operate the server, with a lock around start and stop actions.',
      result: 'Authorized players can manage server state from a browser. Idle shutdown limits the time an unused instance stays online.',
      evidence: 'blob/main/README.md',
    },
    description: 'Starts, stops and monitors a Minecraft server on EC2 from a private web dashboard without opening the AWS console.',
    tags: ['TypeScript', 'AWS EC2'],
    demo: 'https://mine-control-eta.vercel.app/', loginRequired: true,
  },
  {
    title: 'SignalPath', repo: 'signal-path', tags: ['TypeScript', 'Next.js', 'React'],
    description: 'Venture research dashboard with a demo workspace of sample companies. Scores use fixed weights, and optional AI enrichment summarizes company websites.',
    demo: 'https://signalpath-ai.vercel.app/',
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
