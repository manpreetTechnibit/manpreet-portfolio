import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-paper/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>{profile.name}</p>
        <p>{profile.role}</p>
      </div>
    </footer>
  );
}
