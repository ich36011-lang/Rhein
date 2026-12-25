// Pure selection: no discovery, downloads, or execution. Only independently qualified profiles.
export function rankProfiles(profiles,{hardwareKey,task='general',promptTokens=500,decodeTokens=80}={}){
 if(typeof hardwareKey!=='string'||!hardwareKey)throw Error('Hardwarekennung fehlt');
 if(!Number.isSafeInteger(promptTokens)||promptTokens<0||!Number.isSafeInteger(decodeTokens)||decodeTokens<0||promptTokens+decodeTokens===0)throw Error('Arbeitsumfang ungültig');
 return profiles.filter(p=>p.hardwareKey===hardwareKey&&p.integrity==='CATALOG_MATCH'&&p.approved===true&&p.runtimePassed===true&&p.toolPassed===true&&p.tasks?.includes(task)&&Number.isFinite(p.promptTps)&&p.promptTps>0&&Number.isFinite(p.decodeTps)&&p.decodeTps>0&&Number.isFinite(p.quality)&&p.quality>=0.8).map(p=>({...p,estimatedSeconds:promptTokens/p.promptTps+decodeTokens/p.decodeTps})).sort((a,b)=>a.estimatedSeconds-b.estimatedSeconds||b.quality-a.quality||String(a.id).localeCompare(String(b.id)));
}
