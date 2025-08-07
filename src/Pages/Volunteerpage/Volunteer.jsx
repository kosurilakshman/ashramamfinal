import React, { useState } from 'react';
import './volunteer.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    email: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.email || !formData.age || !formData.gender) {
      toast.warn("Please fill all required fields.");
      return;
    }
    if (!/^[A-Za-z\s]+$/.test(formData.name)) {
  toast.error("Name must contain only letters and spaces.");
  return;
}


    if (!/^\d{10}$/.test(formData.phone)) {
      toast.error("Please enter a valid 10-digit phone number (numbers only).");
      return;
    }

    const submissionData = {
      "Name": formData.name,
      "Phone": formData.phone,
      "Email": formData.email,
      "Gender": formData.gender,
      "Age": formData.age
    };

    try {
      const response = await fetch('https://sheetdb.io/api/v1/c5kufp7wjt0nd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: submissionData }),
      });

      if (response.ok) {
        toast.success("Your form is submitted successfully!");
        setFormData({
          name: '',
          age: '',
          gender: '',
          phone: '',
          email: ''
        });
      } else {
        toast.error("Failed to submit. Try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      toast.error("Error submitting form.");
    }
  };

  return (
    <div className="contact-page">
      <ToastContainer />
      <div className="contact-hero"></div>

      <div className="contact-section">
        <div className="contact-left">
          <h2 className="contact-title">Get In Touch</h2>
          <h1>Volunteer With Us</h1>
    <p className="contact-description">
           At Gayatri Teertham – Sri Ramakrishna Shanti ashramam, we believe that true growth comes from selfless service. By volunteering with us, you are not just giving your time — you are becoming part of a sacred mission to uphold Sanatana Dharma, preserve our spiritual heritage, and bring peace and compassion to the world.
    </p>
        </div>

        <div className="contact-right">
          <form onSubmit={handleSubmit} className="volunteer-form">
            <input name="name" placeholder="Name" required onChange={handleChange} value={formData.name} />
            <input name="age" type="number" placeholder="Age" required onChange={handleChange} value={formData.age} />
            <select name="gender" required onChange={handleChange} value={formData.gender}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input name="phone" type="tel" placeholder="Phone" required onChange={handleChange} value={formData.phone} />
            <input name="email" type="email" placeholder="Email" required onChange={handleChange} value={formData.email} />
            <button className='cta-btn' type="submit">Submit</button>

            <h4 className='volunteer-query-heading'>If you have any queries contact below number</h4>
            <p className='volunteer-query-phno'>Phone No: +91-98858 69017 (Gowthami)</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
