export default function Placeholder({ title }: { title: string }) {
  return (
    <>
      <div className="toolbar">
        <div className="layout-pick"><span>{title}</span></div>
      </div>
      <div className="content">
        <div style={{ padding: 40, color: '#8b9095' }}>
          <h2 style={{ fontWeight: 400, color: '#5a6267' }}>{title}</h2>
          <p>This section of the Reapit clone is not built yet. Organiser and Diary are the first slice.</p>
        </div>
      </div>
    </>
  )
}
