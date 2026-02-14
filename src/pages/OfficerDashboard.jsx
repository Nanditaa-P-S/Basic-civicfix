import { useState } from "react";
import { PageWrapper, ContentCard, Grid } from "../components/LayoutStyles";
import { Card, Button, Image, Text, Badge, Input, Title } from "./OfficerDashboardStyles";

function OfficerDashboard() {
  const [filter, setFilter] = useState("active");
  const [tasks, setTasks] = useState(() => {
    const stored = JSON.parse(localStorage.getItem("complaints") || "[]");
    return stored;
  });
  const [completionImages, setCompletionImages] = useState({});
  const [resolutionNotes, setResolutionNotes] = useState({});
  const userName = localStorage.getItem("userName") || "Officer";

  const filteredTasks = filter === "active"
    ? tasks.filter(c => c.status === "assigned" || c.status === "progress")
    : tasks.filter(c => c.status === "completed");

  const handleStartWork = (taskId) => {
    const allComplaints = JSON.parse(localStorage.getItem("complaints") || "[]");
    const updated = allComplaints.map(c => 
      c.id === taskId ? { ...c, status: "progress" } : c
    );
    localStorage.setItem("complaints", JSON.stringify(updated));
    setTasks(updated);
  };

  const handleImageUpload = (taskId, e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCompletionImages(prev => ({ ...prev, [taskId]: URL.createObjectURL(file) }));
  };

  const handleComplete = (taskId) => {
    if (!completionImages[taskId] || !resolutionNotes[taskId]) {
      alert("Please upload image and add notes");
      return;
    }

    const allComplaints = JSON.parse(localStorage.getItem("complaints") || "[]");
    const updated = allComplaints.map(c => 
      c.id === taskId ? { ...c, completionImage: completionImages[taskId], resolutionNotes: resolutionNotes[taskId] } : c
    );
    localStorage.setItem("complaints", JSON.stringify(updated));
    setTasks(updated);
    alert("Work completed!");
  };

  return (
    <PageWrapper>
      <ContentCard>
        <div style={{ marginBottom: "24px" }}>
          <h3 style={{ color: "#0f4c81", margin: "0 0 4px 0", fontSize: "18px" }}>Hi, {userName}!</h3>
          <p style={{ color: "#666", margin: 0, fontSize: "14px" }}>Your assigned tasks</p>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <h2 style={{ color: "#0f4c81", margin: 0 }}>My Tasks</h2>
          <div style={{ display: "flex", gap: "10px" }}>
            <Button onClick={() => setFilter("active")} style={{ background: filter === "active" ? "#0f4c81" : "#6b7280" }}>Active</Button>
            <Button onClick={() => setFilter("completed")} style={{ background: filter === "completed" ? "#0f4c81" : "#6b7280" }}>Completed</Button>
          </div>
        </div>

        {filteredTasks.length === 0 ? (
          <Text style={{ textAlign: "center", padding: "40px" }}>No tasks</Text>
        ) : (
          <Grid>
            {filteredTasks.map(t => (
              <Card key={t.id}>
                {t.image && <Image src={t.image} alt="Issue" />}
                <Title>{t.issue}</Title>
                <Text>📍 {t.location}</Text>
                <Text>{t.description}</Text>
                <Text>👷 {t.assignedTo}</Text>
                <Badge status={t.status}>{t.status.toUpperCase()}</Badge>

                {t.status === "assigned" && (
                  <Button onClick={() => handleStartWork(t.id)}>Start Working</Button>
                )}

                {t.status === "progress" && (
                  <>
                    <Text style={{ fontWeight: "600", marginTop: "10px" }}>Upload completion photo:</Text>
                    <Input type="file" accept="image/*" onChange={(e) => handleImageUpload(t.id, e)} />
                    {completionImages[t.id] && <Image src={completionImages[t.id]} alt="Fixed" />}
                    <Input 
                      type="text"
                      placeholder="Resolution notes..."
                      value={resolutionNotes[t.id] || ""}
                      onChange={(e) => setResolutionNotes(prev => ({...prev, [t.id]: e.target.value}))}
                    />
                    <Button onClick={() => handleComplete(t.id)}>Mark Completed</Button>
                  </>
                )}

                {t.status === "completed" && t.completionImage && (
                  <>
                    <Text style={{ fontWeight: "600", marginTop: "10px" }}>After-fix:</Text>
                    <Image src={t.completionImage} alt="Fixed" />
                    <Text>{t.resolutionNotes}</Text>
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

export default OfficerDashboard;
