// EnquiryTable.js
import React from "react";
import PropTypes from "prop-types";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tooltip,
  IconButton,
  Divider,
  useMediaQuery,
  CircularProgress,
  TablePagination,
} from "@mui/material";
import {
  Visibility,
  Edit,
  Delete,
  Person,
  Email,
  Phone,
  Business,
  Work,
  CalendarToday,
  FilterList,
} from "@mui/icons-material";
import MDBox from "components/MDBox"; // Assuming this is a custom component
import { format } from "date-fns";
import Button from "@mui/material/Button";

function EnquiryTable({ enquiries, onView, onEdit, onDelete, loading }) {
  const isMobile = useMediaQuery("(max-width:960px)");
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="400px">
        <CircularProgress size={50} />
      </Box>
    );
  }

  if (enquiries.length === 0) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        height="400px"
      >
        <FilterList sx={{ fontSize: 60, color: "text.disabled", mb: 2 }} />
        <Typography variant="h6" color="text.secondary">
          No enquiries found
        </Typography>
        <Typography variant="body2" color="text.disabled" sx={{ mt: 1 }}>
          Try adjusting your filters or search criteria
        </Typography>
      </Box>
    );
  }

  const displayedEnquiries = enquiries.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <MDBox>
      {isMobile ? (
        <Box>
          {displayedEnquiries.map((enquiry, index) => {
            const serial = page * rowsPerPage + index + 1;
            return (
              <Card
                key={enquiry.id}
                sx={{
                  mb: 2,
                  bgcolor: "white",
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: 2,
                  borderRadius: 2,
                  transition: "all 0.2s ease-in-out",
                  "&:hover": {
                    boxShadow: 4,
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, color: "text.primary" }}>
                      {enquiry.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      #{serial}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Email sx={{ fontSize: 18, color: "text.secondary", mr: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {enquiry.email}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Phone sx={{ fontSize: 18, color: "text.secondary", mr: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {enquiry.phone}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Business sx={{ fontSize: 18, color: "text.secondary", mr: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {enquiry.partnerType}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Work sx={{ fontSize: 18, color: "text.secondary", mr: 1 }} />
                      <Typography variant="body2" color="text.secondary" noWrap>
                        {enquiry.service}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <CalendarToday sx={{ fontSize: 18, color: "text.secondary", mr: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        {enquiry.submissionDate
                          ? format(new Date(enquiry.submissionDate), "MMM dd, yyyy")
                          : "N/A"}
                      </Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<Visibility />}
                      onClick={() => onView(enquiry)}
                      sx={{ flex: 1 }}
                    >
                      View
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<Edit />}
                      onClick={() => onEdit(enquiry)}
                      sx={{ flex: 1 }}
                    >
                      Edit
                    </Button>
                    <IconButton
                      onClick={() => onDelete(enquiry.id)}
                      color="error"
                      size="small"
                      sx={{
                        border: "1px solid",
                        borderColor: "error.main",
                        color: "error.main",
                        "&:hover": {
                          backgroundColor: "error.light",
                          borderColor: "error.dark",
                          color: "error.dark",
                        },
                      }}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      ) : (
        <TableContainer
          component={Paper}
          sx={{
            boxShadow: 3,
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
            overflowX: "auto",
          }}
        >
          <Table sx={{ width: "100%", tableLayout: "fixed" }} aria-label="enquiries table">
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: "grey.100",
                  "& th": {
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    color: "text.primary",
                    borderBottom: "2px solid",
                    borderColor: "divider",
                    py: 2,
                    px: 2,
                    textAlign: "left",
                    verticalAlign: "middle",
                    width: "100%",
                  },
                }}
              >
                <TableCell sx={{ width: "100%" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Typography variant="subtitle2" fontWeight={600}>
                      Serial No
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ width: "100%" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Person sx={{ fontSize: 18, color: "text.secondary" }} />
                    <Typography variant="subtitle2" fontWeight={600}>
                      Name
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ width: "100%" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Phone sx={{ fontSize: 18, color: "text.secondary" }} />
                    <Typography variant="subtitle2" fontWeight={600}>
                      Phone
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ width: "100%" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Email sx={{ fontSize: 18, color: "text.secondary" }} />
                    <Typography variant="subtitle2" fontWeight={600}>
                      Email
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ width: "100%" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Business sx={{ fontSize: 18, color: "text.secondary" }} />
                    <Typography variant="subtitle2" fontWeight={600}>
                      Partner Type
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ width: "100%" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Work sx={{ fontSize: 18, color: "text.secondary" }} />
                    <Typography variant="subtitle2" fontWeight={600}>
                      Service
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ width: "100%" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <CalendarToday sx={{ fontSize: 18, color: "text.secondary" }} />
                    <Typography variant="subtitle2" fontWeight={600}>
                      Date
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ width: "100%", textAlign: "center" }}>
                  <Typography variant="subtitle2" fontWeight={600}>
                    Actions
                  </Typography>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {displayedEnquiries.map((enquiry, index) => {
                const serial = page * rowsPerPage + index + 1;
                return (
                  <TableRow
                    key={enquiry.id}
                    sx={{
                      "&:last-child td": { border: 0 },
                      "&:hover": { bgcolor: "grey.50" },
                      transition: "background-color 0.2s ease",
                      "& td": {
                        py: 1.5,
                        px: 2,
                        textAlign: "left",
                        verticalAlign: "middle",
                      },
                      "& td:last-child": {
                        textAlign: "center",
                      },
                    }}
                  >
                    <TableCell>
                      <Typography variant="body2" fontWeight={600} color="text.secondary">
                        #{serial}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {enquiry.name}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {enquiry.phone}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Tooltip title={enquiry.email}>
                        <a
                          href={`mailto:${enquiry.email}`}
                          style={{
                            color: "#1976d2",
                            textDecoration: "none",
                            fontSize: "0.875rem",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            display: "block",
                          }}
                        >
                          {enquiry.email}
                        </a>
                      </Tooltip>
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {enquiry.partnerType}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {enquiry.service}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {format(new Date(enquiry.submissionDate), "MMM dd, yyyy")}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: "flex", gap: 1, justifyContent: "center" }}>
                        <Tooltip title="View Details">
                          <IconButton
                            onClick={() => onView(enquiry)}
                            size="small"
                            sx={{
                              color: "primary.main",
                              "&:hover": { bgcolor: "primary.light", color: "white" },
                            }}
                          >
                            <Visibility fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit Enquiry">
                          <IconButton
                            onClick={() => onEdit(enquiry)}
                            size="small"
                            sx={{
                              color: "warning.main",
                              "&:hover": { bgcolor: "warning.light", color: "white" },
                            }}
                          >
                            <Edit fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            onClick={() => onDelete(enquiry.id)}
                            size="small"
                            sx={{
                              color: "error.main",
                              "&:hover": { bgcolor: "error.light", color: "white" },
                            }}
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      {/* Pagination aligned to the left */}
      <Box sx={{ display: "flex", justifyContent: "flex-start", mt: 2 }}>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={enquiries.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          sx={{
            "& .MuiTablePagination-toolbar": {
              pl: 0,
            },
          }}
        />
      </Box>
    </MDBox>
  );
}

EnquiryTable.propTypes = {
  enquiries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      phone: PropTypes.string.isRequired,
      email: PropTypes.string.isRequired,
      partnerType: PropTypes.string.isRequired,
      service: PropTypes.string.isRequired,
      submissionDate: PropTypes.string.isRequired,
      additionalRequirements: PropTypes.string,
    })
  ).isRequired,
  onView: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default EnquiryTable;
