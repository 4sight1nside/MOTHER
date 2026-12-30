import {createAvatar} from '@dicebear/core'
import * as robot from '@dicebear/bottts'
import * as ball from '@dicebear/fun-emoji'
import fs from 'node:fs'
for(const [seed,style,color,eyes,mouth] of [
['Bip',robot,'', ['round','happy','robocop'],['smile01','smile02','grill01','square01']],
['Nova',robot,'',['eva','hearts','shade01'],['smile02','smile01','grill02','square02']],
['Yuzu',ball,'ffc54a',['cute','stars','shades'],['lilSmile','smileLol','plain','shout']],
['Boba',ball,'ef99c5',['wink','love','glasses'],['cute','wideSmile','plain','smileLol']]]){
for(let i=0;i<3;i++)for(let j=0;j<2;j++){
let svg=createAvatar(style,{seed,eyes:[eyes[i]],mouth:[mouth[j?3:i]],mouthProbability:100,topProbability:100,...(color?{backgroundColor:[color],radius:50}:{})}).toString()
fs.writeFileSync('avatars/'+seed+i+j+'.svg',svg)
}}
