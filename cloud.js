const status=s=>{window.cloudStatus=s;const el=document.getElementById('cloudStatus');if(el)el.textContent=s;};
let auth,db,api,storage,storageApi,user,busy=false,timer,enabled=false,dirty=false;
const bridge=()=>window.revisionBridge;
const allowedId=id=>typeof id==='string'&&/^[a-zA-Z0-9_-]{1,120}$/.test(id)&&!['__proto__','constructor','prototype'].includes(id);
const id6=()=>crypto.randomUUID().replaceAll('-','');
const assert=(condition,msg)=>{if(!condition)throw Error(msg);};
const requireUser=()=>{assert(user,'Connexion requise.');return user.uid;};
const path=(...p)=>api.doc(db,...p);const col=(...p)=>api.collection(db,...p);
const read=async(...p)=>{const s=await api.getDoc(path(...p));return s.exists()?s.data():null;};
const write=(p,v)=>api.setDoc(path(...p),v);
const rows=async(q)=>{const s=await api.getDocs(q);return s.docs.map(d=>({...d.data(),id:d.id}));};
const encoded=x=>JSON.stringify(x);const byteLen=s=>new TextEncoder().encode(s).length;
function histId(r){if(allowedId(r.id))return r.id;const s=JSON.stringify([r.date,r.subject,r.score,r.total,r.rows]);let a=2166136261,b=0x9e3779b9;for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=Math.imul(b^s.charCodeAt(i),2246822519);}return 'legacy_'+(a>>>0).toString(16)+(b>>>0).toString(16);}
const kinds=['modules','baseline','events','cards','practice','history','profile'];
function flatten(s){return {modules:s.modules||{},baseline:s.baseline||{},events:s.events||{},cards:s.cards||{},practice:s.practice||{},history:Object.fromEntries((s.history||[]).map(r=>[histId(r),r])),profile:{main:s.profile||{}}};}
function unflatten(data){const x={...data,history:Object.values(data.history||{}),profile:data.profile?.main||{}};return x;}
let lastRemote=new Map(),merging=false;
window.cloudDirty=()=>{if(!enabled||merging)return;dirty=true;clearTimeout(timer);timer=setTimeout(()=>sync(false),2200);};
async function sync(manual=true){if(!user){if(manual)status('Connecte-toi d’abord.');return;}if(busy)return;const uid=user.uid;if(!enabled){if(!manual)return;if(!confirm('Synchroniser cet espace personnel avec Firebase ? Les anciens historiques ne sont importés que sur demande.'))return;enabled=true;}busy=true;dirty=false;try{const remote={};for(const kind of kinds){const items=await rows(col('v6Users',uid,kind));remote[kind]=Object.create(null);for(const item of items){try{remote[kind][item.id]=JSON.parse(item.payload);lastRemote.set(kind+'/'+item.id,item.payload);}catch{}}}if(user?.uid!==uid)throw Error('Compte changé.');merging=true;try{bridge().merge(unflatten(remote));}finally{merging=false;}const data=flatten(bridge().snapshot());for(const kind of kinds){for(const [id,value] of Object.entries(data[kind])){if(!allowedId(id))continue;const payload=encoded(value);if(lastRemote.get(kind+'/'+id)===payload)continue;assert(byteLen(payload)<=700000,'Un élément dépasse 700 Ko. Exportez-le localement.');if(user?.uid!==uid)throw Error('Compte changé.');const ref=path('v6Users',uid,kind,id);await api.runTransaction(db,async tx=>{const current=await tx.get(ref);const previous=current.exists()?current.data().payload:null;if(previous!==null){const old=JSON.parse(previous);if(['events','history','practice','modules'].includes(kind))return;if(kind==='baseline'&&(old.attempts>value.attempts||(old.attempts===value.attempts&&(old.updated||0)>(value.updated||0))))return;if(['cards','profile'].includes(kind)&&(old.updated||0)>(value.updated||0))return;}tx.set(ref,{payload,updatedAt:api.serverTimestamp()});});lastRemote.set(kind+'/'+id,payload);}}status('Synchronisé à '+new Date().toLocaleTimeString('fr-FR'));}catch(e){status('Synchronisation non terminée : '+(e.code||e.message));dirty=true;enabled=false;}finally{busy=false;if(enabled&&dirty){clearTimeout(timer);timer=setTimeout(()=>sync(false),2200);}}}
window.cloudSync=()=>sync(true);
// Migration explicite, non destructive, depuis le snapshot V2 du même UID.
window.cloudImportLegacy=async()=>{
 if(!user){status('Connecte-toi au compte à migrer.');return;}
 if(busy){status('Synchronisation en cours. Réessaye après la fin.');return;}
 if(!confirm('Importer l’ancienne sauvegarde Firebase de CE compte ? Les données V2 resteront intactes.'))return;
 const uid=user.uid;busy=true;
 try{const old=await read('users',uid,'private','snapshot');
  if(user?.uid!==uid)throw Error('Compte changé.');
  if(!old){status('Aucune sauvegarde V2 dans Firebase pour ce compte.');return;}
  const data=JSON.parse(old.payload);assert(data&&typeof data==='object'&&data.records&&Array.isArray(data.history),'Sauvegarde V2 invalide.');
  bridge().merge(data);status('Sauvegarde V2 importée. Vérifie la progression puis clique sur Synchroniser.');
 }catch(e){status('Import V2 impossible : '+(e.code||e.message));}
 finally{busy=false;}
};
window.cloudLogin=async(email,password)=>{if(!auth){status('Firebase non configuré.');return;}if(auth.currentUser){status('Déconnecte-toi avant de changer de compte.');return;}try{await api.signInWithEmailAndPassword(auth,email,password);}catch(e){status('Connexion impossible : '+e.code);}};
window.cloudGoogleLogin=async()=>{if(!auth){status('Firebase non configuré.');return;}if(auth.currentUser){status('Déconnecte-toi avant de changer de compte.');return;}try{const provider=new api.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await api.signInWithPopup(auth,provider);}catch(e){status('Connexion Google impossible : '+(e.code||e.message));}};
window.cloudLogout=async()=>{if(busy){status('Synchronisation en cours. Réessaye après la fin.');return;}enabled=false;clearTimeout(timer);if(auth)await api.signOut(auth);};
const timestamp=()=>api.serverTimestamp();
async function queryPublic(){return rows(api.query(col('v6Publications'),api.where('visibility','==','public'),api.limit(50)));}
function validText(s,max){assert(typeof s==='string'&&s.trim()&&s.length<=max,'Texte absent ou trop long.');return s.trim();}
async function proofStorage(){assert(window.ENABLE_PROOF_UPLOAD,'Dépôt de justificatif désactivé.');if(!storage){storageApi=await import('https://www.gstatic.com/firebasejs/12.6.0/firebase-storage.js');storage=storageApi.getStorage(auth.app);}return storage;}
function communityMethods(){return {
 async publish(m,visibility,groupId){let owner=requireUser();assert(['public','link','group'].includes(visibility),'Visibilité invalide.');if(visibility==='group')assert(allowedId(groupId),'ID de groupe invalide.');else groupId='';let payload=encoded(m);assert(byteLen(payload)<=650000,'Module trop volumineux pour la publication.');let id=id6();await write(['v6Publications',id],{owner,name:m.name,version:m.version,provenance:m.provenance,visibility,groupId,payload,createdAt:timestamp()});return id;},
 library:queryPublic,
 async open(id){assert(allowedId(id),'Code invalide.');return read('v6Publications',id);},
 async trust(owner,id){const [c,r]=await Promise.all([read('v6Verified',owner),read('v6Reviews',id)]);return {cert:c&&c.status==='verified'?`${c.kind} · ${c.domain}`:null,review:r?`Relu par un administrateur : ${r.note}`:null};},
 async rate(id,rating){assert(allowedId(id)&&Number.isInteger(rating)&&rating>=1&&rating<=5,'Avis invalide.');await write(['v6Publications',id,'ratings',requireUser()],{rating,updatedAt:timestamp()});},
 async report(id,text){assert(allowedId(id),'Code invalide.');await write(['v6Reports',id6()],{owner:requireUser(),publication:id,text:validText(text,1000),status:'pending',createdAt:timestamp()});},
 async remove(id){await api.deleteDoc(path('v6Publications',id));},
 async createGroup(name){let id=id6();await write(['v6Groups',id],{owner:requireUser(),name:validText(name,120),createdAt:timestamp()});return id;},
 async group(id){assert(allowedId(id),'ID invalide.');const g=await read('v6Groups',id);assert(g,'Groupe introuvable.');return g;},
 async groupLibrary(id){return rows(api.query(col('v6Publications'),api.where('visibility','==','group'),api.where('groupId','==',id),api.limit(50)));},
 async member(id,uid,add){assert(allowedId(id)&&allowedId(uid),'ID invalide.');if(add)await write(['v6Groups',id,'members',uid],{addedAt:timestamp()});else await api.deleteDoc(path('v6Groups',id,'members',uid));},
 async requestCert(kind,domain,title,file){const owner=requireUser();domain=validText(domain,120);title=validText(title,200);let id=id6(),proofPath='';if(file){assert(file.size<=5*1024*1024&&['application/pdf','image/jpeg','image/png'].includes(file.type),'Justificatif invalide.');await proofStorage();proofPath=`v6Proofs/${owner}/${id}`;await storageApi.uploadBytes(storageApi.ref(storage,proofPath),file,{contentType:file.type});}await write(['v6CertRequests',id],{owner,kind,domain,title,proofPath,status:'pending',createdAt:timestamp()});},
 async myCert(){return read('v6Verified',requireUser());},
 async adminData(){const [requests,reports]=await Promise.all([rows(api.query(col('v6CertRequests'),api.where('status','==','pending'),api.limit(50))),rows(api.query(col('v6Reports'),api.where('status','==','pending'),api.limit(50)))]);return {requests,reports};},
 async decide(id,yes){const r=await read('v6CertRequests',id);assert(r&&r.status==='pending','Demande indisponible.');let batch=api.writeBatch(db);batch.update(path('v6CertRequests',id),{status:yes?'verified':'rejected',decidedAt:timestamp()});if(yes)batch.set(path('v6Verified',r.owner),{kind:r.kind,domain:r.domain,status:'verified',updatedAt:timestamp()});await batch.commit();if(r.proofPath){try{await proofStorage();await storageApi.deleteObject(storageApi.ref(storage,r.proofPath));}catch(e){throw Error('Décision enregistrée ; suppression du justificatif à effectuer manuellement.');}}},
 async proof(proofPath){await proofStorage();const blob=await storageApi.getBlob(storageApi.ref(storage,proofPath),5*1024*1024);const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='justificatif';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);},
 async review(id,note){assert(allowedId(id),'Code invalide.');const r=await read('v6Publications',id);assert(r&&r.owner!==requireUser(),'La validation indépendante ne peut pas porter sur sa propre publication.');await write(['v6Reviews',id],{reviewer:requireUser(),note:validText(note,1000),updatedAt:timestamp()});},
 async resolve(id){await api.updateDoc(path('v6Reports',id),{status:'resolved',resolvedAt:timestamp()});}
};}
if(window.FIREBASE_CONFIG){try{const base='https://www.gstatic.com/firebasejs/12.6.0/';const [app,a,f]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);api={...a,...f};const instance=app.initializeApp(window.FIREBASE_CONFIG);auth=a.getAuth(instance);db=f.getFirestore(instance);window.communityAPI=communityMethods();a.onAuthStateChanged(auth,u=>{user=u;window.cloudUser=u;enabled=false;dirty=false;clearTimeout(timer);lastRemote.clear();bridge().scope(u?.uid);status(u?'Connecté : '+u.email+' · clique sur Synchroniser':'Non connecté · espace invité');});window.addEventListener('focus',()=>{if(enabled)sync(false);});window.addEventListener('online',()=>{if(enabled&&dirty)sync(false);});}catch(e){status('Firebase indisponible : '+e.message);}}else status('Mode local · Firebase non configuré.');
