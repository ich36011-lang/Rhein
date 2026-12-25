import {discoverModels} from './modellinventar.mjs';
import {createReadStream} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import fs from 'node:fs/promises';
// Catalog is supplied by the trusted application, never by model metadata.
export async function qualifyInventory(root,catalog,{signal}={}){
 const {models}=await discoverModels(root);const result=[];
 for(const m of models){signal?.throwIfAborted();const candidates=catalog.filter(c=>c.bytes===m.bytes);if(m.qualification!=='NOT_QUALIFIED'||!candidates.length){result.push(m);continue;}
 const p=join(root,m.file),before=await fs.lstat(p);if(!before.isFile()||before.isSymbolicLink()||before.size!==m.bytes)throw Error('Modell verändert');
 const h=createHash('sha256');for await(const b of createReadStream(p,{signal}))h.update(b);const sha256=h.digest('hex'),after=await fs.lstat(p);
 if(before.ino!==after.ino||before.size!==after.size||before.mtimeMs!==after.mtimeMs||before.ctimeMs!==after.ctimeMs)throw Error('Modell verändert');
 const match=candidates.find(c=>c.sha256===sha256);result.push({...m,sha256,qualification:match?'CATALOG_MATCH':'NOT_QUALIFIED',...(match?{id:match.id}:{})});
 }return result;
}
