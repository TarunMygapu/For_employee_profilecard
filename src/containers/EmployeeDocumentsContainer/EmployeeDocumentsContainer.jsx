import EmployeeDocumentsLeftSide from "../../components/EmployeeDocuments/EmployeeDocumentsLeftSide/EmployeeDocumentsLeftSide"
import EmployeeDocumetsRightSide from "../../components/EmployeeDocuments/EmployeeDocumentsRightSide/EmployeeDocumentsRightSide"
import styles from "./EmployeeDocumentsContainer.module.css";

const EmployeeDocumentsContainer = () => {
    return(
        <div className={styles.employeeDocumentsContainer}>
            <EmployeeDocumentsLeftSide/>
            <EmployeeDocumetsRightSide/>
            {/* <div className={styles.rightSide}>

           
            
            <h3>General Information</h3>
             </div> */}

        </div>
    );
}
export default EmployeeDocumentsContainer;