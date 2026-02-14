import { useState } from "react";
import { PageWrapper, ContentCard, Grid } from "../components/LayoutStyles";
import { Card, Select, Button, Image, Text, Badge, Title } from "./AdminDashboardStyles";

function AdminDashboard() {
  const [filter, setFilter] = useState("pending");
  const [complaints, setComplaints] = useState(() => {
    const stored = JSON.parse(localStorage.getItem("complaints") || "[]");
    return stored;
  });
  const [assignments, setAssignments] = useState({});
  const userName = localStorage.getItem("userName") || "Admin";

  const filteredComplaints = filter === "pending" 
    ? complaints.filter(c => c.status === "submitted" || c.status === "progress")
    : complaints.filter(c => c.status === "completed" || c.status === "assigned");

  const handleAssign = (complaintId) => {
    const officer = assignments[complaintId];
    if (!officer) {
      alert("Please select an officer");
      return;
    }

    const allComplaints = JSON.parse(localStorage.getItem("complaints") || "[]");
    const updated = allComplaints.map(c => 
      c.id === complaintId ? { ...c, status: "assigned", assignedTo: officer } : c
    );
    localStorage.setItem("complaints", JSON.stringify(updated));
    setComplaints(updated);
    alert("Task assigned!");
  };

  const handleVerify = (complaintId) => {
    const allComplaints = JSON.parse(localStorage.getItem("complaints") || "[]");
    const updated = allComplaints.map(c => 
      c.id === complaintId ? { ...c, status: "completed" } : c
    );
    localStorage.setItem("complaints", JSON.stringify(updated));
    setComplaints(updated);
    alert("Work verified!");
  };

  return (
    <PageWrapper>
      <ContentCard>
        <div style={{ marginBottom: "24px" }}>
          <h3 style={{ color: "#0f4c81", margin: "0 0 4px 0", fontSize: "18px" }}>Hi, {userName}!</h3>
          <p style={{ color: "#666", margin: 0, fontSize: "14px" }}>Manage and assign complaints</p>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ color: "#0f4c81", margin: 0 }}>Admin Panel</h2>
          <div style={{ display: "flex", gap: "10px" }}>
            <Button onClick={() => setFilter("pending")} style={{ background: filter === "pending" ? "#0f4c81" : "#6b7280" }}>Pending</Button>
            <Button onClick={() => setFilter("history")} style={{ background: filter === "history" ? "#0f4c81" : "#6b7280" }}>History</Button>
          </div>
        </div>

        {filteredComplaints.length === 0 ? (
          <Text style={{ textAlign: "center", padding: "40px" }}>No complaints</Text>
        ) : (
          <Grid>
            {filteredComplaints.map(c => (
              <Card key={c.id}>
                {c.image && <Image src={c.image} alt="Issue" />}
                <Title>{c.issue}</Title>
                <Text>📍 {c.location}</Text>
                <Text>{c.description}</Text>
                <Text>👤 {c.submittedBy}</Text>
                <Badge status={c.status}>{c.status.toUpperCase()}</Badge>

                {c.status === "submitted" && (
                  <>
                    <Select 
                      onChange={(e) => setAssignments({...assignments, [c.id]: e.target.value})}
                      value={assignments[c.id] || ""}
                    >
                      <option value="">Select Officer</option>
                      <option value="Electrician">Electrician</option>
                      <option value="Plumber">Plumber</option>
                      <option value="Cleaner">Cleaner</option>
                      <option value="Carpenter">Carpenter</option>
                    </Select>
                    <Button onClick={() => handleAssign(c.id)}>Assign</Button>
                  </>
                )}

                {c.status === "progress" && c.completionImage && (
                  <>
                    <Text style={{ fontWeight: "600", marginTop: "10px" }}>After-fix:</Text>
                    <Image src={c.completionImage} alt="Fixed" />
                    <Text>{c.resolutionNotes}</Text>
                    <Button onClick={() => handleVerify(c.id)}>Verify & Complete</Button>
                  </>
                )}

                {c.status === "completed" && c.completionImage && (
                  <>
                    <Text style={{ fontWeight: "600", marginTop: "10px" }}>After-fix:</Text>
                    <Image src={c.completionImage} alt="Fixed" />
                    <Text>{c.resolutionNotes}</Text>
                  </>
                )}
              </Card>
            ))}
          </Grid>
        )}
      </ContentCard>
    </PageWrapper>
  );
}

export default AdminDashboard;
