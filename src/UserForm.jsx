import { Grid, Typography } from '@mui/material'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { useEffect, useState } from 'react';

const UserForm = ({addUser, updateUser,submitted, data,isEdit, }) => {

    const [id , setId] = useState(0);
    const [name , setName] = useState('');

    useEffect(() => {
    if (!submitted) {
        setId(0);
        setName("");
    }
    }, [submitted]);

    useEffect(() => {
        if (data?.id && data.id !== 0){
            setId(data.id);
            setName(data.name) ;
        }
    },[data]);

    return(
        <Grid 
            container
            spacing={2}
            sx={{
                backgroundColor: '#ffffff', 
                marginBottom: '30px' ,
                display: 'block' ,

            }}
        >
            <Grid item xs={12}>
                <Typography component={'h1'} sx={{color: '#000000'}}>User Form</Typography>
            </Grid>

            <Grid item xs={12} sm={6} sx={{display: 'flex'}}>
                <Typography 
                component={'label'} 
                htmlFor='id'
                sx={{
                    color: '#000000',
                    marginRight : '20px' ,
                    fontSize: '16px',
                    width : '100px' ,
                    display : 'block' ,
                }}
                >
                    ID
                </Typography>
                <Box
                    component="form"
                    sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                    noValidate
                    autoComplete="off"
                    >

                    <TextField 
                        type='number'
                        id="id" label="id" 
                        variant="filled" name='id' 
                        onChange={e => setId(e.target.value)}
                        value={id}
                     />
                    
                </Box>
            </Grid>

            <Grid item xs={12} sm={6} sx={{display: 'flex'}}>
                <Typography 
                component={'label'} 
                htmlFor='id'
                sx={{
                    color: '#000000',
                    marginRight : '20px' ,
                    fontSize: '16px',
                    width : '100px' ,
                    display : 'block' ,
                }}
                >
                    Name
                </Typography>
                <Box
                    component="form"
                    sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
                    noValidate
                    autoComplete="off"
                    >

                    <TextField 
                        type='text' 
                        id="name" 
                        label="name" 
                        variant="filled" 
                        name='name' 
                        onChange={e => setName(e.target.value)}
                        value={name}
                    />
                    
                </Box>
            </Grid>

            <Stack spacing={2} direction="row">
                <Button 
                variant="contained" 
                onClick={() => isEdit ? updateUser({id, name}) : addUser({id, name})}
                >
                   {
                    isEdit ? 'Update' : 'Add'
                   }
                </Button>
            </Stack>
            
        </Grid>
    );
}

export default UserForm
