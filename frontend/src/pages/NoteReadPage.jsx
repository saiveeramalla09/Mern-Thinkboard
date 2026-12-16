import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  CalendarDays,
  Edit3,
  Loader2,
  Sparkles,
  Copy,
} from "lucide-react";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";
import api from "../lib/axios";

const NoteReadPage = () => {
  const { id } = useParams();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState("");
  const [summarizing, setSummarizing] = useState(false);
  const summaryRef = useRef(null);

  useEffect(() => {
  if (summary) {
    summaryRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
  }, [summary]);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await api.get(`/notes/${id}`);
        setNote(response.data);
      } catch (error) {
        console.error("Error fetching note:", error);
        toast.error("Failed to load note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  const handleSummarize = async () => {
    setSummarizing(true);
    setSummary("");

    try {
      const response = await api.post(`/ai/notes/${id}/summarize`);
      setSummary(response.data.summary);
      toast.success("Summary generated successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to generate summary"
      );
    } finally {
      setSummarizing(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      toast.success("Summary copied");
    } catch {
      toast.error("Unable to copy summary");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <Loader2 className="size-9 animate-spin text-primary" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center gap-4">
        <p>Note not found.</p>
        <Link to="/" className="btn btn-primary">
          Back to Notes
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-base-200 text-base-content">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">

        <div className="flex items-center justify-between mb-7">
          <Link to="/" className="btn btn-ghost gap-2">
            <ArrowLeft size={18} />
            Back to Notes
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSummarize}
              disabled={summarizing}
              className="btn btn-outline btn-secondary btn-sm sm:btn-md gap-2"
            >
              {summarizing ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Sparkles size={17} />
              )}
              {summarizing ? "Summarizing..." : "Summarize Note"}
            </button>

            <Link
              to={`/note/${id}/edit`}
              className="btn btn-primary btn-sm sm:btn-md gap-2"
            >
              <Edit3 size={17} />
              Edit Note
            </Link>
          </div>
        </div>

        <article className="rounded-2xl border border-base-content/15 bg-base-100 shadow-lg overflow-hidden">

          <header className="border-b border-base-content/10 px-6 py-8 sm:px-10 sm:py-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
              Your Note
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold leading-tight break-words">
              {note.title}
            </h1>

            <div className="flex items-center gap-2 mt-5 text-sm text-base-content/55">
              <CalendarDays size={15} />
              <span>
                Created {new Date(note.createdAt).toLocaleDateString(
                  "en-US",
                  { month: "long", day: "numeric", year: "numeric" }
                )}
              </span>
            </div>
          </header>

          <section className="px-6 py-8 sm:px-10 sm:py-10">
            <div className="prose prose-lg max-w-none text-base-content
              [&_h1]:text-2xl [&_h1]:font-bold
              [&_h2]:text-xl [&_h2]:font-semibold
              [&_h3]:text-lg [&_h3]:font-semibold
              [&_p]:leading-8 [&_p]:my-4
              [&_ul]:list-disc [&_ul]:pl-6
              [&_ol]:list-decimal [&_ol]:pl-6
              [&_li]:my-2
              [&_strong]:font-bold
              [&_blockquote]:border-l-primary
            ">
              <ReactMarkdown>{note.content}</ReactMarkdown>
            </div>
          </section>
        </article>

        {summary && (
          <section ref={summaryRef} className="mt-6 rounded-2xl border border-primary/25 bg-base-100 shadow-lg overflow-hidden scroll-mt-6">

            <div className="flex items-center justify-between gap-3 border-b border-base-content/10 px-6 py-4">
              <div className="flex items-center gap-2">
                <Sparkles className="text-primary" size={19} />
                <h2 className="font-semibold text-lg">AI Summary</h2>
              </div>

              <button
                onClick={handleCopy}
                className="btn btn-ghost btn-sm gap-2"
              >
                <Copy size={15} />
                Copy Summary
              </button>
            </div>

            <div
            className="
                p-6 sm:p-8
                prose prose-lg max-w-none text-base-content
                [&_p]:my-5 [&_p]:leading-8
                [&_h1]:mt-8 [&_h1]:mb-4
                [&_h2]:mt-8 [&_h2]:mb-4
                [&_h3]:mt-6 [&_h3]:mb-3
                [&_ul]:my-5 [&_ol]:my-5
                [&_ul]:pl-6 [&_ol]:pl-6
                [&_li]:my-3 [&_li]:leading-7
            "
            >
            <ReactMarkdown>{summary}</ReactMarkdown>
            </div>
          </section>
        )}

      </div>
    </main>
  );
};

export default NoteReadPage;
