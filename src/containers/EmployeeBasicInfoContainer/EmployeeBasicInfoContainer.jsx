import Styles from "../EmployeeBasicInfoContainer/EmployeeBasicInfoContainer.module.css";
import BasicInfoHeader from "../../components/EmployeeBasicInformation/EmployeeBasicInfoHeader";
import EmployeeBasicInfoContent from "../../components/EmployeeBasicInformation/EmployeeBasicInfoContent";
import EmployeeCurrentInfo from "../../components/EmployeeBasicInformation/EmployeeCurrentInfo";

const EmployeeBasicInfoContainer = () => {
    return(
        <div className={Styles.container}>
            <BasicInfoHeader/>
            <div className={Styles.content}>
            <EmployeeBasicInfoContent/>
            <EmployeeCurrentInfo/>
            </div>
        </div>
    );
}
export default EmployeeBasicInfoContainer;