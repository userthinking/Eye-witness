import React, { useState, useEffect } from "react";
import { Container, PostCard, Button } from "../components/index";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const UsersPosts = () => {
  const [userPosts, setUserPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const userData = useSelector((state) => state.auth.userData);
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchUserPosts = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/all-posts`, {
          credentials: "include",
        });

        if (!response.ok) throw new Error("Failed to fetch user posts");

        const data = await response.json();
        setUserPosts(data);
      } catch (error) {
        console.error("Error fetching user posts:", error);
      } finally {
        setLoading(false);
      }
    };

    if (userData) {
      fetchUserPosts();
    } else {
      setLoading(false);
    }
  }, [userData, BASE_URL]);

  if (loading) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <h1 className="text-2xl font-bold">Loading...</h1>
        </Container>
      </div>
    );
  }

  if (!userPosts.length) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <h1 className="text-2xl font-bold">No Crimes Added by You.</h1>
          <Button
            className="hover:bg-blue-800 mt-5"
            onClick={() => navigate("/add-post")}
          >
            Add Crime
          </Button>
        </Container>
      </div>
    );
  }

  return (
    <div className="w-full py-8">
      <Container>
        <div className="grid sm:flex sm:flex-wrap">
          {userPosts.map((post) => (
            <div
              key={post._id}
              className="p-2 mx-auto text-center sm:w-1/4 sm:m-0"
            >
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default UsersPosts;
