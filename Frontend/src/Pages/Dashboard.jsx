import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const opportunities = [
  { title: 'Grant Funding', description: 'Apply for government and private grants.', deadline: '2025-09-30' },
  { title: 'Hackathons', description: 'Participate in data-driven hackathons.', deadline: '2025-10-15' },
  { title: 'Job Openings', description: 'Explore career opportunities in data science.', deadline: '2025-12-01' },
  { title: 'Internships', description: 'Gain experience with top organizations.', deadline: '2025-11-20' }
];

const Dashboard = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e3f0ff 0%, #f9f9f9 100%)' }}>

      <div style={{ minHeight: 'calc(100vh - 56px)' }}>
        {/* Main Content */}
        <main className="p-4">
          <h2 className="mb-4 text-primary fw-bold">Welcome to PeopleFirst Dashboard</h2>
          {/* Dashboard Summary Widgets */}
          <div className="row g-4 mb-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-lg text-center">
                <div className="card-body">
                  <h5 className="card-title mb-2">Total Opportunities</h5>
                  <p className="display-4 fw-bold text-primary">{opportunities.length}</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-lg text-center">
                <div className="card-body">
                  <h5 className="card-title mb-2">Total Members</h5>
                  <p className="display-4 fw-bold text-primary">120</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-lg text-center">
                <div className="card-body">
                  <h5 className="card-title mb-2">Recent Activities</h5>
                  <p className="display-6 text-success">10 this week</p>
                </div>
              </div>
            </div>
          </div>

          {/* Members Table & Chart Section */}
          <div className="row g-4 mt-4">
            <div className="col-lg-7">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body">
                  <h5 className="card-title mb-3">Members List</h5>
                  <div className="table-responsive">
                    <table className="table table-striped align-middle">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Sector</th>
                          <th>Joined</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>John Doe</td>
                          <td>john@example.com</td>
                          <td>Health</td>
                          <td>2025-08-01</td>
                        </tr>
                        <tr>
                          <td>Jane Smith</td>
                          <td>jane@example.com</td>
                          <td>Education</td>
                          <td>2025-08-02</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="card border-0 shadow-lg h-100">
                <div className="card-body d-flex flex-column justify-content-center">
                  <h5 className="card-title mb-3">Members by Sector</h5>
                  <Bar
                    data={{
                      labels: ['Health', 'Education', 'Finance', 'Agriculture'],
                      datasets: [
                        {
                          label: 'Members',
                          data: [10, 8, 5, 3],
                          backgroundColor: '#2563eb'
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      plugins: {
                        legend: { display: false }
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Recent Opportunities as Cards */}
          <section className="mt-5">
            <h5 className="mb-4 text-primary">Recent Opportunities</h5>
            <div className="row g-4 mb-4">
              {opportunities.slice(0, 4).map((item, idx) => (
                <div className="col-md-6 col-lg-3" key={idx}>
                  <div className="card h-100 border-0 shadow-lg">
                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <h5 className="card-title fw-semibold">{item.title}</h5>
                        <p className="card-text">{item.description}</p>
                      </div>
                      <div className="mt-3">
                        <span className="badge bg-primary mb-2">Deadline: {item.deadline}</span>
                        <a href="#" className="btn btn-outline-primary d-block mt-2">Learn More</a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          {/* Members Table
          <div className="card border-0 shadow-lg mt-4">
            <div className="card-body">
              <h5 className="card-title mb-3">Members List</h5>
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Sector</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>John Doe</td>
                      <td>john@example.com</td>
                      <td>Health</td>
                      <td>2025-08-01</td>
                    </tr>
                    <tr>
                      <td>Jane Smith</td>
                      <td>jane@example.com</td>
                      <td>Education</td>
                      <td>2025-08-02</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {/* Members by Sector Chart */}
          {/* <div className="card border-0 shadow-lg mt-4">
            <div className="card-body">
              <h5 className="card-title mb-3">Members by Sector</h5>
              <Bar
                data={{
                  labels: ['Health', 'Education', 'Finance', 'Agriculture'],
                  datasets: [
                    {
                      label: 'Members',
                      data: [10, 8, 5, 3],
                      backgroundColor: '#2563eb'
                    }
                  ]
                }}
                options={{
                  responsive: true,
                  plugins: {
                    legend: { display: false }
                  }
                }}
              />
            </div>
          </div> */}
          {/* AI Assistant Activities Section */}
          <div className="card border-0 shadow-lg mt-4">
            <div className="card-body">
              <h5 className="card-title mb-3 text-primary">AI Assistant Activities</h5>
              <ul className="list-group">
                <li className="list-group-item">Suggested 2 new opportunities for you</li>
                <li className="list-group-item">Answered 5 user questions this week</li>
                <li className="list-group-item">Provided insights on member engagement</li>
                <li className="list-group-item">Helped 3 users register successfully</li>
              </ul>
              <div className="mt-3 text-end">
                <a href="/ai-assistant" className="btn btn-outline-primary">Go to AI Assistant</a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

