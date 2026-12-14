import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';

function App() {
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const tasksCollectionRef = collection(db, 'tasks');

  const getTasks = async () => {
    try {
      const data = await getDocs(tasksCollectionRef);
      setTasks(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
      setErrorMsg('');
    } catch (err) {
      setErrorMsg('ስህተት: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    try {
      await addDoc(tasksCollectionRef, { text: taskInput });
      setTaskInput('');
      getTasks();
    } catch (err) {
      setErrorMsg('ማስቀመጥ አልተቻለም: ' + err.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      const taskDoc = doc(db, 'tasks', id);
      await deleteDoc(taskDoc);
      getTasks();
    } catch (err) {
      setErrorMsg('ማጥፋት አልተቻለም: ' + err.message);
    }
  };

  return (
    <div style={{ maxWidth: '450px', margin: '40px auto', fontFamily: 'sans-serif', padding: '20px', border: '1px solid #cbd5e1', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
      <h2 style={{ textAlign: 'center', color: '#0f172a' }}>☁️ Full-Stack Cloud Tasks</h2>
      <p style={{ textAlign: 'center', color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>
        React + Firebase Firestore Database
      </p>

      <form onSubmit={addTask} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="አዲስ ስራ ወደ Cloud ይመዝግቡ..."
          style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #94a3b8' }}
        />
        <button type="submit" style={{ padding: '10px 16px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          አስቀምጥ
        </button>
      </form>

      {errorMsg && (
        <p style={{ color: 'red', textAlign: 'center', fontSize: '13px', marginBottom: '10px' }}>{errorMsg}</p>
      )}

      {loading ? (
        <p style={{ textAlign: 'center', color: '#2563eb' }}>ከዳታቤዝ በማምጣት ላይ...</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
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
  );
}

export default App;
