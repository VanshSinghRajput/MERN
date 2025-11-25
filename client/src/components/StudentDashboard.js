import React, {useState, useEffect} from 'react';
import axios from 'axios';

export default function StudentDashboard({user}){
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [selCourse, setSelCourse] = useState('');
  const [selAssign, setSelAssign] = useState('');
  const [file, setFile] = useState(null);

  useEffect(()=> { fetchCourses(); }, []);

  const fetchCourses = async () => {
    const res = await axios.get('http://localhost:5000/api/courses');
    setCourses(res.data);
  };

  const fetchAssignments = async (courseId) => {
    setSelCourse(courseId);
    const res = await axios.get(`http://localhost:5000/api/assignments/course/${courseId}`);
    setAssignments(res.data);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!selAssign) return alert('Select assignment');
    const form = new FormData();
    form.append('assignmentId', selAssign);
    // studentId taken from token on server side
    if (file) form.append('file', file);
    const res = await axios.post('http://localhost:5000/api/submissions', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    alert('Submitted: ' + res.data._id);
  };

  return (
    <div>
      <h3>Student Dashboard</h3>
      <div className="row flex-gap">
        <div className="col-1-2">
          <div className="card-custom">
            <h5>Available Courses</h5>
            <ul className="list-group">
              {courses.map(c=> <li key={c._id} className="list-group-item"><button className="btn btn-link" onClick={()=>fetchAssignments(c._id)}>{c.name}</button></li>)}
            </ul>
          </div>
        </div>

        <div className="col-1-2">
          <div className="card-custom">
            <h5>Assignments</h5>
            <select className="form-control" value={selAssign} onChange={e=>setSelAssign(e.target.value)}>
              <option value="">Select Assignment</option>
              {assignments.map(a=> <option key={a._id} value={a._id}>{a.title} (Due: {a.dueDate ? new Date(a.dueDate).toLocaleDateString() : 'N/A'})</option>)}
            </select>
            <form onSubmit={submit} className="mt-2">
              <input className="form-control-file" type="file" onChange={e=>setFile(e.target.files[0])} />
              <button className="btn btn-primary mt-2" type="submit">Submit Assignment</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
