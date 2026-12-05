import Image from "next/image";
import { AI_ASSISTANTS } from "@/lib/site";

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
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                <Image src={assistant.icon} alt="" width={20} height={20} className="h-5 w-5" />
              </span>
              {assistant.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
