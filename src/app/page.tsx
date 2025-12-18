import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 font-sans dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white/80 dark:bg-black/50 sm:items-start backdrop-blur-sm rounded-3xl shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-2xl">
            🤖
          </div>
          <div>
            <h1 className="text-2xl font-bold text-black dark:text-zinc-50">
              AI Agent Generator
            </h1>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-black dark:text-zinc-50">
            Your Personal AI Agents
          </h2>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Explore our AI-powered agents designed to help you with various aspects of your life and work.
          </p>

          <div className="mt-4 w-full max-w-md">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg transition-all hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xl">
                  🚀
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Productivity Assistant
                </h3>
              </div>
              <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                Your AI-powered productivity coach. Get help with task management, time management, focus techniques, and work-life balance strategies.
              </p>
              <a
                href="/productivity-assistant"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-5 text-white transition-all hover:from-blue-600 hover:to-purple-700 hover:shadow-lg"
              >
                Launch Agent →
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <p className="text-sm text-zinc-500 dark:text-zinc-500">
            Built with Next.js and AI
          </p>
        </div>
      </main>
    </div>
  );
}
