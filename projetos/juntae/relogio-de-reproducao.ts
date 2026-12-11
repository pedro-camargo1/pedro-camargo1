// Trecho compartilhado: calcula a posição da faixa, em segundos.
import type {PlaybackStart} from './inicio-compartilhado.js';
export type PlaybackClock={position:number;anchoredAt:number;playing:boolean;rate?:number;startup?:PlaybackStart};
export function transportPosition(clock:PlaybackClock,duration:number,now:number,suspended=false){return Math.max(0,Math.min(duration,clock.position+(clock.playing&&!clock.startup&&!suspended?(now-clock.anchoredAt)/1000*(clock.rate??1):0)));}
