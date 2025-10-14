import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "/src/Config/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

const BlogContent = () => {
  const { slug } = useParams(); // Expecting /blogs/:slug
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);

        const q = query(collection(db, "blogs"), where("slug", "==", slug));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          setBlog({
            id: querySnapshot.docs[0].id,
            ...querySnapshot.docs[0].data(),
          });
        } else {
          setBlog(null);
        }
      } catch (err) {
        console.error("Error fetching blog:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) {
    return <p className="text-center py-10 text-gray-500">Loading blog...</p>;
  }

  if (!blog) {
    return <p className="text-center py-10 text-gray-500">Blog not found.</p>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-6">
      {/* Featured Image */}
      {blog.thumbnail && (
        <img
          src={blog.thumbnail}
          alt={blog.thumbnailAlt || blog.title}
          className="w-full h-80 object-cover rounded-lg shadow-md"
        />
      )}

      {/* Blog Title & Meta */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">{blog.title}</h1>
        <p className="text-gray-500">
          {new Date(blog.updatedAt).toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          • By {blog.author}
        </p>
        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Blog Description */}
      {blog.description && (
        <p className="text-gray-700 text-lg">{blog.description}</p>
      )}

      {/* Blog Content (RichTextEditor HTML) */}
      {blog.content && (
        <div
          className="prose max-w-none text-gray-700"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      )}

      {/* SEO Meta Description */}
      {blog.metaDescription && (
        <div className="bg-gray-100 p-4 rounded-lg">
          <strong>Meta Description:</strong> {blog.metaDescription}
        </div>
      )}

      {/* Back Link */}
      <Link
        to="/blogs"
        onClick={() => window.scrollTo({ top: 0 })}
        className="inline-block mt-6 text-red-500 hover:underline"
      >
        ← Back to Blogs
      </Link>
    </div>
  );
};

export default BlogContent;
