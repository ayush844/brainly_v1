import { NotebookText, Share2, Trash } from "lucide-react"

interface CardProps{
  title: string;
  link: string;
  type: "twitter" | "youtube";
}

function getYoutubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);
    const videoId = parsed.searchParams.get("v");
    if (!videoId) return null;
    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return null;
  }
}


const Card = ({title, link, type}: CardProps) => {

  const embedUrl = getYoutubeEmbedUrl(link);

  return (
    <div className="bg-white rounded-md shadow-md outline-slate-200 p-8  border border-gray-200 max-w-96 min-w-72 min-h-24 h-fit">
      <div className="flex justify-between w-full gap-5">
        <div className="flex items-center gap-2 min-w-0 pr-3">
          <NotebookText size={30} className=" text-gray-700"/>
          <div className="min-w-0">
            <h1 className="block  text-lg font-medium text-gray-900" title={title}>
              {title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-700">
          <a href={link} target="_blank">
            <Share2 />
          </a>
          <Trash />
        </div>
      </div>
      <div className="mt-4 mb-4">

        {type == "youtube" && embedUrl && <iframe className=" w-full" src={embedUrl} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}

        {type == "twitter" && <blockquote className="twitter-tweet">
          <a href={link.replace("x.com", "twitter.com")}></a> 
        </blockquote>
        }

      </div>
      <span>CARD</span>
    </div>
  )
}

export default Card