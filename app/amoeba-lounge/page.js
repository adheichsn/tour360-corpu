import Viewer from '../viewer';

const amoebaLoungeRooms = [
    {
        id: 'lobby',
        name: 'Gedung R - Amoeba Lounge - Lobby',
        label: 'Lobby',
        gallery: [
            {
                id: 'lobby-1',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/amoeba-lounge/Gedung%20R%20-%20Amoeba%20Lounge%20-%20Lobby%20-%201.jpg',
                alt: 'Amoeba Lounge Lobby 360 #1',
            },
        ],
    },
    {
        id: 'amoeba-lounge',
        name: 'Gedung R - Amoeba Lounge',
        label: 'Amoeba Lounge',
        gallery: [
            {
                id: 'amoeba-1',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/amoeba-lounge/Gedung%20R%20-%20Amoeba%20Lounge%20-%201.jpg',
                alt: 'Amoeba Lounge 360 #1',
            },
            {
                id: 'amoeba-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/amoeba-lounge/Gedung%20R%20-%20Amoeba%20Lounge%20-%202.jpg',
                alt: 'Amoeba Lounge 360 #2',
            },
            {
                id: 'amoeba-3',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/amoeba-lounge/Gedung%20R%20-%20Amoeba%20Lounge%20-%203.jpg',
                alt: 'Amoeba Lounge 360 #3',
            },
            {
                id: 'amoeba-4',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/amoeba-lounge/Gedung%20R%20-%20Amoeba%20Lounge%20-%203.jpg',
                alt: 'Amoeba Lounge 360 #4',
            },
        ],
    },
];

const otherRoomsLinks = [
    { href: '/theater-of-windigital', label: 'Theater of WinDigital' },
    { href: '/theater-of-akhlak', label: 'Theater of AKHLAK' },
    { href: '/gedung-cacuk-sudarijanto', label: 'Gedung B - Cacuk Sudarijanto' },
    { href: '/gedung-f', label: 'Gedung F' },
    { href: '/gedung-j', label: 'Gedung J' },
    { href: '/', label: 'Kembali ke beranda' },
]

export default function AmoebaLoungePage() {
    return (
        <Viewer
            rooms={amoebaLoungeRooms}
            initialRoomId="lobby"
            otherRooms={otherRoomsLinks}
        />
    );
}
