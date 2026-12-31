self.addEventListener('push',event=>{
 event.waitUntil(self.registration.showNotification('Ordem • Krampus',{
 body:'Nova transmissão da mesa. Abra o rádio para conferir.',
 tag:'ordem-radio',renotify:true,icon:'./icon.svg',badge:'./icon.svg'
 }))
})
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 event.waitUntil((async()=>{
 const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true})
 const tab=clients.find(c=>c.url.startsWith(self.registration.scope))
 if(tab){await tab.focus();tab.postMessage('radio');return}
 await self.clients.openWindow(new URL('./#radio',self.registration.scope).href)
 })())
})

