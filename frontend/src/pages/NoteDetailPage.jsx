import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  ArrowLeftIcon,
  LoaderIcon,
  Trash2Icon,
  SparklesIcon,
} from "lucide-react";
import toast from "react-hot-toast";
import ReactMarkdown from "react-markdown";
import api from "../lib/axios";

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // AI summarization states
  const [summary, setSummary] = useState("");
  const [summarizing, setSummarizing] = useState(false);
  const [summaryError, setSummaryError] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log("Error while Fetching", error);
        toast.error("Failed to Fetch the Note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  }, [id]);

  // Generate AI summary
  const handleSummarize = async () => {
    setSummarizing(true);
    setSummary("");
    setSummaryError("");

    try {
      const res = await api.post(`/ai/notes/${id}/summarize`);

      setSummary(res.data.summary);
      toast.success("Summary generated successfully");
    } catch (error) {
      console.error("Summarization error:", error);

      const message =
        error.response?.data?.message ||
        "Failed to generate summary. Please try again.";

      setSummaryError(message);
      toast.error(message);
    } finally {
      setSummarizing(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Please add a title and content");
      return;
    }

    setSaving(true);

    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note Updated Successfully");
      navigate("/");
    } catch (error) {
      console.log("Error saving the note:", error);
      toast.error("Failed to update note");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note Deleted Successfully");
      navigate("/");
    } catch (error) {
      console.log("Error while deleting", error);
      toast.error("Failed to Delete Note");
    }
  };

  const clearSummary = () => {
    setSummary("");
    setSummaryError("");
  };

  const ClearNote = (event) => {
    event.preventDefault();
    toast.dismiss();

    if (!note.title.trim() && !note.content.trim()) {
      toast.error("Already Empty fields");
      return;
    }

    setNote((prevnote) => ({
      ...prevnote,
      title: "",
      content: "",
    }));

    clearSummary();
    toast.success("Note cleared");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center gap-4">
        <p className="text-lg">Note not found.</p>
        <Link to="/" className="btn btn-primary">
          Back to Notes
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-3xl mx-auto px-4 py-8">

        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <Link to="/" className="btn btn-ghost">
            <ArrowLeftIcon className="h-5 w-5" />
            Back to Notes
          </Link>

          <button
            onClick={handleDelete}
            className="btn btn-error btn-outline"
          >
            <Trash2Icon className="h-5 w-5" />
            Delete Note
          </button>
        </div>

        {/* Note editor */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">

            <form onSubmit={handleSave}>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter title"
                  className="input input-bordered border-s-orange-300"
                  value={note.title}
                  onChange={(e) => {
                    setNote({ ...note, title: e.target.value });
                    clearSummary();
                  }}
                />
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>

                <textarea
                  placeholder="Enter your Notes here"
                  className="textarea textarea-bordered h-40 border border-s-orange-300"
                  value={note.content}
                  onChange={(e) => {
                    setNote({ ...note, content: e.target.value });
                    clearSummary();
                  }}
                />
              </div>

              <div className="card-actions justify-between">

                {/* AI Summarize button */}
                <button
                  type="button"
                  onClick={handleSummarize}
                  disabled={summarizing || !note.content.trim()}
                  className="btn btn-secondary"
                >
                  {summarizing ? (
                    <>
                      <LoaderIcon className="size-5 animate-spin" />
                      Summarizing...
                    </>
                  ) : (
                    <>
                      <SparklesIcon className="size-5" />
                      Summarize with AI
                    </>
                  )}
                </button>

                <div className="flex gap-2">
                  <button
                    className="btn btn-primary border border-white"
                    type="submit"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    className="btn btn-error border border-white"
                    type="button"
                    onClick={ClearNote}
                  >
                    Clear
                  </button>
                </div>
              </div>
            </form>

            {/* AI Summary section */}
            {(summarizing || summary || summaryError) && (
              <div className="mt-8 border-t border-base-300 pt-6">

                <div className="flex items-center gap-2 mb-4">
                  <SparklesIcon className="size-6 text-secondary" />
                  <h2 className="text-xl font-semibold">
                    AI Summary
                  </h2>
                </div>

                {summarizing && (
                  <div className="flex items-center gap-3 py-6 text-base-content/70">
                    <LoaderIcon className="size-5 animate-spin" />
                    <p>Analyzing your note and generating a summary...</p>
                  </div>
                )}

                {summaryError && (
                  <div className="alert alert-error">
                    <span>{summaryError}</span>
                  </div>
                )}

                {summary && (
                  <div className="rounded-xl bg-base-200 p-5">

                    <div className="prose prose-sm max-w-none text-base-content
                      [&_h1]:text-xl [&_h1]:font-bold
                      [&_h2]:text-lg [&_h2]:font-semibold
                      [&_h3]:font-semibold
                      [&_p]:my-2
                      [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5
                      [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5
                      [&_li]:my-1
                    ">
                      <ReactMarkdown>
                        {summary}
                      </ReactMarkdown>
                    </div>

                    <div className="flex justify-end mt-5">
                      <button
                        onClick={handleSummarize}
                        disabled={summarizing}
                        className="btn btn-sm btn-outline btn-secondary"
                      >
                        <SparklesIcon className="size-4" />
                        Regenerate
                      </button>
                    </div>

                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
