export const repo = 'https://github.com/CommandLineCoding/Elephant';

export const links = {
  repo,
  download: `${repo}/releases/latest`,
  releases: `${repo}/releases`,
  roadmap: `${repo}/milestones`,
  milestone: (n: number) => `${repo}/milestone/${n}`,
  quickStart: `${repo}#quick-start-docker-compose-recommended`,
  readme: `${repo}#readme`,
  firstIssues: `${repo}/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22`,
  discussions: `${repo}/discussions`,
  docs: `${repo}/tree/main/docs`,
  contributing: `${repo}/blob/main/CONTRIBUTING.md`,
  license: `${repo}/blob/main/LICENSE`,
  security: `${repo}/blob/main/SECURITY.md`,
  org: 'https://github.com/CommandLineCoding',
};

export const version = '1.0.0';

export const nav = [
  { label: 'Features', href: '#features' },
  { label: 'Self-host', href: '#self-host' },
  { label: 'Developers', href: '#developers' },
  { label: 'Roadmap', href: '#roadmap' },
];

export const promises = [
  { icon: 'lock', title: 'Encrypted', body: 'Chats, groups and call setup are encrypted on your phone with the Signal Protocol. The server only stores ciphertext.' },
  { icon: 'server', title: 'Self-hostable', body: 'Run the server with one Docker Compose file, then point the app at it from the sign-in screen.' },
  { icon: 'code', title: 'Open source', body: 'The app and the server are on GitHub under AGPL-3.0. Anyone can read and check the code.' },
  { icon: 'bell', title: 'Google-free', body: 'Notifications are optional and go through UnifiedPush. The server sends a tiny ping with no message content.' },
];

export const features = [
  { icon: 'message', title: 'Chats and groups', body: 'Encrypted direct and group chats, with replies, reactions, polls, mentions and edits.' },
  { icon: 'phone', title: 'Voice and video calls', body: 'One-to-one voice and video calls, and group voice calls for up to four people.' },
  { icon: 'devices', title: 'Up to five devices', body: 'Link a new phone by scanning a QR code. Every device gets every message.' },
  { icon: 'shield', title: 'Safety numbers', body: 'Check a contact’s safety number. It resets by itself if their key changes.' },
  { icon: 'timer', title: 'Disappearing messages', body: 'Give any chat a timer, from 1 hour to 4 weeks.' },
  { icon: 'inbox', title: 'Message requests', body: 'A first message from someone new waits until you accept it.' },
  { icon: 'offline', title: 'Works offline', body: 'Chats are kept in an encrypted database on your phone and send when you reconnect.' },
  { icon: 'archive', title: 'Encrypted backup', body: 'Save your chats to one encrypted file and restore them on a new phone.' },
  { icon: 'tablet', title: 'Tablets and landscape', body: 'On a wide screen, the chat list stays beside the open chat.' },
];

export const stack = ['Go', 'Flutter', 'PostgreSQL 16', 'Signal Protocol', 'WebRTC', 'WebSocket', 'Docker'];

export const devLinks = [
  { icon: 'code', title: 'Good first issues →', body: 'Small, well-described tasks to start with.', href: links.firstIssues },
  { icon: 'users', title: 'Roadmap and milestones →', body: 'What is planned, from v1.1 to v2.0, one milestone at a time.', href: links.roadmap },
  { icon: 'message', title: 'Discussions →', body: 'Ask questions and share ideas with the people building Elephant.', href: links.discussions },
];

export const footerColumns = [
  { title: 'Product', links: [
    { label: 'Download', href: links.download },
    { label: 'Features', href: '#features' },
    { label: 'Self-host', href: '#self-host' },
    { label: 'Screenshots', href: '#screenshots' },
  ] },
  { title: 'Project', links: [
    { label: 'GitHub', href: links.repo },
    { label: 'Docs', href: links.docs },
    { label: 'Roadmap', href: '#roadmap' },
    { label: 'License (AGPL-3.0)', href: links.license },
  ] },
  { title: 'Help', links: [
    { label: 'Discussions', href: links.discussions },
    { label: 'Contributing', href: links.contributing },
    { label: 'Report a security issue', href: links.security },
  ] },
];

// Planned work, from the milestones on GitHub. Nothing here is in the app yet,
// so keep the wording to what each milestone says and update it as plans change.
export type Milestone = {
  version: string;
  number: number;
  title: string;
  summary: string;
  items: string[];
  status: 'In progress' | 'Planned';
};

export const roadmap: Milestone[] = [
  {
    version: '1.1', number: 18, status: 'In progress',
    title: 'Own look and every language',
    summary: 'Elephant gets its own visual identity and speaks more languages, with community translations.',
    items: ['Bengali and Hindi', 'Right-to-left layouts', 'Dyslexia-friendly font and high contrast', 'Onboarding that starts with how private you want to be'],
  },
  {
    version: '1.2', number: 19, status: 'Planned',
    title: 'Private by default',
    summary: 'Privacy you set per person, plus protection at the network level.',
    items: ['Privacy dashboard and checkup', 'Tor or SOCKS proxy', 'Padded messages', 'Push timing jitter'],
  },
  {
    version: '1.3', number: 20, status: 'Planned',
    title: 'Your social graph',
    summary: 'Control who can reach you and how.',
    items: ['Aliases you can give out and take back', 'Who can message you', 'Introductions', 'Add a contact by QR with no server'],
  },
  {
    version: '1.4', number: 21, status: 'Planned',
    title: 'Media',
    summary: 'End-to-end encrypted media, with optional storage that self-hosted servers can turn on.',
    items: ['Photos and files', 'Voice messages', 'Live location', 'Stories that disappear after 24 hours'],
  },
  {
    version: '1.5', number: 22, status: 'Planned',
    title: 'Sealed sender',
    summary: 'The server stops learning who messages whom.',
    items: ['Sealed-sender delivery', 'A deliberate choice of Signal library'],
  },
  {
    version: '1.6', number: 23, status: 'Planned',
    title: 'Everywhere',
    summary: 'Use Elephant beyond one phone and one server.',
    items: ['Several accounts and servers in one app', 'Move your account to another server', 'A desktop app for Linux', 'Low-bandwidth mode'],
  },
  {
    version: '1.7', number: 24, status: 'Planned',
    title: 'Community',
    summary: 'Spaces for bigger groups, and bots that have their own keys.',
    items: ['Spaces and channels', 'Threads in groups', 'Burn rooms that delete themselves', 'Bots with their own keys'],
  },
  {
    version: '1.8', number: 25, status: 'Planned',
    title: 'Safety and trust',
    summary: 'Protection if you lose a phone, or someone forces you to unlock it.',
    items: ['Hidden chats and a duress PIN', 'Panic wipe', 'Passkeys and social recovery', 'Key transparency and full data export'],
  },
  {
    version: '1.9', number: 26, status: 'Planned',
    title: 'Federation beta',
    summary: 'Talk across independently run Elephant servers, behind a beta flag.',
    items: ['Server-to-server relay', 'Chat with people on other servers'],
  },
  {
    version: '2.0', number: 27, status: 'Planned',
    title: 'Open and audited',
    summary: 'The release that makes the whole thing checkable.',
    items: ['Federation for everyone', 'Post-quantum key exchange', 'Reproducible builds', 'An independent security audit', 'Published protocol specification'],
  },
];
