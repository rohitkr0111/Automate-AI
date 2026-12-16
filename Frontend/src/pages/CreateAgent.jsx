import React, { useState } from "react";
import { ArrowLeft, Bot, Check, Waypoints } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { createAgent } from "../features/agent";

const availableTools = [
  {
    id: "calculator",
    name: "Calculator",
    description: "Perform calculations and solve math problems.",
  },
  {
    id: "web-search",
    name: "Web Search",
    description: "Search the web for information and answers.",
  },
  {
    id: "gmail.read",
    name: "Read Emails",
    description: "Read your Gmail emails and provide summaries.",
  },
  {
    id: "gmail.send",
    name: "Send Emails",
    description: "Draft and send emails.",
  },
];

function CreateAgent() {
  const [name, setName] = useState("");
  const [instructions, setInstructions] = useState("");
  const [knowledgeBase, setKnowledgeBase] = useState("");
  const [tools, setTools] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toggleTool = (toolId) => {
    setTools((prevTools) => {
      return prevTools.includes(toolId)
        ? prevTools.filter((tool) => tool !== toolId)
        : [...prevTools, toolId];
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError("");
    setLoading(true);

    try {
      await createAgent({ name, instructions, knowledgeBase, tools });
      navigate("/");
    } catch (err) {
      setError(
        err?.response?.data?.message ??
          err?.message ??
          "Could not create the agent.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] text-white">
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

        <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-8 text-center">
            <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.06] text-zinc-200 shadow-lg shadow-black/20">
              <Bot size={22} />
            </span>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Agent setup
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Create your agent
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-zinc-400">
              Give your agent a name and describe how it should help. You can
              refine its behavior anytime.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#1d2026]/80 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8"
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="agent-name"
                  className="mb-2 block text-sm font-medium text-zinc-200"
                >
                  Agent name
                </label>
                <input
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                  placeholder="e.g. Research Assistant"
                  maxLength={100}
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-white/30 focus:ring-2 focus:ring-white/10"
                />
              </div>

              <div>
                <label
                  htmlFor="instructions"
                  className="mb-2 block text-sm font-medium text-zinc-200"
                >
                  Instructions
                </label>
                <input
                  onChange={(e) => setInstructions(e.target.value)}
                  value={instructions}
                  placeholder="Instructions"
                  maxLength={100}
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-white/30 focus:ring-2 focus:ring-white/10"
                />
              </div>

              <div>
                <label
                  htmlFor="KnowledgeBase"
                  className="mb-2 block text-sm font-medium text-zinc-200"
                >
                  Knowledge Base
                </label>
                <textarea
                  onChange={(e) => setKnowledgeBase(e.target.value)}
                  value={knowledgeBase}
                  placeholder="Explain the agent’s role, goals, and how it should respond..."
                  required
                  className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-zinc-500 focus:border-white/30 focus:ring-2 focus:ring-white/10"
                />
              </div>
            </div>

            <section>
              <div className="mb-3">
                <h2 className="text-xs font-medium text-zinc-300">Tools</h2>

                <p className="mt-1 text-xs text-zinc-500">
                  Select the capabilities available to your agent.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-white/10">
                {availableTools.map((t) => {
                  const selected = tools.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleTool(t.id)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium transition ${
                        selected
                          ? "bg-white/10 text-white"
                          : "text-zinc-400 hover:bg-white/5"
                      }`}
                    >
                      <span className="min-w-0">
                        <span className="block">{t.name}</span>
                        <span className="mt-1 block text-xs text-zinc-500">
                          {t.description}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`ml-auto flex size-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-white bg-white text-zinc-900"
                            : "border-white/30"
                        }`}
                      >
                        {selected && <Check size={12} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-500/20 bg-red-500/[0.08]px-4 py-3 text-xs text-red-300"
              >
                {error}
              </p>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                variant="ghost"
                className="rounded-xl text-xs text-zinc-400 hover:bg-white/20 hover:text-white"
                onClick={() => navigate("/")}
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="h-10 rounded-xl bg-white px-5 text-xs font-medium text-zinc-900 hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Creating..." : "Create Agent"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default CreateAgent;
