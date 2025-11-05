import EmployeeQualificationLeftSide from "../../components/EmployeeQualificationDetails/EmployeeQualificationLeftside";
import EmployeeQualificationRightside from "../../components/EmployeeQualificationDetails/EmployeeQualificationRightside";
import styles from "../EmployeeQualificationDetails/EmployeeQualificationDetailsContainer.module.css";

const EmployeeQualificationDetailsContainer = () => {
    return (
        <div className={styles.EmployeeQualificationDetailsContainer}>
            <EmployeeQualificationLeftSide/>
            <EmployeeQualificationRightside/>
        </div>
    );
};
export default EmployeeQualificationDetailsContainer;