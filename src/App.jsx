import { useState, useEffect } from 'react';
import { db, auth, googleProvider } from './firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, getDocs, deleteDoc, doc, query, where } from 'firebase/firestore';

function App() {
  const [user, setUser] = useState(null);
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const tasksCollectionRef = collection(db, 'tasks');

  // 1. ተጠቃሚው መግባቱን ወይም መውጣቱን መከታተል
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        getTasks(currentUser.uid);
      } else {
        setTasks([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. በ Google መግባት (Login)
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      alert("መግባት አልተቻለም: " + error.message);
    }
  };

  // 3. መውጣት (Logout)
  const handleLogout = async () => {
    await signOut(auth);
  };

  // 4. የዚያ ተጠቃሚ ስራዎችን ብቻ ከ Firebase ማምጣት
  const getTasks = async (uid) => {
    setLoading(true);
    const q = query(tasksCollectionRef, where('userId', '==', uid));
    const data = await getDocs(q);
    setTasks(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    setLoading(false);
  };

  // 5. አዲስ ስራ ከተጠቃሚው ID ጋር መመዝገብ
  const addTask = async (e) => {
    e.preventDefault();
    if (!taskInput.trim() || !user) return;

    await addDoc(tasksCollectionRef, {
      text: taskInput,
      userId: user.uid,
      userName: user.displayName
    });
    setTaskInput('');
    getTasks(user.uid);
  };

  // 6. ስራውን ማጥፋት
  const deleteTask = async (id) => {
    const taskDoc = doc(db, 'tasks', id);
    await deleteDoc(taskDoc);
    getTasks(user.uid);
  };

  return (
    <div style={{ maxWidth: '480px', margin: '40px auto', fontFamily: 'Segoe UI, sans-serif', padding: '24px', border: '1px solid #cbd5e1', borderRadius: '14px', boxShadow: '0 6px 18px rgba(0,0,0,0.08)', backgroundColor: '#ffffff' }}>
      <h2 style={{ textAlign: 'center', color: '#0f172a', marginBottom: '6px' }}>🔐 Full-Stack Cloud Tasks</h2>
      <p style={{ textAlign: 'center', color: '#64748b', fontSize: '13px', marginBottom: '24px' }}>
        React + Firebase Auth & Firestore
      </p>

      {/* ተጠቃሚው ካልገባ የ Google Login ቁልፍ ያሳያል */}
      {!user ? (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <p style={{ color: '#334155', marginBottom: '16px', fontSize: '15px' }}>
            የግል ስራዎችዎን በCloud ለማስቀመጥ በGmail ይግቡ፦
          </p>
          <button
            onClick={handleGoogleLogin}
            style={{ padding: '12px 24px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <span>G</span> Sign in with Google
          </button>
        </div>
      ) : (
        /* ተጠቃሚው ከገባ ስሙን እና የስራ መመዝገቢያውን ያሳያል */
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f1f5f9', padding: '10px 14px', borderRadius: '8px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {user.photoURL && <img src={user.photoURL} alt="profile" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />}
              <span style={{ fontWeight: '600', fontSize: '14px', color: '#0f172a' }}>{user.displayName}</span>
            </div>
            <button onClick={handleLogout} style={{ backgroundColor: '#64748b', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>
              Logout
            </button>
          </div>

          <form onSubmit={addTask} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="አዲስ ስራ ይመዝግቡ..."
              style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #94a3b8' }}
            />
            <button type="submit" style={{ padding: '10px 16px', backgroundColor: '#16a34a', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
              አስቀምጥ
            </button>
          </form>

          {loading ? (
            <p style={{ textAlign: 'center', color: '#2563eb' }}>በመጫን ላይ...</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {tasks.length === 0 && <p style={{ textAlign: 'center', color: '#94a3b8', fontSize: '14px' }}>እስካሁን የተመዘገበ ስራ የለም።</p>}
              {tasks.map((task) => (
                <li key={task.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', marginBottom: '8px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                  <span>{task.text}</span>
                  <button onClick={() => deleteTask(task.id)} style={{ backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                    አጥፋ
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
