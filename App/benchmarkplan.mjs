import {cpuCandidates} from './hardwareprofil.mjs';
// Bounded qualification plan, deliberately separate from normal startup.
export function benchmarkPlan({logical,devices=[],maxAttempts=8}={}){
 if(!Number.isSafeInteger(maxAttempts)||maxAttempts<1||maxAttempts>32)throw Error('Versuchsgrenze');
 const cpu=cpuCandidates(logical).map(threads=>({backend:'cpu',threads,layers:0}));
 const gpu=[];for(const d of devices){if(!d.qualified||!d.id||!Number.isSafeInteger(d.maxLayers)||d.maxLayers<1)continue;for(const layers of [...new Set([Math.min(32,d.maxLayers),Math.min(16,d.maxLayers),Math.min(8,d.maxLayers)])])gpu.push({backend:'vulkan',device:d.id,threads:cpu[0].threads,layers});}
 return [...cpu,...gpu].slice(0,maxAttempts);
}
