import React from "react";
import RestaruantManagementSystemManagerOverview from "../Images/RestaruantManagementSystemManagerOverview.png";
import RestaruantManagementSystemWaiterOverview from "../Images/RestaruantManagementSystemWaiterOverview.png";
import RestaruantManagementSystemLogo from "../Images/RestaruantManagementSystemWelcomeTitle.png";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";

function RestaruantManagementSystemPage() {
  return (
    <ProjectDetailsLayout
      title="Restaurant Management System"
      dateRange="December 2024 - January 2025"
      duration="about 2-3 weeks"
      heroImage={RestaruantManagementSystemLogo}
      heroImageOrientation="portrait"
      sourceCodeUrl="https://github.com/alexhr05/restaurant-management-system"
      overview={[
        "The Restaurant Management System is a C++ command-line application that helps restaurant staff manage menus, orders, and inventory through separate manager and waiter workflows. Waiters can view the menu, place or cancel orders, and review past orders, while managers can update menu items and stock, review daily profits, and generate reports.",
      ]}
      technologies={[
        { name: "C++", category: "Programming language" },
        { name: "Command-line interface", category: "User interface" },
      ]}
      features={[
        {
          title: "Role-specific menus",
          description:
            "Separate waiter and manager options provide access to the tasks for each role.",
        },
        {
          title: "Order processing",
          description:
            "Waiters can place orders, cancel them, and review previous orders.",
        },
        {
          title: "Menu and inventory management",
          description:
            "Managers can add or remove menu products and update the restaurant's stock.",
        },
        {
          title: "Daily summaries and reporting",
          description:
            "Review daily profits, order summaries, and a report for the day.",
        },
      ]}
      screenshots={[
        {
          image: RestaruantManagementSystemManagerOverview,
          caption: "Manager command-line menu and management options",
        },
        {
          image: RestaruantManagementSystemWaiterOverview,
          caption: "Waiter command-line menu and order options",
        },
      ]}
    />
  );
}

export default RestaruantManagementSystemPage;
