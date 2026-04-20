import { Outlet } from "react-router-dom";
import SideBar from "./SideBar";

export default function MainLayout(){
    return (
        <>
        <div className="flex h-screen bg-zinc-800">
            <SideBar/>
             <main className="flex flex-col-1 flex-1 p-6 overflow-y-auto bg-[#FFFFFF]">
                <Outlet/>
             </main>
        </div>
        </>
    )
}