import {afterEach,it,expect,vi} from 'vitest';
import {network} from '../src/background/network';
import {connection,connectionIdentity,connectionOrigin} from '../src/shared/ai.js';
afterEach(()=>vi.unstubAllGlobals());
function setup(local:any,permitted=true){
 const fetch=vi.fn().mockResolvedValue({status:200,text:async()=>'{}',headers:new Headers(),url:'test'});
 const permissions={contains:vi.fn(async()=>permitted)};
 vi.stubGlobal('fetch',fetch);vi.stubGlobal('chrome',{storage:{local:{get:async()=>({yne_plus_jev_local_v1:local})}},permissions});
 const c=connection(local);
 return {fetch,permissions,request:{method:'POST',url:c.url,connection:connectionIdentity(local),data:JSON.stringify({model:c.model})}};
}
it('バックグラウンドは保存した接続先のキーだけを付ける',async()=>{
 const {fetch,request}=setup({key:'jev-secret',provider:'openai',profiles:{openai:{key:'openai-secret'}}});
 await network({request});expect(fetch).toHaveBeenCalledWith('https://api.openai.com/v1/decisions',expect.objectContaining({headers:{Authorization:'Bearer openai-secret','Content-Type':'application/json'},redirect:'error',credentials:'omit'}));
});
it('SubQへの許可前は送らず、許可後はSubQのキーだけを付ける',async()=>{
 const local={provider:'subq',key:'jev-secret',profiles:{subq:{key:'subq-secret'}}};
 let context=setup(local,false);await expect(network({request:context.request})).rejects.toMatchObject({kind:'permission'});expect(context.fetch).not.toHaveBeenCalled();
 context=setup(local);await network({request:context.request});expect(context.fetch).toHaveBeenCalledWith('https://api.subq.ai/v1/systemone',expect.objectContaining({headers:{Authorization:'Bearer subq-secret','Content-Type':'application/json'},redirect:'error',credentials:'omit'}));
 context.fetch.mockClear();await expect(network({request:{...context.request,url:'https://api.typesafe.ai/v1/systemone'}})).rejects.toMatchObject({kind:'changed'});expect(context.fetch).not.toHaveBeenCalled();
});
it('別ポート、別ホスト、設定変更前の要求を送らない',async()=>{
 const {fetch,request}=setup({provider:'openai',profiles:{openai:{key:'test'}}});
 for(const url of ['http://localhost:11436/v1/systemone','http://evil.test/v1/systemone'])await expect(network({request:{...request,url}})).rejects.toThrow();
 await expect(network({request:{...request,connection:'old'}})).rejects.toThrow();expect(fetch).not.toHaveBeenCalled();
});
it('任意ホストへの許可がなくても記事本文取得はでき、AI通信は拒否する',async()=>{
 const {fetch,request}=setup({provider:'openai',profiles:{openai:{key:'test'}}},false);
 await expect(network({request})).rejects.toThrow('許可されていません');expect(fetch).not.toHaveBeenCalled();
 await network({request:{url:'https://news.yahoo.co.jp/articles/test',method:'GET'}});expect(fetch).toHaveBeenCalledTimes(1);expect(fetch.mock.calls[0][1].headers).toBeUndefined();
});

it('通信のAbortと巨大な応答を区別する',async()=>{
 const {fetchResult}=await import('../src/background/network');
 const {fetch}=setup({});
 fetch.mockImplementationOnce((_url,options)=>new Promise((_resolve,reject)=>options.signal.addEventListener('abort',()=>reject(new DOMException('aborted','AbortError')))));
 await expect(fetchResult('https://api.openai.com',{},1,'openai')).rejects.toMatchObject({kind:'timeout'});
 fetch.mockResolvedValueOnce({status:200,text:async()=>'x'.repeat(6000001)});
 await expect(fetchResult('https://api.openai.com',{},100,'openai')).rejects.toMatchObject({kind:'size',stop:false,scope:'article'});
});

it.each(['jev','openai','clef','subq'])('%sは許可前に送信せず、その接続先の許可後にだけ認証して送信する',async provider=>{
 const local={provider,profiles:{[provider]:{key:'secret-'+provider,accountId:'a'.repeat(32)}}};
 let context=setup(local,false);await expect(network({request:context.request})).rejects.toMatchObject({kind:'permission',provider});expect(context.fetch).not.toHaveBeenCalled();expect(context.permissions.contains).toHaveBeenCalledWith({origins:[connectionOrigin(provider)]});
 context=setup(local,true);await network({request:context.request});expect(context.fetch).toHaveBeenCalledWith(connection(local).url,expect.objectContaining({headers:{Authorization:'Bearer secret-'+provider,'Content-Type':'application/json'}}));
});

it('Clef 2の許可・認証・モデル一致を確認し、旧モデルの要求は送信しない',async()=>{
 const local={provider:'clef',profiles:{clef:{key:'cf-secret',accountId:'a'.repeat(32),model:'clef-2'}}};
 let c=setup(local,false);await expect(network({request:c.request})).rejects.toMatchObject({kind:'permission'});expect(c.fetch).not.toHaveBeenCalled();
 c=setup(local);await network({request:c.request});expect(c.fetch.mock.calls[0][0]).toContain('/@cf/cloudflare/clef-2');expect(c.fetch.mock.calls[0][1].headers.Authorization).toBe('Bearer cf-secret');
 c.fetch.mockClear();await expect(network({request:{...c.request,data:JSON.stringify({model:'clef'})}})).rejects.toMatchObject({kind:'changed'});expect(c.fetch).not.toHaveBeenCalled();
});

it('Geminiは許可後にだけGoogle専用キーで送信し、別URL・モデル・外部ヘッダーを受け付けない',async()=>{
 const local={provider:'gemini',key:'jev-secret',profiles:{gemini:{key:'gemini-secret'}}};
 let c=setup(local,false);await expect(network({request:c.request})).rejects.toMatchObject({kind:'permission',provider:'gemini'});expect(c.fetch).not.toHaveBeenCalled();
 c=setup(local,true);await network({request:{...c.request,headers:{Authorization:'Bearer malicious','x-goog-api-key':'other'}}});
 expect(c.fetch).toHaveBeenCalledWith('https://generativelanguage.googleapis.com/v1beta/decisions',expect.objectContaining({headers:{'Content-Type':'application/json','x-goog-api-key':'gemini-secret'},credentials:'omit',redirect:'error'}));
 c.fetch.mockClear();
 for(const url of ['https://generativelanguage.googleapis.com:444/v1beta/decisions','https://generativelanguage.googleapis.com/v1beta/decisions?key=leaked','https://evil.test/v1beta/decisions'])await expect(network({request:{...c.request,url}})).rejects.toMatchObject({kind:'changed'});
 await expect(network({request:{...c.request,data:JSON.stringify({model:'gemini-decision-1'})}})).rejects.toMatchObject({kind:'changed'});expect(c.fetch).not.toHaveBeenCalled();
});
