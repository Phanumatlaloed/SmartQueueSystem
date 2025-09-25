import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Form, Badge } from "react-bootstrap";

function App() {
  const [queues, setQueues] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8081/queue";

  // โหลดคิวทั้งหมด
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

  // เพิ่มคิว
  const addQueue = async () => {
    if (!name) return alert("กรุณากรอกชื่อลูกค้า");
    try {
      const res = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerName: name, phoneNumber: phone }),
      });
      if (res.ok) {
        setName("");
        setPhone("");
        loadQueues();
      }
    } catch (err) {
      console.error("Error adding queue:", err);
    }
  };

  // อัปเดตสถานะ
  const updateQueue = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/update/${id}?status=${status}`, {
        method: "PUT",
      });
      if (res.ok) loadQueues();
    } catch (err) {
      console.error("Error updating queue:", err);
    }
  };

  // ลบคิว
  const deleteQueue = async (id) => {
    if (!window.confirm("คุณแน่ใจว่าต้องการยกเลิกคิวนี้?")) return;
    try {
      const res = await fetch(`${API_URL}/delete/${id}`, { method: "DELETE" });
      if (res.ok) loadQueues();
    } catch (err) {
      console.error("Error deleting queue:", err);
    }
  };

  // Badge สี
  const getStatusVariant = (status) => {
    switch (status) {
      case "WAITING":
        return "warning";
      case "SERVING":
        return "info";
      case "DONE":
        return "success";
      case "CANCELED":
        return "secondary";
      default:
        return "dark";
    }
  };

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">🎯 Smart Queue System (Admin)</h1>

      {/* ฟอร์มเพิ่มคิว */}
      <Card className="mb-5 shadow">
        <Card.Body>
          <Card.Title>➕ เพิ่มคิวใหม่</Card.Title>
          <Form>
            <Row className="g-3 align-items-center">
              <Col md={5}>
                <Form.Control
                  type="text"
                  placeholder="ชื่อลูกค้า"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Col>
              <Col md={5}>
                <Form.Control
                  type="text"
                  placeholder="เบอร์โทร (ไม่บังคับ)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </Col>
              <Col md={2}>
                <Button variant="success" className="w-100" onClick={addQueue}>
                  เพิ่มคิว
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {/* รายการคิว */}
      <Card className="shadow">
        <Card.Body>
          <Card.Title>📋 รายการคิว</Card.Title>
          {queues.length === 0 && <p className="text-muted">ยังไม่มีคิว</p>}
          {queues.map((q) => (
            <Card className="mb-3" key={q.id}>
              <Card.Body>
                <Row className="align-items-center">
                  <Col md={8}>
                    <h5>
                      {q.customerName}{" "}
                      <Badge bg={getStatusVariant(q.status)}>{q.status}</Badge>
                    </h5>
                    <p className="mb-1">🆔 {q.queueNumber}</p>
                    <p className="mb-1">📱 {q.phoneNumber || "-"}</p>
                    <p className="mb-0">📅 {q.createdAt}</p>
                  </Col>
                  <Col md={4} className="d-flex flex-wrap gap-2 justify-content-end">
                    <Button
                      variant="warning"
                      onClick={() => updateQueue(q.id, "SERVING")}
                    >
                      🔔 เรียก
                    </Button>
                    <Button
                      variant="success"
                      onClick={() => updateQueue(q.id, "DONE")}
                    >
                      ✅ เสร็จ
                    </Button>
                    <Button
                      variant="danger"
                      onClick={() => deleteQueue(q.id)}
                    >
                      ❌ ยกเลิก
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default App;
