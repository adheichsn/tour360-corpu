import Viewer from '../viewer';

const gedungJRooms = [
    {
        id: 'kawasan-depan',
        name: 'Gedung J - Kawasan Depan',
        label: 'Kawasan Depan',
        gallery: [
            {
                id: 'kawasan-depan-1',
                type: 'panorama',
                src: '/gedungj/Gedung J - Kawasan Depan - 1.jpg',
                alt: 'Gedung J Kawasan Depan 360 #1',
            },
        ],
    },
    {
        id: 'lobby',
        name: 'Gedung J - Lobby',
        label: 'Lobby',
        gallery: [
            {
                id: 'lobby-ada-orang-1',
                type: 'panorama',
                src: '/gedungj/Gedung J - Lobby Ada Orang - 1.jpg',
                alt: 'Lobby Gedung J (Ada Orang) 360 #1',
            },
            {
                id: 'lobby-ruangan-1',
                type: 'panorama',
                src: '/gedungj/Gedung J - Lobby Ruangan - 1.jpg',
                alt: 'Lobby Gedung J Ruangan 360 #1',
            },
            {
                id: 'lobby-tanpa-orang-1',
                type: 'panorama',
                src: '/gedungj/Gedung J - Lobby Tanpa Orang - 1.jpg',
                alt: 'Lobby Gedung J (Tanpa Orang) 360 #1',
            },
        ],
    },
    {
        id: 'room109',
        name: 'Gedung J - Room 109',
        label: 'Room 109',
        gallery: [
            {
                id: 'room109-1',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 109 - 1.jpg',
                alt: 'Room 109 Gedung J 360 #1',
            },
            {
                id: 'room109-2',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 109 - 2.jpg',
                alt: 'Room 109 Gedung J 360 #2',
            },
            {
                id: 'room109-3',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 109 - 3.jpg',
                alt: 'Room 109 Gedung J 360 #3',
            },
            {
                id: 'room109-4',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 109 - 4.jpg',
                alt: 'Room 109 Gedung J 360 #4',
            },
        ],
    },
    {
        id: 'room110',
        name: 'Gedung J - Room 110',
        label: 'Room 110',
        gallery: [
            {
                id: 'room110-1',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 110 - 1.jpg',
                alt: 'Room 110 Gedung J 360 #1',
            },
            {
                id: 'room110-2',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 110 - 2.jpg',
                alt: 'Room 110 Gedung J 360 #2',
            },
            {
                id: 'room110-3',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 110 - 3.jpg',
                alt: 'Room 110 Gedung J 360 #3',
            },
            {
                id: 'room110-4',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 110 - 4.jpg',
                alt: 'Room 110 Gedung J 360 #4',
            },
            {
                id: 'room110-5',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 110 - 5.jpg',
                alt: 'Room 110 Gedung J 360 #5',
            },
            {
                id: 'room110-6',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 110 - 6.jpg',
                alt: 'Room 110 Gedung J 360 #6',
            },
        ],
    },
    {
        id: 'room111',
        name: 'Gedung J - Room 111',
        label: 'Room 111',
        gallery: [
            {
                id: 'room111-1',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 111 - 1.jpg',
                alt: 'Room 111 Gedung J 360 #1',
            },
            {
                id: 'room111-2',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 111 - 2.jpg',
                alt: 'Room 111 Gedung J 360 #2',
            },
            {
                id: 'room111-3',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 111 - 3.jpg',
                alt: 'Room 111 Gedung J 360 #3',
            },
            {
                id: 'room111-4',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 111 - 4.jpg',
                alt: 'Room 111 Gedung J 360 #4',
            },
            {
                id: 'room111-5',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 111 - 5.jpg',
                alt: 'Room 111 Gedung J 360 #5',
            },
            {
                id: 'room111-6',
                type: 'panorama',
                src: '/gedungj/Gedung J - Room 111 - 6.jpg',
                alt: 'Room 111 Gedung J 360 #6',
            },
        ],
    },
];

const otherRoomsLinks = [
    { href: '/theater-of-windigital', label: 'Theater of WinDigital' },
    { href: '/theater-of-akhlak', label: 'Theater of AKHLAK' },
    { href: '/gedung-cacuk-sudarijanto', label: 'Gedung B - Cacuk Sudarijanto' },
    { href: '/gedung-f', label: 'Gedung F' },
    { href: '/amoeba-lounge', label: 'Amoeba Lounge' },
    { href: '/', label: 'Kembali ke beranda' },
]
export default function GedungJPage() {
    return (
        <Viewer
            rooms={gedungJRooms}
            initialRoomId="lobby"
            otherRooms={otherRoomsLinks}
        />
    );
}
