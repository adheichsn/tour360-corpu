import Viewer from '../viewer';

const harmonizeRooms = [
    {
        id: 'lobby-atas',
        name: 'Gedung I - Lobby Atas',
        label: 'Lobby Atas',
        gallery: [
            {
                id: 'lobby-atas-siang-1',
                type: 'panorama',
                src: '/harmonize/Gedung I - Lobby Atas - Siang - 1.jpg',
                alt: 'Lobby Atas Siang 360 #1',
            },
            {
                id: 'lobby-atas-malam-1',
                type: 'panorama',
                src: '/harmonize/Gedung I - Lobby Atas - Malam - 1.jpg',
                alt: 'Lobby Atas Malam 360 #1',
            },
        ],
    },
    {
        id: 'lobby-bawah',
        name: 'Gedung I - Lobby Bawah',
        label: 'Lobby Bawah',
        gallery: [
            {
                id: 'lobby-bawah-1',
                type: 'panorama',
                src: '/harmonize/Gedung I - Lobby Bawah - 1.jpg',
                alt: 'Lobby Bawah 360 #1',
            },
        ],
    },
    {
        id: 'hall',
        name: 'Gedung I - Harmonize Hall (Kawasan Depan)',
        label: 'Hall - Kawasan Depan',
        gallery: [
            {
                id: 'hall-1',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Hall - Kawasan Depan - 1.jpg',
                alt: 'Harmonize Hall Kawasan Depan 360 #1',
            },
            {
                id: 'hall-2',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Hall - Kawasan Depan - 2.jpg',
                alt: 'Harmonize Hall Kawasan Depan 360 #2',
            },
        ],
    },
    {
        id: 'barat-lantai-1',
        name: 'Gedung I - Harmonize Barat (Lantai 1)',
        label: 'Barat - Lantai 1',
        gallery: [
            {
                id: 'barat-l1-1',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Barat (Lantai 1) - 1.jpg',
                alt: 'Harmonize Barat Lantai 1 360 #1',
            },
            {
                id: 'barat-l1-2',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Barat (Lantai 1) - 2.jpg',
                alt: 'Harmonize Barat Lantai 1 360 #2',
            },
            {
                id: 'barat-l1-3',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Barat (Lantai 1) - 3.jpg',
                alt: 'Harmonize Barat Lantai 1 360 #3',
            },
        ],
    },
    {
        id: 'timur-lantai-1',
        name: 'Gedung I - Harmonize Timur (Lantai 1)',
        label: 'Timur - Lantai 1',
        gallery: [
            {
                id: 'timur-l1-1',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Timur (Lantai 1) - 1.jpg',
                alt: 'Harmonize Timur Lantai 1 360 #1',
            },
            {
                id: 'timur-l1-2',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Timur (Lantai 1) - 2.jpg',
                alt: 'Harmonize Timur Lantai 1 360 #2',
            },
            {
                id: 'timur-l1-3',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Timur (Lantai 1) - 3.jpg',
                alt: 'Harmonize Timur Lantai 1 360 #3',
            },
        ],
    },
    {
        id: 'timur-lantai-2',
        name: 'Gedung I - Harmonize Timur (Lantai 2)',
        label: 'Timur - Lantai 2',
        gallery: [
            {
                id: 'timur-l2-1',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Timur (Lantai 2) - 1.jpg',
                alt: 'Harmonize Timur Lantai 2 360 #1',
            },
            {
                id: 'timur-l2-2',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Timur (Lantai 2) - 2.jpg',
                alt: 'Harmonize Timur Lantai 2 360 #2',
            },
            {
                id: 'timur-l2-3',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Timur (Lantai 2) - 3.jpg',
                alt: 'Harmonize Timur Lantai 2 360 #3',
            },
            {
                id: 'timur-l2-4',
                type: 'panorama',
                src: '/harmonize/Gedung I - Harmonize Timur (Lantai 2) - 4.jpg',
                alt: 'Harmonize Timur Lantai 2 360 #4',
            },
        ],
    },
    {
        id: 'inex-room',
        name: 'Gedung I - InEx Room',
        label: 'InEx Room',
        gallery: [
            {
                id: 'inex-1',
                type: 'panorama',
                src: '/harmonize/Gedung I - InEx Room - 1.jpg',
                alt: 'InEx Room 360 #1',
            },
            {
                id: 'inex-2',
                type: 'panorama',
                src: '/harmonize/Gedung I - InEx Room - 2.jpg',
                alt: 'InEx Room 360 #2',
            },
            {
                id: 'inex-3',
                type: 'panorama',
                src: '/harmonize/Gedung I - InEx Room - 3.jpg',
                alt: 'InEx Room 360 #3',
            },
            {
                id: 'inex-4',
                type: 'panorama',
                src: '/harmonize/Gedung I - InEx Room - 4.jpg',
                alt: 'InEx Room 360 #4',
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
    { href: '/amoeba-lounge', label: 'Amoeba Lounge' },
    { href: '/', label: 'Kembali ke beranda' },
]

export default function HarmonizePage() {
    return (
        <Viewer
            rooms={harmonizeRooms}
            initialRoomId="lobby-atas"
            otherRooms={otherRoomsLinks}
        />
    );
}
