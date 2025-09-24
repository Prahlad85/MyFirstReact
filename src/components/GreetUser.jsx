function GreetUser() {
  const greet = (name) => {
    alert(`Hello, ${name}!`);
  };

  return (
    <div id="greetuserContainer">
      <button id="greetJohnButton" onClick={() => greet("Bunty")}>
        Greet Bunty
      </button>
      <button id="greetPankajButton" onClick={() => greet("Pankaj")}>
        Greet Pankaj
      </button>
    </div>
  );
}
export default GreetUser;