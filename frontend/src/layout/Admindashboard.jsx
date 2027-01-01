
import { Outlet } from "react-router-dom";
import { useState } from "react";

import "@assets/css/admindashboard/admindashboard.css";
import AdminSidebar from "@components/common/admindashboard/AdminSidebar";

function Admindasboard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="admin-layout">
      <AdminSidebar open={open} setOpen={setOpen} />

      <main className="admin-main">
        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Admindasboard;
