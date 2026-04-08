import React, { useState, useEffect } from 'react';
import { useLogin } from '../../hooks/useLogin';
import { useSignup } from '../../hooks/useSignup';
import { Link } from 'react-router-dom';
import logo from '../NavBar/images/logo.png';

// Client-side validators to prevent obvious bad submissions before calling the API
// Stricter email check (basic but disallows missing TLD or consecutive dots)
const isValidEmail = (value) => /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value.trim());
const isGmail = (value) => value.trim().toLowerCase().endsWith('@gmail.com');
const isStrongPassword = (value) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=[\]{};':"\\|,.<>/?]).{8,}$/.test(value);
const isValidOtp = (value) => /^\d{6}$/.test(value.trim());

const Auth = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState([]);
  const [signinBtn, setSigninBtn] = useState('Sign in')
  const [signupBtn, setSignupBtn] = useState('Sign up')
  const [forgotBtn, setforgotBtn] = useState('Submit')
  const [toastMsg, setToastMsg] = useState('')
  const [toastType, setToastType] = useState('success')
  const [sendingOtp, setSendingOtp] = useState(false)
  const { login, loginError, isLoading } = useLogin();
  const { signup, signupError, signupIsLoading } = useSignup();
  const [success, setSuccess] = useState(null)
  const [isForgot, setIsForgot] = useState(false)
  const [isForgotLoading, setIsForgotLoading] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [newPassword, setNewPassword] = useState("")
  const [newConfirmPassword, setNewConfirmPassword] = useState("")

  useEffect(() => {
    if (loginError) {
      setErrors(prevErrors => [...prevErrors.slice(-3), loginError]);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    }
  }, [loginError]);

  useEffect(() => {
    if (signupError) {
      setErrors(prevErrors => [...prevErrors.slice(-3), signupError]);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    }
  }, [signupError]);

  const handleSwap = () => {
    setIsSignUp(!isSignUp);
    setName('');
    setEmail('');
    setPassword('');
    setShowPassword(false)
    setSuccess(null)
    setToastMsg('')
    setTimeout(() => {
      setIsForgot(false)
      setErrors([]);
    }, 1000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const messages = [];
    if (!email.trim()) messages.push('Email is required.');
    else if (!isValidEmail(email)) messages.push('Email not valid.');
    else if (!isGmail(email)) messages.push('Email must end with @gmail.com.');
    if (!password) messages.push('Password is required.');
    if (messages.length) {
      messages.forEach(pushError);
      showToast(messages[0], 'error');
      setSigninBtn('Sign in');
      return;
    }
    setSigninBtn('Signing in');

    setTimeout(async () => {
      await login(email.trim().toLowerCase(), password);
      setSigninBtn('Sign In');
    }, 300);
  };


  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupBtn('Sign up');
    const validationErrors = validateSignupFields();
    if (validationErrors.length) {
      validationErrors.forEach(pushError);
      showToast(validationErrors[0], 'error');
      return;
    }

    setSignupBtn('Signing up');
    await signup(name.trim(), email.trim().toLowerCase(), password, otp.trim());
    setSignupBtn('Sign Up');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const showToast = (msg, type = 'success') => {
    setToastMsg(''); // reset to avoid overlap
    setToastType(type);
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const pushError = (msg) => {
    setErrors(prevErrors => [...prevErrors.slice(-3), msg]);
    setTimeout(() => {
      setErrors(prevErrors => prevErrors.slice(1));
    }, 3000);
  };

  const validateSignupFields = (skipOtp = false) => {
    const messages = [];
    if (!name.trim()) messages.push('Name is required.');
    if (!email.trim()) messages.push('Email is required.');
    else if (!isValidEmail(email)) messages.push('Email not valid.');
    else if (!isGmail(email)) messages.push('Email must end with @gmail.com.');

    if (!password) messages.push('Password is required.');
    else if (!isStrongPassword(password)) {
      messages.push('Password must be 8+ chars with upper, lower, number, and symbol.');
    }

    if (!skipOtp) {
      if (!otp.trim()) messages.push('OTP is required.');
      else if (!isValidOtp(otp)) messages.push('OTP must be exactly 6 digits.');
    }
    return messages;
  };

  const hanleGenOtp = async (event) => {
    event.preventDefault();
    const validationErrors = validateSignupFields(true);
    if (validationErrors.length) {
      showToast(validationErrors[0], 'error');
      return;
    }

    setSendingOtp(true);
    showToast('Sending OTP...', 'info');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/genotp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim().toLowerCase(), password }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errMsg = data.error || 'Failed to send OTP';
        const userMsg = /email not valid/i.test(errMsg) || /email not found/i.test(errMsg)
          ? 'Email not valid.'
          : errMsg;
        showToast(userMsg, 'error');
      } else {
        showToast('OTP sent successfully', 'success');
      }
    } catch (error) {
      showToast('Network error while sending OTP', 'error');
    } finally {
      setSendingOtp(false);
    }
  }

  const handleForget = async (e) => {
    e.preventDefault()
    if (!email.trim()) {
      showToast('Email is required.', 'error');
      return;
    }
    if (!isValidEmail(email)) {
      showToast('Email not valid.', 'error');
      return;
    }
    if (!isGmail(email)) {
      showToast('Email must end with @gmail.com.', 'error');
      return;
    }
    if (!otp.trim()) {
      showToast('OTP is required.', 'error');
      return;
    }
    if (!isValidOtp(otp)) {
      showToast('OTP must be exactly 6 digits.', 'error');
      return;
    }
    setforgotBtn('Submitting')
    setIsForgotLoading(true)


    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/verifyotp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), otp: otp.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(prevErrors => [...prevErrors.slice(-3), data.error || 'An error occurred']);
        setTimeout(() => {
          setErrors(prevErrors => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('OTP verified. Change your password.')
        setShowNewPassword(true)
        setTimeout(() => {
          setSuccess(null)
        }, 3000);
      }
    } catch (error) {
      setErrors(prevErrors => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    } finally {
      setforgotBtn('Submit')
      setIsForgotLoading(false)
    }
  }

  const hanleForgotOtp = async (event) => {
    event.preventDefault();
    if (!email.trim()) {
      showToast('Email is required.', 'error');
      return;
    }
    if (!isValidEmail(email)) {
      showToast('Email not valid.', 'error');
      return;
    }
    if (!isGmail(email)) {
      showToast('Email must end with @gmail.com.', 'error');
      return;
    }
    setSendingOtp(true);
    showToast('Sending OTP...', 'info');

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/api/forgototp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errMsg = data.error || 'Failed to send OTP';
        const userMsg = /email not valid/i.test(errMsg) || /email not found/i.test(errMsg)
          ? 'Email not valid.'
          : errMsg;
        showToast(userMsg, 'error');
      } else {
        showToast('OTP sent successfully', 'success');
      }
    } catch (error) {
      showToast('Network error while sending OTP', 'error');
    } finally {
      setSendingOtp(false);
    }
  }

  const updatePassword = async (e) => {
    setforgotBtn('Submitting')
    setIsForgotLoading(true)
    e.preventDefault()
    if (!newPassword || !newConfirmPassword) {
      pushError('Both password fields are required.');
      showToast('Both password fields are required.', 'error');
      setforgotBtn('Submit')
      setIsForgotLoading(false)
      return;
    }
    if (!isStrongPassword(newPassword)) {
      pushError('New password must be 8+ chars with upper, lower, number, and symbol.');
      showToast('New password must be 8+ chars with upper, lower, number, and symbol.', 'error');
      setforgotBtn('Submit')
      setIsForgotLoading(false)
      return;
    }
    if (newPassword !== newConfirmPassword) {
      pushError('Passwords do not match.');
      showToast('Passwords do not match.', 'error');
      setforgotBtn('Submit')
      setIsForgotLoading(false)
      return;
    }
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/update-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), newPassword, newConfirmPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(prevErrors => [...prevErrors.slice(-3), data.error || 'An error occurred']);
        setTimeout(() => {
          setErrors(prevErrors => prevErrors.slice(1));
        }, 3000);
      } else {
        setSuccess('Password Updated Successfully.')
        setNewPassword('')
        setNewConfirmPassword('')
        setEmail('')
        setPassword('')
        setOtp('')
        setShowNewPassword(false)
        setIsForgot(false)
        setTimeout(() => {
          setSuccess(null)
        }, 3000);
      }
    } catch (error) {
      setErrors(prevErrors => [...prevErrors.slice(-3), 'Network error']);
      setTimeout(() => {
        setErrors(prevErrors => prevErrors.slice(1));
      }, 3000);
    } finally {
      setforgotBtn('Submit')
      setIsForgotLoading(false)
    }
  }

  return (
    <div className="loginSignup-background-container">
      <div className="auth-logo">
        <img src={logo} alt="PawFinds logo" />
      </div>
      <div className={`loginSignup-container ${isSignUp ? 'loginSignup-right-panel-active' : ''}`}>
        <div className="loginSignup-form-container loginSignup-sign-up-container">
          <form onSubmit={handleSignup}>
            <h1>Create Account</h1>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="loginSignup-input-field"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="loginSignup-input-field"
            />
            <div className="password-container">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="loginSignup-input-field password-field"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="toggle-password-btn"
              >
                {showPassword ? <i className="fa fa-eye-slash icon-white"></i> : <i className="fa fa-eye icon-white"></i>}
              </button>
            </div>
            <div className="password-container">
              <input
                type={'text'}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="OTP"
                inputMode="numeric"
                pattern="\d*"
                maxLength={6}
                className="loginSignup-input-field password-field"
              />
              <button
                type="button"
                onClick={hanleGenOtp}
                className="toggle-otp-btn"
                disabled={
                  sendingOtp ||
                  !name.trim() ||
                  !email.trim() ||
                  !password ||
                  !isStrongPassword(password)
                }
              >
                Send
              </button>
            </div>
            <button type="submit" className="loginSignup-btn" disabled={signupIsLoading}>
              {signupBtn}
            </button>
          </form>
        </div>

        <div className="loginSignup-form-container loginSignup-sign-in-container">
          {!isForgot && <form onSubmit={handleLogin}>
            <h1>Sign in</h1>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="loginSignup-input-field"
            />
            <div className="password-container">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="loginSignup-input-field password-field"
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="toggle-password-btn"
              >
                {showPassword ? <i className="fa fa-eye-slash icon-white"></i> : <i className="fa fa-eye icon-white"></i>}
              </button>
            </div>
            <p onClick={() => setIsForgot(true)} className='loginSignup-forgot-password'>Forgot Password.</p>
            <p className='admin-link'>
              Are you an admin? <Link to="/admin" className="admin-link-hover">Click here</Link>
            </p>

            <button type="submit" className="loginSignup-btn" disabled={isLoading}>
              {signinBtn}
            </button>
          </form>}

          {isForgot &&
            <>
              <form onSubmit={!showNewPassword ? handleForget : updatePassword}>
                <h1>Forgot Password</h1>
                {!showNewPassword && <><input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="loginSignup-input-field"
                />
                  <div className="password-container">
                    <input
                      type={'text'}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="OTP"
                      inputMode="numeric"
                      pattern="\d*"
                      maxLength={6}
                      className="loginSignup-input-field password-field"
                    />
                    <button
                      type="button"
                      onClick={hanleForgotOtp}
                      className="toggle-otp-btn"
                      disabled={
                        sendingOtp ||
                        !email.trim()
                      }
                    >
                      Send
                    </button>
                  </div></>}

                {showNewPassword && <><input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New Password"
                  className="loginSignup-input-field"
                />
                  <input
                    type="password"
                    value={newConfirmPassword}
                    onChange={(e) => setNewConfirmPassword(e.target.value)}
                    placeholder="Confirm Password"
                    className="loginSignup-input-field"
                  />
                </>}

                <p onClick={() => setIsForgot(false)} className='loginSignup-forgot-password'>Back to Sign In</p>
                <button type="submit" className="loginSignup-btn" disabled={isForgotLoading}>
                  {forgotBtn}
                </button>
              </form> </>}
        </div>

        <div className="loginSignup-overlay-container">
          <div className="loginSignup-overlay">
            <div className="loginSignup-overlay-panel loginSignup-overlay-left">
              <h1>Welcome Back!</h1>
              <p>To keep connected with us please login with your personal info</p>
              <button className="loginSignup-ghost" onClick={handleSwap}>
                Sign In
              </button>
            </div>
            <div className="loginSignup-overlay-panel loginSignup-overlay-right">
              {!isForgot && (
                <>
                  <h1>Hello, Friend!</h1>
                  <p>Enter your personal details and start your journey with us.</p>
                </>
              )}
              {isForgot && (
                <>
                  <h1>Forgot Password?</h1>
                  <p>Enter your email and OTP to reset your password.</p>
                </>
              )}

              <button className="loginSignup-ghost" onClick={handleSwap}>
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-errors-container">
        {errors.map((error, index) => (
          <div key={index} className="auth-error">
            {error}
          </div>
        ))}
        {success && <div className='auth-error profile-Succ-msg'>
          {success}
        </div>}
      </div>

      {toastMsg && (
        <div className={`toast ${toastType}`}>
          {toastMsg}
        </div>
      )}
    </div>
  );
};

export default Auth;
