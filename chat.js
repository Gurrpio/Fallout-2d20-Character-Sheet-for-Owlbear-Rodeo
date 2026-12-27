import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm";
export const CHANNEL='com.gurrpio.fallout/chat';
export function start(onChange){
  OBR.onReady(()=>{
    const key='fallout-chat-'+OBR.room.id;
    let memory=[];
    const read=()=>{try{return JSON.parse(localStorage.getItem(key))||memory}catch(e){return memory}};
    OBR.broadcast.onMessage(CHANNEL,async({data})=>{
      if(!data||typeof data.id!=='string')return;
      const log=read();
      if(!log.some(m=>m.id===data.id)){
        memory=[...log,data].slice(-100);
        try{localStorage.setItem(key,JSON.stringify(memory))}catch(e){}
      }else memory=log;
      onChange(memory,data);
    });
    window.addEventListener('storage',e=>{if(e.key===key)onChange(read())});
    onChange(read());
  });
}
export default OBR;
