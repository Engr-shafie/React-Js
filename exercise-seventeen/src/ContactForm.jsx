// ContactForm.jsx
import React from 'react';
import useForm from './useForm';

const ContactForm = () => {
  const { values, handleChange } = useForm({
    name: '',
    motherName: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form Data:', values);
  };

  return (
    <div>
      <h2>Custom Hook</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div>
          <label>
            mother name:
            <input
              type="text"
              name="motherName"
              value={values.motherName}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Phone:
            <input
              type="text"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div>
          <label>
            Message:
            <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ContactForm;