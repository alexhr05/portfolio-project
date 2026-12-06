import React from "react";
import BankSAASShowLoanPage from "../Images/BankSAASShowLoanPage.webp";
import BankSAASShowReportPage from "../Images/BankSAASShowReportPage.webp";
import BankSAASLoginPage from "../Images/BankSAASLoginPage.webp";
import JavaLogo from "../Images/Java.svg";
import ProjectDetailsLayout from "../Components/ProjectDetailsLayout";
import DesktopWindowsOutlinedIcon from "@mui/icons-material/DesktopWindowsOutlined";
import CalculateOutlinedIcon from "@mui/icons-material/CalculateOutlined";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";

function BankSAASPage() {
  return (
    <ProjectDetailsLayout
      title="Bank SaaS"
      heroImage={BankSAASLoginPage}
      heroImageOrientation="portrait"
      sourceCodeUrl="https://github.com/alexhr05/bank-software-SAAS"
      overview={[
        "Bank SaaS is a simplified banking application for keeping track of customer names, account balances, and credit information.",
        "The application includes a loan repayment calculator. Users enter a loan amount, term, and interest rate to calculate the repayment amount. A client report also provides sorting and filtering options for the displayed financial data.",
      ]}
      technologies={[
        { name: "Java", category: "Programming language", image: JavaLogo },
        {
          name: "Desktop GUI",
          category: "User interface",
          icon: <DesktopWindowsOutlinedIcon sx={{ color: "#2563eb", fontSize: 24 }} />,
        },
        {
          name: "Loan calculation",
          category: "Financial feature",
          icon: <CalculateOutlinedIcon sx={{ color: "#16a34a", fontSize: 24 }} />,
        },
        {
          name: "Sorting and filtering",
          category: "Report tools",
          icon: <FilterAltOutlinedIcon sx={{ color: "#7c3aed", fontSize: 24 }} />,
        },
      ]}
      features={[
        {
          title: "Customer financial records",
          description:
            "View customer names, credit amounts, and account balances in a report.",
        },
        {
          title: "Loan repayment calculator",
          description:
            "Calculate a repayment using the credit amount, loan term, and interest rate.",
        },
        {
          title: "Sort client records",
          description:
            "Sort the report by credit amount or money balance in ascending or descending order.",
        },
        {
          title: "Filter client records",
          description:
            "Filter report entries by balance thresholds, including amounts above or below 10,000 BGN.",
        },
      ]}
      screenshots={[
        {
          image: BankSAASShowLoanPage,
          caption: "Loan repayment calculator",
        },
        {
          image: BankSAASShowReportPage,
          caption: "Client report with sorting and filters",
        },
      ]}
      dateRange="May 2023 - June 2023"
      duration="Less than one month"
    />
  );
}

export default BankSAASPage;
