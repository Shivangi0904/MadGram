import { useState } from "react";

function PostComposer({ onSubmit, loading }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!content.trim() && !image) {
      setError("Add some text or choose an image before posting.");
      return;
    }

    setError("");
    const created = await onSubmit(content.trim(), image);

    if (created) {
      setContent("");
      setImage(null);
      event.target.reset();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-white/60 bg-white/80 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/70"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink dark:text-white">Create a post</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">Share an update with your network.</p>
        </div>
        <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-500/20 dark:text-brand-100">
          500 chars max
        </span>
      </div>

      <textarea
        value={content}
        onChange={(event) => setContent(event.target.value)}
        rows={4}
        maxLength={500}
        placeholder="What are you building today?"
        className="mt-5 w-full rounded-3xl border border-slate-200 bg-white/90 px-4 py-4 text-sm outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:border-white/10 dark:bg-slate-900 dark:text-white"
      />

      <label className="mt-4 flex cursor-pointer items-center justify-between rounded-3xl border border-dashed border-brand-300 bg-brand-50/70 px-4 py-4 text-sm text-slate-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-slate-200">
        <span>{image ? image.name : "Choose an image to include in your post"}</span>
        <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
          Upload
        </span>
        <input
          type="file"
          accept="image/*"
          onChange={(event) => setImage(event.target.files?.[0] || null)}
          className="hidden"
        />
      </label>

      {error ? <p className="mt-3 text-sm font-medium text-rose-500">{error}</p> : null}

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">{content.length}/500</p>
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Posting..." : "Publish Post"}
        </button>
      </div>
    </form>
  );
}

export default PostComposer;
