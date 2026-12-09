export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "*";
    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET,PUT,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type,Authorization",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null,{headers:cors});
    const url = new URL(request.url);
    const json = (data,status=200)=>new Response(JSON.stringify(data),{status,headers:{...cors,"Content-Type":"application/json; charset=utf-8"}});
    if (url.pathname === "/health") return json({ok:true,service:"zombie-api"});
    if (url.pathname === "/content" && request.method === "GET") {
      const row = await env.DB.prepare("SELECT value FROM site_content WHERE id = 'main'").first();
      return json(row ? JSON.parse(row.value) : {});
    }
    if (url.pathname === "/content" && request.method === "PUT") {
      if (!env.ADMIN_PASSWORD) return json({error:"ADMIN_PASSWORD secret is not configured"},503);
      const auth = request.headers.get("Authorization") || "";
      if (auth !== `Bearer ${env.ADMIN_PASSWORD}`) return json({error:"Unauthorized"},401);
      let body;
      try { body = await request.json(); } catch { return json({error:"Invalid JSON"},400); }
      const value = JSON.stringify(body);
      if (value.length > 200000) return json({error:"Payload too large"},413);
      await env.DB.prepare("INSERT INTO site_content (id,value,updated_at) VALUES ('main',?,CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET value=excluded.value,updated_at=CURRENT_TIMESTAMP").bind(value).run();
      return json({ok:true});
    }
    return json({error:"Not found"},404);
  }
};
