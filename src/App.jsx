import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  Clock3,
  GraduationCap,
  Plus,
  Sparkles,
  Users,
} from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import MetricCard from './components/MetricCard.jsx';
import StudentTable from './components/StudentTable.jsx';
import StudentModal from './components/StudentModal.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';
import Toast from './components/Toast.jsx';

const STORAGE_KEY = 'blueglass_student_records_v1';

function readSavedStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() || `student-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function formatToday() {
  return new Intl.DateTimeFormat('en-PH', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
}

function getInitials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() || '').join('');
}

function Overview({ students, courseStats, weekCount, onAddStudent, onNavigate, onDelete }) {
  const recentStudents = students.slice(0, 5);
  return (
    <div className="page-content page-enter">
      <section className="welcome-banner">
        <div className="welcome-copy">
          <div className="welcome-kicker"><span className="welcome-kicker-dot" /> YOUR CAMPUS, ORGANIZED</div>
          <h1>{getGreeting()}, Administrator <span className="wave">✦</span></h1>
          <p>Here's a clear view of your student information and records.</p>
          <div className="welcome-date"><CalendarDays size={15} /> {formatToday()}</div>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-orbit art-orbit-a" />
          <div className="art-orbit art-orbit-b" />
          <div className="art-glass-card art-card-back"><span /><span /><span /></div>
          <div className="art-glass-card art-card-front">
            <div className="art-cap"><GraduationCap size={29} /></div>
            <div className="art-lines"><i /><i /><i /></div>
          </div>
          <span className="art-star art-star-a">✦</span>
          <span className="art-star art-star-b">✧</span>
        </div>
        <div className="banner-bottom-glow" />
      </section>

      <div className="section-intro">
        <div><div className="eyebrow">AT A GLANCE</div><h2>Overview</h2></div>
        <button className="button button-primary" type="button" onClick={onAddStudent}><Plus size={17} /> Add student</button>
      </div>

      <div className="metrics-grid">
        <MetricCard label="Total students" value={students.length} detail="Student records in your directory" icon={Users} tone="blue" />
        <MetricCard label="Courses represented" value={courseStats.length} detail="Unique courses in your records" icon={BookOpen} tone="sky" />
        <MetricCard label="Added this week" value={weekCount} detail="New records in the last 7 days" icon={Clock3} tone="violet" />
      </div>

      <div className="overview-grid">
        <section className="glass-panel course-panel">
          <div className="panel-heading">
            <div><div className="eyebrow">ACADEMIC SNAPSHOT</div><h2>Course distribution</h2><p>Students grouped by their course.</p></div>
            <div className="small-panel-icon"><BookOpen size={18} /></div>
          </div>
          {courseStats.length === 0 ? (
            <div className="course-empty"><div className="course-empty-icon"><GraduationCap size={22} /></div><strong>No course data yet</strong><span>Add students to see your course breakdown.</span></div>
          ) : (
            <div className="course-list">
              {courseStats.slice(0, 5).map((course, index) => (
                <div className="course-item" key={course.name}>
                  <div className="course-item-heading"><span><i className={`course-dot course-dot-${index % 4}`} />{course.name}</span><strong>{course.count}</strong></div>
                  <div className="course-track"><div className={`course-progress course-progress-${index % 4}`} style={{ width: `${(course.count / students.length) * 100}%` }} /></div>
                </div>
              ))}
              {courseStats.length > 5 && <span className="more-courses">+ {courseStats.length - 5} more courses</span>}
            </div>
          )}
          <button className="course-footer-link" type="button" onClick={() => onNavigate('students')}>Explore student directory <ArrowUpRight size={15} /></button>
        </section>

        <section className="quick-add-card">
          <div className="quick-add-orb quick-add-orb-one" />
          <div className="quick-add-orb quick-add-orb-two" />
          <div className="quick-add-icon"><Plus size={21} /></div>
          <div className="quick-add-label">QUICK ACTION</div>
          <h2>Grow your<br />student directory.</h2>
          <p>Add a student's details in just a few steps. Your records are saved automatically on this device.</p>
          <button className="button button-white" type="button" onClick={onAddStudent}>Add a student <ArrowUpRight size={16} /></button>
          <div className="quick-add-foot"><Sparkles size={13} /> Simple. Organized. Ready.</div>
        </section>
      </div>

      <StudentTable
        students={recentStudents}
        onDelete={onDelete}
        compact
        onAddStudent={onAddStudent}
        onViewAll={() => onNavigate('students')}
      />
      <div className="page-footer"><span>BLUEGLASS STUDENT MANAGEMENT</span><span>Made for a more organized campus <span className="footer-heart">✦</span></span></div>
    </div>
  );
}

function StudentsPage({ students, filteredStudents, query, setQuery, onAddStudent, onDelete, onClearAll }) {
  return (
    <div className="page-content page-enter">
      <div className="directory-hero">
        <div>
          <div className="eyebrow">MANAGE YOUR RECORDS</div>
          <h1>Student directory</h1>
          <p>Every student record, thoughtfully organized in one place.</p>
        </div>
        <div className="directory-summary"><div className="directory-summary-icon"><Users size={20} /></div><div><strong>{students.length}</strong><span>Total records</span></div></div>
      </div>
      <StudentTable
        students={filteredStudents}
        onDelete={onDelete}
        query={query}
        onQueryChange={setQuery}
        onClearAll={onClearAll}
        onAddStudent={onAddStudent}
        totalCount={students.length}
      />
      <div className="page-footer"><span>BLUEGLASS STUDENT MANAGEMENT</span><span>Records are stored locally on this device.</span></div>
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState(readSavedStudents);
  const [activePage, setActivePage] = useState('dashboard');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const [query, setQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      setToast({ message: 'Could not save changes in this browser.', type: 'info' });
    }
  }, [students]);

  useEffect(() => {
    if (!toast.message) return undefined;
    const timer = window.setTimeout(() => setToast({ message: '', type: 'success' }), 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const sortedStudents = useMemo(
    () => [...students].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)),
    [students],
  );

  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return sortedStudents;
    return sortedStudents.filter((student) =>
      [student.name, student.studentId, student.course].some((value) => String(value || '').toLowerCase().includes(normalizedQuery)),
    );
  }, [query, sortedStudents]);

  const courseStats = useMemo(() => {
    const counts = students.reduce((result, student) => {
      const course = student.course.trim();
      result[course] = (result[course] || 0) + 1;
      return result;
    }, {});
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [students]);

  const weekCount = useMemo(() => {
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    return students.filter((student) => new Date(student.createdAt).getTime() >= sevenDaysAgo).length;
  }, [students]);

  function showToast(message, type = 'success') {
    setToast({ message, type });
  }

  function handleAddStudent(studentData) {
    const newStudent = { ...studentData, id: makeId(), createdAt: new Date().toISOString() };
    setStudents((current) => [newStudent, ...current]);
    setIsAddOpen(false);
    setActivePage('students');
    setQuery('');
    showToast(`${newStudent.name} was added successfully.`);
  }

  function handleDeleteStudent(student) {
    setConfirmAction({ type: 'delete', student });
  }

  function handleClearAll() {
    if (students.length === 0) return;
    setConfirmAction({ type: 'clear' });
  }

  function confirmCurrentAction() {
    if (confirmAction?.type === 'delete') {
      const { student } = confirmAction;
      setStudents((current) => current.filter((item) => item.id !== student.id));
      showToast(`${student.name}'s record was deleted.`);
    } else if (confirmAction?.type === 'clear') {
      const removedCount = students.length;
      setStudents([]);
      setQuery('');
      showToast(`${removedCount} ${removedCount === 1 ? 'record was' : 'records were'} cleared.`);
    }
    setConfirmAction(null);
  }

  function handleNavigate(page) {
    setActivePage(page);
    if (page === 'students') setQuery('');
  }

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="app-layout">
        <Sidebar activePage={activePage} onNavigate={handleNavigate} studentCount={students.length} />
        <main className="main-area">
          <header className="topbar">
            <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{activePage === 'dashboard' ? 'Overview' : 'Students'}</strong></div>
            <div className="topbar-right">
              <div className="topbar-date"><CalendarDays size={15} /><span>{formatToday()}</span></div>
              <button className="topbar-bell" type="button" onClick={() => showToast('You are all caught up.')} aria-label="Notifications"><Bell size={18} /><i /></button>
              <div className="topbar-avatar" title="Administrator">AD</div>
            </div>
          </header>

          {activePage === 'dashboard' ? (
            <Overview
              students={sortedStudents}
              courseStats={courseStats}
              weekCount={weekCount}
              onAddStudent={() => setIsAddOpen(true)}
              onNavigate={handleNavigate}
              onDelete={handleDeleteStudent}
            />
          ) : (
            <StudentsPage
              students={students}
              filteredStudents={filteredStudents}
              query={query}
              setQuery={setQuery}
              onAddStudent={() => setIsAddOpen(true)}
              onDelete={handleDeleteStudent}
              onClearAll={handleClearAll}
            />
          )}
        </main>
      </div>

      {isAddOpen && (
        <StudentModal
          onClose={() => setIsAddOpen(false)}
          onSubmit={handleAddStudent}
          existingIds={students.map((student) => student.studentId)}
        />
      )}

      {confirmAction?.type === 'delete' && (
        <ConfirmDialog
          title="Delete this student?"
          message={`This will permanently remove ${confirmAction.student.name}'s record from this device. This action cannot be undone.`}
          confirmLabel="Delete record"
          onCancel={() => setConfirmAction(null)}
          onConfirm={confirmCurrentAction}
        />
      )}

      {confirmAction?.type === 'clear' && (
        <ConfirmDialog
          title="Clear all student records?"
          message={`You are about to remove all ${students.length} student ${students.length === 1 ? 'record' : 'records'} from this device. This action cannot be undone.`}
          confirmLabel="Clear all records"
          onCancel={() => setConfirmAction(null)}
          onConfirm={confirmCurrentAction}
          variant="warning"
        />
      )}

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'success' })} />
    </div>
  );
}
