import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    setLoading(true);
    setError(false);
    fetch('https://68a04cea6e38a02c58184c4b.mockapi.io/users')
      .then(response => response.json())
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        setError(true);
        setLoading(false);
      });
  };

  const handleAdd = () => {
    const newStudent = {
      name: name,
      email: email,
      age: age
    };

    fetch('https://68a04cea6e38a02c58184c4b.mockapi.io/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newStudent),
    })
      .then(response => response.json())
      .then(data => {
        setStudents([...students, data]);
        setName('');
        setEmail('');
        setAge('');
      });
  };

  const handleDelete = (id) => {
    fetch(`https://68a04cea6e38a02c58184c4b.mockapi.io/users/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        setStudents(students.filter(student => student.id !== id));
      });
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setName(student.name);
    setEmail(student.email);
    setAge(student.age);
  };

  const handleSave = () => {
    const updatedStudent = {
      name: name,
      email: email,
      age: age
    };

    fetch(`https://68a04cea6e38a02c58184c4b.mockapi.io/users/${editingId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedStudent),
    })
      .then(response => response.json())
      .then(data => {
        setStudents(students.map(student => 
          student.id === editingId ? data : student
        ));
        setName('');
        setEmail('');
        setAge('');
        setEditingId(null);
      });
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (error) {
    return <div className="container">Error loading students</div>;
  }

  return (
    <div className="container">
      <h1>Student Table</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        {editingId ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={handleAdd}>Add Student</button>
        )}
        {editingId && (
          <button onClick={() => {
            setEditingId(null);
            setName('');
            setEmail('');
            setAge('');
          }}>Cancel</button>
        )}
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>
              <td>
                <button onClick={() => handleEdit(student)}>Edit</button>
                <button onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
