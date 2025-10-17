/**
=========================================================
* Material Dashboard 2 React - v2.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-dashboard-react
* Copyright 2023 Creative Tim[](https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// React hooks
import { useState, useEffect } from "react";
import axios from "axios";

// @mui material components
import Grid from "@mui/material/Grid";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import icon from "@mui/icons-material";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";

// Material Dashboard 2 React example components
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
// import DashboardNavbar from "examples/Navbars/DashboardNavbar";
// import Footer from "examples/Footer";
import ReportsBarChart from "examples/Charts/BarCharts/ReportsBarChart";
import ReportsLineChart from "examples/Charts/LineCharts/ReportsLineChart";
import ComplexStatisticsCard from "examples/Cards/StatisticsCards/ComplexStatisticsCard";

// Dashboard components
import Projects from "layouts/dashboard/components/Projects";
import LatestBlog from "layouts/dashboard/components/LatestBlog";

function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [totalBlogs, setTotalBlogs] = useState(0);
  const [todaysBlogs, setTodaysBlogs] = useState(0);
  const [totalAuthors, setTotalAuthors] = useState(0);
  const [todaysAuthors, setTodaysAuthors] = useState(0);
  const [totalComments, setTotalComments] = useState(0);
  const [blogsPerDayChart, setBlogsPerDayChart] = useState({
    labels: [],
    datasets: { label: "Blogs Created", data: [] },
  });
  const [commentsPerDayChart, setCommentsPerDayChart] = useState({
    labels: [],
    datasets: { label: "Comments Posted", data: [] },
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await axios.get("http://192.168.0.112:3000/countingblog");
        const data = response.data;
        if (data.status !== "success") {
          throw new Error("Failed to fetch blog data");
        }

        const fetchedBlogs = data.result.filter((blog) => blog.createdAt); // Filter out incomplete blogs
        setBlogs(fetchedBlogs);
        setTotalBlogs(data.totalBlogs || fetchedBlogs.length);

        // Calculate today's blogs and authors
        const today = new Date().toDateString();
        const todaysBlogsList = fetchedBlogs.filter(
          (blog) => new Date(blog.createdAt).toDateString() === today
        );
        setTodaysBlogs(todaysBlogsList.length);
        const todaysAuthorSet = new Set(todaysBlogsList.map((blog) => blog.author?.toLowerCase()));
        setTodaysAuthors(todaysAuthorSet.size);

        // Calculate total unique authors
        const authorSet = new Set(fetchedBlogs.map((blog) => blog.author?.toLowerCase()));
        setTotalAuthors(authorSet.size);

        // Calculate total comments (including nested replies)
        const countAllComments = (comments) => {
          return comments.reduce((acc, comment) => {
            return acc + 1 + (comment.replies ? countAllComments(comment.replies) : 0);
          }, 0);
        };
        const allCommentsCount = fetchedBlogs.reduce(
          (acc, blog) => acc + countAllComments(blog.comments || []),
          0
        );
        setTotalComments(allCommentsCount);

        // Prepare chart data for blogs per day (last 30 days for professionalism)
        const blogsByDay = {};
        fetchedBlogs.forEach((blog) => {
          const dateKey = new Date(blog.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
          blogsByDay[dateKey] = (blogsByDay[dateKey] || 0) + 1;
        });

        const sortedDates = Object.keys(blogsByDay).sort((a, b) => new Date(a) - new Date(b));
        const blogLabels = sortedDates.slice(-7); // Last 7 days for bar chart
        const blogData = blogLabels.map((date) => blogsByDay[date] || 0);
        setBlogsPerDayChart({
          labels: blogLabels,
          datasets: { label: "Blogs Created", data: blogData },
        });

        // Prepare chart data for comments per day
        const commentsByDay = {};
        fetchedBlogs.forEach((blog) => {
          const processComments = (comments) => {
            comments.forEach((comment) => {
              if (comment.createdAt) {
                const dateKey = new Date(comment.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                });
                commentsByDay[dateKey] = (commentsByDay[dateKey] || 0) + 1;
              }
              if (comment.replies) {
                processComments(comment.replies);
              }
            });
          };
          processComments(blog.comments || []);
        });

        const commentLabels = Object.keys(commentsByDay).sort((a, b) => new Date(a) - new Date(b));
        const commentData = commentLabels.map((date) => commentsByDay[date] || 0);
        setCommentsPerDayChart({
          labels: commentLabels,
          datasets: { label: "Comments Posted", data: commentData },
        });

        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchBlogData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        {/* <DashboardNavbar /> */}
        <MDBox py={3} display="flex" justifyContent="center" alignItems="center" height="80vh">
          <CircularProgress color="info" />
        </MDBox>
        {/* <Footer /> */}
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        {/* <DashboardNavbar /> */}
        <MDBox py={3}>
          <Alert severity="error">{error}</Alert>
        </MDBox>
        {/* <Footer /> */}
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* <DashboardNavbar /> */}
      <MDBox py={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="dark"
                icon="library_books"
                title="Total Blogs"
                count={totalBlogs}
                percentage={{
                  color: "success",
                  // amount: "+55%",
                  label: "Just updated",
                }}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                icon="leaderboard"
                title="Today's Blogs"
                count={todaysBlogs}
                percentage={{
                  color: "success",
                  // amount: "+3%",
                  label: "Just updated",
                }}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="success"
                icon="person"
                title="Total Authors"
                count={totalAuthors}
                percentage={{
                  color: "success",
                  // amount: "+1%",
                  label: "Just updated",
                }}
              />
            </MDBox>
          </Grid>
          <Grid item xs={12} md={6} lg={3}>
            <MDBox mb={1.5}>
              <ComplexStatisticsCard
                color="primary"
                icon="comment"
                title="Total Comments"
                count={totalComments}
                percentage={{
                  color: "success",
                  amount: "",
                  label: "Just updated",
                }}
              />
            </MDBox>
          </Grid>
        </Grid>
        <MDBox mt={4.5}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={4}>
              <MDBox mb={3}>
                <ReportsBarChart
                  color="info"
                  title="Blogs Per Day"
                  description="Recent blog creation activity"
                  date="updated just now"
                  chart={blogsPerDayChart}
                />
              </MDBox>
            </Grid>
            <Grid item xs={12} md={6} lg={4}>
              <MDBox mb={3}>
                <ReportsLineChart
                  color="success"
                  title="Comments Trend"
                  description="Comment activity over time"
                  date="updated just now"
                  chart={commentsPerDayChart}
                />
              </MDBox>
            </Grid>
            <Grid item xs={12} md={6} lg={4}>
              <MDBox mb={3}>
                <ReportsLineChart
                  color="dark"
                  title="Blog Engagement"
                  description="Blogs and comments combined trend"
                  date="just updated"
                  chart={commentsPerDayChart} // Reuse or modify as needed
                />
              </MDBox>
            </Grid>
          </Grid>
        </MDBox>
        <MDBox>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6} lg={8}>
              <Projects />
            </Grid>
            <Grid item xs={12} md={6} lg={4}>
              <LatestBlog />
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
      {/* <Footer /> */}
    </DashboardLayout>
  );
}

export default Dashboard;
