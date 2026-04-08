import React, { useState, useEffect, useCallback } from 'react';
import PetCards from './PetCards';
import { useAuthContext } from '../../hooks/UseAuthContext';

const PostingPets = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();
  const token = user?.token;

  const fetchRequests = useCallback(async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL}/request`, {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
    }, [token]);

  useEffect(() => {
    if (token) fetchRequests();
  }, [fetchRequests, token]);

  return (
    <div className='pet-container'>
      {!token ? (
        <p>Please log in to view requests.</p>
      ) : loading ? (
        <p>Loading...</p>
      ) : (
        requests.length > 0 ? (
          requests.map((request) => (
            <PetCards key={request._id} pet={request} updateCards={fetchRequests} deleteBtnText={"Reject"} approveBtn={true} />
          ))
        ) : (
          <p>No requests available</p>
        )
      )}
    </div>
  );
};

export default PostingPets;
