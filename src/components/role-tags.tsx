import type { Role } from "@/lib/content";

export function RoleTags({ roles }: { roles?: Role[] }) {
  if (!roles?.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Roles">
      {roles.map((role) => (
        <li
          key={role}
          className="rounded-full bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground"
        >
          {role}
        </li>
      ))}
    </ul>
  );
}
