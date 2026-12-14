export default function DashboardPage({ userIdentifier}) {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Welcome{userIdentifier ? `, ${userIdentifier}` : ""}!</h1>
      <p>Aap successfully login ho chuke hain.</p>
      
      
    </div>
  );
}
