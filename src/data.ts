export const institutionData = {
  name: "Sunrise Institute of Technology",
  academicYear: "FY26",
  totalStudents: 3247,
  totalFaculty: 142,
  totalDepartments: 6,
  activeStudents: 2891,
  activeFaculty: 128,
  atRiskStudents: 247,
  careerReadyStudents: 1104,
  assignmentCompletion: 81,
  avgQuizScore: 67,
  timetableCompletion: 87,
  supportEscalations: 14,
  healthScore: 72,
  subScores: {
    academic: 76,
    studentEngagement: 68,
    facultyEngagement: 74,
    placementReadiness: 64,
    operationalHealth: 79
  }
};

export const departmentsData = [
  { id: 'bca', name: 'BCA', fullName: 'Bachelor of Computer Applications', health: 61, risk: 78, students: 487, atRisk: 112, faculty: 18, placementReady: 42, hod: 'Dr. Karthik Reddy', trend: 'down' },
  { id: 'ece', name: 'ECE', fullName: 'Electronics & Communication', health: 64, risk: 64, students: 412, atRisk: 86, faculty: 24, placementReady: 51, hod: 'Dr. Vinay Sharma', trend: 'flat' },
  { id: 'bcom', name: 'B.Com', fullName: 'Bachelor of Commerce', health: 58, risk: 58, students: 520, atRisk: 92, faculty: 15, placementReady: 38, hod: 'Prof. Anjali Verma', trend: 'up' },
  { id: 'bba', name: 'BBA', fullName: 'Bachelor of Business Admin', health: 71, risk: 41, students: 480, atRisk: 54, faculty: 14, placementReady: 46, hod: 'Prof. Meera Nair', trend: 'up' },
  { id: 'mba', name: 'MBA', fullName: 'Master of Business Admin', health: 76, risk: 38, students: 240, atRisk: 28, faculty: 21, placementReady: 67, hod: 'Dr. Sanjay Pillai', trend: 'up' },
  { id: 'cse', name: 'CSE', fullName: 'Computer Science & Engineering', health: 84, risk: 32, students: 752, atRisk: 42, faculty: 36, placementReady: 62, hod: 'Dr. Ramesh Iyer', trend: 'up' },
];

export const studentsRiskData = [
  { id: 'BCA-2741', dept: 'BCA', sem: 4, overallRisk: 87, primaryReason: 'No login 18 days + 3 missed assignments', lastActive: '18d ago', assignedFaculty: 'Prof. Sneha Kulkarni', status: 'Not Started' },
  { id: 'ECE-1832', dept: 'ECE', sem: 6, overallRisk: 74, primaryReason: 'Quiz scores dropped 32%', lastActive: '2d ago', assignedFaculty: 'Dr. Vinay Sharma', status: 'In Progress' },
  { id: 'MBA-0419', dept: 'MBA', sem: 2, overallRisk: 68, primaryReason: 'Career goal not selected', lastActive: '5d ago', assignedFaculty: '—', status: 'Assigned' },
];

export const facultyWorkloadData = [
  { name: 'Dr. Ramesh Iyer', dept: 'CSE', subjects: 4, students: 187, classesDone: 42, classesPlanned: 48, materials: 23, sla: 18, workload: 'Balanced', support: false },
  { name: 'Prof. Sneha Kulkarni', dept: 'BCA', subjects: 6, students: 312, classesDone: 38, classesPlanned: 52, materials: 11, sla: 86, workload: 'Overloaded', support: true },
  { name: 'Dr. Vinay Sharma', dept: 'ECE', subjects: 3, students: 142, classesDone: 44, classesPlanned: 45, materials: 31, sla: 24, workload: 'Balanced', support: false },
];

export const exceptionsData = [
  { id: 1, type: 'risk', text: 'Assignment reviews delayed >72hrs · ECE · 4 faculty' },
  { id: 2, type: 'watch', text: 'Practice lab adoption fell 14% · BCA Sem 4' },
  { id: 3, type: 'watch', text: '12 classes missed without notes · B.Com' },
  { id: 4, type: 'info', text: 'Mock interview completion at 22% · MBA Sem 3' }
];

export const actionBoardData = {
  notStarted: [
    { id: 'a1', title: 'Mock interview completion low — MBA', severity: 'Medium', assigned: 'Unassigned', due: '—' },
    { id: 'a2', title: 'Schedule sync with B.Com HOD', severity: 'Low', assigned: 'Dr. R. Menon', due: 'Sep 30' }
  ],
  assigned: [
    { id: 'a3', title: 'Faculty review delay — ECE', severity: 'High', assigned: 'Dr. Vinay Sharma', due: 'Sep 25' },
    { id: 'a4', title: 'Practice lab adoption drop — BCA Sem 4', severity: 'Medium', assigned: 'Prof. Sneha Kulkarni', due: 'Sep 28' }
  ],
  inProgress: [],
  resolved: []
};
