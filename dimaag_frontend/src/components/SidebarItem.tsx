import type { ReactElement } from "react"

const SidebarItem = ({text, icon}: {text: string, icon: ReactElement}) => {
  return (
    <div className=" flex items-center hover:bg-gray-200 transform duration-200 cursor-pointer rounded-md p-4" >
        <div className="p-2">
            {icon}
        </div>
        <span className=" p-2 text-xl text-gray-700">{text}</span>
    </div>
  )
}

export default SidebarItem