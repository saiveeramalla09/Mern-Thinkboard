import Navbar from '../components/Navbar'
import {use, useEffect, useState} from "react"
import RateLimitedUI from '../components/RateLimitedUI';
import NoteCard from '../components/NoteCard';
import axios from "axios";
import toast from "react-hot-toast";
import api from '../lib/axios';
import NotesNotFound from '../components/NotesNotFound';

const HomePage = () => {

  const [isRateLimited, SetIsRateLimited] = useState(false);
  const [notes , setNotes] = useState([]);
  const [loading , setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get('/notes');
        setNotes(res.data);
        SetIsRateLimited(false);
      } catch (error) {
        console.log("Error while loading the data" , error);
        if(error.status === 429)
        {
          SetIsRateLimited(true); 
        }
        else{
          toast.dismiss();
          toast.error("Falied to read Notes");
        }
      }
      finally
      { 
        setLoading(false);
      }
    }


    fetchNotes();
  } , [])

  return (
    <div className='min-h-screen'>
      <Navbar />
      {isRateLimited && <RateLimitedUI/>}

      <div className='max-w-7xl mx-auto p-4 mt-6'>

        {loading && <div className='text-center text-primary py-4'>loading....</div>}
        
        {!loading && notes.length === 0 && !isRateLimited && <NotesNotFound/>}

        {notes.length > 0 && !isRateLimited && (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {notes.map((note) => (
              <NoteCard  key={note._id} note = {note} setNotes={setNotes}/>
            ))}
          </div>
        )}
      </div> 
    </div>
  )
}

export default HomePage
