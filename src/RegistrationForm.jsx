import { useState } from "react";
import "./RegistrationForm.css";

const RegistrationForm = () => {
  // Form states
  const [firstName, setFirstName] = useState("");
  const [isFirstNameTouched, setIsFirstNameTouched] = useState(false);

  const [lastName, setLastName] = useState("");
  const [isLastNameTouched, setIsLastNameTouched] = useState(false);

  const [email, setEmail] = useState("");
  const [isEmailTouched, setIsEmailTouched] = useState(false);

  const [password, setPassword] = useState({
    value: "",
    isTouched: false,
  });

  const [role, setRole] = useState("");
  const [isRoleTouched, setIsRoleTouched] = useState(false);

  // Validation rules
  const isFirstNameValid = firstName.trim().length >= 3;

  const isLastNameValid = lastName.trim().length >= 3;

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const isPasswordValid = password.value.length >= 8;

  const isRoleValid = role !== "";

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const isFormValid =
      isFirstNameValid &&
      isLastNameValid &&
      isEmailValid &&
      isPasswordValid &&
      isRoleValid;

    if (isFormValid) {
      alert("Registration successful!");
    } else {
      setIsFirstNameTouched(true);
      setIsLastNameTouched(true);
      setIsEmailTouched(true);
      setPassword((prev) => ({
        ...prev,
        isTouched: true,
      }));
      setIsRoleTouched(true);

      alert("Please fix the errors in the form.");
    }
  };

  return (
    <div className="registration-page">
      <form onSubmit={handleSubmit} className="registration-form" noValidate>
        <fieldset className="form-fields">
          <h2 className="form-title">Sign Up</h2>

          {/* First Name */}
          <div className="form-group">
            <label htmlFor="firstName" className="form-label">
              First Name <sup className="required">*</sup>
            </label>

            <input
              id="firstName"
              type="text"
              placeholder="First name"
              className="form-control"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              onBlur={() => setIsFirstNameTouched(true)}
            />

            {isFirstNameTouched && !isFirstNameValid && (
              <p className="form-error">
                First name must contain at least 3 characters.
              </p>
            )}
          </div>

          {/* Last Name */}
          <div className="form-group">
            <label htmlFor="lastName" className="form-label">
              Last Name <sup className="required">*</sup>
            </label>

            <input
              id="lastName"
              type="text"
              placeholder="Last name"
              className="form-control"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              onBlur={() => setIsLastNameTouched(true)}
            />

            {isLastNameTouched && !isLastNameValid && (
              <p className="form-error">
                Last name must contain at least 3 characters.
              </p>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email <sup className="required">*</sup>
            </label>

            <input
              id="email"
              type="email"
              placeholder="Email address"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setIsEmailTouched(true)}
            />

            {isEmailTouched && !isEmailValid && (
              <p className="form-error">Please enter a valid email address.</p>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password <sup className="required">*</sup>
            </label>

            <input
              id="password"
              type="password"
              placeholder="Password"
              className="form-control"
              value={password.value}
              onChange={(e) =>
                setPassword({
                  ...password,
                  value: e.target.value,
                })
              }
              onBlur={() =>
                setPassword({
                  ...password,
                  isTouched: true,
                })
              }
            />

            {password.isTouched && !isPasswordValid && (
              <p className="form-error">
                Password must contain at least 8 characters.
              </p>
            )}
          </div>

          {/* Role */}
          <div className="form-group">
            <label htmlFor="role" className="form-label">
              Role <sup className="required">*</sup>
            </label>

            <select
              id="role"
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              onBlur={() => setIsRoleTouched(true)}
            >
              <option value="" disabled>
                Select your role
              </option>
              <option value="individual">Individual</option>
              <option value="business">Business</option>
            </select>

            {isRoleTouched && !isRoleValid && (
              <p className="form-error">Please select a role.</p>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="submit-button">
            Create Account
          </button>
        </fieldset>
      </form>
    </div>
  );
};

export default RegistrationForm;
