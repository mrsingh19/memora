export async function POST(request: Request){
    const body  = await request.json();
    console.log("INcoming history: ",body.messages);
    console.log("calling ollama");
    const response = await fetch("http://127.0.0.1:11434/api/chat",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            model:"qwen2.5:1.5b",
            messages: body.messages ??[{role: "user",context: body.message}],
            stream: false,
        }),
    });
    console.log("ollama responded:", response.status);

    if(!response.ok){
        return Response.json ({error : "Ollama Req failed"},{status : 502});

    }

const data = await response.json();

return Response.json({reply : data.message.content});


}