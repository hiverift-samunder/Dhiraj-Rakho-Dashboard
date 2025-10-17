import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import Pagination from "@mui/material/Pagination";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import TimelineItem from "examples/Timeline/TimelineItem";

// Define the shape of the blog post data
const blogColors = ["primary", "info", "warning", "success", "error"];
const BLOGS_PER_PAGE = 5;

function LatestBlog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(
          "http://192.168.0.112:3000/countingblog/filter/today-yesterday"
        );
        if (response.data.status === "success") {
          // Combine today and yesterday blogs, sort by date
          const combinedBlogs = [...response.data.today, ...response.data.yesterday].sort(
            (a, b) => new Date(b.formattedDate) - new Date(a.formattedDate)
          );
          setBlogs(combinedBlogs);
        } else {
          throw new Error("Failed to fetch blogs");
        }
      } catch (err) {
        setError(err.message || "Error fetching blogs");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Calculate pagination
  const totalPages = Math.ceil(blogs.length / BLOGS_PER_PAGE);
  const startIndex = (currentPage - 1) * BLOGS_PER_PAGE;
  const currentBlogs = blogs.slice(startIndex, startIndex + BLOGS_PER_PAGE);

  // Handle page change
  const handlePageChange = (event, value) => {
    setCurrentPage(value);
  };

  // Loading state
  if (loading) {
    return (
      <Card sx={{ height: "100%", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", borderRadius: "12px" }}>
        <MDBox pt={3} px={3}>
          <MDTypography variant="h6" fontWeight="medium">
            Latest Blog
          </MDTypography>
          <MDBox mt={0} mb={2}>
            <MDTypography variant="button" color="text" fontWeight="regular">
              Loading...
            </MDTypography>
          </MDBox>
        </MDBox>
      </Card>
    );
  }

  // Error state
  if (error) {
    return (
      <Card sx={{ height: "100%", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", borderRadius: "12px" }}>
        <MDBox pt={3} px={3}>
          <MDTypography variant="h6" fontWeight="medium">
            Latest Blog
          </MDTypography>
          <MDBox mt={0} mb={2}>
            <MDTypography variant="button" color="error" fontWeight="regular">
              {error}
            </MDTypography>
          </MDBox>
        </MDBox>
      </Card>
    );
  }

  return (
    <Card sx={{ height: "100%", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", borderRadius: "12px" }}>
      <MDBox pt={3} px={3}>
        <MDTypography variant="h6" fontWeight="medium">
          Latest Blog
        </MDTypography>
        <MDBox mt={0} mb={2}>
          <MDTypography variant="button" color="text" fontWeight="regular">
            <MDTypography display="inline" variant="body2" verticalAlign="middle">
              <Icon sx={{ color: ({ palette: { success } }) => success.main }}>trending_up</Icon>
            </MDTypography>
            &nbsp;
            <MDTypography variant="button" color="text" fontWeight="medium">
              Updated daily
            </MDTypography>{" "}
            | Stay tuned with our latest posts
          </MDTypography>
        </MDBox>
      </MDBox>

      <MDBox p={2}>
        {/* Blog list */}
        {currentBlogs.length > 0 ? (
          currentBlogs.map((blog, index) => (
            <TimelineItem
              key={blog._id}
              color={blogColors[index % blogColors.length]}
              icon="article"
              title={blog.title}
              dateTime={blog.formattedDate}
              lastItem={index === currentBlogs.length - 1}
            />
          ))
        ) : (
          <MDTypography variant="button" color="text" fontWeight="regular" p={2}>
            No blogs available at the moment.
          </MDTypography>
        )}

        {/* Pagination at bottom-left */}
        {blogs.length > BLOGS_PER_PAGE && (
          <MDBox mt={2} display="flex" justifyContent="flex-start">
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              size="small"
            />
          </MDBox>
        )}
      </MDBox>
    </Card>
  );
}

export default LatestBlog;
