
import { useState } from 'react';
import { Link } from 'react-router';

function Signup() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage('');

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    try {
      const response = await fetch(
        'https://dummyjson.com/users/add',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            firstName: formData.firstName,
            lastName: formData.lastName,
            username: formData.username,
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Registration failed.');
      }

      const data = await response.json();

      console.log('Registration response:', data);

      setMessage(
        'Demo registration successful! Note: DummyJSON does not permanently save new accounts. Use an existing demo user to log in.'
      );
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg">

        <h1 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Join NOVARA.CO and discover your style.
        </p>

        <form onSubmit={handleSignup} className="space-y-4">

          {[
            { name: 'firstName', label: 'First Name' },
            { name: 'lastName', label: 'Last Name' },
            { name: 'username', label: 'Username' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'password', label: 'Password', type: 'password' },
            { name: 'confirmPassword', label: 'Confirm Password', type: 'password' },
          ].map((field) => (
            <div key={field.name}>
              <label className="block mb-1 font-medium">
                {field.label}
              </label>

              <input
                type={field.type || 'text'}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
                required
              />
            </div>
          ))}

          {message && (
            <p className="text-sm text-center text-gray-700">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-full hover:bg-gray-700 active:scale-95 transition-all duration-300"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-black">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Signup;
