
import { Route, Routes } from 'react-router-dom';
import Home from './Components/Home/Home';
import Navbar from './Components/Navbar/Navbar';
import Contact from './Components/Contact/Contact';
import Residency from './Components/Residency/Residency';


function App() {
  return (
    <div className="App">
    <Navbar/>
 
    <Routes>
    <Route path="/" element={<Home/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Residency" element={<Residency/>}/>




    </Routes>
 
    </div>
  );
}

export default App;