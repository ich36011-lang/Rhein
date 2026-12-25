import {benchmarkPlan} from './benchmarkplan.mjs';
// Adapter must own and clean up its runtime, including on cancellation.
export async function qualifyHardware({logical,devices=[],maxAttempts=8,budgetMs=180000,signal,measure,now=()=>performance.now()}={}){
 if(typeof measure!=='function'||!Number.isFinite(budgetMs)||budgetMs<=0||budgetMs>1800000)throw Error('Benchmarkparameter');
 const plan=benchmarkPlan({logical,devices,maxAttempts}),results=[],deadline=now()+budgetMs;
 for(const profile of plan){signal?.throwIfAborted();const remaining=Math.floor(deadline-now());if(remaining<=0)break;
 const limit=AbortSignal.timeout(Math.max(1,remaining)),active=signal?AbortSignal.any([signal,limit]):limit;
 try{const m=await measure(profile,{signal:active});signal?.throwIfAborted();if(active.aborted||now()>deadline)break;
 if(!m||!Number.isFinite(m.promptTps)||m.promptTps<=0||!Number.isFinite(m.decodeTps)||m.decodeTps<=0||m.toolPassed!==true){results.push({profile,status:'FAILED'});continue;}
 results.push({profile,status:'MEASURED',promptTps:m.promptTps,decodeTps:m.decodeTps});
 }catch(e){signal?.throwIfAborted();if(active.aborted)break;results.push({profile,status:'FAILED'});}
 }
 return results;
}
