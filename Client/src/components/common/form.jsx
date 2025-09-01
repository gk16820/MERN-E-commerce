import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function CommonForm({
  formControls,
  formData,
  setFormData,
  onSubmit,
  buttonText,
  isBtnDisabled,
}) {
  function renderInputsByComponentType(getControlItem) {
    let element = null;
    const value = formData[getControlItem.name] || "";

    switch (getControlItem.componentType) {
      case "input":
        element = (
          <Form.Control
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            id={getControlItem.name}
            type={getControlItem.type}
            value={value}
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );

        break;
      case "select":
        element = (
          <Form.Select
            value={value}
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          >
            <option value="">{getControlItem.label}</option>
            {getControlItem.options && getControlItem.options.length > 0
              ? getControlItem.options.map((optionItem) => (
                  <option key={optionItem.id} value={optionItem.id}>
                    {optionItem.label}
                  </option>
                ))
              : null}
          </Form.Select>
        );

        break;
      case "textarea":
        element = (
          <Form.Control
            as="textarea"
            rows={3}
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            id={getControlItem.id}
            value={value}
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );

        break;

      default:
        element = (
          <Form.Control
            name={getControlItem.name}
            placeholder={getControlItem.placeholder}
            id={getControlItem.name}
            type={getControlItem.type}
            value={value}
            onChange={(event) =>
              setFormData({
                ...formData,
                [getControlItem.name]: event.target.value,
              })
            }
          />
        );
        break;
    }

    return element;
  }

  return (
    <Form onSubmit={onSubmit}>
      <div className="d-flex flex-column gap-3">
        {formControls.map((controlItem) => (
          <Form.Group key={controlItem.name} className="w-100">
            <Form.Label className="mb-1">{controlItem.label}</Form.Label>
            {renderInputsByComponentType(controlItem)}
          </Form.Group>
        ))}
      </div>
      <Button disabled={isBtnDisabled} type="submit" className="mt-3 w-100">
        {buttonText || "Submit"}
      </Button>
    </Form>
  );
}

export default CommonForm;
