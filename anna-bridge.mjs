// Only the Anna iframe host needs its documented SDK handshake. Standalone play
// never contacts Anna and never reads or transmits a host access token.
const parameters=new URLSearchParams(location.search);
if(window.parent!==window&&parameters.has('wid')&&parameters.has('t')){
 try{
  const sdk=new URL(parameters.get('sdk')||'/static/anna-apps/_sdk/latest/index.js',location.href);
  if(sdk.origin!==location.origin)throw new Error('SDK must be served by this app origin');
  const {AnnaAppRuntime}=await import(sdk.href);
  await AnnaAppRuntime.connect();
 }catch(error){console.warn('Anna host handshake unavailable; the local puzzle remains playable.',error.message);}
}
