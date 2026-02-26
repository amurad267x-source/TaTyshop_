export async function onRequestPost({ request, env }) {
 const { txHash } = await request.json()
 const tx = await fetch(
   `${env.TON_API}/getTransactions?address=${env.TON_RECEIVER}&limit=10`
 )
 const data = await tx.json()
 const found = data.result.find(t=>t.transaction_id.hash===txHash)
 if(!found) return new Response("Not found",{status:400})
 return Response.json({success:true})
}