import Viewer from '../viewer';

const gedungf = [
    {
        id: 'depan',
        name: 'Gedung F',
        label: 'Lobby',
        gallery: [
            { id: 'gedung-1', type: 'panorama', src: '/gedungf/Gedung F - Kawasan Depan - 1.jpg', alt: 'Lobby 360 #1' },
            { id: 'gedung-2', type: 'panorama', src: '/gedungf/Gedung F - Kawasan Depan - 2.jpg', alt: 'Lobby 360 #2' },
            { id: 'gedung-3', type: 'panorama', src: '/gedungf/Gedung F - Lobby Ruangan - 1.jpg', alt: 'Lobby 360 #3' },
        ],
    },
    {
        id: 'room104',
        name: 'Gedung F - Room 104',
        label: 'Room 104',
        gallery: [
            { id: 'room104-1', type: 'panorama', src: '/gedungf/Gedung F - Room 104 - 1.jpg', alt: 'Room 201 360 #1' },
            { id: 'room104-2', type: 'panorama', src: '/gedungf/Gedung F - Room 104 - 2.jpg', alt: 'Room 201 360 #2' },
            { id: 'room104-3', type: 'panorama', src: '/gedungf/Gedung F - Room 104 - 3.jpg', alt: 'Room 201 360 #3' },
        ],
    },
    {
        id: 'room105',
        name: 'Gedung F - Room 105',
        label: 'Room 105',
        gallery: [
            { id: 'room105-1', type: 'panorama', src: '/gedungf/Gedung F - Room 105 - 1.jpg', alt: 'Room 201 360 #1' },
            { id: 'room105-2', type: 'panorama', src: '/gedungf/Gedung F - Room 105 - 2.jpg', alt: 'Room 201 360 #2' },
            { id: 'room105-3', type: 'panorama', src: '/gedungf/Gedung F - Room 105 - 3.jpg', alt: 'Room 201 360 #3' },
        ],
    },
        {
        id: 'room106',
        name: 'Gedung F - Room 106',
        label: 'Room 106',
        gallery: [
            { id: 'room106-1', type: 'panorama', src: '/gedungf/Gedung F - Room 106 - 1.jpg', alt: 'Room 201 360 #1' },
            { id: 'room106-2', type: 'panorama', src: '/gedungf/Gedung F - Room 106 - 2.jpg', alt: 'Room 201 360 #2' },
            { id: 'room106-3', type: 'panorama', src: '/gedungf/Gedung F - Room 106 - 3.jpg', alt: 'Room 201 360 #3' },
            { id: 'room106-5', type: 'panorama', src: '/gedungf/Gedung F - Room 106 - 4.jpg', alt: 'Room 201 360 #4' },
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
