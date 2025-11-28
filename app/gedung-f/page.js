import Viewer from '../viewer';

const gedungf = [
    {
        id: 'depan',
        name: 'Gedung F',
        label: 'Lobby',
        gallery: [
            { id: 'gedung-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Kawasan%20Depan%20-%201.jpg', alt: 'Lobby 360 #1' },
            { id: 'gedung-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Kawasan%20Depan%20-%202.jpg', alt: 'Lobby 360 #2' },
            { id: 'gedung-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Lobby%20Ruangan%20-%201.jpg', alt: 'Lobby 360 #3' },
        ],
    },
    {
        id: 'room104',
        name: 'Gedung F - Room 104',
        label: 'Room 104',
        gallery: [
            { id: 'room104-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20104%20-%201.jpg', alt: 'Room 201 360 #1' },
            { id: 'room104-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20104%20-%202.jpg', alt: 'Room 201 360 #2' },
            { id: 'room104-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20104%20-%203.jpg', alt: 'Room 201 360 #3' },
        ],
    },
    {
        id: 'room105',
        name: 'Gedung F - Room 105',
        label: 'Room 105',
        gallery: [
            { id: 'room105-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20105%20-%201.jpg', alt: 'Room 201 360 #1' },
            { id: 'room105-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20105%20-%202.jpg', alt: 'Room 201 360 #2' },
            { id: 'room105-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20105%20-%203.jpg', alt: 'Room 201 360 #3' },
        ],
    },
        {
        id: 'room106',
        name: 'Gedung F - Room 106',
        label: 'Room 106',
        gallery: [
            { id: 'room106-1', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20106%20-%201.jpg', alt: 'Room 201 360 #1' },
            { id: 'room106-2', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20106%20-%202.jpg', alt: 'Room 201 360 #2' },
            { id: 'room106-3', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20106%20-%203.jpg', alt: 'Room 201 360 #3' },
            { id: 'room106-5', type: 'panorama', src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungf/Gedung%20F%20-%20Room%20106%20-%204.jpg', alt: 'Room 201 360 #4' },
        ],
    },
];

const otherRoomsLinks = [
    { href: '/theater-of-windigital', label: 'Theater of WinDigital' },
    { href: '/theater-of-akhlak', label: 'Theater of AKHLAK' },
    { href: '/gedung-cacuk-sudarijanto', label: 'Gedung B - Cacuk Sudarijanto' },
    { href: '/gedung-j', label: 'Gedung J' },
    { href: '/amoeba-lounge', label: 'Amoeba Lounge' },
    { href: '/', label: 'Kembali ke beranda' },
]

export default function gedungFPage() {
    return (
        <Viewer
            rooms={gedungf}
            initialRoomId="theater"
            otherRooms={otherRoomsLinks}
        />
    );
}
