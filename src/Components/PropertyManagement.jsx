// src/components/PropertyManagement.jsx
import React, { useState } from "react";
import { ArrowLeft, Save, Send, X } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, storage } from "/src/Config/firebase"; // ✅ Fixed 'Storage' to 'storage'
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

const PropertyManagement = () => {
  // Form States
  const [formData, setFormData] = useState({ title: "", slug: "" });
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [contact, setContact] = useState("");
  const [youtubeLink, setYoutubeLink] = useState("");
  const [youtubeVideos, setYoutubeVideos] = useState([]);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);

  // SEO handlers
  const handleMetaTitleChange = (e) => {
    setMetaTitle(e.target.value.slice(0, 60));
  };
  const handleDescriptionChange = (e) => {
    setMetaDescription(e.target.value.slice(0, 160));
  };

  // Auto-generate slug from title
  const handleBlogTitleChange = (value) => {
    const slug = value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    setFormData({ title: value, slug });
  };

  // YouTube Video
  const handleAddVideo = () => {
    const videoIdMatch = youtubeLink.match(
      /(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/
    );
    if (videoIdMatch) {
      const videoId = videoIdMatch[1];
      setYoutubeVideos([...youtubeVideos, videoId]);
      setYoutubeLink("");
    } else {
      alert("Please enter a valid YouTube video link.");
    }
  };

  const handleRemoveVideo = (index) => {
    setYoutubeVideos(youtubeVideos.filter((_, i) => i !== index));
  };

  // Tags
  const handleAddTag = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
      e.preventDefault();
    }
  };
  const handleRemoveTag = (index) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  // Images
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const filesWithPreview = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...filesWithPreview]);
  };

  const handleRemove = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // ✅ Fixed single working handlePublish
  const handlePublish = async () => {
    if (!formData.title || !location || !price || !contact) {
      alert("Please fill required fields: Title, Location, Price, Contact");
      return;
    }

    try {
      // 1️⃣ Upload images to Firebase Storage and get URLs
      const uploadedImageUrls = await Promise.all(
        images.map(async (img, index) => {
          if (img.file) {
            const imageRef = ref(
              storage,
              `propertyImages/${formData.slug || formData.title}-${Date.now()}-${index}`
            );
            await uploadBytes(imageRef, img.file);
            const downloadURL = await getDownloadURL(imageRef);
            return downloadURL;
          } else {
            return img.preview;
          }
        })
      );

      // 2️⃣ Add property document to Firestore
      const docRef = await addDoc(collection(db, "property"), {
        title: formData.title,
        slug: formData.slug,
        metaTitle,
        metaDescription,
        location,
        price,
        contact,
        youtubeVideos,
        tags,
        content,
        images: uploadedImageUrls,
        createdAt: serverTimestamp(),
      });

      alert("Property saved successfully! ID: " + docRef.id);

      // Reset form
      setFormData({ title: "", slug: "" });
      setMetaTitle("");
      setMetaDescription("");
      setLocation("");
      setPrice("");
      setContact("");
      setYoutubeVideos([]);
      setTags([]);
      setTagInput("");
      setContent("");
      setImages([]);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Failed to save property!");
    }
  };

  return (
    <div className="p-6 lg:p-8 font-family">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Create New Property
          </h1>
          <p className="text-muted-foreground mt-1">
            Write and publish your Property
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="border rounded-md px-4 py-2 flex items-center text-gray-700 hover:bg-yellow-200 hover:text-black hover:border-black cursor-pointer">
            <Save className="h-4 w-4 mr-2" /> Save Draft
          </button>
          <button
            onClick={handlePublish}
            className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center hover:bg-yellow-200 hover:text-black hover:border-black border cursor-pointer"
          >
            <Send className="h-4 w-4 mr-2" /> Publish
          </button>
        </div>
      </div>

      {/* Main Form Layout */}
      {/* 🟡 Nothing changed below this point (your layout untouched) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-white rounded-xl shadow p-6 space-y-6 border border-blue-500">
            <h2 className="text-xl font-semibold">Basic Information</h2>
            <div>
              <p className="block text-sm font-medium">Title *</p>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleBlogTitleChange(e.target.value)}
                placeholder="Enter blog post title"
                className="mt-2 w-full border rounded-md p-2"
              />
            </div>
            <div>
              <p className="block text-sm font-medium">URL Slug (Auto)</p>
              <div className="mt-2 border rounded-md p-2 bg-gray-50 text-gray-700">
                {formData.slug || "your-slug-here"}
              </div>
              <p className="text-sm text-gray-500 mt-1">
                URL: /blog/{formData.slug || "your-slug-here"}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium">Location *</label>
                <input
                  type="text"
                  placeholder="Enter location"
                  className="mt-2 w-full border rounded-md p-2"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <div>
                <p className="block text-sm font-medium">Price (₹)</p>
                <input
                  type="number"
                  placeholder="Enter price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="mt-2 w-full border rounded-md p-2"
                />
              </div>
              <div>
                <p className="block text-sm font-medium">Contact Number</p>
                <input
                  type="tel"
                  placeholder="Enter contact number"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="mt-2 w-full border rounded-md p-2"
                />
              </div>
            </div>
          </div>

          {/* Content Editor */}
          <div className="bg-white rounded-xl shadow p-6 border border-blue-500">
            <h2 className="text-xl font-semibold mb-4">Content *</h2>
            <textarea
              rows="6"
              placeholder="Write your content here..."
              className="w-full border rounded-md p-2"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          {/* YouTube Videos */}
          <div className="bg-white rounded-xl shadow p-6 border border-blue-500">
            <h2 className="text-xl font-semibold mb-4">YouTube Videos</h2>
            <div className="flex items-center gap-3 mb-3">
              <input
                type="url"
                placeholder="Enter YouTube video URL"
                className="w-full border rounded-md p-2"
                value={youtubeLink}
                onChange={(e) => setYoutubeLink(e.target.value)}
              />
              <button
                onClick={handleAddVideo}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                Add
              </button>
            </div>
            {youtubeVideos.length > 0 ? (
              <div className="space-y-4">
                {youtubeVideos.map((video, index) => (
                  <div key={index} className="border rounded-lg p-3">
                    <iframe
                      width="100%"
                      height="200"
                      src={`https://www.youtube.com/embed/${video}`}
                      title={`YouTube video ${index + 1}`}
                      allowFullScreen
                      className="rounded-lg"
                    ></iframe>
                    <button
                      onClick={() => handleRemoveVideo(index)}
                      className="text-red-500 text-sm mt-2 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">No videos added yet</p>
            )}
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl shadow p-6 border border-blue-800">
            <h2 className="text-xl font-semibold mb-2">Tags</h2>
            <input
              type="text"
              placeholder="Type tag and press Enter"
              className="w-full border rounded-md p-2"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
            />
            <div className="flex flex-wrap gap-2 mt-3">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full flex items-center gap-1"
                >
                  {tag}
                  <X
                    className="h-3 w-3 cursor-pointer hover:text-red-500"
                    onClick={() => handleRemoveTag(index)}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* SEO */}
          <div className="bg-white rounded-xl shadow p-6 space-y-4 border border-blue-500">
            <h2 className="text-xl font-semibold">SEO Settings</h2>
            <div>
              <p className="block text-sm font-medium">Meta Title</p>
              <textarea
                rows="2"
                placeholder="SEO meta title (60 characters max)"
                className="mt-2 w-full border rounded-md p-2 focus:ring focus:ring-blue-300"
                value={metaTitle}
                onChange={handleMetaTitleChange}
              />
              <p
                className={`text-sm mt-1 ${
                  metaTitle.length >= 60 ? "text-red-500" : "text-gray-500"
                }`}
              >
                {metaTitle.length}/60 characters
              </p>
            </div>
            <div>
              <p className="block text-sm font-medium">Meta Description</p>
              <textarea
                rows="3"
                placeholder="SEO meta description (160 characters max)"
                className="mt-2 w-full border rounded-md p-2 focus:ring focus:ring-blue-300"
                value={metaDescription}
                onChange={handleDescriptionChange}
              />
              <p
                className={`text-sm mt-1 ${
                  metaDescription.length >= 160
                    ? "text-red-500"
                    : "text-gray-500"
                }`}
              >
                {metaDescription.length}/160 characters
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 space-y-4">
      <h2 className="text-xl font-semibold">Featured Images</h2>

      <div>
        <label className="block text-sm font-medium">Upload Images</label>
        <input
          type="file"
          accept="image/*"
          multiple
          className="mt-2 w-full border rounded-md p-2"
          onChange={handleFileChange}
        />
      </div>

      <div className="text-center text-gray-500">or</div>

      <div>
        <label className="block text-sm font-medium">Image URLs (comma separated)</label>
        <input
          type="text"
          placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
          className="mt-2 w-full border rounded-md p-2"
          onBlur={(e) => {
            const urls = e.target.value.split(",").map((u) => u.trim());
            const urlsWithPreview = urls.map((url) => ({ file: null, preview: url }));
            setImages((prev) => [...prev, ...urlsWithPreview]);
          }}
        />
      </div>
{/** 
      <div>
        <label className="block text-sm font-medium">Alt Text</label>
        <input
          type="text"
          placeholder="Describe the images for accessibility"
          className="mt-2 w-full border rounded-md p-2"
        />
      </div>*/}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
        {images.map((img, index) => (
          <div key={index} className="relative">
            <img
              src={img.preview}
              alt={`Preview ${index + 1}`}
              className="w-full h-32 object-cover rounded-lg border"
            />
            <button
              onClick={() => handleRemove(index)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyManagement;
