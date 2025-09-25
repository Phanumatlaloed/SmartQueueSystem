import React, { useState, useEffect } from "react";
import { Container, Card, Row, Col, Badge, ListGroup } from "react-bootstrap";

function DisplayBoard() {
  const [queues, setQueues] = useState([]);

  // Backend API
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8081/queue";

  // โหลดข้อมูลทุก 3 วิ
  const loadQueues = async () => {
    try {
      const res = await fetch(`${API_URL}/all`);
      if (res.ok) {
        const data = await res.json();
        setQueues(data);
      }
    } catch (err) {
      console.error("Error loading queues:", err);
    }
  };

  useEffect(() => {
    loadQueues();
    const interval = setInterval(loadQueues, 3000);
    return () => clearInterval(interval);
  }, []);

  // หาคิวที่กำลังให้บริการ + คิวถัดไป
  const servingQueue = queues.find((q) => q.status?.toUpperCase() === "SERVING");
  const waitingQueues = queues.filter((q) => q.status?.toUpperCase() === "WAITING");

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5 display-5 fw-bold text-primary">
        📺 Smart Queue Display Board
      </h1>

      {/* คิวที่กำลังให้บริการ */}
      <Card className="text-center mb-5 shadow-lg border-0">
        <Card.Body>
          <Card.Title className="mb-3 fs-3">🎤 กำลังเรียกคิว</Card.Title>
          {servingQueue ? (
            <>
              <h1 className="display-1 fw-bold text-success">
                {servingQueue.queueNumber}
              </h1>
              <p className="fs-4 text-dark">{servingQueue.customerName}</p>
              <Badge bg="success" pill className="px-3 py-2 fs-6">
                กำลังให้บริการ
              </Badge>
            </>
          ) : (
            <p className="text-muted fs-5">ยังไม่มีคิวที่กำลังเรียก</p>
          )}
        </Card.Body>
      </Card>

      {/* คิวถัดไป */}
      <Row>
        <Col>
          <Card className="shadow border-0">
            <Card.Body>
              <Card.Title className="fs-4 mb-3">⏳ คิวถัดไป</Card.Title>
              {waitingQueues.length > 0 ? (
                <ListGroup variant="flush">
                  {waitingQueues.slice(0, 5).map((q) => (
                    <ListGroup.Item
                      key={q.id}
                      className="d-flex justify-content-between align-items-center"
                    >
                      <span className="fw-semibold">
                        {q.queueNumber} - {q.customerName}
                      </span>
                      <Badge bg="warning" text="dark">
                        รอเรียก
                      </Badge>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              ) : (
                <p className="text-muted">ไม่มีคิวที่รอ</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default DisplayBoard;
