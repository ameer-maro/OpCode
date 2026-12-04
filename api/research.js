const {neon}=require('@neondatabase/serverless');
const {createHash}=require('node:crypto');
module.exports=async(req,res)=>{
res.setHeader('Cache-Control','no-store');
if(req.method!=='POST')return res.status(405).json({error:'Use POST'});
const query=String(req.body?.query||'').trim();
if(query.length<2||query.length>200)return res.status(400).json({error:'Enter a question between 2 and 200 characters.'});
const sql=process.env.DATABASE_URL?neon(process.env.DATABASE_URL):null,key=createHash('sha256').update(query.toLowerCase()).digest('hex');
try{
 if(sql){const rows=await sql.query("SELECT results FROM opcode_research_cache WHERE query_hash=$1 AND updated_at > now() - interval '6 hours'",[key]);if(rows.length)return res.json({results:rows[0].results,cached:true,storage:'Neon'});}
 const headers={'User-Agent':'OpCodeResearch/1.0 (https://github.com/ameer-maro/OpCode)'};
 const responses=await Promise.allSettled([
 fetch('https://api.stackexchange.com/2.3/search/advanced?site=stackoverflow&order=desc&sort=relevance&pagesize=5&q='+encodeURIComponent(query),{headers,signal:AbortSignal.timeout(9000)}).then(async r=>{if(!r.ok)throw Error();const j=await r.json();return (j.items||[]).map(x=>({title:x.title,url:x.link,description:x.answer_count+' answers · '+x.score+' votes · '+x.tags.join(', '),source:'Stack Overflow'}));}),
 fetch('https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch='+encodeURIComponent(query)+'&srlimit=3&format=json',{headers,signal:AbortSignal.timeout(9000)}).then(async r=>{if(!r.ok)throw Error();const j=await r.json();return (j.query?.search||[]).map(x=>({title:x.title,url:'https://en.wikipedia.org/?curid='+x.pageid,description:x.snippet.replace(/<[^>]+>/g,''),source:'Wikipedia'}));})
 ]);
 const results=responses.filter(x=>x.status==='fulfilled').flatMap(x=>x.value);
 if(!results.length&&responses.every(x=>x.status==='rejected'))return res.status(502).json({error:'Research providers are temporarily unavailable.'});
 if(sql&&results.length)await sql.query('INSERT INTO opcode_research_cache(query_hash,results) VALUES($1,$2::jsonb) ON CONFLICT(query_hash) DO UPDATE SET results=excluded.results,updated_at=now()',[key,JSON.stringify(results)]);
 return res.json({results,cached:false,storage:sql?'Neon':'none'});
}catch(e){console.error('Research request failed',e.name);res.status(503).json({error:'Research is temporarily unavailable. Please retry.'})}
};
