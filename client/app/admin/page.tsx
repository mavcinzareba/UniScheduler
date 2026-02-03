'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageToggle from '@/components/LanguageToggle';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Container,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Box,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    Chip,
    IconButton,
    Tooltip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PersonIcon from '@mui/icons-material/Person';
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import { useLanguage } from '@/context/LanguageContext';

interface Room {
    _id: string;
    name: string;
    capacity: number;
    equipment: string[];
    status: string;
}

interface UserData {
    _id: string;
    name: string;
    email: string;
    role: string;
}

export default function AdminPage() {
    const { user, logout, isLoading } = useAuth();
    const router = useRouter();
    const { t } = useLanguage();

    
    const [activeTab, setActiveTab] = useState<'rooms' | 'users' | 'reservations'>('rooms');

    
    const [rooms, setRooms] = useState<Room[]>([]);
    const [open, setOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentId, setCurrentId] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        capacity: '',
        equipment: '',
        status: 'available'
    });

    
    const [usersList, setUsersList] = useState<UserData[]>([]);
    const [userOpen, setUserOpen] = useState(false);
    const [userEditMode, setUserEditMode] = useState(false);
    const [currentUserId, setCurrentUserId] = useState('');
    const [userFormData, setUserFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'student'
    });

    
    
    const [reservations, setReservations] = useState<any[]>([]);

    const fetchRooms = () => {
        api.get('/rooms')
            .then(({ data }) => setRooms(data))
            .catch(err => console.error(err));
    };

    const fetchUsers = () => {
        api.get('/auth/users')
            .then(({ data }) => setUsersList(data))
            .catch(err => console.error(err));
    };

    const fetchReservations = () => {
        api.get('/reservations')
            .then(({ data }) => setReservations(data))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        if (!isLoading) {
            if (!user) router.push('/login');
            else if (user.role !== 'admin') router.push('/dashboard');
        }
    }, [user, isLoading, router]);

    useEffect(() => {
        if (user && user.role === 'admin') {
            if (activeTab === 'rooms') fetchRooms();
            if (activeTab === 'users') fetchUsers();
            if (activeTab === 'reservations') fetchReservations();
        }
    }, [user, activeTab]);

    
    const handleOpen = (room?: Room) => {
        if (room) {
            setEditMode(true);
            setCurrentId(room._id);
            setFormData({
                name: room.name,
                capacity: room.capacity.toString(),
                equipment: room.equipment.join(', '),
                status: room.status
            });
        } else {
            setEditMode(false);
            setFormData({ name: '', capacity: '', equipment: '', status: 'available' });
        }
        setOpen(true);
    };

    const handleClose = () => setOpen(false);

    const handleSubmit = async () => {
        try {
            const payload = {
                ...formData,
                capacity: Number(formData.capacity),
                equipment: formData.equipment.split(',').map(e => e.trim()).filter(e => e)
            };

            if (editMode) {
                await api.put(`/rooms/${currentId}`, payload);
            } else {
                await api.post('/rooms', payload);
            }
            fetchRooms();
            handleClose();
        } catch (error) {
            console.error('Operation failed', error);
            alert(t('common.error'));
        }
    };

    
    const handleUserOpen = (userData?: UserData) => {
        if (userData) {
            setUserEditMode(true);
            setCurrentUserId(userData._id);
            setUserFormData({
                name: userData.name,
                email: userData.email,
                password: '', 
                role: userData.role
            });
        } else {
            setUserEditMode(false);
            setUserFormData({ name: '', email: '', password: '', role: 'student' });
        }
        setUserOpen(true);
    };

    const handleUserClose = () => setUserOpen(false);

    const handleUserSubmit = async () => {
        try {
            
            const payload: any = { ...userFormData };
            if (userEditMode && !payload.password) {
                delete payload.password; 
            }

            if (userEditMode) {
                await api.put(`/auth/users/${currentUserId}`, payload);
            } else {
                await api.post('/auth/users', payload);
            }
            fetchUsers();
            handleUserClose();
        } catch (error) {
            console.error('Operation failed', error);
            alert(t('common.error'));
        }
    };

    const handleUserDelete = async (id: string) => {
        if (confirm(t('admin.deleteConfirmUser'))) {
            try {
                await api.delete(`/auth/users/${id}`);
                fetchUsers();
            } catch (error) {
                console.error('Failed to delete user', error);
                alert(t('common.error'));
            }
        }
    };

    
    const handleReservationStatus = async (id: string, status: string) => {
        try {
            await api.put(`/reservations/${id}`, { status });
            fetchReservations();
        } catch (error) {
            console.error('Failed to update reservation', error);
            alert(t('common.error'));
        }
    };

    const handleReservationDelete = async (id: string) => {
        if (confirm(t('admin.deleteConfirmReservation'))) {
            try {
                await api.delete(`/reservations/${id}`);
                fetchReservations();
            } catch (error) {
                console.error('Failed to delete reservation', error);
                alert(t('common.error'));
            }
        }
    };

    if (isLoading || !user || user.role !== 'admin') {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500 relative overflow-hidden">
            {}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 animate-gradient bg-[length:400%_400%]"></div>

            {}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-300/30 dark:bg-purple-900/20 blur-[100px] animate-pulse"></div>
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-300/30 dark:bg-blue-900/20 blur-[100px] animate-pulse delay-1000"></div>
            </div>

            <Box sx={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <AppBar position="sticky" elevation={0} sx={{
                    bgcolor: 'transparent',
                    backdropFilter: 'blur(10px)',
                    borderBottom: '1px solid rgba(255,255,255,0.2)',
                    background: 'rgba(255,255,255,0.5)',
                    '.dark &': {
                        background: 'rgba(0,0,0,0.5)',
                        borderBottom: '1px solid rgba(255,255,255,0.1)'
                    }
                }}>
                    <Toolbar sx={{ flexDirection: { xs: 'column', md: 'row' }, py: { xs: 2, md: 0 }, gap: { xs: 2, md: 0 } }}>
                        <Typography variant="h5" component="div" sx={{
                            flexGrow: 1,
                            fontWeight: '800',
                            background: 'linear-gradient(to right, #2563eb, #9333ea)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            width: { xs: '100%', md: 'auto' },
                            textAlign: { xs: 'center', md: 'left' }
                        }}>
                            UniScheduler <span style={{ fontSize: '0.8em', fontWeight: '500', opacity: 0.8, WebkitTextFillColor: 'initial', color: 'inherit' }}>| Admin</span>
                        </Typography>

                        <Box sx={{
                            display: 'flex',
                            gap: 1,
                            overflowX: 'auto',
                            maxWidth: { xs: '100%', md: 'auto' },
                            pb: { xs: 1, md: 0 },
                            '::-webkit-scrollbar': { display: 'none' }, 
                            scrollbarWidth: 'none'
                        }}>
                            <Button
                                startIcon={<MeetingRoomIcon />}
                                size="small"
                                sx={{
                                    fontWeight: activeTab === 'rooms' ? 'bold' : 'normal',
                                    color: activeTab === 'rooms' ? 'primary.main' : 'text.primary',
                                    bgcolor: activeTab === 'rooms' ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
                                    borderRadius: '12px',
                                    px: 2,
                                    whiteSpace: 'nowrap',
                                    minWidth: 'auto'
                                }}
                                onClick={() => setActiveTab('rooms')}
                            >
                                {t('admin.rooms')}
                            </Button>
                            <Button
                                startIcon={<PersonIcon />}
                                size="small"
                                sx={{
                                    fontWeight: activeTab === 'users' ? 'bold' : 'normal',
                                    color: activeTab === 'users' ? 'primary.main' : 'text.primary',
                                    bgcolor: activeTab === 'users' ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
                                    borderRadius: '12px',
                                    px: 2,
                                    whiteSpace: 'nowrap',
                                    minWidth: 'auto'
                                }}
                                onClick={() => setActiveTab('users')}
                            >
                                {t('admin.users')}
                            </Button>
                            <Button
                                startIcon={<EditIcon />} 
                                size="small"
                                sx={{
                                    fontWeight: activeTab === 'reservations' ? 'bold' : 'normal',
                                    color: activeTab === 'reservations' ? 'primary.main' : 'text.primary',
                                    bgcolor: activeTab === 'reservations' ? 'rgba(37, 99, 235, 0.1)' : 'transparent',
                                    borderRadius: '12px',
                                    px: 2,
                                    whiteSpace: 'nowrap',
                                    minWidth: 'auto'
                                }}
                                onClick={() => setActiveTab('reservations')}
                            >
                                {t('admin.reservations')}
                            </Button>
                        </Box>

                        <Box sx={{ ml: { xs: 0, md: 4 }, display: 'flex', alignItems: 'center', gap: 1, width: { xs: '100%', md: 'auto' }, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                            <LanguageToggle />
                            <ThemeToggle />
                            <Button
                                color="error"
                                variant="outlined"
                                onClick={logout}
                                size="small"
                                sx={{ borderRadius: '12px', textTransform: 'none' }}
                            >
                                {t('common.logout')}
                            </Button>
                        </Box>

                    </Toolbar>
                </AppBar>

                <Container maxWidth="lg" sx={{ mt: { xs: 2, md: 6 }, mb: 6, flexGrow: 1, px: { xs: 2, md: 3 } }}>
                    {activeTab === 'rooms' ? (
                        <>
                            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', mb: 4, gap: 2 }}>
                                <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: { xs: '1.5rem', md: '2.125rem' } }}>
                                    {t('admin.roomManagement')}
                                </Typography>
                                <Button
                                    variant="contained"
                                    startIcon={<AddIcon />}
                                    onClick={() => handleOpen()}
                                    fullWidth={false}
                                    sx={{
                                        borderRadius: '12px',
                                        padding: '10px 24px',
                                        background: 'linear-gradient(to right, #2563eb, #9333ea)',
                                        boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.39)',
                                        textTransform: 'none',
                                        fontSize: '1rem',
                                        fontWeight: 'bold',
                                        width: { xs: '100%', sm: 'auto' }
                                    }}
                                >
                                    {t('admin.addRoom')}
                                </Button>
                            </Box>

                            <TableContainer component={Paper} elevation={0} sx={{
                                borderRadius: '16px',
                                overflowX: 'auto', 
                                bgcolor: 'rgba(255, 255, 255, 0.6)',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(255,255,255,0.4)',
                                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
                                '.dark &': {
                                    bgcolor: 'rgba(30, 41, 59, 0.6)',
                                    border: '1px solid rgba(255,255,255,0.05)'
                                }
                            }}>
                                <Table sx={{ minWidth: 650 }} aria-label="rooms table">
                                    <TableHead sx={{ bgcolor: 'rgba(0,0,0,0.02)' }}>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('admin.roomName')}</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{t('admin.capacity')}</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{t('admin.equipment')}</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{t('admin.status')}</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{t('common.actions')}</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {rooms.map((room) => (
                                            <TableRow
                                                key={room._id}
                                                sx={{
                                                    '&:last-child td, &:last-child th': { border: 0 },
                                                    '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' }
                                                }}
                                            >
                                                <TableCell component="th" scope="row" sx={{ fontWeight: '500' }}>
                                                    {room.name}
                                                </TableCell>
                                                <TableCell align="right">{room.capacity}</TableCell>
                                                <TableCell align="right">
                                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5, flexWrap: 'wrap' }}>
                                                        {room.equipment.map((eq, idx) => (
                                                            <Chip key={idx} label={eq} size="small" variant="outlined" sx={{ borderRadius: '8px' }} />
                                                        ))}
                                                    </Box>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Chip
                                                        label={t(`status.${room.status}`) || room.status}
                                                        color={room.status === 'available' ? 'success' : 'warning'}
                                                        size="small"
                                                        sx={{ borderRadius: '8px', fontWeight: 'bold' }}
                                                    />
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Tooltip title={t('common.edit')}>
                                                        <IconButton color="primary" onClick={() => handleOpen(room)} sx={{ bgcolor: 'primary.light', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main' }, mr: 1, width: 32, height: 32 }}>
                                                            <EditIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                        {rooms.length === 0 && (
                                            <TableRow>
                                                <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                                                    <Typography color="text.secondary">{t('common.noData')}</Typography>
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            <Dialog
                                open={open}
                                onClose={handleClose}
                                fullWidth
                                maxWidth="sm"
                                PaperProps={{
                                    sx: {
                                        borderRadius: '24px',
                                        bgcolor: 'background.paper',
                                        backgroundImage: 'none',
                                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                                        m: 2
                                    }
                                }}
                            >
                                <DialogTitle sx={{ fontWeight: 'bold', fontSize: '1.5rem', pb: 1 }}>
                                    {editMode ? t('admin.editRoom') : t('admin.addRoom')}
                                </DialogTitle>
                                <DialogContent>
                                    <TextField
                                        autoFocus
                                        margin="dense"
                                        label={t('admin.roomName')}
                                        fullWidth
                                        variant="outlined"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                                    />
                                    <TextField
                                        margin="dense"
                                        label={t('admin.capacity')}
                                        type="number"
                                        fullWidth
                                        variant="outlined"
                                        value={formData.capacity}
                                        onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                                    />
                                    <TextField
                                        margin="dense"
                                        label={t('admin.equipment')}
                                        fullWidth
                                        variant="outlined"
                                        value={formData.equipment}
                                        onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                                        helperText={t('admin.equipmentPlaceholder')}
                                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                                    />
                                    <TextField
                                        margin="dense"
                                        label={t('admin.status')}
                                        fullWidth
                                        variant="outlined"
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                                    />
                                </DialogContent>
                                <DialogActions sx={{ p: 3 }}>
                                    <Button onClick={handleClose} color="inherit" sx={{ borderRadius: '12px' }}>{t('common.cancel')}</Button>
                                    <Button onClick={handleSubmit} variant="contained" sx={{ borderRadius: '12px', px: 4 }}>
                                        {editMode ? t('common.save') : t('common.confirm')}
                                    </Button>
                                </DialogActions>
                            </Dialog>
                        </>
                    ) : activeTab === 'users' ? (
                        <>
                            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', mb: 4, gap: 2 }}>
                                <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: { xs: '1.5rem', md: '2.125rem' } }}>
                                    {t('admin.userManagement')}
                                </Typography>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    startIcon={<AddIcon />}
                                    onClick={() => handleUserOpen()}
                                    fullWidth={false}
                                    sx={{
                                        borderRadius: '12px',
                                        padding: '10px 24px',
                                        textTransform: 'none',
                                        fontSize: '1rem',
                                        fontWeight: 'bold',
                                        width: { xs: '100%', sm: 'auto' }
                                    }}
                                >
                                    {t('admin.addUser')}
                                </Button>
                            </Box>
                            <TableContainer component={Paper} elevation={0} sx={{
                                borderRadius: '16px',
                                overflowX: 'auto',
                                bgcolor: 'rgba(255, 255, 255, 0.6)',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(255,255,255,0.4)',
                                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
                                '.dark &': {
                                    bgcolor: 'rgba(30, 41, 59, 0.6)',
                                    border: '1px solid rgba(255,255,255,0.05)'
                                }
                            }}>
                                <Table sx={{ minWidth: 650 }} aria-label="users table">
                                    <TableHead sx={{ bgcolor: 'rgba(0,0,0,0.02)' }}>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('auth.name')}</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('auth.email')}</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('admin.role')}</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{t('common.actions')}</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {usersList.map((usr) => (
                                            <TableRow
                                                key={usr._id}
                                                sx={{
                                                    '&:last-child td, &:last-child th': { border: 0 },
                                                    '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' }
                                                }}
                                            >
                                                <TableCell component="th" scope="row" sx={{ fontWeight: '500' }}>
                                                    {usr.name}
                                                </TableCell>
                                                <TableCell>{usr.email}</TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={t(`status.${usr.role}`) || usr.role}
                                                        color={usr.role === 'admin' ? 'error' : usr.role === 'lecturer' ? 'secondary' : 'primary'}
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{ borderRadius: '8px', fontWeight: 'bold' }}
                                                    />
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Tooltip title={t('common.edit')}>
                                                        <IconButton
                                                            onClick={() => handleUserOpen(usr)}
                                                            sx={{ bgcolor: 'primary.light', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.main' }, mr: 1, width: 32, height: 32 }}
                                                        >
                                                            <EditIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title={t('common.delete')}>
                                                        <IconButton
                                                            onClick={() => handleUserDelete(usr._id)}
                                                            sx={{ bgcolor: 'error.light', color: 'error.contrastText', '&:hover': { bgcolor: 'error.main' }, width: 32, height: 32 }}
                                                        >
                                                            <DeleteIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                        {usersList.length === 0 && (
                                            <TableRow>
                                                <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                                                    <Typography color="text.secondary">{t('common.noData')}</Typography>
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                            <Dialog
                                open={userOpen}
                                onClose={handleUserClose}
                                fullWidth
                                maxWidth="sm"
                                PaperProps={{
                                    sx: {
                                        borderRadius: '24px',
                                        bgcolor: 'background.paper',
                                        backgroundImage: 'none',
                                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                                        m: 2
                                    }
                                }}
                            >
                                <DialogTitle sx={{ fontWeight: 'bold', fontSize: '1.5rem', pb: 1 }}>{userEditMode ? t('admin.editUser') : t('admin.addUser')}</DialogTitle>
                                <DialogContent>
                                    <TextField
                                        autoFocus
                                        margin="dense"
                                        label={t('auth.name')}
                                        fullWidth
                                        variant="outlined"
                                        value={userFormData.name}
                                        onChange={(e) => setUserFormData({ ...userFormData, name: e.target.value })}
                                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                                    />
                                    <TextField
                                        margin="dense"
                                        label={t('auth.email')}
                                        type="email"
                                        fullWidth
                                        variant="outlined"
                                        value={userFormData.email}
                                        onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                                    />
                                    <TextField
                                        margin="dense"
                                        label={t('auth.password')}
                                        type="password"
                                        fullWidth
                                        variant="outlined"
                                        value={userFormData.password}
                                        onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
                                        helperText={userEditMode ? t('admin.leaveBlankPassword') : t('admin.requiredPassword')}
                                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                                    />
                                    <TextField
                                        margin="dense"
                                        label={t('admin.role')}
                                        fullWidth
                                        variant="outlined"
                                        value={userFormData.role}
                                        onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value })}
                                        sx={{ mt: 2, '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                                    />
                                </DialogContent>
                                <DialogActions sx={{ p: 3 }}>
                                    <Button onClick={handleUserClose} color="inherit" sx={{ borderRadius: '12px' }}>{t('common.cancel')}</Button>
                                    <Button onClick={handleUserSubmit} variant="contained" sx={{ borderRadius: '12px', px: 4 }}>{userEditMode ? t('common.save') : t('common.confirm')}</Button>
                                </DialogActions>
                            </Dialog>
                        </>
                    ) : (
                        
                        <>
                            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', mb: 4, gap: 2 }}>
                                <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary', fontSize: { xs: '1.5rem', md: '2.125rem' } }}>
                                    {t('admin.reservations')}
                                </Typography>
                            </Box>
                            <TableContainer component={Paper} elevation={0} sx={{
                                borderRadius: '16px',
                                overflowX: 'auto',
                                bgcolor: 'rgba(255, 255, 255, 0.6)',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(255,255,255,0.4)',
                                boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
                                '.dark &': {
                                    bgcolor: 'rgba(30, 41, 59, 0.6)',
                                    border: '1px solid rgba(255,255,255,0.05)'
                                }
                            }}>
                                <Table sx={{ minWidth: 650 }} aria-label="reservations table">
                                    <TableHead sx={{ bgcolor: 'rgba(0,0,0,0.02)' }}>
                                        <TableRow>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('auth.name')}</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('admin.roomName')}</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('dashboard.date')}</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('dashboard.startTime')}</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('dashboard.endTime')}</TableCell>
                                            <TableCell sx={{ fontWeight: 'bold' }}>{t('admin.status')}</TableCell>
                                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>{t('common.actions')}</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {reservations.map((res) => {
                                            const date = new Date(res.startTime);
                                            return (
                                                <TableRow
                                                    key={res._id}
                                                    sx={{
                                                        '&:last-child td, &:last-child th': { border: 0 },
                                                        '&:hover': { bgcolor: 'rgba(0,0,0,0.02)' }
                                                    }}
                                                >
                                                    <TableCell component="th" scope="row" sx={{ fontWeight: '500' }}>
                                                        {res.user?.name || 'Unknown'}
                                                    </TableCell>
                                                    <TableCell>{res.room?.name || t('dashboard.unknownRoom')}</TableCell>
                                                    <TableCell>{date.toLocaleDateString()}</TableCell>
                                                    <TableCell>{new Date(res.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</TableCell>
                                                    <TableCell>{new Date(res.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</TableCell>
                                                    <TableCell>
                                                        <Chip
                                                            label={t(`status.${res.status}`) || res.status}
                                                            color={
                                                                res.status === 'approved' ? 'success' :
                                                                    res.status === 'pending' ? 'warning' :
                                                                        res.status === 'rejected' ? 'error' : 'default'
                                                            }
                                                            size="small"
                                                            sx={{ borderRadius: '8px', fontWeight: 'bold' }}
                                                        />
                                                    </TableCell>
                                                    <TableCell align="right">
                                                        {res.status === 'pending' && (
                                                            <>
                                                                <Button
                                                                    size="small"
                                                                    variant="contained"
                                                                    color="success"
                                                                    onClick={() => handleReservationStatus(res._id, 'approved')}
                                                                    sx={{ minWidth: 30, borderRadius: '8px', mr: 1, textTransform: 'none' }}
                                                                >
                                                                    {t('admin.approve')}
                                                                </Button>
                                                                <Button
                                                                    size="small"
                                                                    variant="outlined"
                                                                    color="error"
                                                                    onClick={() => handleReservationStatus(res._id, 'rejected')}
                                                                    sx={{ minWidth: 30, borderRadius: '8px', mr: 1, textTransform: 'none' }}
                                                                >
                                                                    {t('admin.reject')}
                                                                </Button>
                                                            </>
                                                        )}
                                                        {res.status === 'approved' && (
                                                            <Button
                                                                size="small"
                                                                variant="outlined"
                                                                color="error"
                                                                onClick={() => handleReservationStatus(res._id, 'rejected')}
                                                                sx={{ minWidth: 30, borderRadius: '8px', mr: 1, textTransform: 'none' }}
                                                            >
                                                                {t('admin.reject')}
                                                            </Button>
                                                        )}
                                                        <Tooltip title={t('common.delete')}>
                                                            <IconButton
                                                                onClick={() => handleReservationDelete(res._id)}
                                                                sx={{ bgcolor: 'error.light', color: 'error.contrastText', '&:hover': { bgcolor: 'error.main' }, width: 32, height: 32 }}
                                                            >
                                                                <DeleteIcon fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })}
                                        {reservations.length === 0 && (
                                            <TableRow>
                                                <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                                                    <Typography color="text.secondary">{t('common.noData')}</Typography>
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </>
                    )}
                </Container>
            </Box>
        </div>
    );
}