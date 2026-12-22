// 07 leaking pot - camera: glides that land on the named thing; low and close, sky and lamps in frame.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {R, TW, HERO_POT as H, SHINY, POLE, ROOM, MACRO, T_SPARK, T_DARK, T_CHIP} from './world';
import {S2} from './stage';
export const PROPS: Props = {hero: [[H[0], H[1] + 0.2, H[2]], [0.3, 0.36, 0.2]], herow: [[-2.42, 0.86 + 0.3, -0.25], [0.78, 0.86, 0.4]], wheel: [[-2.75, 0.82 + 0.3, -0.45], [0.78, 0.86, 0.4]], wet: [[-1.96, 0.42 + 0.12, -0.5], [0.52, 0.44, 0.4]], display: [[3.5, 1.02 + 0.28, -0.8], [1.08, 1.0, 0.5]], shiny: [[SHINY[0], 0.77, SHINY[2]], [0.27, 0.32, 0.2]], crowd: [[3.55, 0.92 + 0.32, -0.2], [1.12, 0.95, 0.4]], sad: [[-2.4, 0.78 + 0.28, -0.1], [0.68, 0.82, 0.3]],
  lane: [[1.1, 1.35 + 0.35, -0.9], [1.6, 1.5, 0.5]], tf: [[POLE[0] + 0.15, 4.5, POLE[2] + 0.3], [0.95, 1.05, 0.3]], dark: [[1.0, 1.7, -1], [2.0, 1.9, 0.5]], fridge: [[ROOM.x + 0.02, 0.92 + 0.2, ROOM.z - 0.55], [1.12, 0.95, 0.4]], kidf: [[ROOM.x + 0.15, 0.78 + 0.16, ROOM.z - 0.4], [0.62, 0.66, 0.3]], serve: [[-2.02, 0.78 + 0.26, 0.1], [0.86, 0.84, 0.3]],
  wall: [[MACRO.x - 0.3, 1.5, MACRO.z + 0.4], [1.18, 1.3, 0.3]], air: [[MACRO.x + 0.78, 1.62, MACRO.z + 0.4], [0.82, 0.95, 0.3]], q1: [[-1.75, 0.84 + 0.3, -0.2], [1.1, 0.85, 0.3]], q2: [[0.55, 0.84 + 0.3, -0.3], [1.0, 0.85, 0.3]], pend: [[S2[0], 0.62, S2[2] + 0.15], [0.33, 0.42, 0.2]], two: [[1.12, 0.84 + 0.28, -0.18], [0.92, 0.86, 0.3]]};
export const TAKES: Take[] = [
  {name: 'hook', why: 'drops falling off the pot against the sun, then Bholu proudly behind it', keys: [K(0, 'prop:hero', 'MS', 16, -7, 34, {push: 1.05}), K(TW('hook', 'मटका'), 'prop:herow', 'MS', 6, 1, 38, {move: 'pullpush', lead: 0.3, dur: 0.7, push: 1.04})]},
  {name: 'bholu', why: 'the wheel spins, then down to the soaked pots', keys: [K(R.bholu, 'prop:wheel', 'MS', -20, 8, 38, {push: 1.05}), K(TW('bholu', 'गीले') - 0.1, 'prop:wet', 'MS', 4, 9, 38, {move: 'dolly', lead: 0.35, dur: 0.65, push: 1.05})]},
  {name: 'seth', why: 'the rival laughs; arc to his shining display', keys: [K(R.seth, 'seth', 'MS', 14, -3, 38, {push: 1.06}), K(TW('seth', 'मेरा') - 0.05, 'prop:display', 'MS', -12, 5, 40, {move: 'arc', lead: 0.3, dur: 0.6, push: 1.05})]},
  {name: 'nodrop', why: 'glint slides across the dry enamel pot', keys: [K(R.nodrop, 'prop:shiny', 'MS', -10, 5, 36, {push: 1.1})]},
  {name: 'qyou', why: 'Seth sells to the viewer', keys: [K(R.qyou, 'seth', 'MCU', 2, -4, 38, {push: 1.1})]},
  {name: 'sold', why: 'hands grab the pots, the tally climbs', keys: [K(R.sold, 'prop:crowd', 'MS', -8, 8, 40, {push: 1.05})]},
  {name: 'unsold', why: 'Bholu alone with his wet pots', keys: [K(TW('sold', 'भोलू') - 0.02, 'prop:sad', 'MS', 14, 6, 38, {push: 1.06})]},
  {name: 'power', why: 'baking dusk lane, tilt up as the transformer blows, then the dark', keys: [K(R.power, 'prop:lane', 'MS', 10, -3, 42, {push: 1.04}), K(T_SPARK - 0.05, 'prop:tf', 'MS', 8, -30, 46, {move: 'dolly', lead: 0.3, dur: 0.4, push: 1.08})]},
  {name: 'qfridge', why: 'moonlit kitchen, the dead fridge, straight question', keys: [K(R.qfridge, 'prop:fridge', 'MS', -10, 4, 40, {push: 1.04}), K(TW('qfridge', 'ठंडा') - 0.1, 'prop:kidf', 'MS', 4, 0, 38, {move: 'dolly', lead: 0.3, dur: 0.6, push: 1.05})]},
  {name: 'hot', why: 'lid off, steam in his face', keys: [K(R.hot, 'seth', 'MS', 6, 2, 38, {push: 1.1})]},
  {name: 'cold', why: 'Bholu serves, the kid drinks', keys: [K(R.cold, 'prop:serve', 'MS', -8, 4, 40, {push: 1.06}), K(TW('cold', 'एकदम') - 0.1, 'munna', 'MCU', 6, -2, 38, {move: 'dolly', lead: 0.3, dur: 0.55, push: 1.06})]},
  {name: 'sweat', why: 'sweat beads lift off as cool vapour', keys: [K(R.sweat, 'munna', 'MCU', -6, 0, 36, {push: 1.08})]},
  {name: 'potsweat', why: 'match cut: the pot sweats too', keys: [K(R.potsweat, 'prop:hero', 'MS', -10, 3, 34, {push: 1.08})]},
  {name: 'pores', why: 'inside the wall: drops crawl out, then lift off with the heat', keys: [K(R.pores, 'prop:wall', 'MS', 12, 4, 40, {push: 1.04}), K(TW('pores', 'उड़ता') - 0.1, 'prop:air', 'MS', -8, 2, 40, {move: 'dolly', lead: 0.3, dur: 0.7, push: 1.06})]},
  {name: 'line', why: 'glide down the queue to the last man', keys: [K(R.line, 'prop:q1', 'MS', 16, 4, 40, {push: 1.02}), K(TW('line', 'पीछे'), 'prop:q2', 'MS', 8, 3, 40, {move: 'dolly', lead: 0.5, dur: 1.0, push: 1.02}), K(TW('line', 'वही'), 'seth', 'MS', -4, -1, 38, {move: 'dolly', lead: 0.35, dur: 0.6, push: 1.06})]},
  {name: 'end', why: 'the paint chips off, damp clay underneath; Bholu offers him a cup', keys: [K(R.end, 'prop:pend', 'MS', -6, 4, 36, {push: 1.08}), K(T_CHIP + 0.85, 'prop:two', 'MS', 6, 2, 40, {move: 'pullpush', lead: 0.35, dur: 0.75, push: 0.98})]},
];
export const KICKS: Kick[] = [{t: T_SPARK, a: 1.3, z: 0.03}, {t: TW('hot', 'गरम'), a: 0.7, z: 0.03}, {t: T_CHIP, a: 0.5, z: 0.02}];
export const WHIPS: Whip[] = [], FLASHES: Flash[] = [{t: T_SPARK, a: 0.35}]; void T_DARK;
