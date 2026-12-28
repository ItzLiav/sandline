const http=require('http'),fs=require('fs'),path=require('path'),{WebSocketServer}=require('ws');
const srv=http.createServer((q,r)=>{const w=/^\/(win_(t|ct)\.wav)$/.exec(q.url);if(w){const f=path.join(__dirname,w[1]);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('Content-Type','audio/wav');return r.end(fs.readFileSync(f))}r.setHeader('Content-Type','text/html');r.end(fs.readFileSync(path.join(__dirname,'index.html')))});
const wss=new WebSocketServer({server:srv,maxPayload:2048});let n=0;
const all=(m,me)=>wss.clients.forEach(c=>c!==me&&c.readyState===1&&c.send(JSON.stringify(m)));
wss.on('connection',s=>{s.id=++n;s.send(JSON.stringify({t:'welcome',you:s.id}));
 s.on('message',d=>{try{const m=JSON.parse(d);m.id=s.id;all(m,s)}catch{}});
 s.on('close',()=>all({t:'bye',id:s.id},s));});
srv.listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));

for(const list of Object.values(require('os').networkInterfaces()))for(const i of list)if(i.family==='IPv4'&&!i.internal)console.log('Friends on your Wi-Fi open: http://'+i.address+':'+(process.env.PORT||3000));
