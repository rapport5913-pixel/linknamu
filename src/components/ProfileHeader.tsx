import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  avatarSrc: string;
};

export default function ProfileHeader({
  name,
  bio,
  avatarSrc,
}: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={avatarSrc}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        unoptimized
        priority
        className="h-32 w-32 rounded-full object-cover shadow-[0_12px_28px_-6px_rgba(160,80,30,0.35),0_4px_8px_rgba(160,80,30,0.15),inset_0_-4px_8px_rgba(0,0,0,0.12)] ring-[5px] ring-white/80 dark:ring-white/15"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-xs text-balance text-sm leading-relaxed opacity-65">
        {bio}
      </p>
    </header>
  );
}
