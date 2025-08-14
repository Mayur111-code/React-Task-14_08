import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import Services from './Components/Services';

function App() {
  return (
    <>
    <Navbar/>
    <Home/>
    <About
   
name= "Mayur"
email= "mayur@gmail.com"
role= "MERN Developer"

    />

    <Contact
    

    phone= "123-456-7890"
address= "Pune, Maharashtra"

    
    />


    <Services
    

    service1= "Web Development"
service2 = "App Development"
service3 ="UI/UX Design"

    
    
    
    />
    </>

  );
}

export default App;
