import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

test('health endpoint returns a consistent success shape',async()=>{
  const server=app.listen(0);try{const {port}=server.address();const response=await fetch(`http://127.0.0.1:${port}/api/v1/health`);assert.equal(response.status,200);assert.deepEqual(await response.json(),{success:true,data:{status:'ok'}})}finally{await new Promise(resolve=>server.close(resolve))}
});

test('admin blog routes reject requests without a session',async()=>{
  const server=app.listen(0);try{const {port}=server.address();const response=await fetch(`http://127.0.0.1:${port}/api/v1/admin/blogs`);assert.equal(response.status,401);assert.equal((await response.json()).success,false)}finally{await new Promise(resolve=>server.close(resolve))}
});

test('newsletter validates addresses before writing',async()=>{
  const server=app.listen(0);try{const {port}=server.address();const response=await fetch(`http://127.0.0.1:${port}/api/v1/newsletter`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:'not-an-email'})});assert.equal(response.status,400)}finally{await new Promise(resolve=>server.close(resolve))}
});
