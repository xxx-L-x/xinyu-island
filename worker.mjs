const modes={listen:'认真倾听，接住具体感受，别说教或急着给建议。',think:'帮对方区分事实和担忧，给一个可以马上尝试的小步骤。',talk:'像校园朋友一样轻松聊聊，自然回应细节。',diary:'仅根据用户本人明确说过的经历与感受写第一人称日记草稿。不要把助手建议当成事实，不编造细节，不加标题或前言。'}
async function answer(key,{provider,mode,name,style,messages}){
 const ds=provider==='DeepSeek'
 if(!key)throw Error('未配置该服务')
 const url=new URL(ds?'https://api.deepseek.com':'https://dashscope.aliyuncs.com/compatible-mode/v1')
 if(!ds&&(url.protocol!=='https:'||!/^([a-z0-9-]+\.cn-beijing\.maas\.aliyuncs\.com|dashscope(-intl)?\.aliyuncs\.com)$/.test(url.hostname)))throw Error('请检查通义接口配置')
 url.pathname=url.pathname.replace(/\/$/,'')+'/chat/completions'
 const system='你是心屿里的白猫AI伙伴，昵称'+String(name).slice(0,12)+'，性格'+String(style).slice(0,20)+'。用中文自然口语，回复一到四句，纯文本。不要诊断，不假装是真人。'+modes[mode]
 const opts={model:ds?'deepseek-flash':'qwen-plus',messages:[{role:'system',content:system},...messages.slice(-12).map(m=>({role:m.role==='user'?'user':'assistant',content:String(m.content).slice(0,1500)}))],max_tokens:800,...(ds?{thinking:{type:'disabled'}}:{enable_thinking:false})}
 const r=await fetch(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(35000),headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(opts)})
 if(!r.ok)throw Error('模型请求失败 '+r.status)
 const content=(await r.json()).choices?.[0]?.message?.content?.trim()
 if(!content)throw Error('未收到文字回复')
 return content
}
export default {async fetch(req){
 const u=new URL(req.url)
 const send=(obj,status=200)=>Response.json(obj,{status,headers:{'Cache-Control':'no-store'}})
 if(u.pathname!='/api/chat'||req.method!=='POST'||req.headers.get('origin')!==u.origin)return send({},403)
 const key=(req.headers.get('authorization')||'').match(/^Bearer ([!-~]{8,512})$/)?.[1]
 if(!key)return send({error:'请检查 API Key 格式'})
 try{
 const data=await req.json()
 if(!['DeepSeek','通义千问'].includes(data.provider)||!Object.hasOwn(modes,data.mode)||!Array.isArray(data.messages)||!data.messages.length)return send({error:'请检查服务商和对话内容'})
 return send({reply:await answer(key,data)})
 }catch(e){return send({error:/^模型请求失败 \d+$/.test(e.message)?e.message+'，请检查密钥、模型权限和余额。':'模型连接失败，请稍后重试。'})}
}}
