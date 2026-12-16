import Image from "next/image";
import { profile } from "@/data/profile";

/** Avatar (or initials) inside two rotating orbit rings with little "planets". */
export default function OrbitAvatar({ size = 128 }: { size?: number }) {
  return (
    <div className="relative shrink-0" style={{ width: size + 48, height: size + 48 }}>
      <div className="animate-orbit absolute inset-0 rounded-full border border-dashed border-violet/40">
        <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-teal shadow-[0_0_12px_var(--aurora-teal)]" />
      </div>
      <div className="animate-orbit-reverse absolute inset-3 rounded-full border border-teal/25">
        <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-magenta shadow-[0_0_10px_var(--aurora-magenta)]" />
      </div>
      <div
        className="absolute inset-6 overflow-hidden rounded-full bg-gradient-to-br from-teal via-violet to-magenta p-[2px] shadow-[0_0_50px_-5px_rgba(139,92,246,0.6)]"
      >
        <div className="grid h-full w-full place-items-center overflow-hidden rounded-full bg-space-2">
          {profile.avatar ? (
            <Image src={profile.avatar} alt={profile.name} width={size} height={size} className="h-full w-full object-cover" priority />
          ) : (
            <span className="font-display text-4xl font-bold text-aurora">{profile.initials}</span>
          )}
        </div>
      </div>
    </div>
  );
}
