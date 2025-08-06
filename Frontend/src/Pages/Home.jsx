import React from 'react';

const Home = () => {
  return (
    <>
      {/* Navbar with Logo */}
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#03346c' }}>
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            {/* <span className="align-middle fw-bold text-light">PeopleFirst</span> */}
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-white p-5 p-lg-7" style={{ backgroundColor: '#03346c' }}>
        <div className="container">
          <h1 className="display-4 fw-bold">Empowering Communities<br />Through Open Data</h1>
          <p className="lead mt-4 mb-4 fs-3">
            People First is a comprehensive platform providing access to public datasets, APIs, <br /> and tools to drive transparency, innovation, and citizen engagement.
          </p>
          <a href="/login" className="btn btn-light btn-lg me-2">Explore Data</a>
          <a href="#" className="btn btn-outline-light btn-lg">Learn More</a>
        </div>
      </section>
      <section className="text-center py-5">
        <div className="container">
          <a href="/ai-assistant" className="btn btn-primary btn-lg mt-3" style={{ background: '#2563eb', border: 'none' }}>
            Try the AI Assistant
          </a>
        </div>
      </section>

      {/* Search + Stats Section */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4" style={{ color: '#03346c' }}>Find What You Need</h2>
          <div className="input-group mb-5 mx-auto" style={{ maxWidth: 600 }}>
            <input type="search" className="form-control form-control-lg" placeholder="Search datasets, APIs, applications..." />
            <button className="btn btn-light" style={{ backgroundColor: '#0457b7' }}>
              <i className="fas fa-search"></i>
            </button>
          </div>
          <div className="row justify-content-center text-center">
            <div className="col-6 col-md-3 mb-4">
              <h3 className="display-6 fw-bold">2,847</h3>
              <p className="text-muted">Datasets</p>
            </div>
            <div className="col-6 col-md-3 mb-4">
              <h3 className="display-6 fw-bold">156</h3>
              <p className="text-muted">APIs</p>
            </div>
            <div className="col-6 col-md-3 mb-4">
              <h3 className="display-6 fw-bold">89</h3>
              <p className="text-muted">Applications</p>
            </div>
            <div className="col-6 col-md-3 mb-4">
              <h3 className="display-6 fw-bold">45,231</h3>
              <p className="text-muted">Active Users</p>
            </div>
          </div>
        </div>
        <a
          href="/ai-assistant"
          className="btn btn-primary rounded-circle position-fixed d-flex align-items-center justify-content-center"
          style={{ bottom: 24, right: 24, width: 60, height: 60, zIndex: 9999, background: '#2563eb', fontSize: 28, boxShadow: '0 4px 16px #2563eb55' }}
          title="Open AI Assistant"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-robot"></i>
        </a>
      </section>

      {/* Featured Resources Section */}
      <section className="bg-light py-5" style={{ color: '#03346c' }}>
        <div className="container text-center">
          <h2 className="fw-bold  mb-5">Featured Resources</h2>
          <div className="row g-4 justify-content-center">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-start">
                  <div className="text-white rounded p-3 mb-3 d-inline-block" style={{ backgroundColor: '#03346c' }}>
                    <i className="fas fa-database fa-lg"></i>
                  </div>
                  <h5 className="card-title fw-semibold">Open Datasets</h5>
                  <p className="card-text">Access thousands of government and public datasets across various sectors including health, education, and infrastructure.</p>
                  <a href="#" className="fw-bold text-decoration-none" style={{ color: '#03346c' }}>Browse Datasets →</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-start">
                  <div className="text-white rounded p-3 mb-3 d-inline-block" style={{ backgroundColor: '#03346c' }}>
                    <i className="fas fa-code fa-lg"></i>
                  </div>
                  <h5 className="card-title  fw-semibold">Developer APIs</h5>
                  <p className="card-text">Integrate real-time data into your applications using our comprehensive API collection with detailed documentation.</p>
                  <a href="#" className="fw-bold text-decoration-none" style={{ color: '#03346c' }}>Explore APIs →</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body text-start">
                  <div className="text-white rounded p-3 mb-3 d-inline-block" style={{ backgroundColor: '#03346c' }}>
                    <i className="fas fa-chart-bar fa-lg"></i>
                  </div>
                  <h5 className="card-title fw-semibold">Data Visualizations</h5>
                  <p className="card-text">Interactive charts, maps, and dashboards that make complex data easy to understand and analyze.</p>
                  <a href="#" className="fw-bold text-decoration-none" style={{ color: '#03346c' }}>View Visualizations →</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Categories Section */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4" style={{ color: '#03346c' }}>Data Categories</h2>
          <div className="row g-4 justify-content-center">
            <div className="col-6 col-md-3">
              <div className="card p-4">
                <i className="fas fa-heartbeat fa-2x text- mb-2"></i>
                <h5 className="mt-2 fw-semibold">Health</h5>
                <p className="text-muted mb-0">342 datasets</p>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="card p-4">
                <i className="fas fa-graduation-cap fa-2x mb-2"></i>
                <h5 className="mt-2 fw-semibold">Education</h5>
                <p className="text-muted mb-0">289 datasets</p>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="card p-4">
                <i className="fas fa-car fa-2x  mb-2"></i>
                <h5 className="mt-2 fw-semibold">Transport</h5>
                <p className="text-muted mb-0">156 datasets</p>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="card p-4">
                <i className="fas fa-leaf fa-2x mb-2"></i>
                <h5 className="mt-2 fw-semibold">Environment</h5>
                <p className="text-muted mb-0">198 datasets</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Section */}
      {/* <section className="py-5 bg-light">
        <div className="container">
          <h2 className="fw-bold mb-4" style={{ color: '#03346c' }}>AI Assistant</h2>
          <div className="card shadow-sm mx-auto" style={{ maxWidth: 500 }}>
            <div className="card-body" style={{ minHeight: 250 }}>
              <div style={{ maxHeight: 200, overflowY: 'auto' }}>
                <div className="mb-2 text-primary" style={{ textAlign: 'left' }}>
                  <span className="fw-bold">AI: </span>Hello! I am your PeopleFirst AI Assistant. How can I help you today?
                </div>
              </div>
              <form className="d-flex mt-3" onSubmit={e => e.preventDefault()}>
                <input
                  className="form-control me-2"
                  type="text"
                  placeholder="Ask me anything..."
                  disabled
                />
                <button className="btn btn-primary" style={{ backgroundColor: '#03346c' }} type="submit" disabled>Send</button>
              </form>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA / Final Section */}
      <section className="text-white text-center py-5" style={{ backgroundColor: '#03346c' }}>
        <div className="container">
          <h2 className="fw-bold">Ready to Get Started?</h2>
          <p className="lead mt-3 mb-4">Join thousands of developers, researchers, and citizens using People First to create meaningful impact through data.</p>
          <a href="/register" className="btn btn-light btn-lg me-3">Create Account</a>
          <a href="#" className="btn btn-outline-light btn-lg">View Documentation</a>
        </div>
      </section>
    </>
  );
};

export default Home;
