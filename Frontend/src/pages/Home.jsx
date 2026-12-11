import React, {useState} from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Bot, LogOut, Plug, Plus, UserRoundShieldIcon, Waypoints, } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logout } from "@/features/auth";
import { setUserData } from "@/redux/userSlice";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const hideScrollbar =
  "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const darkPanel =
  "border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl";

const menuContent =
  "rounded-2xl border border-white/10 bg-[#1d2026]/95 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 backdrop-blur-xl";

const menuItem =
  "relative flex cursor-pointer select-none items-center rounded-lg px-3 py-2 text-sm font-medium outline-none transition-colors focus:bg-white/10 focus:text-white data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

const menuSeparator = "my-1 h-px bg-white/10";

const iconBtn =
  "size-9 rounded-xl border border-white/10 bg-white/[0.04] text-white shadow-[0_2px_10px_rgba(0,0,0,0.2)] backdrop-blur transition-colors hover:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const whiteBtn =
  "rounded-xl border-0 bg-white/[0.04] px-3 py-2 text-sm font-medium text-white shadow-[0_2px_10px_rgba(0,0,0,0.2)] backdrop-blur transition-colors hover:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
function Home() {

    const[logoutLoading, setLogoutLoading] = useState(false);
    const dispatch = useDispatch();
    const userData = useSelector((state) => state.user?.userData);

    const handleLogout = async () => {
      setLogoutLoading(true);
      try {
        await logout();
        await signOut(auth);
        dispatch(setUserData(null));
      } catch (error) {
        console.error("Unable to log out:", error);
      } finally {
        setLogoutLoading(false);
      }
    }
const [imageError, setImageError] = useState(false);

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
      />
      <header className="z-30 flex h-16 shrink-0 items-center gap-4 border-b border-white/10 bg-white/[0.04] px-4 backdrop-blur sm:gap-6 sm:px-6 lg:px-8">
        <Link to={"/"} className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-white text-zinc-900">
            <Waypoints size={17} />
          </span>
          <span className="text-sm font-medium tracking-tight">
            Automate AI
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-2.5">
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="outline" className={iconBtn} />}
            >
              <Waypoints size={17} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={`w-56 ${menuContent}`}>
              <DropdownMenuItem
                render={<Link to="/agents" />}
                className="flex items-center gap-2"
              >
                <Bot /> My Agents
              </DropdownMenuItem>
              <DropdownMenuSeparator className={menuSeparator} />

              <DropdownMenuItem
                render={<Link to="/agents/new" />}
                className="flex items-center gap-2"
              >
                <Plus /> Create New Agent
              </DropdownMenuItem>
               <DropdownMenuSeparator className={menuSeparator} />

              <DropdownMenuItem
                render={<Link to="/integrations" />}
                className="flex items-center gap-2"
              >
                <Plug /> Integrations
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
  render={
    <button
      type="button"
      aria-label="Open profile menu"
      className="flex size-9 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/10"
    />
  }
>
  {userData?.profilePicture && !imageError ? (
    <img
      src={userData.profilePicture}
      alt="Profile"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover"
      onError={() => setImageError(true)}
    />
  ) : (
    <UserRoundShieldIcon size={17} className="text-zinc-300" />
  )}
</DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={`w-64 ${menuContent}`}>
              
              <div className="flex items-center gap-3 px-3 py-3">
                <div>
                <p className="truncate text-sm font-medium"> {userData?.name || 'User'}</p>
                <p className="truncate text-xs text-zinc-500"> {userData?.email || 'email'}</p>
              </div>
              </div>
              <DropdownMenuSeparator className={menuSeparator} />

              <DropdownMenuItem onClick={handleLogout} disabled={logoutLoading} className="cursor-pointer gap-2.5 rounded-xl py-2.5 text-red-400 focus:bg-red-500/10 focus:text-red-400">
              {logoutLoading ? "Logging out..." : <> <LogOut size={16} /> Log Out</>}
                  
                
              </DropdownMenuItem>
               
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
    </div>
  );
}

export default Home;
