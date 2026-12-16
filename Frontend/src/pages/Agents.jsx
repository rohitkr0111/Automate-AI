import React from "react";
import { useState, useEffect } from "react";
import { deleteAgent, getAllAgents } from "../features/agent";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  ArrowLeft,
  Bot,
  Plus,
  RefreshCcw,
  Trash,
  Waypoints,
} from "lucide-react";
import { Search } from "lucide-react";
import { Button } from "@base-ui/react/button";
import { setAgents, setAgentsLoading, setDelete } from "@/redux/agentSlice";

const darkPanel =
  "border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl";

const whitePanel =
  "rounded-xl border-0 bg-white text-zinc-900 hover:bg-zinc-200 hover:text-zinc-900";

function Agents() {

  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const { agents, agentsLoading: loading } = useSelector((state) => state.agent);
  

  const filteredAgents = agents.filter((agent) => {
    const query = search.toLowerCase();
    return (
      agent.name.toLowerCase()?.includes(query) ||
      agent.instructions?.toLowerCase()?.includes(query) ||
      agent.knowledgeBase?.toLowerCase()?.includes(query)
    );
  });

  const fetchAgents = async () => {
        dispatch(setAgentsLoading(true));
        try {
          const data = await getAllAgents();
          dispatch(setAgents(data));
          dispatch(setAgentsLoading(false));
          console.log(data)
        } catch (error) {
          dispatch(setAgentsLoading(false));
          console.error(error);
        } 
      };
  
      useEffect(() => {
        fetchAgents();
      },[]);

  const handleDelete = async (id) => {
    try {
      await deleteAgent(id);
      dispatch(setDelete(id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
      />

      <div className="relative z-10">
        <header className="flex h-16 items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 backdrop-blur sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-white text-zinc-900">
              <Waypoints size={18} />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              Automate AI
            </span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft size={15} />
            <span>Back to chat</span>
          </Link>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-violet-300/80">
                <Bot size={15} /> Agent Workspace
              </div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                My Agents
              </h1>
              <p className="mt-2 text-sm text-zinc-500">
                Manage your AI agents and choose one to get started.
              </p>
            </div>

            <Link
              to="/agents/new"
              className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 px-4 text-sm font-medium ${whitePanel}`}
            >
              <Plus size={17} className="shrink-0" />
              <span>Create Agent</span>
            </Link>
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search
                size={17}
                className="absolute z-20 left-3 top-1/2 -translate-y-1/2 text-zinc-500"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search agents..."
                className="h-10 rounded-xl border-white/10 bg-white/[0.04] pl-9 text-white backdrop-blur-xl placeholder:text-zinc-500 focus-visible:border-white/25 focus-visible:ring-white/10"
              />
            </div>

            <p className="text-sm text-zinc-500">{agents.length} Agents</p>
          </div>

          {loading ? (
            <div className="mt-10 flex items-center justify-center gap-2 text-sm text-zinc-500">
              <RefreshCcw size={22} className="animate-spin text-zinc-300" />
              <p className="text-sm">Loading your agents...</p>
            </div>
          ) : filteredAgents.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAgents.map((agent) => {
                const agentId = agent?._id;
                return (
                  <div
                    key={agentId}
                    className={`group flex min-h-56 flex-col gap-3 rounded-2xl p-5 transition hover:border-white/25 hover:bg-white/[0.06] ${darkPanel}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="grid size-11 place-items-center rounded-xl bg-white text-zinc-900 shadow-[0_8px_24px_rgba(255,255,255,0.1)]">
                        <Bot size={22} />
                      </div>

                      <button onClick={()=>handleDelete(agent?._id)} className="rounded-lg p-2 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50">
                        <Trash size={16} />
                      </button>
                    </div>

                    <h2 className="mt-5 truncate text-clamp-3 flex-1 text-sm leading-6 text-zinc-500">
                      {agent?.name || "Untitled Agent"}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-zinc-500 line-clamp-3">
                      {agent?.instructions || "No instructions available."}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-2 text-xs text-zinc-500">
                      <span className="flex items-center gap-1">My Agents</span>

                      
                      <Link
                        to="/"
                        className="m-2 inline-flex h-8 items-center gap-1.5 rounded-xl px-2.5 text-[0.8rem] text-zinc-300 transition hover:bg-white/20 hover:text-white"
                      >
                        <span>Use Agent</span>
                        <ArrowLeft
                          size={15}
                          className="shrink-0 rotate-180"
                        />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 fle min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 p-10 text-center">
              <div className="grid size-12 place-items-center rounded-xl bg-white text-zinc-900">
                <Bot size={23} />
              </div>
              <h2 className="mt-4 text-base font-medium text-white">
                {search ? "No Agents Found" : "No Agents Yet"}
              </h2>

              <p className="mt-2 max-w-sm text-sm leading-5 text-zinc-500">
                {search
                  ? "Try searching with another name or keyword."
                  : "Create your first AI agent to get started."}
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Agents;
