import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ConfettiBurst from "../components/ConfettiBurst";
import Loader from "../components/Loader";
import PostCard from "../components/PostCard";
import PostComposer from "../components/PostComposer";
import {
  addComment,
  createPost,
  deletePost,
  getPosts,
  toggleLike,
} from "../services/postService";
import { useAuth } from "../services/AuthContext";
import { getUsers } from "../services/userService";
import { getAvatarFallback } from "../utils/userMedia";

function DashboardPage() {
  const { user, refreshProfile } = useAuth();
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [composerLoading, setComposerLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState("");
  const [error, setError] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  const loadPosts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getPosts();
      setPosts(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load posts.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  useEffect(() => {
    if (!showConfetti) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setShowConfetti(false);
    }, 3200);

    return () => window.clearTimeout(timeoutId);
  }, [showConfetti]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load people.");
      }
    };

    loadUsers();
  }, []);

  const handleCreatePost = async (content, image) => {
    try {
      setComposerLoading(true);
      const createdPost = await createPost({ content, image });
      setPosts((current) => [createdPost, ...current]);
      setShowConfetti(false);
      window.setTimeout(() => {
        setShowConfetti(true);
      }, 20);
      refreshProfile();
      return true;
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create post.");
      return false;
    } finally {
      setComposerLoading(false);
    }
  };

  const replacePost = (updatedPost) => {
    setPosts((current) =>
      current.map((post) => (post._id === updatedPost._id ? updatedPost : post))
    );
  };

  const handleDeletePost = async (postId) => {
    try {
      setActionLoadingId(postId);
      await deletePost(postId);
      setPosts((current) => current.filter((post) => post._id !== postId));
      refreshProfile();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete post.");
    } finally {
      setActionLoadingId("");
    }
  };

  const handleToggleLike = async (postId) => {
    try {
      setActionLoadingId(postId);
      const updatedPost = await toggleLike(postId);
      replacePost(updatedPost);
      refreshProfile();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to update like.");
    } finally {
      setActionLoadingId("");
    }
  };

  const handleAddComment = async (postId, text) => {
    try {
      setActionLoadingId(postId);
      const updatedPost = await addComment(postId, { text });
      replacePost(updatedPost);
      refreshProfile();
      return true;
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to add comment.");
      return false;
    } finally {
      setActionLoadingId("");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(280px,0.55fr)]">
      <ConfettiBurst active={showConfetti} />
      <div className="space-y-6">
        <PostComposer onSubmit={handleCreatePost} loading={composerLoading} />

        {error ? (
          <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
            {error}
          </div>
        ) : null}

        {loading ? (
          <Loader label="Loading your feed..." />
        ) : posts.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/50 p-10 text-center text-slate-500 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300">
            No posts yet. Be the first to share an update.
          </div>
        ) : (
          <div className="space-y-5">
            {posts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                currentUserId={user?.id}
                onDelete={handleDeletePost}
                onToggleLike={handleToggleLike}
                onAddComment={handleAddComment}
                actionLoading={actionLoadingId === post._id}
              />
            ))}
          </div>
        )}
      </div>

      <aside className="h-fit rounded-[2rem] border border-white/60 bg-white/75 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/65">
        <p className="font-display text-2xl font-bold text-ink dark:text-white">Your snapshot</p>
        <div className="mt-5 space-y-4">
          <div className="rounded-3xl bg-brand-50 p-4 dark:bg-brand-500/10">
            <p className="text-sm text-slate-500 dark:text-slate-300">Signed in as</p>
            <p className="mt-1 font-semibold text-slate-900 dark:text-white">{user?.name}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{user?.email}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-3xl bg-slate-100 p-4 dark:bg-white/5">
              <p className="text-sm text-slate-500 dark:text-slate-400">Posts</p>
              <p className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white">
                {posts.filter((post) => post.userId?._id === user?.id).length}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 dark:bg-white/5">
              <p className="text-sm text-slate-500 dark:text-slate-400">Liked by you</p>
              <p className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white">
                {posts.filter((post) => post.likes.includes(user?.id)).length}
              </p>
            </div>
          </div>
          <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">
            Use this dashboard to create fresh posts, react to community updates, and join the comment thread on any post.
          </p>
          <div className="pt-2">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">People to view</p>
              <Link to="/people" className="text-sm font-semibold text-brand-700 dark:text-brand-200">
                See all
              </Link>
            </div>
            <div className="space-y-3">
              {users.slice(0, 4).map((person) => (
                <Link
                  key={person.id}
                  to={`/profile/${person.id}`}
                  className="flex items-center gap-3 rounded-2xl bg-slate-100 p-3 transition hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10"
                >
                  <img
                    src={person.avatar || getAvatarFallback(person.name)}
                    alt={person.name}
                    className="h-11 w-11 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{person.name}</p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{person.postCount} posts</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default DashboardPage;
