export const repo = 'https://github.com/CommandLineCoding/Elephant';

export const links = {
  repo,
  download: `${repo}/releases/latest`,
  releases: `${repo}/releases`,
  roadmap: `${repo}/milestones`,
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
  { label: 'Roadmap', href: links.roadmap },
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
    { label: 'Roadmap', href: links.roadmap },
    { label: 'License (AGPL-3.0)', href: links.license },
  ] },
  { title: 'Help', links: [
    { label: 'Discussions', href: links.discussions },
    { label: 'Contributing', href: links.contributing },
    { label: 'Report a security issue', href: links.security },
  ] },
];
