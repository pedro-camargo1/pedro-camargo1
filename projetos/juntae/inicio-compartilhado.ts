// Trecho do servidor: coordena a prontidão e o próximo início de faixa.
import {randomUUID} from 'node:crypto';
export type PlaybackStart = {
 id: string;
 expected: string[];
 ready: string[];
 expiresAt: number;
 firstReadyAt?: number;
};

const PLAYBACK_START_LEAD_MS = 600;

const OTHER_LISTENERS_GRACE_MS=3000;

export function preparePlayback(audience:string[],now:number):PlaybackStart|undefined{
 const expected=[...new Set(audience)];return expected.length?{id:randomUUID(),expected,ready:[],expiresAt:now+12000}:undefined;
}
export function markPlaybackReady(start:PlaybackStart,userId:string,now:number){
 if(!start.expected.includes(userId)||start.ready.includes(userId))return false;
 start.ready.push(userId);
 start.firstReadyAt??=now;
 return true;
}
export function playbackPrepared(start:PlaybackStart,audience:string[],now:number){
 const active=start.expected.filter(id=>audience.includes(id));
 return now>=start.expiresAt||active.every(id=>start.ready.includes(id))
  ||(start.firstReadyAt!==undefined&&now-start.firstReadyAt>=OTHER_LISTENERS_GRACE_MS&&active.some(id=>start.ready.includes(id)));
}
// A lone listener receives the release in their own readiness response.
// Shared listeners retain a short window to receive the common start clock.
export function playbackStartLead(start:PlaybackStart,audience:string[]){
 return start.expected.filter(id=>audience.includes(id)).length>1?PLAYBACK_START_LEAD_MS:0;
}
