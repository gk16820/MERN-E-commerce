import { Outlet } from "react-router-dom";
import AdminSideBar from "./sidebar";
import AdminHeader from "./header";
import { useState } from "react";

function AdminLayout() {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="d-flex min-vh-100 w-100">
      {/* admin sidebar */}
      <AdminSideBar open={openSidebar} setOpen={setOpenSidebar} />
      <div className="d-flex flex-fill flex-column">
        {/* admin header */}
        <AdminHeader setOpen={setOpenSidebar} />
        <main className="flex-fill d-flex flex-column bg-light p-4 p-md-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
