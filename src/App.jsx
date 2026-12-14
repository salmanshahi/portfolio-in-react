import Header from "./Header/Header";
import { Outlet } from "react-router-dom";
function App() {
  return (
    <div className="bg-[#09090F] min-h-screen">
      <Header />
      <Outlet />
    </div>
  );
}

export default App;
