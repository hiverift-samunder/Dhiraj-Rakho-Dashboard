import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import { Grid, CircularProgress, Alert } from "@mui/material";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import MDBox from "components/MDBox";
import BlogTable from "./BlogTable";
import BlogModal from "./BlogModal";

// Utility functions
const generateSlug = (title) => {
  return title
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

const calcReadingTime = (text) => {
  if (!text) return 1;
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
};

const Blog = () => {
  const baseUrl = "http://192.168.0.112:3000/countingblog";
  const [blogs, setBlogs] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentBlog, setCurrentBlog] = useState({
    id: null,
    title: "",
    slug: "",
    author: "",
    content: "",
    excerpt: "",
    category: "General",
    tags: [],
    featured_image: "", // ✅ plain image URL only
    meta_title: "",
    meta_description: "",
    keywords: "",
    publish_date: new Date().toISOString().slice(0, 16),
    expiry_date: "",
    visibility: "public",
    status: "Draft",
    reading_time: 1,
    is_featured: false,
    summary: "",
    created_at: "",
    updated_at: "",
  });

  const categories = ["General", "Tech", "Travel", "Business", "Updates"];

  // Fetch Blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(baseUrl);
        if (res.data?.status === "success" && Array.isArray(res.data.result)) {
          const apiBlogs = res.data.result.map((b, index) => ({
            id: b._id || `temp-id-${index}`,
            auto: index + 1,
            title: b.title || "Untitled",
            slug: b.slug || generateSlug(b.title || "untitled"),
            author: b.author || "Unknown Author",
            content: b.content || "",
            excerpt: b.excerpt || "",
            category: b.category || "General",
            tags: Array.isArray(b.tags) ? b.tags : [],
            featured_image: b.featured_image || "", // ✅ keep plain image URL
            meta_title: b.meta_title || b.title || "",
            meta_description: b.meta_description || "",
            keywords: b.keywords || "",
            publish_date: b.publish_date ? new Date(b.publish_date).toISOString().slice(0, 16) : "",
            expiry_date: b.expiry_date ? new Date(b.expiry_date).toISOString().slice(0, 16) : "",
            visibility: b.visibility || "public",
            status: b.status || "Draft",
            reading_time: calcReadingTime(b.content),
            is_featured: b.is_featured || false,
            created_at: b.createdAt ? new Date(b.createdAt).toISOString() : "",
            updated_at: b.updatedAt ? new Date(b.updatedAt).toISOString() : "",
            summary: b.summary || "",
            date: b.createdAt
              ? new Date(b.createdAt).toLocaleDateString("en-US", { timeZone: "Asia/Kolkata" })
              : "N/A",
          }));
          setBlogs(apiBlogs);
        } else {
          throw new Error("Invalid API response format");
        }
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError("Failed to fetch blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Modal Handlers
  const handleOpenModal = (blog = null, editing = false) => {
    if (blog) {
      setCurrentBlog({
        id: blog.id ?? null,
        title: blog.title ?? "",
        slug: blog.slug ?? generateSlug(blog.title ?? ""),
        author: blog.author ?? "",
        content: blog.content ?? "",
        excerpt: blog.excerpt ?? "",
        category: blog.category ?? "General",
        tags: Array.isArray(blog.tags) ? blog.tags : [],
        featured_image: blog.featured_image ?? "", // ✅ image URL only
        meta_title: blog.meta_title ?? "",
        meta_description: blog.meta_description ?? "",
        keywords: blog.keywords ?? "",
        publish_date: blog.publish_date ?? new Date().toISOString().slice(0, 16),
        expiry_date: blog.expiry_date ?? "",
        visibility: blog.visibility ?? "public",
        status: blog.status ?? "Draft",
        reading_time: calcReadingTime(blog.content ?? ""),
        is_featured: blog.is_featured ?? false,
        summary: blog.summary ?? "",
        created_at: blog.created_at ?? "",
        updated_at: blog.updated_at ?? "",
      });
    } else {
      setCurrentBlog({
        id: null,
        title: "",
        slug: "",
        author: "",
        content: "",
        excerpt: "",
        category: "General",
        tags: [],
        featured_image: "", // ✅ plain image URL
        meta_title: "",
        meta_description: "",
        keywords: "",
        publish_date: new Date().toISOString().slice(0, 16),
        expiry_date: "",
        visibility: "public",
        status: "Draft",
        reading_time: 1,
        is_featured: false,
        summary: "",
        created_at: "",
        updated_at: "",
      });
    }
    setIsEditing(editing);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setIsEditing(false);
    setError(null);
  };

  // Add Blog
  const handleAddBlog = async () => {
    if (!currentBlog.title.trim()) {
      setError("Title is required");
      return;
    }

    const payload = {
      title: currentBlog.title,
      author: currentBlog.author || "Admin",
      content: currentBlog.content,
      slug: currentBlog.slug || generateSlug(currentBlog.title),
      excerpt: currentBlog.excerpt,
      category: currentBlog.category,
      tags: Array.isArray(currentBlog.tags) ? currentBlog.tags : [],
      featured_image: currentBlog.featured_image, // ✅ no blob
      meta_title: currentBlog.meta_title,
      meta_description: currentBlog.meta_description,
      keywords: currentBlog.keywords,
      publish_date: currentBlog.publish_date,
      expiry_date: currentBlog.expiry_date || null,
      visibility: currentBlog.visibility,
      status: currentBlog.status,
      is_featured: currentBlog.is_featured,
      summary: currentBlog.summary,
    };

    setLoading(true);
    setError(null);
    try {
      const res = await axios.post(baseUrl, payload);
      if (res.data?.status === "success" && res.data.result) {
        const newBlog = res.data.result;
        setBlogs((prev) => [
          ...prev,
          {
            id: newBlog._id,
            title: newBlog.title,
            author: newBlog.author,
            content: newBlog.content,
            slug: newBlog.slug,
            excerpt: newBlog.excerpt,
            category: newBlog.category,
            tags: Array.isArray(newBlog.tags) ? newBlog.tags : [],
            featured_image: newBlog.featured_image, // ✅ plain URL
            meta_title: newBlog.meta_title,
            meta_description: newBlog.meta_description,
            keywords: newBlog.keywords,
            publish_date: newBlog.publish_date
              ? new Date(newBlog.publish_date).toISOString().slice(0, 16)
              : "",
            expiry_date: newBlog.expiry_date
              ? new Date(newBlog.expiry_date).toISOString().slice(0, 16)
              : "",
            visibility: newBlog.visibility,
            status: newBlog.status,
            is_featured: newBlog.is_featured,
            created_at: newBlog.createdAt ? new Date(newBlog.createdAt).toISOString() : "",
            updated_at: newBlog.updatedAt ? new Date(newBlog.updatedAt).toISOString() : "",
            reading_time: calcReadingTime(newBlog.content),
            summary: newBlog.summary,
            date: newBlog.createdAt
              ? new Date(newBlog.createdAt).toLocaleDateString("en-US", {
                  timeZone: "Asia/Kolkata",
                })
              : "N/A",
          },
        ]);
        handleCloseModal();
        alert(res.data.message || "Blog created successfully!");
      }
    } catch (err) {
      console.error("Error adding blog:", err);
      setError("Failed to create blog. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Update Blog
  const handleEditBlog = async () => {
    if (!currentBlog.id) {
      setError("Invalid blog ID");
      return;
    }

    const payload = {
      title: currentBlog.title,
      author: currentBlog.author || "Admin",
      content: currentBlog.content,
      slug: currentBlog.slug || generateSlug(currentBlog.title),
      excerpt: currentBlog.excerpt,
      category: currentBlog.category,
      tags: Array.isArray(currentBlog.tags) ? currentBlog.tags : [],
      featured_image: currentBlog.featured_image, // ✅ image URL
      meta_title: currentBlog.meta_title,
      meta_description: currentBlog.meta_description,
      keywords: currentBlog.keywords,
      publish_date: currentBlog.publish_date,
      expiry_date: currentBlog.expiry_date || null,
      visibility: currentBlog.visibility,
      status: currentBlog.status,
      is_featured: currentBlog.is_featured,
      summary: currentBlog.summary,
    };

    setLoading(true);
    setError(null);
    try {
      const res = await axios.patch(`${baseUrl}/${currentBlog.id}`, payload);
      if (res.data?.status === "success" && res.data.result) {
        const updatedBlog = res.data.result;
        console.log(
          "hidnienodonondonedoenodnoneo oenondonoe odnfoenofneoifnoenfoenro nfoenofnoenf oen",
          updatedBlog
        );
        setBlogs((prev) =>
          prev.map((b) =>
            b.id === currentBlog.id
              ? {
                  ...b,
                  ...updatedBlog,
                  featured_image: updatedBlog.featured_image, // ✅ no blob
                  reading_time: calcReadingTime(updatedBlog.content),
                }
              : b
          )
        );
        handleCloseModal();
        alert(res.data.message || "Blog updated successfully!");
      }
    } catch (err) {
      console.error("Error updating blog:", err);
      setError("Failed to update blog. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete Blog
  const handleDeleteBlog = async (blogId) => {
    if (!blogId) return;
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    setLoading(true);
    setError(null);
    try {
      const res = await axios.delete(`${baseUrl}/${blogId}`);
      setBlogs((prev) => prev.filter((b) => b.id !== blogId));
      alert(res.data.message || "Blog deleted successfully!");
    } catch (err) {
      console.error("Error deleting blog:", err);
      setError("Failed to delete blog. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Preview Blog
  const handlePreview = (blog = currentBlog) => {
    if (!blog || !blog.title) {
      setError("No blog selected for preview");
      return;
    }

    const html = `
      <html>
        <head>
          <title>${blog.meta_title || blog.title}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { color: #333; }
            .excerpt { font-style: italic; color: #666; }
            .content { margin-top: 20px; }
            .summary { margin-top: 10px; color: #444; }
            .dates { margin-top: 20px; font-size: 14px; color: #555; }
            img { max-width: 100%; margin-top: 15px; border-radius: 8px; }
          </style>
        </head>
        <body>
          <h1>${blog.title}</h1>
          ${blog.featured_image ? `<img src="${blog.featured_image}" alt="Blog Image" />` : ""}
          <div class="excerpt">${blog.excerpt}</div>
          <div class="content">${blog.content}</div>
          ${blog.summary ? `<div class="summary">Summary: ${blog.summary}</div>` : ""}
          <div class="dates">
            <p>Published: ${
              blog.publish_date
                ? new Date(blog.publish_date).toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
                : "N/A"
            }</p>
          </div>
        </body>
      </html>
    `;
    const win = window.open("", "_blank");
    win.document.write(html);
    win.document.close();
  };

  return (
    <DashboardLayout sx={{ bgcolor: "#f5f5f5" }}>
      <MDBox mt={6} mb={3} minHeight="calc(100vh - 200px)">
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12}>
            {loading && <CircularProgress />}
            {error && (
              <Alert severity="error" onClose={() => setError(null)}>
                {error}
              </Alert>
            )}
            <BlogTable
              blogs={blogs}
              onAdd={() => handleOpenModal()}
              onEdit={handleOpenModal}
              onDelete={handleDeleteBlog}
              onPreview={handlePreview}
            />
          </Grid>
        </Grid>
      </MDBox>
      <BlogModal
        open={openModal}
        onClose={handleCloseModal}
        currentBlog={currentBlog}
        onChange={(e) =>
          setCurrentBlog((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
            slug: e.target.name === "title" ? generateSlug(e.target.value) : prev.slug,
            reading_time:
              e.target.name === "content" ? calcReadingTime(e.target.value) : prev.reading_time,
          }))
        }
        onSave={isEditing ? handleEditBlog : handleAddBlog}
        onPreview={handlePreview}
        isEditing={isEditing}
        categories={categories}
        loading={loading}
        error={error}
      />
    </DashboardLayout>
  );
};

// PropTypes
BlogModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  currentBlog: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onPreview: PropTypes.func.isRequired,
  isEditing: PropTypes.bool.isRequired,
  categories: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
};

export default Blog;
