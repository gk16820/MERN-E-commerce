import { Button } from "../ui/button";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Label } from "../ui/label";

function AddressCard({
  addressInfo,
  handleDeleteAddress,
  handleEditAddress,
  setCurrentSelectedAddress,
  selectedId,
}) {
  return (
    <Card
      onClick={
        setCurrentSelectedAddress
          ? () => setCurrentSelectedAddress(addressInfo)
          : null
      }
      className={`card cursor-pointer ${
        selectedId?._id === addressInfo?._id
          ? "border border-danger border-4"
          : "border border-dark"
      }`}
    >
      <CardContent className="card-body d-grid p-4 gap-4">
        <Label className="form-label">Address: {addressInfo?.address}</Label>
        <Label className="form-label">City: {addressInfo?.city}</Label>
        <Label className="form-label">pincode: {addressInfo?.pincode}</Label>
        <Label className="form-label">Phone: {addressInfo?.phone}</Label>
        <Label className="form-label">Notes: {addressInfo?.notes}</Label>
      </CardContent>
      <CardFooter className="card-footer d-flex justify-content-between p-3">
        <Button variant="outline-primary" onClick={() => handleEditAddress(addressInfo)}>Edit</Button>
        <Button variant="outline-danger" onClick={() => handleDeleteAddress(addressInfo)}>Delete</Button>
      </CardFooter>
    </Card>
  );
}

export default AddressCard;
