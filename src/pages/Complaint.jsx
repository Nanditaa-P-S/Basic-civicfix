import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageWrapper, ContentCard } from "../components/LayoutStyles";
import { Title, Input, TextArea, Button, Preview, Checkbox, Label } from "./ComplaintStyles";

function Complaint() {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [image, setImage] = useState(null);

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleSubmit() {
    if (!image || !location || !description) {
      alert("Please fill all fields");
      return;
    }

    const userName = localStorage.getItem("userName") || "User";
    const complaint = {
      id: Date.now(),
      issue: description.split(" ").slice(0, 3).join(" ") + "...",
      location,
      description,
      image: preview,
      status: "submitted",
      isAnonymous,
      submittedBy: isAnonymous ? "Anonymous" : userName,
      date: new Date().toLocaleDateString()
    };

    const existing = JSON.parse(localStorage.getItem("complaints") || "[]");
    localStorage.setItem("complaints", JSON.stringify([...existing, complaint]));

    alert("Complaint submitted!");
    navigate("/dashboard");
  }

  return (
    <PageWrapper>
      <ContentCard>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <Title style={{ margin: 0 }}>Raise a Complaint</Title>
          <Button onClick={() => navigate("/dashboard")} style={{ width: "auto", padding: "10px 20px" }}>View My Complaints</Button>
        </div>

        <Input type="file" accept="image/*" onChange={handleImage} />
        {preview && <Preview src={preview} />}

        <Input 
          placeholder="Enter location" 
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <TextArea 
          rows="4" 
          placeholder="Describe issue..." 
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <Label>
          <Checkbox 
            type="checkbox" 
            checked={isAnonymous}
            onChange={(e) => setIsAnonymous(e.target.checked)}
          />
          Submit anonymously
        </Label>

        <Button onClick={handleSubmit}>Submit Complaint</Button>
      </ContentCard>
    </PageWrapper>
  );
}

export default Complaint;
