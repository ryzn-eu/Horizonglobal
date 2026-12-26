/* The issuer's authenticated Firebase records remain the source of the code. */
window.auraRegisterGrant = (() => {
  const submitted = new Set()
  return async function register(user,license,attempt=0){
    if (!user || !license || user.uid!==license.uid || license.status!=='ATTIVO' ||
        !license.licenseKey || !(Date.parse(license.expiresAt)>Date.now())) return
    const key=user.uid+'/'+license.licenseKey
    if(submitted.has(key))return
    submitted.add(key)
    try{
      const response=await fetch('https://aura-tv-cms.dev-ryzn.workers.dev/music/register',{
        method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
        headers:{Authorization:'Bearer '+await user.getIdToken(),'Content-Type':'application/json'},
        body:JSON.stringify({code:license.licenseKey}),
        signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(10000):undefined
      })
      const grant=await response.json()
      if(response.ok||['revoked','suspended'].includes(grant.reason))return
    }catch{}
    submitted.delete(key)
    if(attempt<3)setTimeout(()=>register(user,license,attempt+1),4000*3**attempt)
  }
})()
