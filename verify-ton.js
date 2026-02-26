export async function onRequestPost({ request, env }) {
 const { credential } = await request.json()
 const verify = await fetch(
  `https://oauth2.googleapis.com/tokeninfo?id_token=${credential}`)
 const data = await verify.json()
 if (data.aud !== env.GOOGLE_CLIENT_ID)
  return new Response("Invalid",{status:401})

 const id = crypto.randomUUID()

 await env.DB.prepare(
  "INSERT OR IGNORE INTO users (id,email,name) VALUES (?,?,?)"
 ).bind(id,data.email,data.name).run()

 await env.SESSIONS.put(id,data.email)

 return Response.json({session:id})
}