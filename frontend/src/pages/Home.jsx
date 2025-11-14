import DoctorList from "../components/DoctorList";
import { Link } from "react-router";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Doctors</h1>
      <DoctorList />
    </div>
  );
}
