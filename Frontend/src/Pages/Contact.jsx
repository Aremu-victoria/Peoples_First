import React from 'react';

const Contact = () => {
  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4" style={{ color: '#03346c' }}>Contact Us</h2>
      <div className="row g-4">
        <div className="col-md-6">
          <div className="mb-4">
            <h5>Contact Information</h5>
            <p className="mb-1"><strong>Email:</strong> support@peoplefirst.com</p>
            <p className="mb-1"><strong>Phone:</strong> +234 800 000 0000</p>
            <p className="mb-1"><strong>Address:</strong> 123 Civic Center, Abuja, Nigeria</p>
          </div>
          <div>
            <h5>Follow Us</h5>
            <a href="#" className="me-3"><i className="fab fa-facebook fa-lg"></i></a>
            <a href="#" className="me-3"><i className="fab fa-twitter fa-lg"></i></a>
            <a href="#"><i className="fab fa-linkedin fa-lg"></i></a>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="mb-3">Send Us a Message</h5>
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Your Name" required />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="mb-3">
                  <textarea className="form-control" rows="4" placeholder="Your Message" required></textarea>
                </div>
                <button className="btn btn-primary" style={{ backgroundColor: '#03346c' }} type="submit">Send</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
