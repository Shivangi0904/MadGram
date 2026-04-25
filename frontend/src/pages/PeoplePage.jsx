import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import UserDirectoryCard from "../components/UserDirectoryCard";
import { getUsers } from "../services/userService";

function PeoplePage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getUsers();
        setUsers(data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load people right now.");
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (loading) {
    return <Loader label="Loading people..." />;
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
        <p className="font-display text-3xl font-bold text-ink dark:text-white">People</p>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Browse other profiles, open their posts, and explore the demo accounts already available in the app.
        </p>
      </section>

      {error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {users.map((user) => (
          <UserDirectoryCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default PeoplePage;

