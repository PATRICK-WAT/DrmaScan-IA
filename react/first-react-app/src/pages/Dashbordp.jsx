import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import Herder from "./Herder";
import DashbordPatient from "../components/DashbordPatient";
import DashbordDermato from "../components/DashbordDermato";

export default function Dashbordp() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Outlet />
        <Herder/>
        <DashbordPatient/>
        <DashbordDermato/>
      </div>
    </div>
  );
}