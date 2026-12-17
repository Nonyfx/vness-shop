export default function AdminPage() {
  return (
    <div style={{ padding: 24 }}>
      <h1>VNESS Admin</h1>
      <p>Simple admin area. In this free version you edit products and the notice by changing the JSON files and redeploying.</p>
      <ul>
        <li>Products: data/products.json</li>
        <li>Notice board text: data/settings.json</li>
      </ul>
      <p style={{ marginTop: 16 }}>Later we can add a free database if you want real-time editing without redeploy.</p>
    </div>
  )
}
