import { Cross, LayersPlus, NotebookText, X } from "lucide-react";
import Button from "./Button";
import Input from "./Input";
import { useRef, useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "../config";
import useContent from "../hooks/useContent";

interface CreateContentModalProps {
    open: boolean;
    onClose: () => void;
}


const CreateContentModal = ({open, onClose}: CreateContentModalProps) => {

  const {contents, refresh} = useContent();


  const [loading, setLoading] = useState(false);

  const titleRef = useRef<HTMLInputElement>(null);
  const linkRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLSelectElement>(null);

  function addContent(){
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;
    const type = typeRef.current?.value;
    console.log(title, link, type);
    setLoading(true);

    axios.post(`${BACKEND_URL}/api/v1/content`, {
        title,
        link,
        type
    }, {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("brainly_token")}`
      }
    }).then((res) => {
        console.log(res);
        setLoading(false);
        refresh();
        onClose();
    }).catch((err) => {
        console.log(err);
        setLoading(false);
    })
  }

  return (<div>
    {open &&  <div className=" w-screen h-screen bg-black/80 fixed top-0 left-0 flex justify-center items-center" onClick={onClose}>
      <div className="bg-white rounded-md shadow-md outline-slate-200 p-8  border border-gray-200 max-w-96 min-w-96 min-h-24 h-fit" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-end w-full">
            <X onClick={() => onClose()} className=" cursor-pointer"/>
        </div>
        <div className="flex justify-between w-full gap-5">
            <div className="min-w-0 text-center w-full">
              <h1 className="block  text-lg font-medium text-gray-900" title="Create Content">
                Create Content
              </h1>
            </div>
          </div>
          <div className="mt-4 mb-4 flex flex-col gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <select ref={typeRef} className="w-full rounded-md border border-gray-300 p-2" disabled={loading}>
                    <option value="youtube">Youtube</option>
                    <option value="twitter">Twitter</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                {/* <input className="w-full rounded-md border border-gray-300 p-2" type="text" placeholder="Title" /> */}
                <Input placeholder="Title" onChange={() => {}} ref={titleRef} loading={loading} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Link</label>
                {/* <input className="w-full rounded-md border border-gray-300 p-2 mt-2" type="text" placeholder="Link" /> */}
                <Input placeholder="Link" onChange={() => {}} ref={linkRef} loading={loading} />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Tags</label>
                {/* <input className="w-full rounded-md border border-gray-300 p-2 mt-2" type="text" placeholder="Tags" /> */}
                <Input placeholder="Tags" onChange={() => {}} loading={loading} />
            </div>
          </div>
          <div className=" flex justify-end w-full">
            <Button variant='primary' onClick={addContent} text='Create' startIcon={<LayersPlus />} loading={loading} />
          </div>
          </div>
    </div>
}
    </div>
  )
}



export default CreateContentModal