import os from 'node:os';
import {createHash} from 'node:crypto';
// CPU identity is not a GPU qualification. GPU profiles require an explicit device/driver identity.
export function hardwareIdentity({platform=os.platform(),arch=os.arch(),cpus=os.cpus(),ram=os.totalmem(),runtimeSha,modelSha,device=null}={}){
 if(!['win32','linux'].includes(platform)||!['x64','arm64'].includes(arch)||!Array.isArray(cpus)||!cpus.length||!Number.isSafeInteger(ram)||ram<=0)throw Error('Hardware nicht qualifiziert');
 for(const h of [runtimeSha,modelSha])if(!/^[a-f0-9]{64}$/.test(h??''))throw Error('Integritätskennung fehlt');
 if(device!==null&&(!device.id||!device.driver||!device.backend))throw Error('GPU-Kennung unvollständig');
 const identity={platform,arch,cpu:cpus.map(c=>String(c.model)),ram,runtimeSha,modelSha,device:device===null?null:{id:device.id,driver:device.driver,backend:device.backend}};
 return createHash('sha256').update(JSON.stringify(identity)).digest('hex');
}
export function cpuCandidates(logical){if(!Number.isSafeInteger(logical)||logical<1||logical>1024)throw Error('Threadzahl');return [...new Set([Math.ceil(logical/2),logical,Math.max(1,Math.floor(logical/4))])];}
