import {it,expect} from 'vitest';
import {connection,profileOf,connectionReady,connectionIdentity,connectionOrigin,requestBody,readDecision,authHeaders} from '../src/shared/ai.js';
import {httpError,failureState} from '../src/shared/ai-errors.js';
const local={provider:'gemini',key:'legacy-jev-key',profiles:{gemini:{key:'gemini-secret'},jev:{key:'jev-secret'}}};
const questions={q2:{type:'noul',instructions:'Is this about the topic?',criteria:{true:'The topic is central',false:'Incidental mention only'}},q0:{type:'noul',instructions:'Is this an advertisement?'}};
it('Geminiの接続先・モデル・キーを分離し、既存接続先を勝手に切り替えない',()=>{
 expect(connection(local)).toMatchObject({provider:'gemini',model:'gemini-decision-2',key:'gemini-secret',url:'https://generativelanguage.googleapis.com/v1beta/decisions'});
 expect(connection({provider:'gemini',key:'legacy-jev-key'}).key).toBe('');expect(connectionReady({provider:'gemini',key:'legacy-jev-key'})).toBe(false);
 expect(connectionOrigin('gemini')).toBe('https://generativelanguage.googleapis.com/*');
 expect(connectionIdentity(local)).not.toContain('secret');expect(connectionIdentity(local)).not.toBe(connectionIdentity({...local,provider:'jev'}));
 expect(connectionIdentity(local)).not.toBe(connectionIdentity({...local,profiles:{gemini:{key:'gemini-secret',model:'gemini-decision-1'}}}));
 expect(connection({...local,provider:'jev'}).model).toBe('jev-1.16.0');expect(profileOf(local,'clef').model).toBe('clef-flash');
});
it('APIキーはGoogle専用ヘッダーだけに載せ、要求本文・URL・キャッシュキーには含めない',()=>{
 const c=connection(local);expect(authHeaders(c)).toEqual({'x-goog-api-key':'gemini-secret'});
 expect(authHeaders({...c,provider:'jev',key:'jev-secret'})).toEqual({Authorization:'Bearer jev-secret'});
 expect(authHeaders({...c,key:''})).toEqual({});
 const body=requestBody(c,'Article text',questions);
 expect(body).toEqual({model:'gemini-decision-2',input:'Article text',questions:{q2:{type:'noul',instructions:questions.q2.instructions,criteria:{true_description:'The topic is central',false_description:'Incidental mention only'}},q0:questions.q0}});
 expect(JSON.stringify(body)+c.url+connectionIdentity(local)).not.toContain('secret');
});
it('confidenceではなくnoulを使い、質問順とゼロ出力の利用量を引き継ぐ',()=>{
 const raw={answers:{q0:{type:'noul',noul:.1,confidence:.9},q2:{type:'noul',noul:.85,confidence:.85}},usage:{total_input_tokens:42,total_output_tokens:0,total_tokens:42}};
 expect(readDecision(connection(local),raw,[2,0])).toEqual({scores:[.85,.1],usage:{input_tokens:42,output_tokens:0}});
 expect(readDecision(connection(local),{answers:{q0:{type:'noul',noul:0},q2:{type:'noul',noul:1}}},[0,2]).scores).toEqual([0,1]);
});
it.each([null,[],{}, {answers:{}},{answers:[]},{answers:{q0:{type:'noul',noul:'0.9'}}},{answers:{q0:{type:'noul',noul:NaN}}},{answers:{q0:{type:'noul',noul:1.1}}},{answers:{q0:{type:'noul',noul:-.1}}},{answers:{q0:{type:'choice',noul:.9}}},{answers:{q0:{noul:.9}}}])('Geminiの不正応答は判定結果に採用しない: %j',raw=>{
 expect(()=>readDecision(connection(local),raw,[0])).toThrow();
});
it.each(['safety','prohibited_content','blocklist','image_safety','content_blocked'])('Geminiの安全性ブロック%sは記事だけをスキップし、応答本文を表示しない',code=>{
 const error=httpError('gemini',400,JSON.stringify({error:{code,message:'private-input gemini-secret'}}));
 expect(error).toMatchObject({kind:'refusal',scope:'article',stop:false});expect(error.message+error.advice).not.toContain('private-input');expect(error.message+error.advice).not.toContain('gemini-secret');
 const before={provider:'gemini',stopped:false,failures:0};expect(failureState(before,error)).toBe(before);
});
it.each([401,403,429,503])('Gemini HTTP %sは既存の認証エラーと再試行処理を使う',status=>{
 const error=httpError('gemini',status,JSON.stringify({error:{code:status,message:'private-input'}}));expect(error.stop).toBe([401,403].includes(status));expect(error.message+error.advice).not.toContain('private-input');
});
