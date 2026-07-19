import Image from "next/image";

export function ProfileIllustration({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <div className="absolute inset-[-5%] rounded-full bg-primary-light/25" aria-hidden />
      <div className="relative h-full w-full overflow-hidden rounded-full">
        <Image
          src="/profile/haru-profile.png"
          alt="Haruのプロフィールイラスト"
          fill
          sizes="(min-width: 768px) 12rem, (min-width: 640px) 10rem, 9rem"
          className="object-cover object-[50%_35%]"
          priority
        />
        <div className="absolute inset-0 rounded-full border border-border" aria-hidden />
      </div>
    </div>
  );
}
