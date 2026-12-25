// Load only in the test process. All outbound provider requests stay local.
const original = global.fetch;
global.fetch = async (input, init) => {
  const url = typeof input === "string" ? input : input.url || String(input);
  if (url.startsWith("http://127.0.0.1:")) return original(input, init);
  if (
    !["https://api.resend.com/emails", "https://example.invalid/hook"].includes(
      url,
    )
  )
    throw Error("Unexpected URL");
  const body = JSON.parse(init.body);
  if (
    body.to.join() !== "hybeeldynamictech@gmail.com,hybeelin@gmail.com" ||
    body.reply_to !== "demo@example.com" ||
    !body.text.includes("AI workflow sprint") ||
    !body.text.includes("Sample brief")
  )
    return new Response(null, { status: 400 });
  if (url.endsWith("hook") ? !body.brief : body.from !== "test@example.invalid")
    return new Response(null, { status: 400 });
  return Response.json({ id: "mock" });
};
