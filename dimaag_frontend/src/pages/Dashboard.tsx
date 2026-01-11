
import { Plus, Share2 } from 'lucide-react'

import Button from '../components/Button'
import Card from '../components/Card'
import CreateContentModal from '../components/CreateContentModal'
import { useState } from 'react'
import { Sidebar } from '../components/Sidebar'
import useContent from '../hooks/useContent'
import axios from 'axios'
import { BACKEND_URL } from '../config'
function Dashboard() {
  const [createModalOpen, setCreateModalOpen] = useState(false);

    const {contents} = useContent();

    const shareBrain = () => {
        axios.post(`${BACKEND_URL}/api/v1/brain/share`,{
            share: true
        }, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("brainly_token")}`
            }
        }).then((res) => {
            console.log(res);
            const shareUrl = `http://localhost:5173/share/${res.data.link}`;
            navigator.clipboard.writeText(shareUrl);
        }).catch((err) => {
            console.log(err);
        })
    }

    console.log(contents);

  return (
    <div>
      <Sidebar />
      <div className=" p-4 ml-72 min-h-screen bg-(--gray-dark)">
      <CreateContentModal open={createModalOpen} onClose={() => {setCreateModalOpen(false)}} />
      <div className="flex justify-end gap-4">
        <Button variant='primary' text='Add Content' startIcon={<Plus />} onClick={() => {setCreateModalOpen(true)}} />
        <Button variant='secondary' text='Share Brain' startIcon={<Share2 />} onClick={()=>{shareBrain()}} />
      </div>
      <div className="flex gap-4 flex-wrap">
        {contents.map((content) => (
          <Card key={content?._id} title={content?.title || ''} link={content?.link || ''} type={content?.type || ''} />
        ))}
        {/* <Card title="This is a title" link="https://www.youtube.com/watch?v=dQw4w9WgXcQ" type="youtube" />
        <Card title="This is a title" link="https://x.com/marktilbury/status/2010012582883582416" type="twitter" /> */}
      </div>

      </div>
    </div>
  )
}

export default Dashboard;
