import { Brain, Twitter, Youtube } from "lucide-react"
import SidebarItem from "./SidebarItem"

export const Sidebar = () => {
  return (
    <div className="h-screen w-72 border-r-2 border-gray-400 fixed left-0 top-0 bg-white px-6 py-2">
        <div className="flex text-3xl items-center justify-center m-6">
            <div className=" p-2">
            <Brain size={40} color="var(--purple-dark)"/>
            </div>
            <h1 className=" font-bold "><span className=" text-(--purple-dark)">BRAIN</span>LY</h1>
        </div>
        <div className="pt-4 flex flex-col gap-1">
            <SidebarItem text="Twitter" icon={<Twitter size={30} color="var(--purple-dark)" />} />
            <SidebarItem text="Youtube" icon={<Youtube size={30} color="var(--purple-dark)" />} />
        </div>
    </div>
  )
}
