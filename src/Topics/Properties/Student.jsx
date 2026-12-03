import PropTypes from 'prop-types';
import './Student.css';

function Student({
    name = "Unknown",
    Age = 0,
    isStudent = false,
}) {
    return (
        <div className="student">
            <p>Name: {name}</p>
            <p>Age: {Age}</p>
            <p>Student: {isStudent ? "Yes" : "No"}</p>
        </div>
    );
}

Student.propsTypes = {
    name: PropTypes.string,
    Age: PropTypes.string,
    isStudent: PropTypes.bool,
};

/* using react@19 doesn't work anymore
Student.defaultProps = {
    name: "Unknown",
    Age: 0,
    isStudent: false,
};
*/

export default Student;