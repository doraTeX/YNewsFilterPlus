import {it,expect} from 'vitest';
import {migrateSnap13,profileOf,connection,connectionOrigin,connectionReady,connectionIdentity,requestBody,readDecision} from '../src/shared/ai.js';
import {httpError,failureState} from '../src/shared/ai-errors.js';
const local={provider:'subq',key:'legacy-jev-key',profiles:{subq:{key:'subq-test-key'},jev:{key:'jev-test-key'}}};
const questions={q2:{type:'noul',instructions:'Does the supplied text match the condition?',criteria:{true:'Matches',false:'Does not match'}},q0:{type:'noul',instructions:'Another condition'}};
it('SubQのキー・モデル・接続先を分離し、既存キーを流用しない',()=>{
 expect(connection(local)).toMatchObject({provider:'subq',key:'subq-test-key',model:'subq-snap-1.3',url:'https://api.subq.ai/v1/systemone'});
 expect(connection({provider:'subq',key:'legacy-jev-key'}).key).toBe('');expect(connectionReady({provider:'subq',key:'legacy-jev-key'})).toBe(false);
 expect(connectionOrigin('subq')).toBe('https://api.subq.ai/*');expect(connectionIdentity(local)).not.toContain('test-key');
 expect(connectionIdentity(local)).not.toBe(connectionIdentity({...local,provider:'jev'}));
 expect(connectionIdentity(local)).not.toBe(connectionIdentity({...local,profiles:{subq:{key:'subq-test-key',model:'subq-snap-latest'}}}));
});
it('SubQへ本文とnoul質問を送り、名前付き回答とゼロ出力トークンを読み取る',()=>{
 const c=connection(local);expect(requestBody(c,'Input text',questions)).toEqual({model:'subq-snap-1.3',state:{news_text:'Input text'},questions});
 expect(readDecision(c,{model:'subq-snap-1.3',answers:{q0:{type:'noul',noul:.1},q2:{type:'noul',noul:.9}},usage:{input_tokens:25,output_tokens:0}},[2,0])).toEqual({scores:[.9,.1],usage:{input_tokens:25,output_tokens:0}});
});
it.each([null,[],{}, {answers:{}},{answers:{q0:{type:'noul',noul:'0.9'}}},{answers:{q0:{type:'noul',noul:1.1}}},{answers:{q0:{type:'choice',noul:.9}}},{answers:{q0:{noul:.9}}}])('SubQの不正応答を非該当として採用しない: %j',raw=>{
 expect(()=>readDecision(connection(local),raw,[0])).toThrow();
});
it('SubQの回答拒否は通常の非該当と分ける',()=>{
 try{readDecision(connection(local),{answers:{q0:{type:'refusal'}}},[0]);expect.unreachable();}catch(error:any){expect(error).toMatchObject({kind:'refusal',stop:false});}
});
it.each([401,402,403])('SubQ HTTP %sは停止し、応答本文をエラー表示しない',status=>{
 const error=httpError('subq',status,JSON.stringify({detail:{error_type:'authentication_error',message:'private-payload'}}));
 expect(error).toMatchObject({provider:'subq',stop:true});expect(JSON.stringify(error)).not.toContain('private-payload');expect(failureState({},error).stopped).toBe(true);
});
it.each([429,503,529])('SubQ HTTP %sは再試行対象とする',status=>{
 const error=httpError('subq',status,JSON.stringify({detail:{error_type:status===529?'overloaded_error':'rate_limit_error'}}));expect(error.stop).toBe(false);expect(failureState({},error).blockedUntil).toBeGreaterThan(Date.now());
});

it.each([undefined,'','subq-snap-1.2'])('保存済みSnapモデル%jを1.3へ移行し、他の設定を保持する',model=>{
 const old={provider:'openai',key:'legacy',profiles:{subq:{key:'subq-key',model},openai:{key:'openai-key',model:'gpt-6-luna'}},stopped:true,blockedUntil:123,revision:4};
 const before=structuredClone(old),next=migrateSnap13(old);
 expect(next).toEqual({...old,profiles:{...old.profiles,subq:{...old.profiles.subq,model:'subq-snap-1.3'}}});
 expect(old).toEqual(before);expect(migrateSnap13(next)).toBe(next);
 expect(profileOf(old,'subq').model).toBe('subq-snap-1.3');
 expect(connection({...old,provider:'subq'}).model).toBe('subq-snap-1.3');
 expect(connectionIdentity({...old,provider:'subq'})).toBe(connectionIdentity({...next,provider:'subq'}));
 expect(connectionIdentity({...next,provider:'subq'})).not.toContain('subq-snap-1.2');
});
it('移行済み・未使用の設定と明示した別モデルには不要な書き込みをしない',()=>{
 for(const local of [{},{provider:'jev',profiles:{jev:{key:'saved'}}},...['subq-snap-1.3','subq-snap-latest','future-model'].map(model=>({provider:'subq',profiles:{subq:{key:'saved',model}}}))])expect(migrateSnap13(local)).toBe(local);
});
