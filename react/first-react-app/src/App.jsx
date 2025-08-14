import Button from "./components/button.jsx"
import Followcarts from "./components/Cart/Followcarts.jsx"
import { Home } from "lucide-react"
import Sinscrire from "./pages/Sinscrire.jsx"
import Connecter from "./pages/Connecter.jsx"
import Inscription from "./components/Cart/inscription.jsx"
import { BrowserRouter  as Router, Routes, Route } from "react-router-dom"
import {Formik, Form, Field, ErrorMessage} from "formik"
import * as Yup from "yup"
import Comtaxt from "./pages/Contact.jsx"
import Passe from "./pages/Passe.jsx"
import Reini from "./pages/Reini.jsx"
import Sidebar from "./components/Sidebar.jsx"
import Herder from "./pages/Herder.jsx"
import Graphe from "./components/Graphe.jsx"
import Graphec from "./components/Graphec.jsx"
import DashbordPatient from "./components/DashbordPatient.jsx"
import DashbordDermto from "./components/DashbordDermato.jsx"
import Otp from "./pages/Ptp.jsx"
import Profile from "./pages/Profile.jsx"
import Analyse from "./pages/Analy.jsx"
import Layout from "./components/Layout.jsx"
import Historique from "./pages/Historique.jsx"
import Dermato from "./pages/Dermato.jsx"
import Dashbordp from "./pages/Dashbordp.jsx"
function App() {

  return (
<Router>
  <Routes>
    <Route path="/" element={<Inscription/>}/>
     <Route path="/Principale" element={<Dashbordp/>}/>
    <Route path="/Signin" element={<Sinscrire/>}/>
    <Route path="/Connexion" element={<Connecter/>}/>
    <Route path="/Passewod" element={<Passe/>}/>
    <Route path="/passe" element={<Reini/>}/>
    <Route path="/Otp" element={<Otp/>}/>
     <Route path="/Profile" element={<Profile/>}/>
       <Route path="/Analyse" element={<Analyse/>}/>
         <Route path="/Contact" element={<Comtaxt/>}/>
           <Route path="/Historique" element={<Historique/>}/>
           <Route path="/Dermatologue" element={<Dermato/>}/>
        
          <Route path="/dashboard-patient" element={<DashbordPatient/>}/>
          <Route element={<Layout/>}/>
  </Routes>
</Router>
  )
}

export default App
