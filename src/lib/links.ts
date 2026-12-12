export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const links: LinkItem[] = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/rapport5913-pixel" },
  { id: "blog", title: "✍️ 블로그", url: "https://github.com/rapport5913-pixel" },
  { id: "email", title: "📬 이메일", url: "mailto:rapport5913@gmail.com" },
];

export const linkIds = new Set(links.map((link) => link.id));
