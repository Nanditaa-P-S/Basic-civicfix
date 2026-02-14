import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageWrapper, ContentCard, Grid } from "../components/LayoutStyles";
import { Card, Title, Text, Status, Image, Button } from "./UserDashboardStyles";

function UserDashboard() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const userName = localStorage.getItem("userName") || "User";

  useEffect(() => {
    const loadComplaints = () => {
      const stored = JSON.parse(localStorage.getItem("complaints") || "[]");
      setComplaints(stored);
    };
    
    loadComplaints();
    window.addEventListener('storage', loadComplaints);
    
    return () => window.removeEventListener('storage', loadComplaints);
  }, []);

  return (
    <PageWrapper>
      <ContentCard>
        <div style={{ marginBottom: "24px" }}>
          <h3 style={{ color: "#0f4c81", margin: "0 0 4px 0", fontSize: "18px" }}>Hi, {userName}!</h3>
          <p style={{ color: "#666", margin: 0, fontSize: "14px" }}>Welcome to your dashboard</p>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ color: "#0f4c81", margin: 0 }}>My Complaints</h2>
          <Button onClick={() => navigate("/user")}>+ New Complaint</Button>
        </div>

        {complaints.length === 0 ? (
          <Text style={{ textAlign: "center", padding: "40px" }}>No complaints yet</Text>
        ) : (
          <Grid>
            {complaints.map((c) => (
              <Card key={c.id}>
                {c.image && <Image src={c.image} alt="Issue" />}
                <Title>{c.issue}</Title>
                <Text>📍 {c.location}</Text>
                <Text>👤 {c.submittedBy}</Text>
                <Text>📅 {c.date}</Text>
                <Status type={c.status}>{c.status.toUpperCase()}</Status>
              </Card>
            ))}
          </Grid>
        )}
      </ContentCard>
    </PageWrapper>
  );
}

export default UserDashboard;
