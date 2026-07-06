const Employe = [
  {
    id: 1,
    email: "employee1@example.com",
    pass: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Dashboard",
        taskDescription: "Create dashboard UI for employee panel",
        taskDate: "2026-06-27",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve authentication issue",
        taskDate: "2026-06-25",
        category: "Development",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write API Docs",
        taskDescription: "Document authentication APIs",
        taskDate: "2026-06-29",
        category: "Documentation",
      },
    ],
  },

  {
    id: 2,
    email: "employee2@example.com",
    pass: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Navbar",
        taskDescription: "Build responsive navigation",
        taskDate: "2026-06-28",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Database",
        taskDescription: "Modify employee schema",
        taskDate: "2026-06-24",
        category: "Backend",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Deploy Server",
        taskDescription: "Deploy testing server",
        taskDate: "2026-06-26",
        category: "DevOps",
      },
    ],
  },

  {
    id: 3,
    email: "employee3@example.com",
    pass: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Reports",
        taskDescription: "Generate monthly reports",
        taskDate: "2026-06-30",
        category: "Analytics",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Test Application",
        taskDescription: "Perform QA testing",
        taskDate: "2026-06-23",
        category: "Testing",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Optimize Queries",
        taskDescription: "Improve DB performance",
        taskDate: "2026-07-01",
        category: "Database",
      },
    ],
  },

  {
    id: 4,
    email: "employee4@example.com",
    pass: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Profile Page",
        taskDescription: "Develop employee profile",
        taskDate: "2026-06-27",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Review PR",
        taskDescription: "Review merged pull requests",
        taskDate: "2026-06-25",
        category: "Code Review",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Security Audit",
        taskDescription: "Check vulnerabilities",
        taskDate: "2026-06-26",
        category: "Security",
      },
    ],
  },

  {
    id: 5,
    email: "employee5@example.com",
    pass: "123",
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Presentation",
        taskDescription: "Create sprint demo slides",
        taskDate: "2026-06-28",
        category: "Management",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Website",
        taskDescription: "Refresh landing page",
        taskDate: "2026-06-22",
        category: "UI",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Team Meeting",
        taskDescription: "Conduct weekly sync",
        taskDate: "2026-07-02",
        category: "Communication",
      },
    ],
  },
];

const admin = [
  {
    id: 101,
    email: "admin@example.com",
    pass: "123",
  },
];

export { Employe, admin };

export const setLocalStorage = () => {
  localStorage.setItem("Employe", JSON.stringify(Employe));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("Employe"));
  const adminData = JSON.parse(localStorage.getItem("admin"));

  return { employees, adminData };
};
