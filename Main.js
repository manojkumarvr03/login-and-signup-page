
export default function Main() {
  return (
    <div className="container py-5">
        <nav className="d-flex justify-content-between align-item-center mb-4">
            <h3 className="m=0">Facebook</h3>
            <button className="btn btn-outline-danger">Logout</button>
        </nav>
        <div className="text-center">
            <h2>Wellcome User</h2>
            <p className="text-muted">You are logged in. The page is protected by your JWT</p>

        </div>
    </div>

  )
}