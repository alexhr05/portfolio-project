import React from "react";
import UniversityCoursesManagementSystemMainPage from "../Images/UniversityCoursesManagementSystemMainPage.webp";
import UniversityCoursesManagementSystemAdminLogin from "../Images/UniversityCoursesManagementSystemAdminLogin.webp";
import CPlusPlusLogo from "../Images/CPlusPlus.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";

function UniversityCoursesManagementSystemPage() {
  return (
    <ProjectDetailsLayout
      title="University Courses Management System"
      heroImage={UniversityCoursesManagementSystemMainPage}
      sourceCodeUrl="https://github.com/alexhr05/uni-courses-management-system"
      dateRange="May 2025 - June 2025"
      duration="About 1 month"
      overview={[
        "The University Courses Management System is a C++ command-line application for managing university courses and users across student, instructor, and administrator roles.",
        "Students can register, browse and enroll in courses, submit assignments, check grades, and communicate with other users. Administrators can add students and instructors and manage user accounts through role-specific commands.",
      ]}
      technologies={[
        { name: "C++", category: "Programming language", image: CPlusPlusLogo },
        {
          name: "Object-oriented programming",
          category: "Application structure",
          icon: <AccountTreeOutlinedIcon sx={{ color: "#2563eb", fontSize: 24 }} />,
        },
        {
          name: "Command-line interface",
          category: "User interaction",
          icon: <TerminalOutlinedIcon sx={{ color: "#16a34a", fontSize: 24 }} />,
        },
      ]}
      features={[
        {
          title: "Role-based commands",
          description:
            "Student and administrator accounts have access to commands tailored to their roles.",
        },
        {
          title: "Course enrollment",
          description:
            "Students can list available courses and enroll using the course credentials.",
        },
        {
          title: "Assignments and grades",
          description:
            "Submit assignment answers and view grades from the student command menu.",
        },
        {
          title: "User and messaging tools",
          description:
            "Register students, add instructors, list users, and use mailbox and messaging commands.",
        },
      ]}
      screenshots={[
        {
          image: UniversityCoursesManagementSystemMainPage,
          caption: "Student commands for courses, assignments, and messaging",
        },
        {
          image: UniversityCoursesManagementSystemAdminLogin,
          caption: "Administrator commands for managing students and instructors",
        },
      ]}
    />
  );
}

export default UniversityCoursesManagementSystemPage;
