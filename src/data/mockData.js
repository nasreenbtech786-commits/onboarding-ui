export const STUDENTS = [
  { id:'STU001', name:'Arjun Sharma',  email:'arjun@student.com', dept:'Computer Science', year:'3rd Year', status:'Active',   fee:'Paid',    attendance:'92%' },
  { id:'STU002', name:'Priya Mehta',   email:'priya@student.com', dept:'Electronics',      year:'2nd Year', status:'Active',   fee:'Pending', attendance:'85%' },
  { id:'STU003', name:'Rahul Verma',   email:'rahul@student.com', dept:'Mechanical',        year:'1st Year', status:'Inactive', fee:'Paid',    attendance:'70%' },
  { id:'STU004', name:'Sneha Patel',   email:'sneha@student.com', dept:'Civil',             year:'4th Year', status:'Active',   fee:'Paid',    attendance:'95%' },
];
export const ANNOUNCEMENTS = [
  { id:1, title:'Mid-term Exams Schedule Released', date:'Mar 1, 2026',  priority:'high'   },
  { id:2, title:'Annual Sports Day — March 20',     date:'Feb 28, 2026', priority:'medium' },
  { id:3, title:'Library Maintenance on Friday',    date:'Feb 25, 2026', priority:'low'    },
];
export const TIMETABLE = [
  { day:'Monday',    subjects:['Data Structures 9AM','DBMS 11AM','OS Lab 2PM']    },
  { day:'Tuesday',   subjects:['Algorithms 9AM','Networks 11AM','Math 1PM']        },
  { day:'Wednesday', subjects:['OS 9AM','Project Work 11AM','Elective 3PM']        },
  { day:'Thursday',  subjects:['DBMS 9AM','AI/ML 11AM','Seminar 2PM']             },
  { day:'Friday',    subjects:['Networks Lab 9AM','Mini Project 1PM']              },
];
export const MARKS = [
  { subject:'Data Structures',   mid:42, end:78, total:120, grade:'A'  },
  { subject:'DBMS',              mid:38, end:72, total:110, grade:'B+' },
  { subject:'Operating Systems', mid:45, end:80, total:125, grade:'A+' },
  { subject:'Computer Networks', mid:36, end:68, total:104, grade:'B'  },
  { subject:'Mathematics',       mid:40, end:75, total:115, grade:'A'  },
];
export const ACTIVITIES = [
  { name:'Hackathon 2026',     date:'Mar 15', status:'Registered',     type:'Tech'     },
  { name:'Cultural Fest',      date:'Mar 22', status:'Interested',     type:'Cultural' },
  { name:'Debate Competition', date:'Apr 2',  status:'Not Registered', type:'Academic' },
  { name:'Cricket Tournament', date:'Apr 10', status:'Registered',     type:'Sports'   },
];
export const FEES = [
  { label:'Tuition Fee', amount:'₹45,000', due:'Jan 15', status:'Paid'    },
  { label:'Hostel Fee',  amount:'₹30,000', due:'Jan 15', status:'Paid'    },
  { label:'Lab Fee',     amount:'₹5,000',  due:'Feb 1',  status:'Paid'    },
  { label:'Exam Fee',    amount:'₹2,500',  due:'Mar 10', status:'Pending' },
];
export const NOTIFICATIONS = [
  { icon:'📢', title:'Mid-term exam schedule has been released', time:'2 hours ago', type:'info',    read:false },
  { icon:'✅', title:'Your Hackathon registration is confirmed', time:'5 hours ago', type:'success', read:false },
  { icon:'💰', title:'Exam fee payment deadline: March 10',     time:'1 day ago',   type:'warning', read:true  },
  { icon:'📝', title:'Assignment: DBMS Project due Mar 8',      time:'2 days ago',  type:'info',    read:true  },
  { icon:'🏆', title:'You ranked #12 in semester results',      time:'3 days ago',  type:'success', read:true  },
];
export const TEST_CREDENTIALS = {
  student:{ email:'arjun@student.com', password:'student123' },
  admin:  { email:'admin@college.com', password:'admin123'   },
};