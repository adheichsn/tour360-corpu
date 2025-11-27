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
                src: '/amoeba-lounge/Gedung R - Amoeba Lounge - Lobby - 1.jpg',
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
                src: '/amoeba-lounge/Gedung R - Amoeba Lounge - 1.jpg',
                alt: 'Amoeba Lounge 360 #1',
            },
            {
                id: 'amoeba-2',
                type: 'panorama',
                src: '/amoeba-lounge/Gedung R - Amoeba Lounge - 2.jpg',
                alt: 'Amoeba Lounge 360 #2',
            },
            {
                id: 'amoeba-3',
                type: 'panorama',
                src: '/amoeba-lounge/Gedung R - Amoeba Lounge - 3.jpg',
                alt: 'Amoeba Lounge 360 #3',
            },
            {
                id: 'amoeba-4',
                type: 'panorama',
                src: '/amoeba-lounge/Gedung R - Amoeba Lounge - 4.jpg',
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
