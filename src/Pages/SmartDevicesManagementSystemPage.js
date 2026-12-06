import React from "react";
import SmartDevicesManagementSystemMainPage from "../Images/SmartHomeManagementSystemMainPage.webp";
import SmartHomeManagementSystemDevicePage1 from "../Images/SmartHomeManagementSystemDevicePage1.webp";
import SmartHomeManagementSystemDevicePage2 from "../Images/SmartHomeManagementSystemDevicePage2.webp";
import JavaLogo from "../Images/Java.svg";
import PHPLogo from "../Images/PHP.svg";
import MySQLLogo from "../Images/MySQL.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import SyncAltOutlinedIcon from "@mui/icons-material/SyncAltOutlined";
import DeveloperBoardOutlinedIcon from "@mui/icons-material/DeveloperBoardOutlined";

function SmartDevicesManagementSystemPage() {
  return (
    <ProjectDetailsLayout
      title="Smart Devices Management System"
      dateRange="December 2025 - March 2026"
      duration="About 3 months"
      heroImage={ SmartDevicesManagementSystemMainPage }
      heroImageOrientation="portrait"
      context="SAP Mentorship Program project – presented to 60–70 people"
      sourceCodeUrl="https://github.com/alexhr05/smart-devices-management-system"
      overview={[
        "The Smart Devices Management System is a mobile application for remotely controlling and monitoring connected smart devices. It provides an overview of all devices, their locations, current states, recent activity, and network information. Users can turn devices on or off and configure automated power schedules from an intuitive Android interface.",
        "The project uses a three-tier architecture consisting of an Android client, a PHP server, and integrated physical devices. The Android application communicates with the server through Retrofit and HTTP requests. The server validates the requests, identifies devices by their MAC addresses, forwards commands to the devices, and sends their responses back to the application. Java, PHP, MySQL, JavaScript, and CSS are used to support the mobile client, server communication, database, and web components.",
      ]}
      technologies={[
        { name: "Java", category: "Mobile development", image: JavaLogo },
        {
          name: "Retrofit",
          category: "HTTP communication between the app and server",
          icon: <SyncAltOutlinedIcon sx={{ color: "#2563eb", fontSize: 24 }} />,
        },
        {
          name: "PHP",
          category: "Server-side request handling and authentication",
          image: PHPLogo,
        },
        {
          name: "MySQL",
          category: "Device and activity data management",
          image: MySQLLogo,
        },
        {
          name: "Microprocessor integration",
          category: "Physical device control",
          icon: <DeveloperBoardOutlinedIcon sx={{ color: "#16a34a", fontSize: 24 }} />,
        },
      ]}
      features={[
        {
          title: "Remote device control",
          description:
            "Turn connected devices on or off from the Android application.",
        },
        {
          title: "Real-time device information",
          description:
            "View status, location, IP address, MAC address, uptime, and Wi-Fi signal strength.",
        },
        {
          title: "Activity logs",
          description:
            "Review previous device actions, reasons for status changes, and timestamps.",
        },
        {
          title: "Power scheduling",
          description:
            "Configure device start times, end times, and operating durations.",
        },
        
        {
          title: "Hardware integration",
          description:
            "Send commands to physical devices and receive confirmation responses.",
        },
      ]}
      screenshots={[
        {
          image: SmartHomeManagementSystemDevicePage1,
          orientation:"portrait",
          caption: "Overview of connected devices and their current power states.",
        },
        {
          image: SmartHomeManagementSystemDevicePage2,
          orientation:"portrait",
          caption: "Activity log and schedules",
        },
      ]}
    />
  );
}

export default SmartDevicesManagementSystemPage;
