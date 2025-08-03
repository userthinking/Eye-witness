import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Button, Container } from "../components";
import { useDispatch, useSelector } from "react-redux";
import { deletePost as deletePostSlice } from "../store/postSlice";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function Post() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userData = useSelector((state) => state.auth.userData);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        console.log("Fetching post with slug:", slug);
        const response = await fetch(`${BASE_URL}/api/post/${slug}`, {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Post not found");
        }

        const postData = await response.json();
        console.log("Fetched post data:", postData);
        setPost(postData);
      } catch (error) {
        console.error("Error fetching post:", error);
        setError(error.message);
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
  }, [slug, navigate]);

  const deletePost = async () => {
    try {
      const postSlug = post.slug || post._id;
      const res = await fetch(`${BASE_URL}/api/post/${postSlug}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to delete post");

      dispatch(deletePostSlice(post._id));
      navigate("/");
    } catch (err) {
      console.error("Delete Error:", err.message);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-bold text-red-600">Error: {error}</h2>
        <Button onClick={() => navigate("/")} className="mt-4">
          Go Back Home
        </Button>
      </div>
    );
  }

  if (!post) {
    return <div className="text-center py-8">Post not found</div>;
  }

  const isAuthor = userData && post.userId && post.userId._id === userData._id;

  return (
    <div className="py-8 max-w-5xl m-auto rounded-xl">
      <h1 className="text-xl text-center text-gray-600 pb-4">
        <span className="font-bold">Posted By:</span> {post.userId?.firstname} {post.userId?.lastname}
      </h1>
      <Container>
        <div className="w-full text-center grid gap-3 sm:flex mb-2 sm:relative p-2">
          {post.crimeImage && (
            <img
              src={`${BASE_URL}/uploads/${post.crimeImage}`}
              alt={post.crimeType}
              className="rounded-xl sm:max-w-md m-auto"
            />
          )}

          {isAuthor && (
            <div className="text-center mt-2 sm:absolute sm:right-6 sm:top-6">
              <Link to={`/edit-post/${post.slug || post._id}`}>
                <Button bgColor="bg-green-500" className="mr-3">
                  Edit
                </Button>
              </Link>
              <Button bgColor="bg-red-500" onClick={deletePost}>
                Delete
              </Button>
            </div>
          )}
        </div>

        <div className="w-full mb-6">
          <h1 className="text-2xl font-bold text-center">
            {post.crimeType} ({post.crimeLocation})
          </h1>
        </div>
        <div className="text-center browser-css">{post.crimeDescription}</div>
      </Container>
    </div>
  );
}
