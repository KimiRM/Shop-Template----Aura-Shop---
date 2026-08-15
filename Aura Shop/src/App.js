import Layout from './Layout/Layout.js'
import Contact from './Contact/Contact.js';
import AboutUs from './About us/aboutUs.js';
import {BrowserRouter,Route,Routes,Navigate} from 'react-router-dom'
import './App.css';
import Home from './Home/Home.js';
import Test2 from './test/test2.js';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Layout>
        <Routes>
          
          <Route path="/" element={<Navigate to="/Home" />} />
          <Route exact path='/Home' element={<Home />}/>
          <Route exact path='/about' element={<AboutUs />}/>
          <Route exact path='/contact' element={<Contact />}/>
          <Route exact path='/test' element={<Test2 />} />

        </Routes>
        </Layout>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
