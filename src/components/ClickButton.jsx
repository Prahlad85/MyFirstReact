// import React from 'react'

// const ClickButton = () => {
//   return (
//     <div>ClickButton</div>
//   )
// }

// export default ClickButton

function ClickButton() {
    function handleClick() {
        alert("Button Clicked");
    };
    return (
        <div id = "clickButtonContainer">
        <button id = "clickButton" onClick={handleClick}>Click Me</button>
        </div>
    );
}
export default ClickButton;