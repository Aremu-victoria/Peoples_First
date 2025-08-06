import React from 'react';

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <header className="text-white text-center py-5" style={{ backgroundColor: '#03346c' }}>
        <div className="container">
          <h1 className="display-5 fw-bold">About People First</h1>
          <p className="lead">Empowering communities through accessible, transparent, and impactful data.</p>
        </div>
      </header>

      {/* About Content */}
      <section className="py-5">
        <div className="container">
          {/* Mission */}
          <div className="row mb-5">
            <div className="col-md-6">
              <h3><i className="fas fa-bullseye text-primary me-2"></i>Our Mission</h3>
              <p>We aim to make government and civic data freely accessible and usable by all. Our platform promotes transparency, supports innovation, and empowers citizens and organizations to solve real-world problems using data. We connect people to opportunities, jobs, and resources for a better future.</p>
              <ul>
                <li>Open data for everyone</li>
                <li>Connecting MDAs and citizens</li>
                <li>Promoting digital skills and innovation</li>
                <li>Supporting community-driven projects</li>
              </ul>
            </div>
            <div className="col-md-6">
              <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80" alt="Mission" className="img-fluid rounded shadow" />
            </div>
          </div>

          {/* Vision */}
          <div className="row mb-5 align-items-center">
            <div className="col-md-6 order-md-2">
              <h3><i className="fas fa-eye text-success me-2"></i>Our Vision</h3>
              <p>To build a future where data is a cornerstone of informed decision-making, open governance, and social innovation—led by the people, for the people. We envision a world where everyone can use data to create positive change.</p>
            </div>
            <div className="col-md-6 order-md-1">
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Vision" className="img-fluid rounded shadow" />
            </div>
          </div>

          {/* Core Values */}
          <div className="row mb-5">
            <div className="col-md-12">
              <h3 className="text-center mb-4"><i className="fas fa-heart text-danger me-2"></i>Our Core Values</h3>
              <div className="row g-4 justify-content-center">
                <div className="col-md-3">
                  <div className="card h-100 border-0 shadow-sm text-center p-3">
                    <i className="fas fa-users fa-2x text-primary mb-2"></i>
                    <h6 className="fw-bold">Inclusivity</h6>
                    <p className="text-muted small">We believe everyone should have access to data and opportunities.</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card h-100 border-0 shadow-sm text-center p-3">
                    <i className="fas fa-lightbulb fa-2x text-warning mb-2"></i>
                    <h6 className="fw-bold">Innovation</h6>
                    <p className="text-muted small">We foster creativity and new ideas to solve real-world problems.</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card h-100 border-0 shadow-sm text-center p-3">
                    <i className="fas fa-handshake fa-2x text-success mb-2"></i>
                    <h6 className="fw-bold">Collaboration</h6>
                    <p className="text-muted small">We work together with communities, MDAs, and partners for impact.</p>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card h-100 border-0 shadow-sm text-center p-3">
                    <i className="fas fa-balance-scale fa-2x text-info mb-2"></i>
                    <h6 className="fw-bold">Transparency</h6>
                    <p className="text-muted small">We are committed to open data and honest communication.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Platform Features */}
          <div className="row mb-5">
            <div className="col-md-12">
              <h3 className="text-center mb-4"><i className="fas fa-cogs text-primary me-2"></i>What Makes PeopleFirst Unique?</h3>
              <ul className="list-group list-group-flush mx-auto" style={{ maxWidth: 700 }}>
                <li className="list-group-item">✔️ Easy access to government and civic datasets</li>
                <li className="list-group-item">✔️ AI-powered assistant for instant help and insights</li>
                <li className="list-group-item">✔️ Opportunity board for jobs, grants, and more</li>
                <li className="list-group-item">✔️ Secure registration and member management</li>
                <li className="list-group-item">✔️ Data visualizations and analytics tools</li>
                <li className="list-group-item">✔️ Community-driven projects and events</li>
              </ul>
            </div>
          </div>

          {/* Impact/Stats */}
          <div className="row mb-5 text-center">
            <div className="col-md-3">
              <h2 className="fw-bold text-primary">45,000+</h2>
              <p className="text-muted">Active Users</p>
            </div>
            <div className="col-md-3">
              <h2 className="fw-bold text-success">2,800+</h2>
              <p className="text-muted">Datasets Shared</p>
            </div>
            <div className="col-md-3">
              <h2 className="fw-bold text-warning">150+</h2>
              <p className="text-muted">APIs Available</p>
            </div>
            <div className="col-md-3">
              <h2 className="fw-bold text-info">90+</h2>
              <p className="text-muted">Community Projects</p>
            </div>
          </div>

          {/* Team */}
          <div className="text-center mb-4">
            <h3><i className="fas fa-users text-warning me-2"></i>Meet the Team</h3>
            <p className="mb-4">We are a diverse group of data scientists, civic tech enthusiasts, and public policy advocates.</p>
          </div>

          <div className="row g-4 justify-content-center">
            <div className="col-md-3 text-center">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" className="rounded-circle mb-3" alt="Team Member" />
              <h5>Alex Kumar</h5>
              <p className="text-muted">Project Lead</p>
            </div>
            <div className="col-md-3 text-center">
              <img src="https://randomuser.me/api/portraits/women/44.jpg" className="rounded-circle mb-3" alt="Team Member" />
              <h5>Meena Patel</h5>
              <p className="text-muted">Data Analyst</p>
            </div>
            <div className="col-md-3 text-center">
              <img src="https://randomuser.me/api/portraits/men/65.jpg" className="rounded-circle mb-3" alt="Team Member" />
              <h5>Ravi Desai</h5>
              <p className="text-muted">Community Coordinator</p>
            </div>
            <div className="col-md-3 text-center">
              <img src="https://randomuser.me/api/portraits/women/68.jpg" className="rounded-circle mb-3" alt="Team Member" />
              <h5>Fatima Bello</h5>
              <p className="text-muted">Policy Advisor</p>
            </div>
          </div>

          {/* Testimonials */}
          <div className="row mt-5">
            <div className="col-md-12">
              <h3 className="text-center mb-4"><i className="fas fa-comment-dots text-primary me-2"></i>What Our Users Say</h3>
              <div className="row g-4 justify-content-center">
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-3 h-100">
                    <p className="mb-2">“PeopleFirst made it easy for our agency to share data and connect with the public. The platform is intuitive and powerful.”</p>
                    <div className="d-flex align-items-center">
                      <img src="https://randomuser.me/api/portraits/men/12.jpg" alt="User" className="rounded-circle me-2" width="40" />
                      <span className="fw-bold">Samuel O.</span>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-3 h-100">
                    <p className="mb-2">“The AI assistant is a game changer for finding opportunities and getting instant answers.”</p>
                    <div className="d-flex align-items-center">
                      <img src="https://randomuser.me/api/portraits/women/22.jpg" alt="User" className="rounded-circle me-2" width="40" />
                      <span className="fw-bold">Ngozi E.</span>
                    </div>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card border-0 shadow-sm p-3 h-100">
                    <p className="mb-2">“I love the community projects and the transparency PeopleFirst brings to public data.”</p>
                    <div className="d-flex align-items-center">
                      <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="User" className="rounded-circle me-2" width="40" />
                      <span className="fw-bold">David A.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
