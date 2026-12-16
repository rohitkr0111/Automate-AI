import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Textarea } from "@/components/ui/textarea";
import {
  Bot,
  ImagePlus,
  LogOut,
  Plug,
  Plus,
  Send,
  UserRoundShieldIcon,
  Waypoints,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { logout } from "@/features/auth";
import { setUserData } from "@/redux/userSlice";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const hideScrollbar =
  "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const darkPanel =
  "border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl";

const menuContent =
  "rounded-2xl border border-white/10 bg-[#1d2026]/95 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 backdrop-blur-xl";

const menuSeparator = "my-1 h-px bg-white/10";

const iconBtn =
  "size-9 rounded-xl border border-white/10 bg-white/[0.04] text-white shadow-[0_2px_10px_rgba(0,0,0,0.2)] backdrop-blur transition-colors hover:bg-white/[0.08] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

function Home() {
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello, how can I help you today?",
    },
    {
      role: "user",
      content: "Can you help me with my project?",
    },
  ]);
  const [prompt, setPrompt] = useState("");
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
  };
  const [imageError, setImageError] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const content = prompt.trim();

    if (!content) return;

    setMessages((currentMessages) => [
      ...currentMessages,
      { role: "user", content },
    ]);
    setPrompt("");
  };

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
                  <p className="truncate text-sm font-medium">
                    {" "}
                    {userData?.name || "User"}
                  </p>
                  <p className="truncate text-xs text-zinc-500">
                    {" "}
                    {userData?.email || "email"}
                  </p>
                </div>
              </div>
              <DropdownMenuSeparator className={menuSeparator} />

              <DropdownMenuItem
                onClick={handleLogout}
                disabled={logoutLoading}
                className="cursor-pointer gap-2.5 rounded-xl py-2.5 text-red-400 focus:bg-red-500/10 focus:text-red-400"
              >
                {logoutLoading ? (
                  "Logging out..."
                ) : (
                  <>
                    {" "}
                    <LogOut size={16} /> Log Out
                  </>
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <main className="flex min-h-0 flex-1 flex-col">
        <section className="flex min-h-0 flex-1 flex-col">
          <div className={`min-h-0 flex-1 overflow-y-auto ${hideScrollbar}`}>
            <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col gap-5 py-8 sm:px-6">
              {messages.length === 0 && (
                <div className="flex flex-1 flex-col items-center justify-center pb-8 text-center">
                  <div className="mb-7 grid size-14 place-items-center rounded-2xl bg-white text-zinc-900">
                    <Waypoints size={26} />
                  </div>
                  <p className="text-base text-violet-300/80">
                    Hi, {userData?.name || "User"}
                  </p>
                  <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Can I help you with anything today?
                  </h1>
                  <p className="mt-4 max-w-sm text-xs leading-5 text-zinc-500">
                    Ask questions, automate tasks, or upload an image to prepare
                    an Instagram post.
                  </p>
                </div>
              )}

              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.role === "assistant" && (
                    <div className="mr-3 mt-1 grid size-8 shrink-0 place-items-center rounded-lg bg-white text-zinc-900">
                      <Waypoints size={15} />
                    </div>
                  )}
                  <div
                    className={`max-w-[90%] break-words rounded-2xl px-4 py-3 text-sm leading-7 sm:max-w-[80%] ${message.role === "user" ? `rounded-2xl rounded-br-md text-white ${darkPanel}` : " text-zinc-200"}`}
                  >
                    <p>{message.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="z-20 w-full shrink-0 px-3 pb-3 pt-2 sm:px-5 sm:pb-4">
            <form
              onSubmit={handleSubmit}
              className={`mx-auto flex w-full max-w-2xl items-center gap-2 rounded-2xl p-3 transition-colors focus-within:border-white/25 ${darkPanel}`}
            >
              <Textarea
                placeholder={"Ask me anything..."}
                className={`min-h-20 resize-none border-0 !bg-transparent px-2 py-1.5 text-sm text-white shadow-none placeholder:text-zinc-500 focus-visible:ring-0 ${hideScrollbar}`}
              />

              <div className="flex items-center justify-between pt-2 gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Button
                  type="button"
                  variant="ghost"
                  aria-label="Attach Image"
                  title="Attach Image"
                  className="size-8 rounded-lg text-zinc-300 hover:bg-white/10 hover:text-white" 
                  >
                    <ImagePlus size={17} />
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      
                      </DropdownMenuTrigger>
                  </DropdownMenu>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
