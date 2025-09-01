import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

function AdminProductTile({
  product,
  setFormData,
  setOpenCreateProductsDialog,
  setCurrentEditedId,
  handleDelete,
}) {
  return (
    <Card className="w-100" style={{ maxWidth: '20rem', margin: '0 auto' }}>
      <div>
        <div className="position-relative">
          <Card.Img
            variant="top"
            src={product?.image}
            alt={product?.title}
            style={{ height: '300px', objectFit: 'cover' }}
          />
        </div>
        <Card.Body>
          <Card.Title className="h5 fw-bold mb-2">{product?.title}</Card.Title>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span
              className={`fs-5 fw-semibold text-primary ${
                product?.salePrice > 0 ? "text-decoration-line-through" : ""
              }`}
            >
              ${product?.price}
            </span>
            {product?.salePrice > 0 ? (
              <span className="fs-5 fw-bold">${product?.salePrice}</span>
            ) : null}
          </div>
        </Card.Body>
        <Card.Footer className="d-flex justify-content-between align-items-center">
          <Button
            variant="primary"
            onClick={() => {
              setOpenCreateProductsDialog(true);
              setCurrentEditedId(product?._id);
              setFormData(product);
            }}
          >
            Edit
          </Button>
          <Button variant="danger" onClick={() => handleDelete(product?._id)}>Delete</Button>
        </Card.Footer>
      </div>
    </Card>
  );
}

export default AdminProductTile;
