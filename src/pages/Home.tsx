function Home() {
  const bio: JSX.Element = (
    <>
      Hi, I'm <strong>Ahmer Alam</strong>. I'm currently a <strong>Machine Learning Engineer</strong> at <strong>Integrum ESG</strong> and a recent <strong>Computer Science</strong> graduate from{" "}
      <strong>King's College London</strong>. I get plenty of GPU access in my role, which lets me experiment with Transformer architectures and XGBoost for Natural Language Processing tasks such as sentiment analysis and text classification. Read more about my work below!
    </>
  );
  return (
    <div id='Home'>
      <div
        style={{
          backgroundImage: "url(./extras/home_image.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={{ paddingTop: "20vh", textAlign: "center", color: "white" }}>
          <h1 style={{ marginBottom: 0, color: "#f0f0f0" }}>Ahmer Alam</h1>
          <h3 style={{ color: "#f0f0f0" }}>Machine Learning Engineer</h3>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          padding: "15px",
          margin: "auto",
          marginTop: "100px",
          marginBottom: "100px",
          maxWidth: "800px",
          flexWrap: "wrap",
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.25)",
        }}
      >
        <img
          src='./extras/profile_picture.jpeg'
          alt='Twitter'
          style={{ width: "100%", maxWidth: "200px", height: "auto", borderRadius: 100 }}
        />
        <div style={{ flex: 1, minWidth: "200px", padding: "10px" }}>
          <h2 style={{ textDecoration: "underline", marginBottom: 5, marginTop: 0 }}>About Me</h2>
          <p style={{ marginTop: 0, fontSize: "larger", lineHeight: "1.6" }}>{bio}</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
