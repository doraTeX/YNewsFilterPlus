import {it,expect} from 'vitest';
import {connection,profileOf,migrateClefDefault,connectionIdentity,requestBody,readDecision} from '../src/shared/ai.js';
const accountId='a'.repeat(32);
it('新規接続はClef-flashを初期値にし、保存済みの各モデルを優先する',()=>{
 expect(profileOf({},'clef').model).toBe('clef-flash');
 expect(profileOf({profiles:{clef:{}}},'clef').model).toBe('clef-flash');
 for(const model of ['clef','clef-2','clef-flash']){
  const local={provider:'clef',profiles:{clef:{key:'token',accountId,model}}};
  expect(profileOf(local).model).toBe(model);expect(migrateClefDefault(local)).toBe(local);
 }
});
it.each([undefined,''])('モデル未保存%jの旧接続は従来のClefを保持し、再起動で再移行しない',model=>{
 const old={provider:'openai',stopped:true,profiles:{clef:{key:'cf-token',accountId,model},openai:{key:'openai-key'}}},before=structuredClone(old);
 const next=migrateClefDefault(old);expect(next).toEqual({...old,profiles:{...old.profiles,clef:{...old.profiles.clef,model:'clef'}}});
 expect(old).toEqual(before);expect(migrateClefDefault(next)).toBe(next);
 expect(connectionIdentity({...old,provider:'clef'})).toBe(connectionIdentity({...next,provider:'clef'}));
 expect(connection({...next,provider:'clef'}).model).toBe('clef');
});
it.each(['clef','clef-2','clef-flash'])('%sの接続先と送信モデルを一致させ、同じnoul形式で判定を読む',model=>{
 const local={provider:'clef',profiles:{clef:{key:'cf-token',accountId,model}}},c=connection(local);
 expect(c.url).toBe(`https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/cloudflare/${model}`);
 expect(requestBody(c,'本文',{q0:{type:'noul'}})).toMatchObject({model,questions:{q0:{type:'noul'}}});
 expect(readDecision(c,{success:true,result:{answers:{q0:{noul:.91}},usage:{input_tokens:12}}},[0])).toMatchObject({scores:[.91]});
 const ids=['clef','clef-2','clef-flash'].map(model=>connectionIdentity({...local,profiles:{clef:{...local.profiles.clef,model}}}));expect(new Set(ids).size).toBe(3);
});
it('未対応のモデル名やパスを接続先に使わない',()=>{
 for(const model of ['clef-3','clef-2/other','../other'])expect(()=>connection({provider:'clef',profiles:{clef:{accountId,key:'token',model}}})).toThrow();
});
