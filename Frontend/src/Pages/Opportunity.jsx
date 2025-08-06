import React, { useState } from 'react';

const initialOpportunities = [
  { title: 'Grant Funding', description: 'Apply for government and private grants to support your projects and research.', deadline: '2025-09-30' },
  { title: 'Hackathons', description: 'Participate in data-driven hackathons and competitions to win prizes and recognition.', deadline: '2025-10-15' },
  { title: 'Job Openings', description: 'Explore career opportunities in data science, analytics, and technology sectors.', deadline: '2025-12-01' },
  { title: 'Internships', description: 'Gain hands-on experience with top organizations in your field.', deadline: '2025-11-20' },
  { title: 'Scholarships', description: 'Apply for scholarships to support your academic journey.', deadline: '2025-09-15' },
  { title: 'Workshops', description: 'Join skill-building workshops and training sessions.', deadline: '2025-10-05' },
  { title: 'Research Grants', description: 'Funding for innovative research projects in various sectors.', deadline: '2025-10-30' },
  { title: 'Startup Incubation', description: 'Access resources and mentorship for your startup.', deadline: '2025-12-10' },
  { title: 'Community Projects', description: 'Participate in projects that impact your local community.', deadline: '2025-11-01' }
];

const Opportunity = () => {
  const [opportunities, setOpportunities] = useState(initialOpportunities);
  const [form, setForm] = useState({ title: '', description: '', deadline: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.deadline) return;
    setOpportunities([{ ...form }, ...opportunities]);
    setForm({ title: '', description: '', deadline: '' });
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4" style={{ color: '#03346c' }}>Opportunities</h2>

      {/* Upload Form for MDAs */}
      <div className="card shadow-sm mb-5" style={{ maxWidth: 600, margin: '0 auto' }}>
        <div className="card-body">
          <h5 className="mb-3 text-primary">Upload New Opportunity (MDA Only)</h5>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                name="title"
                placeholder="Opportunity Title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="mb-3">
              <textarea
                className="form-control"
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                required
              />
            </div>
            <div className="mb-3">
              <input
                type="date"
                className="form-control"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                required
              />
            </div>
            <button className="btn btn-primary" style={{ backgroundColor: '#03346c' }} type="submit">Upload Opportunity</button>
          </form>
        </div>
      </div>

      {/* All Opportunities as Cards */}
      <h5 className="mb-3 text-primary">Browse All Opportunities</h5>
      <div className="row g-4">
        {opportunities.map((opp, idx) => (
          <div className="col-md-6 col-lg-4" key={idx}>
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 className="card-title fw-semibold">{opp.title}</h5>
                  <p className="card-text">{opp.description}</p>
                </div>
                <div className="mt-3">
                  <span className="badge bg-primary mb-2">Deadline: {opp.deadline}</span>
                  <a href="#" className="btn btn-primary d-block mt-2" style={{ backgroundColor: '#03346c' }}>Learn More</a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Opportunity;
