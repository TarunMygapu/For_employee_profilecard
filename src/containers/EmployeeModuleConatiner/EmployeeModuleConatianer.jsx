import EmployeeNavtabs from "../../components/EmployeeNavtabs/Employeenavtabs";
import Styles from "../EmployeeModuleConatiner/EmployeeModuleConatiner.module.css";
import EmployeeProfileContainer from "../EmployeeProfileContainer/EmployeeProfileConytainer";
const EmployeeModuleContainer = () => {
    return (
        <div className={Styles.container}>
            <EmployeeProfileContainer/>
            <EmployeeNavtabs/>
        </div>
    );
};
export default EmployeeModuleContainer;