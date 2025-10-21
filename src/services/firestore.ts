import {
addDoc, collection, deleteDoc, doc, getDocs, limit,
orderBy, query, serverTimestamp, updateDoc, where
} from 'firebase/firestore';
import { db } from './firebase';


export async function listDocs<T>(path: string, opts?: {
    whereField?: string, equals?: any, order?: string, desc?: boolean, take?: number
}) {
    const col = collection(db, path);
    const q = query(
    col,
    ...(opts?.whereField ? [where(opts.whereField, '==', opts.equals)] : []),
    ...(opts?.order ? [orderBy(opts.order, opts.desc ? 'desc' : 'asc')] : []),
    ...(opts?.take ? [limit(opts.take)] : [])
);
const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...(d.data() as T) }));
}


export async function createDoc<T>(path: string, data: T) {
    const col = collection(db, path);
    const res = await addDoc(col, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    return res.id;
}


export async function updateDocById<T>(path: string, id: string, data: Partial<T>) {
await updateDoc(doc(db, path, id), { ...data, updatedAt: serverTimestamp() });
}


export async function deleteDocById(path: string, id: string) {
await deleteDoc(doc(db, path, id));
}