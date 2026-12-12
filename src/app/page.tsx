import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

// 더미 데이터 — 나중에 실제 내용으로 교체
const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  avatarSrc: "https://placehold.co/150x150/orange/white",
};

const links = [
  { title: "🐙 깃허브", url: "https://github.com/rapport5913-pixel" },
  { title: "✍️ 블로그", url: "https://github.com/rapport5913-pixel" },
  { title: "📬 이메일", url: "mailto:rapport5913@gmail.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center px-8 py-20">
      <ProfileHeader {...profile} />
      <ul className="mt-12 flex w-full flex-col gap-5">
        {links.map((link) => (
          <li key={link.title}>
            <LinkCard {...link} />
          </li>
        ))}
      </ul>
    </main>
  );
}
