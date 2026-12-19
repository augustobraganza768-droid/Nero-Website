// Preflight de Signature Pay: no hace commit, push ni solicitudes al proveedor.
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {repositoryAudit} from './qa-release.mjs';
const root=fileURLToPath(new URL('..',import.meta.url));
const tests=['scripts/test-core.mjs','scripts/test-showcase.mjs','scripts/qa-release.test.mjs','scripts/test-demo-checkout.mjs'];
const result=spawnSync(process.execPath,['--test',...tests],{cwd:root,stdio:'inherit',windowsHide:true});
if(result.error||result.status!==0){console.error('FAIL: pruebas automatizadas. No publicar.');process.exit(1);}
try{
 const review=repositoryAudit(root);
 console.log('GIT REVIEW:',review.status);
 console.log(JSON.stringify(review.details,null,2));
 if(review.status!=='PASS'||review.details.skippedLargeTextFiles.length){
  console.error('Revisar hallazgos y archivos omitidos antes de publicar. No se muestran valores secretos.');
  process.exitCode=1;
 }else{
  console.log('PREFLIGHT PASS. Falta la compilación de producción y las pruebas en navegador.');
 }
}catch{
 console.error('GIT REVIEW pendiente: no se pudo auditar el repositorio. Ejecuta desde la copia local de Git.');
 process.exitCode=1;
}
