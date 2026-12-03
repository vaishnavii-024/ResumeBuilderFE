import { Box, Button, Container, Stack, Typography, Grid } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Preview from "../components/Preview";
import { Link } from "react-router-dom";

const AllDownloads = () => {
  const [allResume, setAllResume] = useState([]);

  useEffect(() => {
    getAllData();
  }, []);

  const getAllData = async () => {
    try {
      let apiResponse = await axios.get("https://resumebuilderbe-ufnt.onrender.com/resumeDatas");
      console.log(apiResponse);
      

      if (apiResponse.status === 200) {
        setAllResume(apiResponse.data);
      } else {
        toast.error("Api Calling Failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api Calling Failed");
    }
  };

  return (
    <Container sx={{ minHeight: "100vh", width: "100%", my: 10 }}>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center" }}
      >
        <Box>
          <Typography variant="h4">All Downloaded Resume Details</Typography>
          <Typography variant="subtitle1">
            Total Downloaded resume from our site is
          </Typography>
        </Box>
        <Button variant="contained">View in Chart</Button>
      </Stack>

      <Grid container spacing={4} >
        {
          allResume?.map((each)=>(
            <Grid size={4} component={Link} to={`/${each.id}/resume`} sx={{textDecoration:'none'}} > <Preview resumeData={each} /></Grid>
          ))
        }
        
      </Grid>
    </Container>
  );
};

export default AllDownloads;