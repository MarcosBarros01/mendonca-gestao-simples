import { initializeApp } from 'firebase/app'
import { getFirestore, collection, getDocs, setDoc, doc } from 'firebase/firestore'

let db = null

export async function initFirebase(){
  try{
    const cfg = {
      apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
      authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
      storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: import.meta.env.VITE_FIREBASE_APP_ID
    }
    if(!cfg.apiKey) return false
    const app = initializeApp(cfg)
    db = getFirestore(app)
    return true
  }catch(e){ console.error('Firebase init failed', e); return false }
}

export async function fetchProductsRemote(){
  if(!db) return null
  try{
    const col = collection(db, 'produtos')
    const snap = await getDocs(col)
    return snap.docs.map(d=>({ id: d.id, ...d.data() }))
  }catch(e){ console.error(e); return null }
}

export async function saveProductsRemote(list){
  if(!db) return
  try{
    for(const p of list){
      await setDoc(doc(db,'produtos',p.id || Date.now().toString()), p)
    }
  }catch(e){ console.error(e) }
}
