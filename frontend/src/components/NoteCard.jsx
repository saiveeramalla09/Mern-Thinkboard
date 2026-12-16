
import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note, setNotes }) => {

  const DeleteNote = async (event, id) => {
    event.preventDefault();
    event.stopPropagation();

    if (!window.confirm("Are you Sure to Delete this Note ?")) return;

    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      toast.success("Note Deleted Successfully");
    } catch (error) {
      toast.error("Failed to Delete");
      console.log("Error while deleting", error);
    }
  };

  return (
    <div className="card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-[#00FF9D]">

      <div className="card-body">

        {/* Clicking title or content opens read-only page */}
        <Link to={`/note/${note._id}`} className="block">
          <h3 className="card-title text-base-content">
            {note.title}
          </h3>

          <p className="text-base-content/70 line-clamp-3 mt-2">
            {note.content}
          </p>
        </Link>

        <div className="card-actions justify-between items-center mt-4">

          <span className="text-sm text-base-content/60">
            {formatDate(new Date(note.createdAt))}
          </span>

          <div className="flex items-center gap-1">

            {/* Edit button */}
            <Link
              to={`/note/${note._id}/edit`}
              title="Edit Note"
              className="btn btn-ghost btn-xs"
            >
              <PenSquareIcon className="size-4" />
            </Link>

            {/* Delete button */}
            <button
              className="btn btn-ghost btn-xs text-error"
              title="Delete Note"
              onClick={(event) => DeleteNote(event, note._id)}
            >
              <Trash2Icon className="size-4" />
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
