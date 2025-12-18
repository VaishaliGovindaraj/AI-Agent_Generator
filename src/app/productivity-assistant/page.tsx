'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ProductivityAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your Personal Productivity Assistant. I can help you with:\n\n• Task management and prioritization\n• Time management strategies\n• Focus and concentration techniques\n• Work-life balance tips\n• Productivity frameworks (Pomodoro, GTD, etc.)\n\nWhat would you like to discuss today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Task management responses
    if (lowerMessage.includes('task') || lowerMessage.includes('todo')) {
      return "For effective task management, I recommend the Eisenhower Matrix:\n\n1. **Urgent & Important**: Do these tasks first\n2. **Important but Not Urgent**: Schedule these\n3. **Urgent but Not Important**: Delegate if possible\n4. **Neither**: Eliminate these\n\nAlso consider:\n• Break large tasks into smaller, actionable steps\n• Use the 2-minute rule: If it takes less than 2 minutes, do it now\n• Limit your daily task list to 3-5 main priorities\n\nWould you like specific tips on any of these?";
    }

    // Pomodoro technique
    if (lowerMessage.includes('pomodoro') || lowerMessage.includes('focus')) {
      return "The Pomodoro Technique is excellent for maintaining focus!\n\n**How it works:**\n1. Choose a task\n2. Set a timer for 25 minutes\n3. Work with full focus until the timer rings\n4. Take a 5-minute break\n5. After 4 pomodoros, take a longer 15-30 minute break\n\n**Tips for success:**\n• Eliminate distractions before starting\n• Use the break time to move, stretch, or rest your eyes\n• Track completed pomodoros to measure productivity\n• Adjust timing if needed (try 50/10 for longer focus sessions)\n\nReady to start your first pomodoro session?";
    }

    // Time management
    if (lowerMessage.includes('time') && (lowerMessage.includes('manage') || lowerMessage.includes('management'))) {
      return "Here are powerful time management strategies:\n\n**Time Blocking:**\n• Assign specific time blocks for different activities\n• Include buffer time between blocks\n• Protect your most productive hours for deep work\n\n**The 80/20 Rule (Pareto Principle):**\n• 20% of your efforts produce 80% of results\n• Identify and focus on high-impact activities\n\n**Time Audit:**\n• Track how you spend time for a week\n• Identify time wasters\n• Optimize your schedule based on insights\n\n**Best practices:**\n• Plan tomorrow before you finish today\n• Batch similar tasks together\n• Say 'no' to non-essential commitments\n\nWhich strategy interests you most?";
    }

    // Procrastination
    if (lowerMessage.includes('procrastinat') || lowerMessage.includes('distract')) {
      return "Let's tackle procrastination together!\n\n**Understanding procrastination:**\n• Often stems from fear, perfectionism, or overwhelm\n• Our brains seek immediate rewards over long-term goals\n\n**Strategies to overcome it:**\n\n1. **Start small**: Commit to just 5 minutes of work\n2. **Remove friction**: Prepare your workspace the night before\n3. **Use implementation intentions**: 'When X happens, I will do Y'\n4. **Eat the frog**: Do your hardest task first thing in the morning\n5. **Create accountability**: Share your goals with someone\n6. **Remove temptations**: Use website blockers, put phone away\n\n**The 5-Second Rule:**\nCount backwards 5-4-3-2-1 and immediately start the task. This interrupts hesitation patterns.\n\nWhat's one task you've been putting off?";
    }

    // Work-life balance
    if (lowerMessage.includes('balance') || lowerMessage.includes('stress') || lowerMessage.includes('burnout')) {
      return "Work-life balance is crucial for sustainable productivity!\n\n**Key principles:**\n\n1. **Set boundaries**:\n   • Define clear work hours\n   • Create a shutdown ritual at day's end\n   • Communicate your availability\n\n2. **Energy management**:\n   • Identify your peak energy times\n   • Take regular breaks\n   • Prioritize sleep (7-9 hours)\n\n3. **Practice self-care**:\n   • Exercise regularly\n   • Maintain social connections\n   • Pursue hobbies and interests\n\n4. **Digital detox**:\n   • Set 'no-screen' times\n   • Turn off non-essential notifications\n   • Create tech-free zones\n\n**Warning signs of burnout:**\n• Chronic fatigue\n• Decreased performance\n• Cynicism or detachment\n• Physical symptoms\n\nRemember: Rest is productive too! How can I help you create better balance?";
    }

    // Goals and planning
    if (lowerMessage.includes('goal') || lowerMessage.includes('plan')) {
      return "Let's set you up for success with SMART goals!\n\n**SMART Framework:**\n• **S**pecific: Clearly defined\n• **M**easurable: Track progress\n• **A**chievable: Realistic yet challenging\n• **R**elevant: Aligned with your values\n• **T**ime-bound: Has a deadline\n\n**Goal-setting tips:**\n\n1. **Break down big goals**:\n   • Year → Quarter → Month → Week → Day\n\n2. **Review regularly**:\n   • Daily: Tasks for today\n   • Weekly: Progress and adjustments\n   • Monthly: Big picture review\n\n3. **Track metrics**:\n   • What gets measured gets managed\n   • Celebrate small wins\n\n4. **Build systems, not just goals**:\n   • Focus on habits that support your goals\n   • Create routines that make success automatic\n\nWhat goal would you like to work on?";
    }

    // Morning routine
    if (lowerMessage.includes('morning') || lowerMessage.includes('routine')) {
      return "A solid morning routine sets the tone for productivity!\n\n**The Miracle Morning (SAVERS):**\n• **S**ilence: Meditation or quiet reflection (5 min)\n• **A**ffirmations: Positive self-talk (5 min)\n• **V**isualization: Imagine your successful day (5 min)\n• **E**xercise: Movement to energize (20 min)\n• **R**eading: Learn something new (20 min)\n• **S**cribing: Journal or plan your day (5 min)\n\n**Quick morning routine:**\n1. Wake up at same time daily\n2. Hydrate immediately (16 oz water)\n3. Move your body\n4. Eat a healthy breakfast\n5. Review your top 3 priorities\n6. Start your most important task\n\n**Avoid morning pitfalls:**\n• Don't check email/social media first thing\n• Don't hit snooze\n• Don't skip breakfast\n\nWhat time do you usually wake up?";
    }

    // Productivity tools
    if (lowerMessage.includes('tool') || lowerMessage.includes('app')) {
      return "Here are productivity frameworks and concepts (you can choose tools that implement them):\n\n**For Task Management:**\n• GTD (Getting Things Done) method\n• Kanban boards\n• Simple to-do lists\n\n**For Focus:**\n• Pomodoro timers\n• Website/app blockers\n• White noise or focus music\n\n**For Note-taking:**\n• Second brain method (Zettelkasten)\n• Cornell note system\n• Mind mapping\n\n**For Time Tracking:**\n• Manual time logs\n• Time blocking calendars\n\n**For Habit Building:**\n• Habit stacking\n• Daily check-ins\n• Streak tracking\n\n**Remember:** The best tool is the one you'll actually use consistently. Start simple!\n\nWhat type of tool are you looking for?";
    }

    // Motivation
    if (lowerMessage.includes('motivat') || lowerMessage.includes('inspire')) {
      return "Let's boost your motivation!\n\n**Intrinsic motivation strategies:**\n\n1. **Connect to your 'why'**:\n   • Why does this goal matter to you?\n   • Who will benefit from your success?\n\n2. **Create a vision board**:\n   • Visual reminders of your goals\n   • Review daily for inspiration\n\n3. **Track progress**:\n   • Keep a success journal\n   • Celebrate small wins\n   • Visualize how far you've come\n\n4. **Make it enjoyable**:\n   • Add music to boring tasks\n   • Reward yourself for milestones\n   • Work in pleasant environments\n\n5. **Find your peak hours**:\n   • Schedule important work when you're naturally energized\n\n**Motivation formula:**\nMotivation = (Expectancy × Value) / (Impulsiveness × Delay)\n\nIncrease your chance of success and the value of the outcome.\nDecrease impulsiveness and reduce delays in rewards.\n\nWhat's driving you right now?";
    }

    // Meetings
    if (lowerMessage.includes('meeting')) {
      return "Make your meetings more productive!\n\n**Before the meeting:**\n• Clear agenda shared in advance\n• Defined outcome/purpose\n• Right people invited (no more)\n• Pre-reading materials sent early\n\n**During the meeting:**\n• Start and end on time\n• Assign a facilitator and note-taker\n• Stay on topic\n• Make decisions and assign action items\n• Time-box discussions\n\n**After the meeting:**\n• Send notes within 24 hours\n• Clear action items with owners and deadlines\n• Follow up on commitments\n\n**Meeting rules:**\n• Could this be an email? (Default to async)\n• No devices unless needed\n• 25 or 50-minute meetings (not 30/60)\n• Stand-up meetings for brevity\n\nHow many meetings do you have per week?";
    }

    // Email management
    if (lowerMessage.includes('email') || lowerMessage.includes('inbox')) {
      return "Let's conquer your inbox!\n\n**Email management strategies:**\n\n1. **Inbox Zero approach**:\n   • Process emails in batches (2-3 times daily)\n   • Delete, Delegate, Defer, or Do (4 D's)\n   • Touch each email only once\n\n2. **Time boxing**:\n   • Set specific times for checking email\n   • Turn off notifications\n   • Don't start your day with email\n\n3. **Organization**:\n   • Use folders/labels sparingly\n   • Archive everything you've processed\n   • Unsubscribe ruthlessly\n\n4. **Writing emails**:\n   • Clear subject lines\n   • One topic per email\n   • Use bullet points\n   • Include clear call-to-action\n\n5. **Templates**:\n   • Create templates for common responses\n   • Save 2-3 minutes per email\n\n**The 2-minute rule**: If you can respond in under 2 minutes, do it immediately.\n\nWhat's your biggest email challenge?";
    }

    // Default responses for general queries
    const defaultResponses = [
      "That's an interesting question! Here's my take:\n\nProductivity is personal - what works for one person may not work for another. The key is to experiment with different strategies and find what fits your lifestyle.\n\n**Some universal principles:**\n• Consistency beats intensity\n• Start small and build momentum\n• Focus on progress, not perfection\n• Review and adjust regularly\n\nCould you tell me more specifically what aspect of productivity you'd like to improve?",

      "Great question! Let me share some insights:\n\n**Core productivity principles:**\n\n1. **Energy management** > Time management\n   • Work with your natural rhythms\n   • Take breaks before you need them\n\n2. **Focus on inputs, not outputs**:\n   • Control what you can (your actions)\n   • Let go of what you can't (outcomes)\n\n3. **Simplify and eliminate**:\n   • Do less, but better\n   • Say no to protect your yes\n\n4. **Build systems**:\n   • Reduce decision fatigue\n   • Automate routine tasks\n\nWhat specific area would you like to dive deeper into?",

      "I appreciate you sharing that! Here's what I'd recommend:\n\n**Getting started with productivity:**\n\n• **Week 1**: Track how you currently spend time\n• **Week 2**: Identify your top 3 priorities\n• **Week 3**: Build one small habit\n• **Week 4**: Review and refine\n\n**Remember:**\n• Small improvements compound over time\n• Be patient with yourself\n• Celebrate progress\n• Adjust as needed\n\nIs there a specific challenge you're facing right now that I can help with?",
    ];

    // Return a random default response
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate thinking time
    setTimeout(() => {
      const response = generateResponse(input);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 800 + Math.random() * 800); // Random delay between 800-1600ms
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    'How do I manage my tasks better?',
    'Tell me about the Pomodoro technique',
    'How can I stop procrastinating?',
    'Help me with time management',
    'Tips for work-life balance',
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/80">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                🚀
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  Productivity Assistant
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Your AI-powered productivity coach
                </p>
              </div>
            </div>
            <a
              href="/"
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              ← Home
            </a>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto py-6">
          <div className="space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white'
                      : 'bg-white text-gray-900 shadow-md dark:bg-gray-800 dark:text-white'
                  }`}
                >
                  <div className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                    {message.content}
                  </div>
                  <div
                    className={`mt-1 text-xs ${
                      message.role === 'user'
                        ? 'text-blue-100'
                        : 'text-gray-400 dark:text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl bg-white px-4 py-3 shadow-md dark:bg-gray-800">
                  <div className="flex items-center gap-1">
                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.3s]"></div>
                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400 [animation-delay:-0.15s]"></div>
                    <div className="h-2 w-2 animate-bounce rounded-full bg-gray-400"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Quick Actions */}
        {messages.length <= 1 && (
          <div className="pb-4">
            <p className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">
              Quick actions:
            </p>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => setInput(action)}
                  className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 transition-all hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-blue-400 dark:hover:bg-gray-700"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white/80 py-4 backdrop-blur-sm dark:border-gray-700 dark:bg-gray-800/80">
          <div className="flex gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask me anything about productivity..."
              className="flex-1 resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
              rows={1}
              style={{
                minHeight: '48px',
                maxHeight: '120px',
                height: 'auto',
              }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = target.scrollHeight + 'px';
              }}
            />
            <button
              onClick={handleSendMessage}
              disabled={!input.trim() || isTyping}
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white transition-all hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            Press Enter to send, Shift + Enter for new line
          </p>
        </div>
      </div>
    </div>
  );
}
