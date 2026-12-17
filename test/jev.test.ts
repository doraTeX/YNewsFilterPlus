import {it,expect} from 'vitest';
import {migrateJev116,profileOf,connection,connectionIdentity,requestBody,readDecision} from '../src/shared/ai.js';
it.each([undefined,'','jev-1.13.0','jev-1.14.0'])('保存済みJevモデル%jを1.16へ移行し、他の接続先・停止状態を保持する',model=>{
 const old={provider:'clef',stopped:true,blockedUntil:123,profiles:{jev:{key:'jev-key',model},clef:{key:'cf-key',accountId:'a'.repeat(32),model:'clef-2'}}},before=structuredClone(old);
 const next=migrateJev116(old);expect(next).toEqual({...old,profiles:{...old.profiles,jev:{key:'jev-key',model:'jev-1.16.0'}}});expect(old).toEqual(before);expect(migrateJev116(next)).toBe(next);
 expect(profileOf(old,'jev').model).toBe('jev-1.16.0');expect(connection({...old,provider:'jev'}).model).toBe('jev-1.16.0');
});
it('旧形式のトップレベルキーを引き継ぎ、他プロバイダには流用しない',()=>{
 const old={key:'legacy-jev',enabled:true},next=migrateJev116(old);
 expect(next).toEqual({...old,profiles:{jev:{key:'legacy-jev',model:'jev-1.16.0'}}});expect(connection(next).key).toBe('legacy-jev');expect(connection({...next,provider:'openai'}).key).toBe('');expect(migrateJev116(next)).toBe(next);
 for(const model of ['jev-1.13.0','jev-1.14.0']){const deleted={key:'legacy-jev',profiles:{jev:{key:'',model}}};expect(migrateJev116(deleted).profiles.jev).toEqual({key:'',model:'jev-1.16.0'});}
});
it('未使用の設定や明示指定した他モデルを不要に書き換えない',()=>{
 for(const local of [{},{provider:'clef',profiles:{clef:{model:'clef-flash'}}},...['jev-1.16.0','jev-latest','future-model'].map(model=>({provider:'jev',profiles:{jev:{key:'saved',model}}}))])expect(migrateJev116(local)).toBe(local);
});
it.each(['jev-1.13.0','jev-1.14.0'])('旧モデル%sから1.16を送信しnoul回答を読み取り、キャッシュ識別子も新モデルにする',model=>{
 const local={key:'legacy',profiles:{jev:{model}}},c=connection(local);
 expect(c).toMatchObject({model:'jev-1.16.0',key:'legacy',url:'https://api.typesafe.ai/v1/systemone'});expect(requestBody(c,'判定本文',{q0:{type:'noul'}})).toMatchObject({model:'jev-1.16.0',questions:{q0:{type:'noul'}}});
 expect(readDecision(c,{answers:{q0:{noul:.9}}},[0]).scores).toEqual([.9]);expect(connectionIdentity(local)).not.toBe(JSON.stringify(['jev',c.url,model]));
});

it('異なるJevモデルの判定結果をキャッシュで共有しない',()=>{
 const local={profiles:{jev:{key:'saved',model:'jev-1.16.0'}}};
 expect(connectionIdentity(local)).not.toBe(connectionIdentity({profiles:{jev:{key:'saved',model:'future-model'}}}));
});
