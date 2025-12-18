
import './App.css';

import Homepage from './component/Homepage';
import Loginpage from './component/Loginpage';
import Navbar from './component/Navbar';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './component/Signup';
import Moblie from './component/Moblie';
import Laptoppage from './component/Laptoppage';
import Kichen from './component/Kichen';
import HomeAp from './component/HomeAp';
import Personal_care from './component/Personal_care';
import Health from './component/Health';
import Headphone from './component/Headphone';
import Footer from './component/Footer';
import Cartpage from './component/Cartpage';
import Wishlist from './component/Wishlist';

// import AdminNavbar from './component/AdminNavbar';
// import AdminSidebar from './component/AdminSidebar';


function App() {
  return (
    <>

      {/* <AdminNavbar/>
      <AdminSidebar/> */}
      <Router>
        <Navbar />


        <Routes>
          <Route path='/' element={<Homepage />}></Route>
          <Route path='/loginpage' element={<Loginpage />}></Route>
          <Route path='/signup' element={<Signup />}></Route>
          <Route path='/moblie' element={<Moblie />}></Route>
          <Route path='/laptoppage' element={<Laptoppage />}></Route>
          <Route path='/kichen' element={<Kichen />}></Route>
          <Route path='/homeap' element={<HomeAp />}></Route>
          <Route path='/personal_care' element={<Personal_care />}></Route>
          <Route path='/health' element={<Health />}></Route>
          <Route path='/headphone' element={<Headphone />}></Route>
          <Route path='/cart' element={<Cartpage />}></Route>
          <Route path='/wishlist' element={<Wishlist />}></Route>


        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
