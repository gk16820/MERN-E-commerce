import {
  BadgeCheck,
  ChartNoAxesCombined,
  LayoutDashboard,
  ShoppingBasket,
} from "lucide-react";
import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { Offcanvas } from "react-bootstrap";

const adminSidebarMenuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: <LayoutDashboard />,
  },
  {
    id: "products",
    label: "Products",
    path: "/admin/products",
    icon: <ShoppingBasket />,
  },
  {
    id: "orders",
    label: "Orders",
    path: "/admin/orders",
    icon: <BadgeCheck />,
  },
];

function MenuItems({ setOpen }) {
  const navigate = useNavigate();

  return (
    <nav className="mt-5 d-flex flex-column gap-2">
      {adminSidebarMenuItems.map((menuItem) => (
        <div
          key={menuItem.id}
          onClick={() => {
            navigate(menuItem.path);
            setOpen ? setOpen(false) : null;
          }}
          className="d-flex cursor-pointer fs-5 align-items-center gap-2 rounded px-3 py-2 text-muted hover-bg-light"
          style={{ cursor: 'pointer' }}
        >
          {menuItem.icon}
          <span>{menuItem.label}</span>
        </div>
      ))}
    </nav>
  );
}

function AdminSideBar({ open, setOpen }) {
  const navigate = useNavigate();

  return (
    <Fragment>
      <Offcanvas show={open} onHide={() => setOpen(false)} placement="start">
        <Offcanvas.Header closeButton className="border-bottom">
          <Offcanvas.Title className="d-flex gap-2">
            <ChartNoAxesCombined size={30} />
            <h1 className="h3 fw-bold mb-0">Admin Panel</h1>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="d-flex flex-column h-100">
            <MenuItems setOpen={setOpen} />
          </div>
        </Offcanvas.Body>
      </Offcanvas>
      <aside className="d-none d-lg-flex flex-column border-end bg-light p-4" style={{ width: '16rem' }}>
        <div
          onClick={() => navigate("/admin/dashboard")}
          className="d-flex align-items-center gap-2 mb-4"
          style={{ cursor: 'pointer' }}
        >
          <ChartNoAxesCombined size={30} />
          <h1 className="h3 fw-bold mb-0">Admin Panel</h1>
        </div>
        <MenuItems />
      </aside>
    </Fragment>
  );
}

export default AdminSideBar;
