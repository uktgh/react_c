import PropTypes from 'prop-types';
import './UserGreeting.css';

function UserGreeting({
    isLoggedIn = false,
    username = "Guest",
}) {
    const welcomeMessage = <h1 className="welcome">Welcome {username}</h1>;
    const signupMessage = <h1 className="signup">Please sign up.</h1>;

    return (isLoggedIn ? welcomeMessage : signupMessage);
}

UserGreeting.propTypes = {
    isLoggedIn: PropTypes.bool,
    username: PropTypes.string,
};

export default UserGreeting;