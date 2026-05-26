export const JOURNEY_ITEMS = [
  { id: 1, title: 'Read Welcome / Start Here', desc: 'Understand the system and how to use this portal.' },
  { id: 2, title: 'Choose one niche', desc: 'Pick the niche you want to focus on.' },
  { id: 3, title: 'Finish Start Here of chosen niche', desc: 'Complete the Start Here section.' },
  { id: 4, title: 'Complete Beginner level', desc: 'Finish all lessons and tasks in Beginner level.' },
  { id: 5, title: 'Complete Intermediate level', desc: 'Continue learning and complete Intermediate.' },
  { id: 6, title: 'Complete Advanced level', desc: 'Reach the Advanced level and master your niche.' },
  { id: 7, title: 'Build CV', desc: 'Create a professional CV that gets noticed.' },
  { id: 8, title: 'Create portfolio sample', desc: 'Build at least 3 strong portfolio samples.' },
  { id: 9, title: 'Apply to 5 jobs', desc: 'Apply to at least 5 jobs or agencies.' },
  { id: 10, title: 'Prepare interview answers', desc: 'Study common questions and prepare your answers.' },
  { id: 11, title: 'Join Ka-Seedlings community', desc: 'Join our Facebook group and connect with others.' },
]

export const NICHES = [
  { id: 'smm', name: 'Social Media Manager', icon: '📱', demand: 'High Demand', level: 'Beginner Friendly', time: '3–6 Months', bg: '#E8F5E9', tools: ['Canva', 'Meta Business Suite', 'CapCut', 'Google Sheets', 'ChatGPT'] },
  { id: 'gva', name: 'General Virtual Assistant', icon: '💼', demand: 'High Demand', level: 'Beginner Friendly', time: '1–3 Months', bg: '#E3F2FD', tools: ['Google Workspace', 'Trello', 'Slack', 'Zoom', 'Notion'] },
  { id: 'ea', name: 'Executive Assistant', icon: '🗓️', demand: 'Premium', level: 'Intermediate', time: '3–6 Months', bg: '#FFF3E0', tools: ['Google Calendar', 'Notion', 'Asana', 'Zoom', 'Loom'] },
  { id: 'lg', name: 'Lead Generation', icon: '🎯', demand: 'High Demand', level: 'Beginner Friendly', time: '2–4 Months', bg: '#FCE4EC', tools: ['LinkedIn', 'Apollo.io', 'Hunter.io', 'Google Sheets', 'HubSpot'] },
  { id: 'em', name: 'Email Marketing', icon: '✉️', demand: 'High Demand', level: 'Intermediate', time: '2–4 Months', bg: '#F3E5F5', tools: ['Mailchimp', 'ConvertKit', 'Brevo', 'Canva', 'ChatGPT'] },
  { id: 'cs', name: 'Customer Support', icon: '🎧', demand: 'Very High', level: 'Beginner Friendly', time: '1–2 Months', bg: '#E8EAF6', tools: ['Zendesk', 'Freshdesk', 'Intercom', 'Slack', 'Notion'] },
  { id: 'bk', name: 'Bookkeeping Assistant', icon: '📊', demand: 'Stable', level: 'Intermediate', time: '4–6 Months', bg: '#E0F2F1', tools: ['QuickBooks', 'Xero', 'Wave', 'Google Sheets', 'Dext'] },
  { id: 're', name: 'Real Estate VA', icon: '🏠', demand: 'High Demand', level: 'Intermediate', time: '3–5 Months', bg: '#FFF8E1', tools: ['MLS', 'Canva', 'DocuSign', 'Zillow', 'Google Sheets'] },
  { id: 'av', name: 'Automation VA', icon: '⚡', demand: 'Premium', level: 'Advanced', time: '4–8 Months', bg: '#EFEBE9', tools: ['Zapier', 'Make.com', 'Airtable', 'Notion', 'ChatGPT'] },
]

export const LESSONS = {
  beginner: [
    { t: 'Platform Overview & Basics', d: 'Learn the fundamentals and why businesses need this niche.' },
    { t: 'Core Tools Setup', d: 'Set up and explore the essential tools for this niche.' },
    { t: 'Beginner Skills Walkthrough', d: 'Step-by-step training on beginner-level tasks.' },
    { t: 'Creating Your First Sample Work', d: 'Build your first portfolio piece with guided practice.' },
    { t: 'Client Communication Basics', d: 'Learn how to communicate professionally with clients.' },
  ],
  intermediate: [
    { t: 'Advanced Tool Mastery', d: 'Deep dive into power features of your main tools.' },
    { t: 'Strategy & Planning', d: 'Learn to plan and execute projects with strategy.' },
    { t: 'Analytics & Reporting', d: 'Understand metrics and create professional reports.' },
    { t: 'Client Management Systems', d: 'Set up workflows and SOPs for smooth delivery.' },
    { t: 'Portfolio Expansion', d: 'Add 3 more quality samples to your portfolio.' },
  ],
  advanced: [
    { t: 'Niche Specialization', d: 'Deep dive into a sub-niche for premium positioning.' },
    { t: 'Premium Pricing & Packages', d: 'Package and price services for higher rates.' },
    { t: 'Client Retention Systems', d: 'Build systems to keep long-term clients happy.' },
    { t: 'Team Collaboration', d: 'Work effectively in teams and manage sub-contractors.' },
    { t: 'Business Growth', d: 'Scale your VA business and build sustainable income.' },
  ],
}

export const TOOLS = [
  { n: 'Slack', c: 'Communication', d: 'Team messaging hub.', u: 'https://slack.com', col: '#4A154B' },
  { n: 'Zoom', c: 'Communication', d: 'Video meetings and calls.', u: 'https://zoom.us', col: '#2D8CFF' },
  { n: 'Google Meet', c: 'Communication', d: 'Free video calls via Google.', u: 'https://meet.google.com', col: '#00897B' },
  { n: 'Microsoft Teams', c: 'Communication', d: 'Enterprise collaboration platform.', u: 'https://teams.microsoft.com', col: '#464EB8' },
  { n: 'Discord', c: 'Communication', d: 'Community voice and chat.', u: 'https://discord.com', col: '#5865F2' },
  { n: 'Trello', c: 'Project Management', d: 'Visual task boards for any project.', u: 'https://trello.com', col: '#0052CC' },
  { n: 'Asana', c: 'Project Management', d: 'Work management for teams.', u: 'https://asana.com', col: '#F06A6A' },
  { n: 'ClickUp', c: 'Project Management', d: 'All-in-one productivity platform.', u: 'https://clickup.com', col: '#7B68EE' },
  { n: 'Notion', c: 'Project Management', d: 'Notes, tasks, and projects.', u: 'https://notion.so', col: '#333' },
  { n: 'Monday.com', c: 'Project Management', d: 'Work OS for teams and projects.', u: 'https://monday.com', col: '#FF3D57' },
  { n: 'Airtable', c: 'Project Management', d: 'Spreadsheet-database hybrid.', u: 'https://airtable.com', col: '#18BFFF' },
  { n: 'Canva', c: 'Content & Design', d: 'Design graphics, presentations.', u: 'https://canva.com', col: '#00C4CC' },
  { n: 'CapCut', c: 'Content & Design', d: 'Free video editing for social media.', u: 'https://capcut.com', col: '#222' },
  { n: 'Figma', c: 'Content & Design', d: 'Collaborative UI/UX design tool.', u: 'https://figma.com', col: '#F24E1E' },
  { n: 'Remove.bg', c: 'Content & Design', d: 'Remove image backgrounds instantly.', u: 'https://remove.bg', col: '#6C5CE7' },
  { n: 'ChatGPT', c: 'Writing & AI', d: 'AI assistant for content and tasks.', u: 'https://chatgpt.com', col: '#10A37F' },
  { n: 'Claude', c: 'Writing & AI', d: "Anthropic's AI for thoughtful writing.", u: 'https://claude.ai', col: '#D97706' },
  { n: 'Grammarly', c: 'Writing & AI', d: 'Check grammar and improve writing.', u: 'https://grammarly.com', col: '#15C39A' },
  { n: 'Quillbot', c: 'Writing & AI', d: 'AI paraphrasing and writing tool.', u: 'https://quillbot.com', col: '#1DA462' },
  { n: 'Google Docs', c: 'Google Tools', d: 'Free online document editor.', u: 'https://docs.google.com', col: '#4285F4' },
  { n: 'Google Sheets', c: 'Google Tools', d: 'Free spreadsheet app by Google.', u: 'https://sheets.google.com', col: '#34A853' },
  { n: 'Google Drive', c: 'Google Tools', d: 'Cloud file storage and sharing.', u: 'https://drive.google.com', col: '#FBBC05' },
  { n: 'Google Calendar', c: 'Google Tools', d: 'Schedule and time management.', u: 'https://calendar.google.com', col: '#4285F4' },
  { n: 'Google Forms', c: 'Google Tools', d: 'Create surveys and forms free.', u: 'https://forms.google.com', col: '#673AB7' },
  { n: 'Meta Business Suite', c: 'Social Media', d: 'Manage Facebook & Instagram pages.', u: 'https://business.facebook.com', col: '#1877F2' },
  { n: 'Buffer', c: 'Social Media', d: 'Schedule social media posts.', u: 'https://buffer.com', col: '#231F20' },
  { n: 'Later', c: 'Social Media', d: 'Visual social media scheduler.', u: 'https://later.com', col: '#FF6B6B' },
  { n: 'Hootsuite', c: 'Social Media', d: 'Social media management dashboard.', u: 'https://hootsuite.com', col: '#333' },
  { n: 'Metricool', c: 'Social Media', d: 'Social analytics and scheduling.', u: 'https://metricool.com', col: '#FF6640' },
  { n: 'Mailchimp', c: 'Email & CRM', d: 'Email marketing automation platform.', u: 'https://mailchimp.com', col: '#333' },
  { n: 'HubSpot', c: 'Email & CRM', d: 'CRM and marketing platform.', u: 'https://hubspot.com', col: '#FF7A59' },
  { n: 'Brevo', c: 'Email & CRM', d: 'Email and SMS marketing tool.', u: 'https://brevo.com', col: '#044A75' },
  { n: 'ConvertKit', c: 'Email & CRM', d: 'Email marketing for creators.', u: 'https://convertkit.com', col: '#FB6970' },
  { n: 'Dropbox', c: 'File Storage', d: 'Cloud file storage and sync.', u: 'https://dropbox.com', col: '#0061FF' },
  { n: 'OneDrive', c: 'File Storage', d: "Microsoft's cloud storage solution.", u: 'https://onedrive.live.com', col: '#0078D4' },
  { n: 'WeTransfer', c: 'File Storage', d: 'Send large files easily.', u: 'https://wetransfer.com', col: '#00BAFF' },
  { n: 'Zapier', c: 'Automation', d: 'Automate tasks between apps.', u: 'https://zapier.com', col: '#FF4A00' },
  { n: 'Make.com', c: 'Automation', d: 'Visual automation builder.', u: 'https://make.com', col: '#6D00CC' },
  { n: 'Calendly', c: 'Automation', d: 'Scheduling made easy.', u: 'https://calendly.com', col: '#006BFF' },
]

export const TOOL_CATS = ['All', 'Communication', 'Project Management', 'Content & Design', 'Writing & AI', 'Google Tools', 'Social Media', 'Email & CRM', 'File Storage', 'Automation']

export const PLATFORMS = [
  { n: 'OnlineJobs.ph', best: 'Long-term Jobs', d: 'Most popular for Filipino VAs. Many clients post daily.', u: 'https://www.onlinejobs.ph', beginner: true },
  { n: 'Upwork', best: 'Global Clients', d: 'Great for beginners and experienced VAs worldwide.', u: 'https://www.upwork.com', beginner: true },
  { n: 'Fiverr', best: 'Short-term Projects', d: 'Offer VA services as a gig and get global clients.', u: 'https://www.fiverr.com', beginner: true },
  { n: 'LinkedIn Jobs', best: 'Professional Jobs', d: 'Ideal for remote VA jobs and connecting with clients.', u: 'https://www.linkedin.com/jobs', beginner: false },
  { n: 'Facebook Groups', best: 'Direct Clients', d: 'Many clients post directly in VA groups. Be active!', u: 'https://www.facebook.com/groups', beginner: true },
  { n: 'Indeed', best: 'Various Jobs', d: 'Large job board with remote VA listings daily.', u: 'https://www.indeed.com', beginner: true },
  { n: 'Freelancer.com', best: 'Competitive Bids', d: 'Bid on projects and find VA work worldwide.', u: 'https://www.freelancer.com', beginner: false },
  { n: 'Remote.co', best: 'Remote Jobs', d: 'Curated remote job listings including VA positions.', u: 'https://remote.co', beginner: true },
  { n: 'We Work Remotely', best: 'Remote-first', d: 'Largest remote work community with daily job posts.', u: 'https://weworkremotely.com', beginner: false },
  { n: 'VirtualStaff.ph', best: 'Filipino VAs', d: 'Philippines-focused platform for global clients.', u: 'https://virtualstaff.ph', beginner: true },
  { n: 'Contra', best: 'Independent Work', d: 'Commission-free platform for independents.', u: 'https://contra.com', beginner: true },
  { n: 'PeoplePerHour', best: 'Hourly Projects', d: 'Hourly or fixed-price VA projects globally.', u: 'https://www.peopleperhour.com', beginner: false },
]

export const AGENCIES = [
  { n: 'Magic', i: 'MA', best: 'General VA', train: true, col: '#1F5E2C', u: 'https://www.vamagic.com' },
  { n: 'Virtudesk', i: 'VD', best: 'Various VA Roles', train: true, col: '#1d4ed8', u: 'https://www.myvirtualdesk.com' },
  { n: '24/7 Virtual Assistant', i: '247', best: 'Trained VAs', train: true, col: '#d97706', u: 'https://www.247virtualassistant.com' },
  { n: 'EA Assist', i: 'EA', best: 'Executive VA', train: false, col: '#dc2626', u: 'https://www.eaassist.com' },
  { n: 'Fusion BPO', i: 'FB', best: 'Customer Support', train: true, col: '#7c3aed', u: 'https://fusionbpo.com/careers' },
  { n: 'Cyberbacker', i: 'CB', best: 'General VA', train: true, col: '#0891b2', u: 'https://cyberbacker.com' },
  { n: 'MyOutDesk', i: 'MD', best: 'Real Estate VA', train: true, col: '#b45309', u: 'https://www.myoutdesk.com' },
  { n: 'Boldly', i: 'BO', best: 'Premium VA', train: false, col: '#0284c7', u: 'https://boldly.com' },
  { n: 'Wing Assistant', i: 'WA', best: 'Dedicated VA', train: true, col: '#4338ca', u: 'https://wingassistant.com' },
  { n: 'BruntWork', i: 'BW', best: 'Various Roles', train: true, col: '#0f766e', u: 'https://bruntworkcareers.co' },
]

export const IQS = [
  { q: 'Tell me about yourself.', icon: '👤', a: 'I am a motivated and detail-oriented individual passionate about helping businesses stay organized and productive. I have been developing my skills in virtual assistance and I am eager to apply what I have learned to help clients achieve their goals. I am reliable, a fast learner, and committed to delivering quality work on time.', tips: ['Keep it professional and concise (1-2 min)', 'Focus on skills relevant to VA work', 'Mention your niche and key tools', 'End with why you are excited about this role'] },
  { q: 'Why do you want to be a VA?', icon: '💚', a: 'I enjoy helping people and supporting businesses behind the scenes. I love the flexibility and the opportunity to work with different clients and industries. Being a VA allows me to use my organizational and communication skills while continuing to grow professionally.', tips: ['Be genuine and specific', 'Connect it to your personal story', 'Show enthusiasm for the work', 'Avoid mentioning only the salary'] },
  { q: 'What tools do you know?', icon: '🔧', a: 'I am familiar with tools like Google Workspace, Microsoft Office, Canva, Trello, Slack, and Zoom. I am also a fast learner and comfortable picking up new tools quickly. I enjoy exploring new technologies that help me work more efficiently.', tips: ['List tools specific to the job', 'Mention your proficiency level honestly', 'Show willingness to learn new tools', 'Group tools by category for clarity'] },
  { q: 'How do you handle deadlines?', icon: '⏰', a: 'I use a planner and tools like Google Calendar and Trello to organize my tasks. I break down tasks and prioritize based on urgency and importance. I always communicate proactively if I foresee any delays and make sure to set realistic timelines.', tips: ['Give specific examples if you have any', 'Mention tools you use for time management', 'Show proactive communication habits', 'Emphasize reliability and follow-through'] },
  { q: "What if you don't know the task?", icon: '❓', a: 'I will be honest with my client and ask for clarification. Then I will research, watch tutorials, or ask for guidance until I fully understand the task. I believe transparency is important. I would rather ask questions than deliver incorrect work.', tips: ['Show intellectual honesty', 'Demonstrate problem-solving mindset', 'Mention specific learning resources', 'Emphasize communication over assumptions'] },
  { q: 'Why should we hire you?', icon: '⭐', a: 'I am reliable, trainable, and committed to delivering high-quality work. I take ownership of tasks and always strive to exceed expectations. I am organized, proactive, and a strong communicator. I am genuinely excited about this opportunity and will bring my full effort and dedication.', tips: ['Align your strengths with their needs', 'Give 2-3 specific reasons', 'Show confidence without arrogance', 'End with enthusiasm for the role'] },
]

export const TEMPLATES = [
  { n: 'SOP Template', d: 'Step-by-step SOPs for any task.', icon: '📋' },
  { n: 'Client Onboarding Checklist', d: 'Make onboarding smooth and professional.', icon: '✅' },
  { n: 'Content Calendar', d: 'Plan your social media content easily.', icon: '📅' },
  { n: 'VA Task Tracker', d: 'Track your daily tasks and deadlines.', icon: '📊' },
  { n: 'Daily Planner', d: 'Plan your day and stay productive.', icon: '🗓️' },
  { n: 'Invoice Template', d: 'Professional invoice for your clients.', icon: '🧾' },
  { n: 'CRM Tracker', d: 'Track leads, clients, and follow-ups.', icon: '👥' },
  { n: 'Social Media Planner', d: 'Plan posts across all platforms.', icon: '📱' },
]

export const DOWNLOADS = [
  { n: 'VA Starter Kit Checklist', icon: '🚀' },
  { n: 'Daily Productivity Planner', icon: '📅' },
  { n: 'Interview Preparation Guide', icon: '🎤' },
  { n: 'Client Communication Scripts', icon: '💬' },
  { n: 'Time Blocking Template', icon: '⏱️' },
  { n: 'VA Niche Comparison Guide', icon: '🗺️' },
  { n: 'Portfolio Building Workbook', icon: '📁' },
  { n: 'Goal Setting for VAs', icon: '🎯' },
]

export const QUOTES = [
  'Small steps every day create big results.',
  'Your future clients are looking for someone like you.',
  'Keep planting skills. Grow your future. 🌱',
  'Opportunities do not happen. You create them.',
  'Every expert was once a beginner.',
  'Consistency is the key to your breakthrough.',
  'You are not behind. You are right on time.',
]

export const STATUS_COLORS = {
  Applied: { c: '#1d4ed8', bg: '#dbeafe' },
  Waiting: { c: '#d97706', bg: '#fef3c7' },
  Interview: { c: '#7c3aed', bg: '#ede9fe' },
  Rejected: { c: '#dc2626', bg: '#fee2e2' },
  Hired: { c: '#16a34a', bg: '#dcfce7' },
}

export const TESTIMONIALS = [
  { n: 'Maria S.', r: 'Social Media Manager VA', t: 'Ka-Seedlings gave me the confidence and skills to land my first client in just 6 weeks. Thank you, Ate Christine!', emoji: '👩' },
  { n: 'Carlo R.', r: 'General VA', t: 'The community is so supportive! I never felt alone in my journey. The resources here are world-class.', emoji: '👨' },
  { n: 'Joy M.', r: 'Email Marketing VA', t: 'From zero knowledge to earning my first $500 as a VA — this portal made it possible!', emoji: '👩‍💼' },
  { n: 'Mark D.', r: 'Lead Generation VA', t: 'The interview guide helped me answer confidently. I got hired on my 3rd application!', emoji: '🧑' },
  { n: 'Ana L.', r: 'Executive Assistant VA', t: 'Best investment of my time. The structured lessons and checklists kept me on track.', emoji: '👩‍💻' },
  { n: 'Rico B.', r: 'Real Estate VA', t: 'The niche learning section is so detailed! I went from confused to landing a real estate VA role.', emoji: '🧑‍💼' },
]
