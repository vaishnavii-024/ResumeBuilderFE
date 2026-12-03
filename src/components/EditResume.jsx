// import React from 'react'
// import { Box, FormControl,Select, InputLabel, MenuItem, TextField, Typography,Button } from '@mui/material'
// import jobRole from '../assets/jobRole.json'

// const EditResume = () => {
//   return (
//     <Box sx={{px:3}}>
//       <Typography variant='h5' sx={{bgcolor:"#626B3F",color:"white", p:2,mb:4,mt:2}}>Edit Resume Details</Typography>
//      <Typography variant='h5' sx={{fontWeight:"bold",mb:3}}>Personal Details</Typography>
//        <TextField fullWidth label="Full Name" variant='standard' sx={{mb:1}}></TextField>
//        <TextField fullWidth label="Location" variant='standard' sx={{mb:1}}></TextField>
// <FormControl variant='standard' fullWidth sx={{mb:3}}>
//   <InputLabel >Choose Job Title</InputLabel>
//   <Select label="Job Role">
// {jobRole.jobRoles.map((eachJob,index)=>
// <MenuItem value={eachJob} key={index}>{eachJob}</MenuItem>
// )}
//   </Select>
// </FormControl>
//      <Typography variant='h5' sx={{fontWeight:"bold",mb:3}}>Contact Details</Typography>
// <TextField fullWidth label='Email' variant='standard' sx={{mb:1}}></TextField>
// <TextField fullWidth label='Contact Number' variant='standard' sx={{mb:1}}></TextField>
// <TextField fullWidth label='Linkedin Link' variant='standard' sx={{mb:1}}></TextField>
// <TextField fullWidth label='Github Link' variant='standard' sx={{mb:3}}></TextField>
//      <Typography variant='h5' sx={{fontWeight:"bold",mb:3}}>Educational Details</Typography>
// <TextField fullWidth label="Bachelor's Degree" variant='standard' sx={{mb:1}}></TextField>
// <TextField fullWidth label='College/University Name' variant='standard' sx={{mb:1}}></TextField>
// <TextField fullWidth label='Year of Graduation' variant='standard' sx={{mb:3}}></TextField>
//      <Typography variant='h5' sx={{fontWeight:"bold",mb:3}}>Skills</Typography>
//      <Box sx={{display:"flex",gap:2,mb:3}}>
// <TextField  label='Add New Skill' sx={{width:"80%",mb:3,ml:2}}></TextField>
// <Button sx={{color:"#626B3F", fontSize:16, fontWeight:600}}>Add</Button>
//      </Box>
//      <Typography variant='h5' sx={{fontWeight:"bold",mb:3}}>Summary</Typography>
// <TextField fullWidth label='Summary' variant='standard' sx={{mb:3}}></TextField>
// <Button sx={{color:"white", bgcolor:"#626B3F",px:2,fontWeight:600}}>UPDATE CV</Button>
//     </Box>
//   )
// }

// export default EditResume