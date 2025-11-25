import React, {useState, useEffect} from 'react';
import axios from 'axios';

export default function InstructorDashboard({user}){
  const [courses, setCourses] = useState([]);
  const [name,setName] = useState('');
  const [desc,setDesc] = useState('');
  const [assignCourse,setAssignCourse] = useState('');
  const [assignTitle,setAssignTitle] = useState('');
  const [assignDue,setAssignDue] = useState('');
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [gradingSub, setGradingSub] = useState(null);

  useEffect(()=> { fetchCourses(); }, []);

  const fetchCourses = async () => {
    const res = await axios.get('http://localhost:5000/api/courses');
    setCourses(res.data);
  };

  const fetchAssignments = async () => {
    const all = [];
    for (let c of courses) {
      const res = await axios.get(`http://localhost:5000/api/assignments/course/${c._id}`);
      res.data.forEach(a=> all.push({...a, courseName: c.name}));
    }
    setAssignments(all);
  };

  useEffect(()=> { if (courses.length>0) fetchAssignments(); }, [courses]);

  const createCourse = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/courses', { name, description: desc });
    setName(''); setDesc(''); fetchCourses();
  };

  const createAssignment = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/assignments', { courseId: assignCourse, title: assignTitle, description: '', dueDate: assignDue });
    setAssignCourse(''); setAssignTitle(''); setAssignDue(''); alert('Assignment created'); fetchAssignments();
  };

  const viewSubmissions = async (assignmentId) => {
    const res = await axios.get(`http://localhost:5000/api/submissions/assignment/${assignmentId}`);
    setSubmissions(res.data);
  };

  const startGrade = (sub) => {
    setGradingSub(sub);
  };

  const submitGrade = async (e) => {
    e.preventDefault();
    if (!gradingSub) return;
    const marks = e.target.marks.value;
    const remark = e.target.remark.value;
    await axios.put(`http://localhost:5000/api/submissions/${gradingSub._id}/grade`, { marks, remark });
    alert('Graded');
    setGradingSub(null);
    viewSubmissions(gradingSub.assignment);
  };

  return (
    <div>
      <h3>Instructor Dashboard</h3>
      <div className="row flex-gap">
        <div className="col-1-2">
          <div className="card-custom">
            <h5>Create Course</h5>
            <form onSubmit={createCourse}>
              <input className="form-control" placeholder="Course name" value={name} onChange={e=>setName(e.target.value)} required />
              <textarea className="form-control mt-2" placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
              <button className="btn btn-primary mt-2">Create Course</button>
            </form>
          </div>

          <div className="card-custom">
            <h5>Create Assignment</h5>
            <form onSubmit={createAssignment}>
              <select className="form-control" value={assignCourse} onChange={e=>setAssignCourse(e.target.value)} required>
                <option value="">Select Course</option>
                {courses.map(c=> <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
              <input className="form-control mt-2" placeholder="Assignment Title" value={assignTitle} onChange={e=>setAssignTitle(e.target.value)} required />
              <input className="form-control mt-2" type="date" value={assignDue} onChange={e=>setAssignDue(e.target.value)} required />
              <button className="btn btn-primary mt-2">Create Assignment</button>
            </form>
          </div>
        </div>

        <div className="col-1-2">
          <div className="card-custom">
            <h5>My Assignments</h5>
            <ul className="list-group">
              {assignments.map(a=> (
                <li className="list-group-item" key={a._id}>
                  <div>
                    <strong>{a.title}</strong><br/>
                    <small className="small-muted">{a.courseName}</small>
                  </div>
                  <div>
                    <button className="btn btn-sm btn-outline-primary mr-2" onClick={()=>viewSubmissions(a._id)}>View Submissions</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-custom">
            <h5>Submissions</h5>
            {submissions.length===0 && <p className="small-muted">No submissions selected.</p>}
            <ul className="list-group">
              {submissions.map(s=> (
                <li className="list-group-item" key={s._id}>
                  <div>
                    <strong>{s.student?.name}</strong> <div className="small-muted">{s.student?.email}</div>
                    <div className="small-muted">File: {s.filename}</div>
                    <div className="small-muted">Marks: {s.marks !== null ? s.marks : 'Not graded'}</div>
                  </div>
                  <div>
                    <button className="btn btn-sm btn-success mr-2" onClick={()=>startGrade(s)}>Grade</button>
                  </div>
                </li>
              ))}
            </ul>

            {gradingSub && (
              <div className="mt-3 p-3">
                <h6>Grade: {gradingSub.student?.name} - {gradingSub.filename}</h6>
                <form onSubmit={submitGrade}>
                  <div className="form-group">
                    <label>Marks</label>
                    <input name="marks" className="form-control" type="number" defaultValue={gradingSub.marks || ''} required />
                  </div>
                  <div className="form-group">
                    <label>Remark</label>
                    <textarea name="remark" className="form-control" defaultValue={gradingSub.remark || ''}></textarea>
                  </div>
                  <button className="btn btn-primary">Submit Grade</button>
                  <button type="button" className="btn btn-secondary ml-2" onClick={()=>setGradingSub(null)}>Cancel</button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
