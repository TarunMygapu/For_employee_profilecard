import React from "react";
import { Routes, Route } from "react-router-dom";
import GenericNavTabs from "../../widgets/NavTabs/GenericNavTabs"; 
import Styles from "./EmployeeNavtabs.module.css";
import EmployeModule from "../EmployeeModule/EmployeeModule";
import FamilyInfo from "../FamilayandAddressInformation/FamilyInfo";
import EmployeeQualificationDetailsContainer from "../../containers/EmployeeQualificationDetails/EmployeeQualificationDetailsContainer";
import EmployeeDocumentsContainer from "../../containers/EmployeeDocumentsContainer/EmployeeDocumentsContainer";

const EmployeeNavtabs = () => {
  const tabs = [
    { id: 1, label: "Basic Info", path: "/scopes/employee/basic-info" },
    { id: 2, label: "Family & Address Info", path: "/scopes/employee/family-info" },
    { id: 3, label: "Qualification Details", path: "/scopes/employee/qualificationDetails" },
    { id: 4, label: "Documents", path: "/scopes/employee/documents" },
    { id: 5, label: "Bank Details", path: "/scopes/employee/bank-details" },
  ];

  return (
    <div className={Styles.container}>
      <GenericNavTabs tabs={tabs} />

      <Routes>
        <Route path="basic-info" element={<EmployeModule />} />
        <Route path="family-info" element={<FamilyInfo />} />
        <Route path ="qualificationDetails" element ={<EmployeeQualificationDetailsContainer/>}/>
        <Route path ="documents" element ={<EmployeeDocumentsContainer/>}/>
      </Routes>
    </div>
  );
};

export default EmployeeNavtabs;

