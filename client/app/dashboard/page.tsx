'use client';

import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import ThemeToggle from '@/components/ThemeToggle';
import LanguageToggle from '@/components/LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';

interface Room {
    _id: string;
    name: string;
    capacity: number;
}

interface Reservation {
    _id: string;
    room: Room;
    purpose: string;
    startTime: string;
    endTime?: string;
    status: string;
}

export default function Dashboard() {
    const { user, logout, isLoading } = useAuth();
    const router = useRouter();
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { t } = useLanguage();

    
    const [selectedRoom, setSelectedRoom] = useState('');
    
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [purpose, setPurpose] = useState('');

    
    const [roomReservations, setRoomReservations] = useState<Reservation[]>([]);

    const fetchData = async () => {
        try {
            const [resReservations, resRooms] = await Promise.all([
                api.get('/reservations/my'),
                api.get('/rooms')
            ]);
            setReservations(resReservations.data);
            setRooms(resRooms.data);
        } catch (error) {
            console.error('Failed to fetch data', error);
        }
    };

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    
    useEffect(() => {
        const fetchAvailability = async () => {
            if (selectedRoom && date) {
                try {
                    const res = await api.get(`/reservations/room/${selectedRoom}?date=${date}`);
                    setRoomReservations(res.data);
                } catch (err) {
                    console.error(err);
                }
            } else {
                setRoomReservations([]);
            }
        };
        fetchAvailability();
    }, [selectedRoom, date]);

    const [refreshTrigger, setRefreshTrigger] = useState(0);

    useEffect(() => {
        if (user) {
            const load = async () => {
                await fetchData();
            };
            load();
        }
    }, [user, refreshTrigger]);

    const refreshData = () => setRefreshTrigger(prev => prev + 1);

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to cancel this reservation?')) {
            try {
                await api.delete(`/reservations/${id}`);
                refreshData();
            } catch (error) {
                console.error('Failed to delete reservation', error);
                alert('Failed to delete reservation');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            
            const startDateTime = new Date(`${date}T${startTime}`);
            const endDateTime = new Date(`${date}T${endTime}`);

            if (startDateTime >= endDateTime) {
                alert('End time must be after start time');
                return;
            }

            await api.post('/reservations', {
                room: selectedRoom,
                startTime: startDateTime.toISOString(),
                endTime: endDateTime.toISOString(),
                purpose
            });

            setIsModalOpen(false);
            refreshData(); 
            
            setPurpose('');
            
            setStartTime('');
            setEndTime('');
            setSelectedRoom('');
            setRoomReservations([]);
            
        } catch (error: any) {
            console.error('Reservation failed', error);
            alert(error.response?.data?.message || 'Failed to create reservation');
        }
    };

    if (isLoading || !user) return <div className="p-10 text-center">{t('common.loading')}</div>;

    const isLoadingData = !reservations && !rooms;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500 relative overflow-hidden">
            {}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 animate-gradient bg-[length:400%_400%]"></div>

            {}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-purple-300/30 dark:bg-purple-900/20 blur-[100px] animate-pulse"></div>
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-blue-300/30 dark:bg-blue-900/20 blur-[100px] animate-pulse delay-1000"></div>
            </div>

            {}
            <nav className="sticky top-0 z-50 border-b border-white/20 bg-white/60 dark:bg-black/40 backdrop-blur-xl shadow-sm transition-colors duration-300">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-auto sm:h-16 flex-col sm:flex-row items-center justify-between py-2 sm:py-0">
                        <div className="flex items-center w-full sm:w-auto justify-center sm:justify-start">
                            <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                                UniScheduler
                            </h1>
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mt-2 sm:mt-0">
                            <span className="hidden md:inline-block text-sm font-medium text-gray-700 dark:text-gray-200">
                                {t('common.welcome')}, {user?.name}
                            </span>
                            <div className="flex items-center gap-2">
                                <LanguageToggle />
                                <ThemeToggle />
                            </div>
                            <button
                                onClick={logout}
                                className="rounded-xl bg-red-500/10 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-500/20 dark:text-red-400 dark:hover:bg-red-500/20 transition-all duration-200"
                            >
                                {t('common.logout')}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {}
                <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-white tracking-tight drop-shadow-sm">
                        {t('dashboard.title')}
                    </h2>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full sm:w-auto rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 font-bold shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                        + {t('dashboard.newReservation')}
                    </button>
                </div>

                {}
                <div className="glass rounded-3xl p-4 sm:p-8 min-h-[400px]">
                    {isLoadingData ? (
                        <div className="flex justify-center py-10">
                            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600 dark:border-gray-600 dark:border-t-blue-400"></div>
                        </div>
                    ) : reservations.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="mb-6 rounded-full bg-white/50 dark:bg-gray-700/50 p-6 backdrop-blur-sm shadow-inner">
                                <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{t('dashboard.noReservations')}</h3>
                            <p className="mt-2 text-gray-600 dark:text-gray-300 max-w-sm">{t('dashboard.noReservationsDesc')}</p>
                        </div>
                    ) : (
                        <ul className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
                            {reservations.map((res: Reservation) => (
                                <li
                                    key={res._id}
                                    className="group relative overflow-hidden rounded-2xl bg-white/40 dark:bg-gray-800/40 backdrop-blur-md border border-white/50 dark:border-gray-700/50 p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:bg-white/60 dark:hover:bg-gray-800/60 hover:-translate-y-1"
                                >
                                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <svg className="w-24 h-24 text-current transform rotate-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>

                                    <div className="relative z-10 flex items-start justify-between">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {res.room?.name || t('dashboard.unknownRoom')}
                                            </h3>
                                            <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mt-1 line-clamp-1">
                                                {res.purpose}
                                            </p>
                                        </div>
                                        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm ${res.status === 'approved' ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300 border border-green-200 dark:border-green-800' :
                                            res.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800' :
                                                'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 border border-red-200 dark:border-red-800'
                                            }`}>
                                            {t(`status.${res.status}`)}
                                        </span>
                                    </div>

                                    <div className="relative z-10 mt-6 flex items-center gap-6 text-sm text-gray-600 dark:text-gray-300">
                                        <div className="flex items-center gap-2 bg-white/50 dark:bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                                            <svg className="h-4 w-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <span className="font-medium">{new Date(res.startTime).toLocaleDateString()}</span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-white/50 dark:bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                                            <svg className="h-4 w-4 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="font-medium">
                                                {new Date(res.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                                {new Date(res.endTime || res.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="relative z-10 mt-6 pt-4 border-t border-gray-200/50 dark:border-gray-700/50 flex justify-end">
                                        <button
                                            onClick={() => handleDelete(res._id)}
                                            className="text-sm font-semibold text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors flex items-center gap-1"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                            {t('dashboard.cancelReservation')}
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </main>

            {}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm transition-all duration-300">
                    <div className="w-full max-w-md glass rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200">
                        <div className="mb-6 flex items-center justify-between border-b border-gray-200/30 dark:border-gray-700/30 pb-4">
                            <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                                {t('dashboard.bookRoom')}
                            </h3>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="rounded-full p-2 hover:bg-gray-100/50 dark:hover:bg-gray-700/50 transition-colors"
                            >
                                <svg className="w-6 h-6 text-gray-500 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">{t('dashboard.selectRoom')}</label>
                                <select
                                    value={selectedRoom}
                                    onChange={(e) => setSelectedRoom(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 px-4 py-3 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-gray-400"
                                    required
                                >
                                    <option value="">{t('dashboard.chooseRoom')}</option>
                                    {rooms.map(room => (
                                        <option key={room._id} value={room._id} className="text-gray-900">
                                            {room.name} ({t('admin.capacity')}: {room.capacity})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">{t('dashboard.date')}</label>
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 px-4 py-3 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                    required
                                />
                            </div>

                            {selectedRoom && date && (
                                <div className="rounded-xl bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 p-4 backdrop-blur-sm">
                                    <h4 className="mb-2 text-sm font-bold text-blue-800 dark:text-blue-300">{t('dashboard.availability')} {date}:</h4>
                                    {roomReservations.length === 0 ? (
                                        <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            {t('dashboard.freeAllDay')}
                                        </p>
                                    ) : (
                                        <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                                            {roomReservations.map((res, idx) => {
                                                const start = new Date(res.startTime);
                                                const end = new Date(res.endTime || res.startTime);
                                                return (
                                                    <div key={idx} className="flex justify-between items-center rounded-lg bg-red-100/80 dark:bg-red-900/40 px-3 py-2 text-xs font-medium text-red-800 dark:text-red-200">
                                                        <span>{t('dashboard.reserved')}</span>
                                                        <span>
                                                            {start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                                            {end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">{t('dashboard.startTime')}</label>
                                    <input
                                        type="time"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                        className="w-full rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 px-4 py-3 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                        required
                                    />
                                </div>
                                <div className="w-1/2">
                                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">{t('dashboard.endTime')}</label>
                                    <input
                                        type="time"
                                        value={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                        className="w-full rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 px-4 py-3 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200">{t('dashboard.purpose')}</label>
                                <textarea
                                    value={purpose}
                                    onChange={(e) => setPurpose(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white/50 dark:bg-gray-800/50 px-4 py-3 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                    rows={3}
                                    required
                                    placeholder={t('dashboard.purposePlaceholder')}
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="rounded-xl px-6 py-2.5 font-semibold text-gray-600 hover:bg-gray-100/50 dark:text-gray-300 dark:hover:bg-gray-700/50 transition-colors"
                                >
                                    {t('common.cancel')}
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2.5 font-bold shadow-lg hover:shadow-blue-500/30 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                                >
                                    {t('dashboard.confirmBooking')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}