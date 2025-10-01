import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProfile } from "../context/profileSlice";
import Layout from "../layout/Layout";

function Profile() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.profile);

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  return (
    <Layout>
      <div className="container mt-4">
        <h2>Profile</h2>

        {loading && <div className="text-center mt-5">Loading...</div>}
        {error && <div className="alert alert-danger mt-5">{error}</div>}

        {user && (
          <div className="card p-4 shadow" style={{ maxWidth: "500px" }}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Mobile:</strong> {user.mobile}</p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Profile;
