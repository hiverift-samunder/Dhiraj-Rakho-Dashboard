import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Button,
  Box,
  Grid,
  Divider,
  Typography,
  InputAdornment,
  Alert, // Added Alert import
} from "@mui/material";
import { styled } from "@mui/material/styles";
import {
  Title,
  Link,
  Person,
  Description,
  Category,
  Tag,
  Image,
  CalendarToday,
  Visibility,
  Publish,
  Save,
  Close,
} from "@mui/icons-material";
import PropTypes from "prop-types";

// Custom styled components
const StyledDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialog-paper": {
    borderRadius: "16px",
    padding: theme.spacing(3),
    maxWidth: "750px",
    width: "100%",
    background: "#ffffff",
    color: theme.palette.grey[800],
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.1)",
    border: `1px solid ${theme.palette.grey[200]}`,
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    background: theme.palette.grey[50],
    "& fieldset": {
      borderColor: theme.palette.grey[300],
    },
    "&:hover fieldset": {
      borderColor: "blue",
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
      borderWidth: "2px",
    },
    "& .MuiInputBase-input": {
      padding: theme.spacing(1.5),
      height: "24px",
      boxSizing: "content-box",
      lineHeight: "1.5",
      color: theme.palette.grey[800],
    },
    "&.MuiInputBase-multiline .MuiInputBase-input": {
      height: "auto",
      padding: theme.spacing(1.5),
    },
  },
  "& .MuiInputLabel-root": {
    color: theme.palette.text.secondary,
    fontWeight: 500,
    transform: "translate(14px, -6px) scale(0.75)",
    "&.Mui-focused": {
      color: theme.palette.primary.main,
    },
  },
  marginBottom: theme.spacing(3),
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: "10px",
  textTransform: "none",
  padding: theme.spacing(1.2, 3),
  fontWeight: 600,
  fontSize: "0.95rem",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "translateY(-1px)",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
  },
  "&.MuiButton-containedPrimary": {
    backgroundColor: theme.palette.primary.main,
    "&:hover": {
      backgroundColor: theme.palette.primary.dark,
    },
  },
  "&.MuiButton-containedInfo": {
    backgroundColor: theme.palette.info.main,
    color: theme.palette.common.white,
    "&:hover": {
      backgroundColor: theme.palette.info.dark,
    },
  },
  "&.MuiButton-outlined": {
    color: "#000",
    borderColor: "#000",
    "&:hover": {
      borderColor: "#000",
      backgroundColor: theme.palette.grey[100],
    },
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  color: "#1A73E8",
  marginBottom: theme.spacing(2),
  marginTop: theme.spacing(4),
  borderBottom: `1px solid ${theme.palette.grey[300]}`,
  paddingBottom: theme.spacing(1),
}));

const BlogModal = ({
  open,
  onClose,
  currentBlog,
  onChange,
  onSave,
  onPreview,
  isEditing,
  categories,
  loading,
  error,
}) => {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!["image/jpeg", "image/png", "image/gif"].includes(file.type)) {
        alert("Only JPEG, PNG, and GIF images are allowed");
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB limit");
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        onChange({
          target: { name: "featured_image", value: ev.target.result },
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <StyledDialog open={open} onClose={onClose} maxWidth="md">
      <DialogTitle
        sx={{
          fontSize: "1.7rem",
          fontWeight: 800,
          color: "#1A73E8",
          textAlign: "center",
          pb: 2,
        }}
      >
        {isEditing ? "Edit Blog Post" : "Create New Blog Post"}
      </DialogTitle>
      <DialogContent sx={{ p: 4, pt: 2 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Box component="form">
          {/* Basic Information Section */}
          <SectionTitle variant="h6">Basic Details</SectionTitle>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <StyledTextField
                label="Title *"
                name="title"
                value={currentBlog.title}
                onChange={onChange}
                variant="outlined"
                fullWidth
                required
                helperText={!currentBlog.title ? "Title is required" : " "}
                error={!currentBlog.title}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Title color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledTextField
                label="Slug"
                name="slug"
                value={currentBlog.slug}
                onChange={onChange}
                variant="outlined"
                fullWidth
                helperText="Permanent URL part"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Link color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledTextField
                label="Author"
                name="author"
                value={currentBlog.author}
                onChange={onChange}
                variant="outlined"
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledTextField
                select
                label="Category"
                name="category"
                value={currentBlog.category}
                onChange={onChange}
                variant="outlined"
                fullWidth
                sx={{
                  "& .MuiInputBase-root": {
                    height: 47,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Category color="action" />
                    </InputAdornment>
                  ),
                }}
              >
                {categories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </StyledTextField>
            </Grid>
            <Grid item xs={12}>
              <StyledTextField
                label="Content"
                name="content"
                value={currentBlog.content}
                onChange={onChange}
                variant="outlined"
                fullWidth
                multiline
                rows={1}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ mt: 1 }}>
                      <Description color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiInputBase-root": {
                    height: "300px",
                    alignItems: "flex-start",
                    overflow: "hidden",
                  },
                  "& .MuiInputBase-input": {
                    height: "100% !important",
                    overflow: "hidden",
                    resize: "none",
                  },
                }}
              />
            </Grid>
          </Grid>

          {/* Metadata Section */}
          <SectionTitle variant="h6">SEO & Metadata</SectionTitle>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <StyledTextField
                label="Excerpt (Short Summary)"
                name="excerpt"
                value={currentBlog.excerpt}
                onChange={onChange}
                variant="outlined"
                fullWidth
                multiline
                rows={1}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ mt: 1 }}>
                      <Description color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiInputBase-root": {
                    height: "120px",
                    alignItems: "flex-start",
                  },
                  "& .MuiInputBase-input": {
                    height: "100% !important",
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledTextField
                label="Meta Title"
                name="meta_title"
                value={currentBlog.meta_title}
                onChange={onChange}
                variant="outlined"
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Title color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledTextField
                label="Meta Description"
                name="meta_description"
                value={currentBlog.meta_description}
                onChange={onChange}
                variant="outlined"
                fullWidth
                multiline
                rows={1}
                helperText="150-160 characters recommended"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ mt: 1 }}>
                      <Description color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiInputBase-root": {
                    height: "120px",
                    alignItems: "flex-start",
                  },
                  "& .MuiInputBase-input": {
                    height: "100% !important",
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <StyledTextField
                label="Tags (comma-separated)"
                name="tags"
                value={Array.isArray(currentBlog.tags) ? currentBlog.tags.join(", ") : ""}
                onChange={(e) =>
                  onChange({
                    target: {
                      name: "tags",
                      value: e.target.value.split(",").map((t) => t.trim()),
                    },
                  })
                }
                variant="outlined"
                fullWidth
                helperText="e.g., react, javascript, ui, ux"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Tag color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <StyledTextField
                label="Keywords (comma-separated)"
                name="keywords"
                value={currentBlog.keywords}
                onChange={onChange}
                variant="outlined"
                fullWidth
                helperText="For search engine visibility"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Tag color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
          </Grid>

          {/* Publishing Section */}
          <SectionTitle variant="h6">Publishing Control</SectionTitle>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <StyledTextField
                label="Publish Date"
                name="publish_date"
                type="datetime-local"
                value={currentBlog.publish_date}
                onChange={onChange}
                variant="outlined"
                fullWidth
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarToday color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledTextField
                label="Expiry Date (Optional)"
                name="expiry_date"
                type="datetime-local"
                value={currentBlog.expiry_date}
                onChange={onChange}
                variant="outlined"
                fullWidth
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarToday color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            {isEditing && (
              <>
                <Grid item xs={12} md={6}>
                  <StyledTextField
                    label="Created At"
                    value={
                      currentBlog.created_at
                        ? new Date(currentBlog.created_at).toLocaleString("en-US", {
                            timeZone: "Asia/Kolkata",
                          })
                        : "N/A"
                    }
                    variant="outlined"
                    fullWidth
                    InputProps={{
                      readOnly: true,
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarToday color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <StyledTextField
                    label="Updated At"
                    value={
                      currentBlog.updated_at
                        ? new Date(currentBlog.updated_at).toLocaleString("en-US", {
                            timeZone: "Asia/Kolkata",
                          })
                        : "N/A"
                    }
                    variant="outlined"
                    fullWidth
                    InputProps={{
                      readOnly: true,
                      startAdornment: (
                        <InputAdornment position="start">
                          <CalendarToday color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </>
            )}
            <Grid item xs={12} md={6}>
              <StyledTextField
                select
                label="Visibility"
                name="visibility"
                value={currentBlog.visibility}
                onChange={onChange}
                variant="outlined"
                fullWidth
                sx={{
                  "& .MuiInputBase-root": {
                    height: 56,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Visibility color="action" />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="public">Public</MenuItem>
                <MenuItem value="private">Private</MenuItem>
                <MenuItem value="password">Password Protected</MenuItem>
              </StyledTextField>
            </Grid>
            <Grid item xs={12} md={6}>
              <StyledTextField
                select
                label="Status"
                name="status"
                value={currentBlog.status}
                onChange={onChange}
                variant="outlined"
                fullWidth
                sx={{
                  "& .MuiInputBase-root": {
                    height: 56,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Publish color="action" />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="Draft">Draft</MenuItem>
                <MenuItem value="Published">Published</MenuItem>
                <MenuItem value="Archived">Archived</MenuItem>
              </StyledTextField>
            </Grid>
            <Grid item xs={12}>
              <StyledTextField
                label="Summary"
                name="summary"
                value={currentBlog.summary}
                onChange={onChange}
                variant="outlined"
                fullWidth
                multiline
                rows={1}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ mt: 1 }}>
                      <Description color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiInputBase-root": {
                    height: "120px",
                    alignItems: "flex-start",
                  },
                  "& .MuiInputBase-input": {
                    height: "100% !important",
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <StyledTextField
                label="Featured Image Upload"
                name="featured_image"
                type="file"
                onChange={handleFileChange}
                variant="outlined"
                fullWidth
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Image color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              {currentBlog.featured_image && (
                <Box sx={{ mt: 2, display: "flex", justifyContent: "center" }}>
                  <img
                    src={currentBlog.featured_image}
                    alt="featured preview"
                    style={{ maxHeight: 150, borderRadius: 10, border: `1px solid #e0e0e0` }}
                  />
                </Box>
              )}
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      <Divider sx={{ mx: 4 }} />
      <DialogActions sx={{ p: 3, justifyContent: "space-between" }}>
        <StyledButton
          variant="outlined"
          color="secondary"
          onClick={onClose}
          startIcon={<Close />}
          disabled={loading}
        >
          Cancel
        </StyledButton>
        <Box sx={{ display: "flex", gap: 2 }}>
          <StyledButton
            variant="contained"
            color="info"
            onClick={() => onPreview(currentBlog)}
            startIcon={<Visibility />}
            disabled={loading}
          >
            Preview
          </StyledButton>
          <StyledButton
            variant="contained"
            color="primary"
            onClick={onSave}
            disabled={!currentBlog.title.trim() || loading}
            startIcon={<Save />}
          >
            {isEditing ? "Update Post" : "Save Post"}
          </StyledButton>
        </Box>
      </DialogActions>
    </StyledDialog>
  );
};

BlogModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  currentBlog: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    slug: PropTypes.string,
    author: PropTypes.string,
    content: PropTypes.string,
    excerpt: PropTypes.string,
    category: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string),
    featured_image: PropTypes.string,
    meta_title: PropTypes.string,
    meta_description: PropTypes.string,
    keywords: PropTypes.string,
    publish_date: PropTypes.string,
    expiry_date: PropTypes.string,
    visibility: PropTypes.string,
    status: PropTypes.string,
    reading_time: PropTypes.number,
    is_featured: PropTypes.bool,
    summary: PropTypes.string,
    created_at: PropTypes.string,
    updated_at: PropTypes.string,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  onPreview: PropTypes.func.isRequired,
  isEditing: PropTypes.bool.isRequired,
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
};

export default BlogModal;
