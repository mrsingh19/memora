"use client";
import Image from "next/image";
import { useState } from "react";
type ChatMessage = {
  role: "user"|"assistant";
  content:string;
};
export default function Home() {
  const [message,setMessage] = useState("");
  const [messages,setMessages] = useState<ChatMessage[]>([]);


  async function handleSend (){
    const text = message.trim();
    if (!text)return ;
    // setMessages((previous) => [...previous,{role:"user",content:text}]);
    const nextMessages: ChatMessage[] = [...messages,{role:"user",content:text}];
    setMessages(nextMessages);
    setMessage("");
    const response = await fetch("/api/chat",{
      method:"POST",
      header: {"Content-Type": "application/json"},
      body: JSON.stringify({message:text,messages: nextMessages.slice(-10)}),
    });
    const data = await response.json();
    setMessages((previous)=>[...previous,{role:"assistant", content:data.reply}]);
  }
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex h-dvh w-full max-w-3xl flex-col items-center gap-4 overflow-hidden bg-white px-4 py-28 dark:bg-black sm:items-start sm:px-16">  
        <Image
          className="dark:invert h-9 w-40 mb-8"
          src="/memora-ai.svg"
          alt="MemoraAi logo"
          width={100}
          height={20}
          priority
        />
         
        <div className="flex-1 min-h-0 flex-col      flex   items-center gap-6 text-center sm:items-start sm:text-left">
         
          <ul className="flex-1 min-h-0 overflow-y-auto" style={{scrollbarColor: "#262626 #000"}}>
            {messages.map((text,index)=>(
              <li key={index} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-2 text-left">
                <strong>{text.role ==="assistant" ? "Memora: " : "Piyush: "}</strong>
                <span className="[overflow-wrap:anywhere]">{text.content}</span></li>))}
          </ul>
          <input type='text' placeholder="Message Memora"
            value={message}
            onChange={(event) => setMessage(event.target.value)}          
          />

          
          <button type="button" onClick={handleSend}
           className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            
          >Send</button>
          
        </div>
      </main>
    </div>
  );
}
