import { AlignJustify, LogOut } from "lucide-react";
import Button from "react-bootstrap/Button";
import { useDispatch } from "react-redux";
import { logoutUser } from "@/store/auth-slice";

function AdminHeader({ setOpen }) {
  const dispatch = useDispatch();

  function handleLogout() {
    dispatch(logoutUser());
  }

  return (
    <header className="d-flex align-items-center justify-content-between px-4 py-3 bg-light border-bottom">
      <Button variant="outline-secondary" onClick={() => setOpen(true)} className="d-lg-none d-sm-block">
        <AlignJustify />
        <span className="visually-hidden">Toggle Menu</span>
      </Button>
      <div className="d-flex flex-grow-1 justify-content-end">
        <Button
          onClick={handleLogout}
          variant="primary"
          className="d-inline-flex gap-2 align-items-center px-4 py-2 shadow"
        >
          <LogOut />
          Logout
        </Button>
      </div>
    </header>
  );
}

export default AdminHeader;
