import React, { useState, useEffect } from "react";
import { Container, PostForm } from "../components/index";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";

const EditPost = () => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const userData = useSelector((state) => state.auth.userData);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        console.log("Fetching post for edit with identifier:", slug);
        const res = await fetch(`${API_BASE}/api/post/${slug}`, {
          credentials: "include",
        });

        const data = await res.json();

        if (res.ok) {
          setPost(data);
        } else {
          console.error(data.message || "Post not found");
          setError(data.message || "Post not found");
        }
      } catch (err) {
        console.error("Error fetching post:", err.message);
        setError("Failed to fetch post");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPost();
    } else {
      setError("No post identifier provided");
      setLoading(false);
    }
  }, [slug, navigate, API_BASE]);

  if (loading) {
    return (
      <div className="py-8">
        <Container>
          <h1>Loading...</h1>
        </Container>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-8">
        <Container>
          <h1 className="text-red-600">Error: {error}</h1>
          <button onClick={() => navigate("/")} className="mt-4 px-4 py-2 bg-blue-500 text-white rounded">
            Go Back Home
          </button>
        </Container>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-8">
        <Container>
          <h1>Post not found</h1>
        </Container>
      </div>
    );
  }

  return (
    <div className="py-8">
      <Container className="w-5xl">
        <PostForm post={post} />
      </Container>
    </div>
  );
};

export default EditPost;
