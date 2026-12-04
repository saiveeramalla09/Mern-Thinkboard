import {useState} from "react";
import {Link, useNavigate} from "react-router";
import { ArrowLeftIcon } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/axios";


const CreatePage = () => {

  const [title , setTitle] = useState("");
  const [content , setContent] = useState("");
  const [loading , setLoading] = useState(false);

  const navigate =  useNavigate();


  const HandleSubmit = async (e) => {
    e.preventDefault();

    if(!title.trim() && !content.trim())
    {
      toast.dismiss();
      toast.error("Please provide Title or Content");
      return;
    }
    
    // we have to save this things in the database ?

    setLoading(true);


    try {
      await api.post('/notes' , {title , content});

      toast.success("Note Created Successfully");

      setTitle("");
      setContent("");

      navigate('/');
      
    } catch (error) {
      if(error.response?.status === 429)
      {
        toast.error("Too many requests Please try after some time" , {
          duration:4000,  
          icon:"👻",
        });
      }
      else{
      toast.error("Failed to Create Note! , Try again")
    }}
    finally{
      setLoading(false);
    }
  }

  const HandleClear = (e)=>{
    e.preventDefault();

    if(!title.trim() && !content.trim())
    {
      toast.dismiss();
      toast.success("Cleared");
      return;
    }

    setTitle("");
    setContent("");
  }



  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex justify-end mb-4">
            <Link to={'/'} className="btn border border-white"><ArrowLeftIcon/> Back to Page</Link>
        </div>

        <div className="card bg-base-100" >
          <div className="card-body">
            <span className="card-title text-2xl mb-4">Create New Note</span>

            <form onSubmit={HandleSubmit}>
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>

                <input type="input" placeholder="Enter title" className="input input-bordered border-s-orange-300" value={title} onChange={(event) => setTitle(event.target.value)}/>              
              </div>

              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>

                <textarea placeholder="Enter your Notes here" className="textarea textarea-bordered h-32 border border-s-orange-300" value={content} onChange={(e) => {setContent(e.target.value)}}></textarea>
              </div>

              <div className="card-actions justify-end">
                <button className="btn btn-primary border border-white" type="submit" disabled={loading}>
                  {loading? "Creating.." : "Createnote"}
                </button>
                <button className="btn btn-error border border-white" type="button" onClick={HandleClear}>Clear</button>
              </div> 
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreatePage
