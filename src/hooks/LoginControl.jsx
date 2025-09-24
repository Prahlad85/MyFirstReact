import React, { useState } from "react";

function LoginControl() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLoginClick = () => setIsLoggedIn(true);
    const handleLogoutClick = () => setIsLoggedIn(false);

    return (
        <div id="loginControl">
            {isLoggedIn ? (
                <div>
                    <h2>Welcome Back!</h2>
                    <button id="logoutButton" onClick={handleLogoutClick}>Logout</button>
                </div>
            ) : (
                <div>
                    <h2>Please Sign In</h2>
                    <button id="loginButton" onClick={handleLoginClick}>Login</button>
                </div>
            )}
        </div>
    );
}
export default LoginControl;