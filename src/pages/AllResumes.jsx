import {
  Container,
  Typography,
  Box,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { BiTrash } from "react-icons/bi";

const AllResumes = () => {
  const [resumeData, setResumeData] = useState([]);
const [dummyData,setDummyData]= useState([])

  const onSearch = (value) => {
  let filteredVal = dummyData.filter((each) =>
    each.JobRole.toLowerCase().includes(value.toLowerCase())
  );

  setResumeData(filteredVal);
};
  useEffect(() => {
    getResumeData();
  }, []);
  console.log(resumeData);

  const getResumeData = async () => {
    try {
      let apiResponse = await axios.get("https://resumebuilderbe-ufnt.onrender.com/resumeDatas");
      if (apiResponse.status === 200) {
        setResumeData(apiResponse.data);
        setDummyData(apiResponse.data)
      }
    } catch (error) {
      console.log(error);
      toast.error("Api Fetching Failed");
    }
  };

  const deleteResume = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://resumebuilderbe-ufnt.onrender.com/resumeDatas/${id}`,
      );
      if (apiResponse.status == 200) {
        toast.success("Deleted");
        getResumeData();
      }
    } catch (error) {
      console.log(error);
      toast.error("Delete failed");
    }
  };

  return (
    <Container sx={{ my: 5, textAlign: "center", fontFamily: "Solway,sans" }}>
      <Typography variant="h4" sx={{ mb: 5, fontFamily: "inherit" }}>
        All Saved Resumes
      </Typography>
      <Typography variant="subtitle1" sx={{ fontFamily: "inherit" }}>
        All resumes submitted to the platform in one place, allowing
        administrators or recruiters to efficiently view, search, filter, and
        manage candidate profiles. It provides a quick overview of available
        candidates and their key details, making the recruitment and
        candidate-selection process more organized and efficient.
      </Typography>

      <Box sx={{ px: { xs: 4, md: 20, lg: 30 }, my: 5 }}>
        <TextField onChange={(e)=>onSearch(e.target.value)}
          sx={{ width: "100%", fontFamily: "inherit" }}
          type="search"
          size="small"
          id="search"
          label="Search Candidates By Their Job Roles"
        />
      </Box>
      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead sx={{ bgcolor: "#000", color: "white" }}>
            <TableRow>
              <TableCell
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                #
              </TableCell>
              <TableCell
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                Resume
              </TableCell>
              <TableCell
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                Job Role
              </TableCell>
              <TableCell
                sx={{
                  color: "inherit",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                ...
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {resumeData.length > 0 ? (
              resumeData.map((each, index) => (
                <TableRow sx={{ textDecoration: "none" }}>
                  <TableCell sx={{ fontFamily: "inherit" }}>
                    {index + 1}
                  </TableCell>
                  <TableCell sx={{ fontFamily: "inherit" }}>
                    {each.fullName}
                  </TableCell>
                  <TableCell sx={{ fontFamily: "inherit" }}>
                    {each.JobRole}
                  </TableCell>
                  <TableCell sx={{ fontFamily: "inherit" }}>
                    <BiTrash
                      style={{ cursor: "pointer", color: "red", fontSize: 20 }}
                      onClick={() => deleteResume(each.id)}
                    />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  align="center"
                  sx={{ fontFamily: "inherit" }}
                >
                  No Resumes Added Yet!!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default AllResumes;
