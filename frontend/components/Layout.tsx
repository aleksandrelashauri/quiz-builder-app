import { Container, AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import Link from 'next/link';
import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <>
        <AppBar position="static">
            <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Link href="/quizzes" style={{ color: 'white', textDecoration: 'none' }}>
                    <Typography variant="h6">Quiz Builder</Typography>
                </Link>

                <Box>
                    <Link href="/create" passHref>
                        <Button color="inherit">Create Quiz</Button>
                    </Link>
                </Box>
            </Toolbar>
        </AppBar>
        <Container sx={{ mt: 4 }}>{children}</Container>
    </>
);

export default Layout;
