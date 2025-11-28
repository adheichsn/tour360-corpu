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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Lobby%20Atas%20-%20Siang%20-%201.jpg',
                alt: 'Lobby Atas Siang 360 #1',
            },
            {
                id: 'lobby-atas-malam-1',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Lobby%20Atas%20-%20Malam%20-%201.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Lobby%20Bawah%20-%201.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Hall%20-%20Kawasan%20Depan%20-%201.jpg',
                alt: 'Harmonize Hall Kawasan Depan 360 #1',
            },
            {
                id: 'hall-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Hall%20-%20Kawasan%20Depan%20-%202.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Barat%20(Lantai%201)%20-%201.jpg',
                alt: 'Harmonize Barat Lantai 1 360 #1',
            },
            {
                id: 'barat-l1-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Barat%20(Lantai%201)%20-%202.jpg',
                alt: 'Harmonize Barat Lantai 1 360 #2',
            },
            {
                id: 'barat-l1-3',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Barat%20(Lantai%201)%20-%203.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Timur%20(Lantai%201)%20-%201.jpg',
                alt: 'Harmonize Timur Lantai 1 360 #1',
            },
            {
                id: 'timur-l1-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Timur%20(Lantai%201)%20-%202.jpg',
                alt: 'Harmonize Timur Lantai 1 360 #2',
            },
            {
                id: 'timur-l1-3',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Timur%20(Lantai%201)%20-%203.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Timur%20(Lantai%202)%20-%201.jpgg',
                alt: 'Harmonize Timur Lantai 2 360 #1',
            },
            {
                id: 'timur-l2-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Timur%20(Lantai%202)%20-%202.jpg',
                alt: 'Harmonize Timur Lantai 2 360 #2',
            },
            {
                id: 'timur-l2-3',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Timur%20(Lantai%202)%20-%203.jpg',
                alt: 'Harmonize Timur Lantai 2 360 #3',
            },
            {
                id: 'timur-l2-4',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20Harmonize%20Timur%20(Lantai%202)%20-%204.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20InEx%20Room%20-%201.jpg',
                alt: 'InEx Room 360 #1',
            },
            {
                id: 'inex-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20InEx%20Room%20-%202.jpg',
                alt: 'InEx Room 360 #2',
            },
            {
                id: 'inex-3',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20InEx%20Room%20-%203.jpg',
                alt: 'InEx Room 360 #3',
            },
            {
                id: 'inex-4',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/harmonize/Gedung%20I%20-%20InEx%20Room%20-%204.jpg',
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
