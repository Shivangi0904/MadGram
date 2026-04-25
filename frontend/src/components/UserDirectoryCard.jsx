import { Link } from "react-router-dom";
import { getAvatarFallback } from "../utils/userMedia";

function UserDirectoryCard({ user }) {
  return (
    <Link
      to={`/profile/${user.id}`}
      className="block rounded-[1.75rem] border border-white/60 bg-white/75 p-5 shadow-soft transition hover:-translate-y-1 dark:border-white/10 dark:bg-slate-950/65"
    >
      <div className="flex items-center gap-4">
        <img
          src={user.avatar || getAvatarFallback(user.name)}
          alt={user.name}
          className="h-14 w-14 rounded-2xl object-cover"
        />
        <div className="min-w-0">
          <p className="truncate font-semibold text-slate-900 dark:text-white">{user.name}</p>
          <p className="truncate text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{user.bio}</p>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <span>{user.postCount} posts</span>
        <span>View profile</span>
      </div>
    </Link>
  );
}

export default UserDirectoryCard;

