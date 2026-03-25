import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useState } from "react";

function Cardex({ id, name, image, description, onDelete }) {
  const [isRead, setIsRead] = useState(false);
  const previewLength = 120;
  const isLongText = description.length > previewLength;

  const info = isRead ? description : description.slice(0, 200) + "...";

  return (
    <Card className="destination-card">
      <Card.Img variant="top" src={image} className="destination-image" />
      <Card.Body className="destination-body">
        <Card.Title className="destination-title">{name}</Card.Title>
        <Card.Text className="destination-text">
          {info}
          <div>
            {isLongText &&
              (isRead ? (
                <p
                  className="read-toggle-text"
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsRead(false)}
                >
                  Read Less
                </p>
              ) : (
                <p
                  className="read-toggle-text"
                  style={{ cursor: "pointer" }}
                  onClick={() => setIsRead(true)}
                >
                  Read More
                </p>
              ))}
          </div>
        </Card.Text>

        <Button
          className="mt-auto delete-btn"
          variant="danger"
          onClick={() => onDelete(id)}
        >
          Delete
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Cardex;
