import { useState } from "react";
import { Link } from "react-router-dom";
import { getAvatarFallback } from "../utils/userMedia";

function PostCard({ post, currentUserId, onDelete, onToggleLike, onAddComment, actionLoading }) {
  const [comment, setComment] = useState("");
  const isOwner = post.userId?._id === currentUserId;
  const hasLiked = post.likes.includes(currentUserId);

  const handleCommentSubmit = async (event) => {
    event.preventDefault();
    if (!comment.trim()) {
      return;
    }

    const added = await onAddComment(post._id, comment.trim());
    if (added) {
      setComment("");
    }
  };

  return (
    <article className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70">
      <div className="flex items-start justify-between gap-4">
        <Link to={`/profile/${post.userId?._id}`} className="flex min-w-0 items-center gap-3">
          <img
            src={post.userId?.avatar || getAvatarFallback(post.userId?.name)}
            alt={post.userId?.name}
            className="h-12 w-12 rounded-2xl object-cover"
          />
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-slate-900 dark:text-white">{post.userId?.name}</h3>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">{post.userId?.email}</p>
          </div>
        </Link>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
          {new Date(post.createdAt).toLocaleString()}
        </p>
      </div>

      {post.content ? (
        <p className="mt-5 whitespace-pre-wrap text-[15px] leading-7 text-slate-700 dark:text-slate-200">
          {post.content}
        </p>
      ) : null}

      {post.imageUrl ? (
        <img
          src={post.imageUrl}
          alt="Post attachment"
          className="mt-5 max-h-[28rem] w-full rounded-[1.5rem] object-cover"
        />
      ) : null}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => onToggleLike(post._id)}
          disabled={actionLoading}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
            hasLiked
              ? "bg-brand-600 text-white"
              : "border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100"
          }`}
        >
          {hasLiked ? "Unlike" : "Like"} ({post.likes.length})
        </button>

        <span className="text-sm text-slate-500 dark:text-slate-400">
          {post.comments.length} comment{post.comments.length === 1 ? "" : "s"}
        </span>

        {isOwner ? (
          <button
            type="button"
            onClick={() => onDelete(post._id)}
            disabled={actionLoading}
            className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-100 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
          >
            Delete
          </button>
        ) : null}
      </div>

      <div className="mt-6 border-t border-slate-200/70 pt-5 dark:border-white/10">
        <div className="space-y-3">
          {post.comments.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">No comments yet. Start the conversation.</p>
          ) : (
            post.comments.map((item) => (
              <div
                key={item._id}
                className="rounded-2xl bg-slate-50 px-4 py-3 text-sm dark:bg-white/5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.userId?.avatar || getAvatarFallback(item.userId?.name)}
                    alt={item.userId?.name}
                    className="h-9 w-9 rounded-xl object-cover"
                  />
                  <p className="font-semibold text-slate-800 dark:text-slate-100">{item.userId?.name}</p>
                </div>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{item.text}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleCommentSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Write a comment..."
            maxLength={280}
            className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:border-white/10 dark:bg-slate-900 dark:text-white"
          />
          <button
            type="submit"
            disabled={actionLoading}
            className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-brand-500"
          >
            Comment
          </button>
        </form>
      </div>
    </article>
  );
}

export default PostCard;
