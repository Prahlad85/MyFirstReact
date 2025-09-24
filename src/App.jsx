import react from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ClickButton from './components/ClickButton';
import GreetUser from './components/GreetUser';
import Counter from './hooks/Counter';
import LoginControl from './hooks/LoginControl';

// export default function App() {
//   return (
//     <div className="App">
//       <Header />
//       <h1>Welcome to My React App</h1>
//       <Footer />
//     </div>
//   );
// }

function App() {
  const apptittle = "Welcome to My First React App";
  const year = new Date().getFullYear();
  return (
    <div id="container">
      <Header tittle = {apptittle}/>
      <main>
        <p>This is simple React application</p>
      </main>
      <ClickButton />
      <br />
      <GreetUser />
      <br />
      <Counter />
      <LoginControl />
      <Footer copyrightYear = {year}/>
    </div>
    
  );
}
export default App;