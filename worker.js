export default {
  async fetch(request, env) {
    const url=new URL(request.url);
    const key=url.searchParams.get("file");
    if(!key) return new Response("Missing file",{status:400});
    const obj=await env.TVK_MOVIES.get(key);
    if(!obj) return new Response("Not found",{status:404});
    const h=new Headers();
    h.set("Content-Type",obj.httpMetadata?.contentType||"application/octet-stream");
    h.set("Accept-Ranges","bytes");
    h.set("Content-Length",obj.size);
    if(url.searchParams.get("download")==="1"){
      h.set("Content-Disposition",`attachment; filename="${url.searchParams.get("name")||key.split("/").pop()}"`);
    }
    return new Response(obj.body,{headers:h});
  }
}