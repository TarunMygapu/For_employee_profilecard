import EmployeeImage from "../../components/EmployeeProfileComponet/EmployeeImage";
import EmployeeProfileMiddle from "../../components/EmployeeProfileComponet/EmployeeProfileMiddle";
import EmployeeViewButton from "../../components/EmployeeProfileComponet/EmployeeViewButton";
import Styles from "../EmployeeProfileContainer/EmployeeProfileContainer.module.css";


const EmployeeProfileContainer = () => {
    return(
        <div className={Styles.emp_profile_container}>
            <EmployeeImage/>
            <EmployeeProfileMiddle/>
            {/* <EmployeeViewButton/> */}
        </div>
    );
}
export default EmployeeProfileContainer;