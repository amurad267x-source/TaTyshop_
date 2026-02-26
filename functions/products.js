export async function onRequest({ env }) {
 const { results } = await env.DB.prepare("SELECT * FROM products").all()
 return Response.json(results)
}