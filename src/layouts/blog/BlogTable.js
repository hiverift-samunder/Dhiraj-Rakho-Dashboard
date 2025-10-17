import React from "react";
import PropTypes from "prop-types";
import DataTable from "react-data-table-component";
import { Box, Typography, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import TitleIcon from "@mui/icons-material/Title";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import DescriptionIcon from "@mui/icons-material/Description";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDButton from "components/MDButton";
import AddIcon from "@mui/icons-material/Add";

const BlogTable = ({ blogs, onAdd, onEdit, onDelete, onPreview }) => {
  const columns = [
    {
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <PermIdentityIcon fontSize="small" />
          <Typography variant="body2" fontWeight="medium" sx={{ color: "text.primary" }}>
            ID
          </Typography>
        </Box>
      ),
      selector: (row) => row.auto,
      sortable: true,
      width: "80px",
    },
    {
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <TitleIcon fontSize="small" />
          <Typography variant="body2" fontWeight="medium" sx={{ color: "text.primary" }}>
            Title
          </Typography>
        </Box>
      ),
      selector: (row) => row.title,
      sortable: true,
      grow: 2,
      cell: (row) => (
        <Typography variant="body2" fontWeight="medium" sx={{ color: "text.primary" }}>
          {row.title}
        </Typography>
      ),
    },
    {
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <PersonIcon fontSize="small" />
          <Typography variant="body2" fontWeight="medium" sx={{ color: "text.primary" }}>
            Author
          </Typography>
        </Box>
      ),
      selector: (row) => row.author,
      sortable: true,
      width: "150px",
      cell: (row) => (
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {row.author}
        </Typography>
      ),
    },
    {
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <CalendarTodayIcon fontSize="small" />
          <Typography variant="body2" fontWeight="medium" sx={{ color: "text.primary" }}>
            CreatedAt
          </Typography>
        </Box>
      ),
      selector: (row) => row.created_at,
      sortable: true,
      width: "150px",
      cell: (row) => (
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {row.created_at
            ? new Date(row.created_at).toLocaleDateString("en-US", {
                timeZone: "Asia/Kolkata",
                year: "numeric",
                month: "short",
                day: "numeric",
              })
            : "N/A"}
        </Typography>
      ),
    },
    {
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <DescriptionIcon fontSize="small" />
          <Typography variant="body2" fontWeight="medium" sx={{ color: "text.primary" }}>
            Status
          </Typography>
        </Box>
      ),
      selector: (row) => row.status,
      sortable: true,
      width: "120px",
      cell: (row) => (
        <Typography
          variant="body2"
          sx={{
            color:
              row.status === "Published"
                ? "success.main"
                : row.status === "Draft"
                ? "warning.main"
                : "error.main",
          }}
        >
          {row.status}
        </Typography>
      ),
    },
    {
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <EditIcon fontSize="small" />
          <Typography variant="body2" fontWeight="medium" sx={{ color: "text.primary" }}>
            Actions
          </Typography>
        </Box>
      ),
      cell: (row) => (
        <Box display="flex" gap={1}>
          <IconButton
            onClick={() => onPreview(row)}
            color="secondary"
            size="small"
            title="Preview Blog"
            sx={{ "&:hover": { bgcolor: "#f5f5f5" } }}
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
          <IconButton
            onClick={() => onEdit(row, true)}
            color="info"
            size="small"
            title="Edit Blog"
            sx={{ "&:hover": { bgcolor: "#e3f2fd" } }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            onClick={() => onDelete(row.id)}
            color="error"
            size="small"
            title="Delete Blog"
            sx={{ "&:hover": { bgcolor: "#ffebee" } }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      ),
      ignoreRowClick: true,
      width: "120px",
    },
  ];

  const customTableStyles = {
    table: {
      style: {
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
      },
    },
    tableWrapper: {
      style: { width: "100%", overflowX: "auto", backgroundColor: "#fff" },
    },
    headCells: {
      style: {
        backgroundColor: "#fafafa",
        color: "#333",
        fontWeight: 600,
        fontSize: "14px",
        padding: "14px",
        borderBottom: "1px solid #eee",
      },
    },
    cells: {
      style: {
        padding: "14px",
        fontSize: "14px",
        color: "#333",
        borderBottom: "1px solid #f5f5f5",
      },
    },
  };

  return (
    <MDBox
      sx={{ bgcolor: "#fff", borderRadius: "12px", boxShadow: "0 3px 8px rgba(0,0,0,0.1)", p: 3 }}
    >
      <Box display="flex" justifyContent="space-between" mb={3} alignItems="center">
        <MDTypography variant="h5" fontWeight="medium" sx={{ color: "text.primary" }}>
          Blog Management
        </MDTypography>
        <MDButton
          variant="gradient"
          color="info"
          onClick={onAdd}
          startIcon={<AddIcon />}
          sx={{
            borderRadius: "8px",
            textTransform: "none",
            px: 3,
            py: 1.5,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            "&:hover": { boxShadow: "0 4px 8px rgba(0,0,0,0.15)" },
          }}
        >
          Create New Blog
        </MDButton>
      </Box>
      <DataTable
        columns={columns}
        data={blogs}
        pagination
        highlightOnHover
        striped
        responsive
        dense
        customStyles={customTableStyles}
        noDataComponent={
          <Typography variant="body2" p={4} textAlign="center" sx={{ color: "text.secondary" }}>
            No blog posts found. Click &quot;Create New Blog&quot; to get started!
          </Typography>
        }
      />
    </MDBox>
  );
};

BlogTable.propTypes = {
  blogs: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      auto: PropTypes.number,
      title: PropTypes.string,
      author: PropTypes.string,
      created_at: PropTypes.string,
      status: PropTypes.string,
    })
  ).isRequired,
  onAdd: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onPreview: PropTypes.func.isRequired,
};

export default BlogTable;
