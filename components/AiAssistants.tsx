import { AI_ASSISTANTS } from "@/lib/site";

function Mark({ name }: { name: (typeof AI_ASSISTANTS)[number]["name"] }) {
  if (name === "ChatGPT") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 3.2a2.3 2.3 0 0 1 2.2 1.6 2.3 2.3 0 0 1 2.7 2.2 2.3 2.3 0 0 1 .8 3 2.3 2.3 0 0 1-.8 3 2.3 2.3 0 0 1-2.7 2.2A2.3 2.3 0 0 1 12 20.8a2.3 2.3 0 0 1-2.2-1.6 2.3 2.3 0 0 1-2.7-2.2 2.3 2.3 0 0 1-.8-3 2.3 2.3 0 0 1 .8-3 2.3 2.3 0 0 1 2.7-2.2A2.3 2.3 0 0 1 12 3.2Zm0 3.1a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Z"
        />
      </svg>
    );
  }
  if (name === "Claude") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2.5 13.6 8 19 9.2 14.8 12 16.2 18 12 14.8 7.8 18 9.2 12 5 9.2 10.4 8 12 2.5Z"
        />
      </svg>
    );
  }
  if (name === "Gemini") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2c.4 4.2 1.8 6.4 6 8-4.2 1.6-5.6 3.8-6 8-.4-4.2-1.8-6.4-6-8 4.2-1.6 5.6-3.8 6-8Z"
        />
      </svg>
    );
  }
  if (name === "Grok") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          fill="currentColor"
          d="M4 4h3.2l4.8 7.2L16.8 4H20l-6.4 9.2L20 20h-3.2l-4.8-7.1L7.2 20H4l6.4-6.8L4 4Z"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path
        fill="currentColor"
        d="M11 2h2v7.1l5-5 1.4 1.4-5 5H22v2h-7.6l5 5-1.4 1.4-5-5V22h-2v-7.6l-5 5-1.4-1.4 5-5H2v-2h7.6l-5-5L6 4.1l5 5V2Z"
      />
    </svg>
  );
}

export default function AiAssistants() {
  return (
    <div className="mt-12 border-t border-white/10 pt-8">
      <p className="text-sm text-snow">Don&apos;t take our word for it. Ask your favorite AI.</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {AI_ASSISTANTS.map((assistant) => (
          <li key={assistant.name}>
            <a
              href={assistant.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-3.5 text-sm font-medium text-snow hover:bg-white/10"
            >
              <Mark name={assistant.name} />
              {assistant.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
