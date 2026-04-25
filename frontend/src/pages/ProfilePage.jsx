import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import PostCard from "../components/PostCard";
import { addComment, deletePost, toggleLike } from "../services/postService";
import { useAuth } from "../services/AuthContext";
import { getProfile, getUserProfile } from "../services/userService";
import { getAvatarFallback } from "../utils/userMedia";

function ProfilePage() {
  const { user, refreshProfile } = useAuth();
  const { userId } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState("");
  const isOwnProfile = !userId || userId === user?.id;

  const loadProfile = async () => {
    try {
      setLoading(true);
      setError("");
      const data = isOwnProfile ? await getProfile() : await getUserProfile(userId);
      setProfile(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, [userId, user?.id]);

  const replacePost = (updatedPost) => {
    setProfile((current) => ({
      ...current,
      posts: current.posts.map((post) => (post._id === updatedPost._id ? updatedPost : post)),
    }));
  };

  const handleDeletePost = async (postId) => {
    try {
      setActionLoadingId(postId);
      await deletePost(postId);
      setProfile((current) => ({
        ...current,
        posts: current.posts.filter((post) => post._id !== postId),
      }));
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

  if (loading) {
    return <Loader label="Loading your profile..." />;
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="flex items-start gap-4">
            <img
              src={profile?.user?.avatar || getAvatarFallback(profile?.user?.name)}
              alt={profile?.user?.name}
              className="h-20 w-20 rounded-[1.5rem] object-cover"
            />
            <div>
              <p className="font-display text-3xl font-bold text-ink dark:text-white">{profile?.user?.name}</p>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{profile?.user?.email}</p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                {profile?.user?.bio}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-3xl bg-brand-50 p-4 dark:bg-brand-500/10">
              <p className="text-sm text-slate-500 dark:text-slate-300">Total posts</p>
              <p className="mt-2 font-display text-4xl font-bold text-slate-900 dark:text-white">
                {profile?.posts?.length || 0}
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 p-4 dark:bg-white/5">
              <p className="text-sm text-slate-500 dark:text-slate-300">Member since</p>
              <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                {new Date(profile?.user?.createdAt || user?.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
        <div className="mt-5 border-t border-slate-200/70 pt-5 dark:border-white/10">
          <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
            {isOwnProfile
              ? "This page shows your account details and every post you've published."
              : `You are viewing ${profile?.user?.name}'s public profile and posts.`}
          </p>
        </div>
      </section>

      {error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      ) : null}

      {profile?.posts?.length ? (
        <div className="space-y-5">
          {profile.posts.map((post) => (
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
      ) : (
        <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/50 p-10 text-center text-slate-500 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-300">
          {isOwnProfile
            ? "You haven't posted yet. Head to the dashboard to publish your first update."
            : "This user has not posted anything yet."}
        </div>
      )}
    </div>
  );
}

export default ProfilePage;
