import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { IoDocumentText } from "react-icons/io5";
import { MdSimCardDownload } from "react-icons/md";
import React from "react";

const ResumeGenerator = () => {
  return (
    <Box>
      <Typography
        variant="h3"
        sx={{ fontWeight: "bold", m: 5, textAlign: "center" }}
      >
        Create an ATS Friendly Resume in Minutes with AI
      </Typography>
      <Box
        sx={{ display: "flex", justifyContent: "space-around ", gap: 5, mb: 5 }}
      >
        <Box sx={{ boxShadow: 10, px: 10, py: 10, textAlign: "center" }}>
          <IoDocumentText
            style={{ fontSize: 45, marginBottom: 5, color: "blue" }}
          />
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", textAlign: "center", pb: 2 }}
          >
            Add Your Details
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: 18,
              pb: 2,
            }}
          >
            Our AI will generate Skills & Summary
          </Typography>
          <Typography
            variant="body1"
            sx={{ textAlign: "center", fontWeight: "bold", fontSize: 25 }}
          >
            Step 1
          </Typography>
        </Box>
        <Box sx={{ boxShadow: 10, px: 10, py: 10, textAlign: "center" }}>
          <MdSimCardDownload
            style={{ fontSize: 45, marginBottom: 5, color: "red" }}
          />
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", textAlign: "center", pb: 2 }}
          >
            Download your Resume
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: 18,
              pb: 2,
            }}
          >
            Download PDF and start applying
          </Typography>
          <Typography
            variant="body1"
            sx={{ textAlign: "center", fontWeight: "bold", fontSize: 25 }}
          >
            Step 2
          </Typography>
        </Box>
      </Box>
      <Box sx={{ textAlign: "center", mb: 10 }}>
        <Link
          style={{
            backgroundColor: "#626B3F",
            color: "white",
            padding: 10,
            textDecoration: "none",
            fontWeight: "bold",
          }}
          to="/form"
        >
          LETS START
        </Link>
      </Box>
    </Box>
  );
};

export default ResumeGenerator;
