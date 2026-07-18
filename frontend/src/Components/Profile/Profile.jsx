import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../services/api';   // ← same import as Login.jsx
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser]             = useState(null);
  const [isEditing, setIsEditing]   = useState(false);
  const [loading, setLoading]       = useState(true);
  const [saving, setSaving]         = useState(false);
  const [message, setMessage]       = useState({ type: '', text: '' });
  const [errors, setErrors]         = useState({});

  const [editFormData, setEditFormData] = useState({
    fullName:  '',
    mobile_no: '',
  });

  // ── Fetch profile using same API instance as Login ──────────────────────────
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/login');
          return;
        }

        // API instance already has baseURL set — just add auth header
        const response = await API.get('/users/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.data.success) {
          throw new Error(response.data.message || 'Failed to load profile');
        }

        const userData = response.data.user;
        setUser(userData);

        // Keep localStorage in sync
        localStorage.setItem('loggedInUser', JSON.stringify(userData));

        setEditFormData({
          fullName:  userData.fullName  || '',
          mobile_no: userData.mobile_no ? String(userData.mobile_no) : '',
        });

      } catch (err) {
        // If 401 → token expired, redirect to login
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('loggedInUser');
          navigate('/login');
          return;
        }
        // Show error instead of blank page
        setMessage({
          type: 'error',
          text: err.response?.data?.message || err.message || 'Failed to load profile. Please try again.',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // ── Validation ───────────────────────────────────────────────────────────────
  const validateForm = () => {
    const newErrors = {};
    if (!editFormData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (editFormData.mobile_no) {
      const digits = editFormData.mobile_no.replace(/[\s\-\+\(\)]/g, '');
      if (!/^[0-9]{10,15}$/.test(digits)) {
        newErrors.mobile_no = 'Please enter a valid phone number';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Input change ─────────────────────────────────────────────────────────────
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // ── Save profile via API ─────────────────────────────────────────────────────
  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSaving(true);
    try {
      const token = localStorage.getItem('token');

      const response = await API.put(
        '/users/profile',
        {
          fullName:  editFormData.fullName,
          mobile_no: editFormData.mobile_no,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!response.data.success) {
        throw new Error(response.data.message || 'Update failed');
      }

      const updated = response.data.user;
      setUser(updated);
      localStorage.setItem('loggedInUser', JSON.stringify(updated));

      setIsEditing(false);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);

    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || err.message || 'Failed to save. Please try again.',
      });
    } finally {
      setSaving(false);
    }
  };

  // ── Cancel edit ──────────────────────────────────────────────────────────────
  const handleCancel = () => {
    if (user) {
      setEditFormData({
        fullName:  user.fullName  || '',
        mobile_no: user.mobile_no ? String(user.mobile_no) : '',
      });
      setErrors({});
      setIsEditing(false);
    }
  };

  // ── Logout ───────────────────────────────────────────────────────────────────
  const handleLogout = () => {
    const confirmLogout = window.confirm('Are you sure you want to logout?');
    if (confirmLogout) {
      localStorage.removeItem('token');
      localStorage.removeItem('loggedInUser');
      navigate('/login');
    }
  };

  // ── Change Password ──────────────────────────────────────────────────────────
  const handleChangePassword = () => {
    alert('🔑 Change Password Feature\n\nThis feature is coming soon!');
  };

  // ── Avatar initials ──────────────────────────────────────────────────────────
  const getInitials = (name) =>
    name ? name.split(' ').map((w) => w[0]).join('').toUpperCase() : '?';

  // ── Format date ──────────────────────────────────────────────────────────────
  const formatDate = (d) =>
    d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';

  // ── Loading state ────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading-spinner">Loading your profile...</div>
      </div>
    );
  }

  // ── Error state (shows message instead of blank page) ────────────────────────
  if (!user) {
    return (
      <div className="profile-container">
        <div className="message error" style={{ margin: '2rem auto', maxWidth: 500 }}>
          ✗ {message.text || 'Unable to load profile.'}
          <br /><br />
          <button
            className="edit-profile-btn"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // ── Main render ──────────────────────────────────────────────────────────────
  return (
    <div className="profile-wrapper">
      <div className="profile-container">

        {/* Profile Header */}
        <div className="profile-header">
          <div className="header-content">
            <div className="avatar-section">
              <div className="avatar">
                {user.avatar
                  ? <img src={user.avatar} alt="avatar"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                  : getInitials(user.fullName)}
              </div>
              <div className="user-intro">
                <h1 className="user-name">{user.fullName}</h1>
                <p className="user-email">{user.email}</p>
                <p className="member-since">Member since {formatDate(user.createdAt)}</p>
              </div>
            </div>

            {!isEditing && (
              <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>
                ✏️ Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Message */}
        {message.text && (
          <div className={`message ${message.type}`}>
            {message.type === 'success' && '✓ '}
            {message.type === 'error'   && '✗ '}
            {message.text}
          </div>
        )}

        {/* ── VIEW MODE ── */}
        {!isEditing ? (
          <div className="profile-view">

            <div className="profile-section">
              <h2 className="section-title">📋 Personal Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <label>Full Name</label>
                  <p>{user.fullName}</p>
                </div>
                <div className="info-item">
                  <label>Email Address</label>
                  <p>{user.email}</p>
                </div>
                <div className="info-item">
                  <label>Gender</label>
                  <p style={{ textTransform: 'capitalize' }}>{user.gender || 'Not specified'}</p>
                </div>
              </div>
            </div>

            <div className="profile-section">
              <h2 className="section-title">📞 Contact Information</h2>
              <div className="info-grid">
                <div className="info-item">
                  <label>Phone Number</label>
                  <p>{user.mobile_no ? String(user.mobile_no) : 'Not specified'}</p>
                </div>
              </div>
            </div>

            <div className="profile-section">
              <h2 className="section-title">🔐 Account</h2>
              <div className="account-actions">
                <button className="change-password-btn" onClick={handleChangePassword} type="button">
                  🔑 Change Password
                </button>
                <button className="logout-btn" onClick={handleLogout} type="button">
                  🚪 Logout
                </button>
              </div>
            </div>

          </div>
        ) : (

          /* ── EDIT MODE ── */
          <div className="profile-edit">
            <h2 className="edit-title">Edit Your Profile</h2>
            <form onSubmit={handleSaveChanges} className="edit-form">

              <div className={`form-group ${errors.fullName ? 'error' : ''}`}>
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={editFormData.fullName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  disabled={saving}
                  className="form-input"
                />
                {errors.fullName && <span className="field-error">{errors.fullName}</span>}
              </div>

              <div className={`form-group ${errors.mobile_no ? 'error' : ''}`}>
                <label htmlFor="mobile_no">Phone Number (Optional)</label>
                <input
                  type="tel"
                  id="mobile_no"
                  name="mobile_no"
                  value={editFormData.mobile_no}
                  onChange={handleInputChange}
                  placeholder="9876543210"
                  disabled={saving}
                  className="form-input"
                />
                {errors.mobile_no && <span className="field-error">{errors.mobile_no}</span>}
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn" disabled={saving}>
                  {saving ? 'Saving...' : '✓ Save Changes'}
                </button>
                <button type="button" className="cancel-btn" onClick={handleCancel} disabled={saving}>
                  ✕ Cancel
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;