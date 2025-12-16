import React from "react";
import { Card, Row, Col, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const sections = [
    
    {
      title: "Inbound",
      desc: "Gate-in, shipments, invoices, receiving products",
      link: "/inbound"
    },
    {
      title: "Inventory",
      desc: "Vehicle, driver, SKU, stock quantity, locations",
      link: "/inventory"
    },
    {
      title: "Outbound",
      desc: "Pick orders, dispatch goods, delivery handling",
      link: "/outbound"
    },
  ];

  return (
    <Container className="mt-5">
      <div className="hero-bg">
        <h2 className="hero-title text-center mb-2">📦 Warehouse Management System</h2>
        <p className="hero-sub text-center">Manage inbound, inventory, and outbound operations with ease</p>
      </div>

      <Row xs={1} sm={2} md={3} className="g-4">
        {sections.map((sec, index) => (
          <Col key={index}>
            <Card
              className="shadow-sm p-3 dashboard-card card-accent"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(sec.link)}
            >
              <Card.Body>
                <Card.Title className="fw-bold text-xl">{sec.title}</Card.Title>
                <Card.Text className="text-gray-600">{sec.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
