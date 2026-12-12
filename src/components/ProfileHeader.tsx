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
        width={144}
        height={144}
        unoptimized
        priority
        className="h-36 w-36 rounded-full object-cover ring-2 ring-neutral-200 dark:ring-neutral-700"
      />
      <h1 className="mt-5 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
        {bio}
      </p>
    </header>
  );
}
