import { filterOptions } from "@/config";
import { Fragment } from "react";
import Form from "react-bootstrap/Form";
import Card from "react-bootstrap/Card";

function ProductFilter({ filters, handleFilter }) {
  return (
    <Card className="bg-light shadow-sm">
      <Card.Header className="border-bottom">
        <h2 className="h5 fw-bold mb-0">Filters</h2>
      </Card.Header>
      <Card.Body className="p-4">
        {Object.keys(filterOptions).map((keyItem) => (
          <Fragment key={keyItem}>
            <div className="mb-4">
              <h3 className="h6 fw-bold">{keyItem}</h3>
              <div className="d-grid gap-2 mt-2">
                {filterOptions[keyItem].map((option) => (
                  <Form.Check
                    key={option.id}
                    type="checkbox"
                    id={`${keyItem}-${option.id}`}
                    label={option.label}
                    checked={
                      filters &&
                      Object.keys(filters).length > 0 &&
                      filters[keyItem] &&
                      filters[keyItem].indexOf(option.id) > -1
                    }
                    onChange={() => handleFilter(keyItem, option.id)}
                    className="fw-medium"
                  />
                ))}
              </div>
            </div>
            <hr />
          </Fragment>
        ))}
      </Card.Body>
    </Card>
  );
}

export default ProductFilter;
