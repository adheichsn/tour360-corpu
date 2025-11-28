import Viewer from '../viewer';

const cacukRooms = [
    {
        id: 'theater',
        name: 'Gedung Cacuk Sudarijanto - Lobby',
        label: 'Lobby',
        gallery: [
            { id: 'theater-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Lobby%20Depan%20-%201.jpg', alt: 'Lobby 360 #1' },
            { id: 'theater-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Lobby%20Ruangan%20(Ada%20Orang)%20-%201.jpg', alt: 'Lobby 360 #2' },
            { id: 'theater-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Lobby%20Ruangan%20(Ada%20Orang)%20-%202.jpg', alt: 'Lobby 360 #3' },
            { id: 'theater-4', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Lobby%20Ruangan%20(Tanpa%20Orang)%20-%201.jpg', alt: 'Lobby 360 #4' },
        ],
    },
    {
        id: 'teachingroom',
        name: 'Gedung Cacuk Sudarijanto - Teaching Room',
        label: 'Teaching Room',
        gallery: [
            { id: 'teachingroom-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Teaching%20Room%20(Lobby)%20-%201.jpg', alt: 'Teaching Room 360 #1' },
            { id: 'teachingroom-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Teaching%20Room%20-%201.jpg', alt: 'Teaching Room 360 #2' },
        ],
    },
    {
        id: 'room201',
        name: 'Gedung Cacuk Sudarijanto - Room 201',
        label: 'Room 201',
        gallery: [
            { id: 'room201-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20201%20-%201.jpg', alt: 'Room 201 360 #1' },
            { id: 'room201-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20201%20-%202.jpg', alt: 'Room 201 360 #2' },
        ],
    },
    {
        id: 'room202',
        name: 'Gedung Cacuk Sudarijanto - Room 202',
        label: 'Room 202',
        gallery: [
            { id: 'room202-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20202%20-%201.jpg', alt: 'Room 202 360 #1' },
            { id: 'room202-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20202%20-%202.jpg', alt: 'Room 202 360 #2' },
            { id: 'room202-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20202%20-%203.jpg', alt: 'Room 202 360 #3' },
        ],
    },
    {
        id: 'room203',
        name: 'Gedung Cacuk Sudarijanto - Room 203',
        label: 'Room 203',
        gallery: [
            { id: 'room203-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20203%20-%201.jpg', alt: 'Room 203 360 #1' },
            { id: 'room203-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20203%20-%202.jpg', alt: 'Room 203 360 #2' },
            { id: 'room203-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20203%20-%203.jpg', alt: 'Room 203 360 #3' },
        ],
    },
    {
        id: 'room204',
        name: 'Gedung Cacuk Sudarijanto - Room 204',
        label: 'Room 204',
        gallery: [
            { id: 'room204-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20204%20-%201.jpg', alt: 'Room 204 360 #1' },
            { id: 'room204-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20204%20-%202.jpg', alt: 'Room 204 360 #2' },
            { id: 'room204-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20204%20-%203.jpg', alt: 'Room 204 360 #3' },
        ],
    },
    {
        id: 'room205',
        name: 'Gedung Cacuk Sudarijanto - Room 205 (Lesehan)',
        label: 'Room 205 (Lesehan)',
        gallery: [
            { id: 'room205-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20205%20(Lesehan)%20-%201.jpg', alt: 'Room 205 360 #1' },
            { id: 'room205-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20205%20(Lesehan)%20-%202.jpg', alt: 'Room 205 360 #2' },
            { id: 'room205-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20205%20(Lesehan)%20-%203.jpg', alt: 'Room 205 360 #3' },
            { id: 'room205-4', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20205%20(Lesehan)%20-%204.jpg', alt: 'Room 205 360 #4' },
        ],
    },
    {
        id: 'room206',
        name: 'Gedung Cacuk Sudarijanto - Room 206 & 207',
        label: 'Room 206 & 207',
        gallery: [
            { id: 'room206-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20206%20&%20207%20-%201.jpg', alt: 'Room 206 & 207 360 #1' },
            { id: 'room206-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20206%20&%20207%20-%202.jpg', alt: 'Room 206 & 207 360 #2' },
            { id: 'room206-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/cacuk/Gedung%20E%20-%20Room%20206%20&%20207%20-%203.jpg', alt: 'Room 206 & 207 360 #3' },
        ],
    },
];

const otherRoomsLinks = [
    { href: '/theater-of-windigital', label: 'Theater of WinDigital' },
    { href: '/theater-of-akhlak', label: 'Theater of AKHLAK' },
    { href: '/gedung-f', label: 'Gedung F' },
    { href: '/gedung-j', label: 'Gedung J' },
    { href: '/amoeba-lounge', label: 'Amoeba Lounge' },
    { href: '/', label: 'Kembali ke beranda' },
]

export default function CacukSudarijantoPage() {
    return (
        <Viewer
            rooms={cacukRooms}
            initialRoomId="theater"
            otherRooms={otherRoomsLinks}
        />
    );
}
