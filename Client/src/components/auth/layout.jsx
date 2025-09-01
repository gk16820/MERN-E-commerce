import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="d-flex min-vh-100 w-100">
      <div className="d-none d-lg-flex align-items-center justify-content-center bg-dark text-white w-50 px-5">
        <div className="text-center" style={{ maxWidth: '28rem' }}>
          <h1 className="display-4 fw-bold">
            Welcome to ECommerce Shopping
          </h1>
        </div>
      </div>
      <div className="d-flex flex-fill align-items-center justify-content-center bg-light px-4 py-5 px-sm-6 px-lg-8">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
