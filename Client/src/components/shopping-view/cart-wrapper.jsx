import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Offcanvas from "react-bootstrap/Offcanvas";
import UserCartItemsContent from "./cart-items-content";

function UserCartWrapper({ cartItems, setOpenCartSheet, openCartSheet }) {
  const navigate = useNavigate();

  const totalCartAmount =
    cartItems && cartItems.length > 0
      ? cartItems.reduce(
          (sum, currentItem) =>
            sum +
            (currentItem?.salePrice > 0
              ? currentItem?.salePrice
              : currentItem?.price) *
              currentItem?.quantity,
          0
        )
      : 0;

  return (
    <Offcanvas show={openCartSheet} onHide={() => setOpenCartSheet(false)} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Your Cart</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body>
        <div className="mt-4 d-flex flex-column gap-4">
          {cartItems && cartItems.length > 0
            ? cartItems.map((item) => <UserCartItemsContent key={item.id} cartItem={item} />)
            : null}
        </div>
        <div className="mt-4 d-flex flex-column gap-4">
          <div className="d-flex justify-content-between">
            <span className="fw-bold">Total</span>
            <span className="fw-bold">${totalCartAmount}</span>
          </div>
        </div>
        <Button
          onClick={() => {
            navigate("/shop/checkout");
            setOpenCartSheet(false);
          }}
          className="w-100 mt-4"
        >
          Checkout
        </Button>
      </Offcanvas.Body>
    </Offcanvas>
  );
}

export default UserCartWrapper;
