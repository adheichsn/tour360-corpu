import Viewer from '../viewer';

const sportainmentRooms = [
    {
        id: 'lobby',
        name: 'Sportainment - Lobby',
        label: 'Lobby',
        gallery: [
            {
                id: 'lobby-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Lobby-1.jpg',
                alt: 'Sportainment Lobby 360 #1',
            },
            {
                id: 'lobby-2',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Lobby-2.jpg',
                alt: 'Sportainment Lobby 360 #2',
            },
        ],
    },
    {
        id: 'lower-lobby',
        name: 'Sportainment - Lower Lobby',
        label: 'Lower Lobby',
        gallery: [
            {
                id: 'lower-lobby-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Lobby Bawah-1.jpg',
                alt: 'Sportainment Lower Lobby 360 #1',
            },
            {
                id: 'lower-lobby-2',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Lobby Bawah-2.jpg',
                alt: 'Sportainment Lower Lobby 360 #2',
            },
        ],
    },
    {
        id: 'tennis-court',
        name: 'Sportainment - Tennis Court',
        label: 'Tennis Court',
        gallery: [
            {
                id: 'tennis-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen - Tennis - 1.jpg',
                alt: 'Sportainment Tennis Court 360 #1',
            },
            {
                id: 'tennis-2',
                type: 'panorama',
                src: '/sportainment/Sportaimen - Tennis - 2.jpg',
                alt: 'Sportainment Tennis Court 360 #2',
            },
            {
                id: 'tennis-3',
                type: 'panorama',
                src: '/sportainment/Sportaimen - Tennis - 3.jpg',
                alt: 'Sportainment Tennis Court 360 #3',
            },
            {
                id: 'tennis-4',
                type: 'panorama',
                src: '/sportainment/Sportaimen - Tennis - 4.jpg',
                alt: 'Sportainment Tennis Court 360 #4',
            },
        ],
    },
    {
        id: 'badminton-court',
        name: 'Sportainment - Badminton Court',
        label: 'Badminton Court',
        gallery: [
            {
                id: 'badminton-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Badminton-1.jpg',
                alt: 'Sportainment Badminton Court 360 #1',
            },
            {
                id: 'badminton-2',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Badminton-2.jpg',
                alt: 'Sportainment Badminton Court 360 #2',
            },
            {
                id: 'badminton-3',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Badminton-3.jpg',
                alt: 'Sportainment Badminton Court 360 #3',
            },
            {
                id: 'badminton-4',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Badminton-4.jpg',
                alt: 'Sportainment Badminton Court 360 #4',
            },
        ],
    },
    {
        id: 'badminton-night',
        name: 'Sportainment - Badminton Court (Night)',
        label: 'Badminton Court (Night)',
        gallery: [
            {
                id: 'badminton-night-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Badminton-Malam-1.jpg',
                alt: 'Sportainment Badminton Court Night 360 #1',
            },
            {
                id: 'badminton-night-2',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Badminton-Malam-2.jpg',
                alt: 'Sportainment Badminton Court Night 360 #2',
            },
            {
                id: 'badminton-night-3',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Badminton-Malam-3.jpg',
                alt: 'Sportainment Badminton Court Night 360 #3',
            },
        ],
    },
    {
        id: 'gym',
        name: 'Sportainment - Gym',
        label: 'Gym',
        gallery: [
            {
                id: 'gym-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-GYM-1.jpg',
                alt: 'Sportainment Gym 360 #1',
            },
            {
                id: 'gym-2',
                type: 'panorama',
                src: '/sportainment/Sportaimen-GYM-2.jpg',
                alt: 'Sportainment Gym 360 #2',
            },
        ],
    },
    {
        id: 'prayer-room',
        name: 'Sportainment - Prayer Room (Mushola)',
        label: 'Prayer Room',
        gallery: [
            {
                id: 'prayer-room-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Musola-1.jpg',
                alt: 'Sportainment Prayer Room 360 #1',
            },
        ],
    },
    {
        id: 'karaoke-room',
        name: 'Sportainment - Karaoke Room',
        label: 'Karaoke Room',
        gallery: [
            {
                id: 'karaoke-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Ruang Karoke-1.jpg',
                alt: 'Sportainment Karaoke Room 360 #1',
            },
            {
                id: 'karaoke-2',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Ruang Karoke-2.jpg',
                alt: 'Sportainment Karaoke Room 360 #2',
            },
        ],
    },
    {
        id: 'music-room',
        name: 'Sportainment - Music Room',
        label: 'Music Room',
        gallery: [
            {
                id: 'music-room-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Ruang Musik-1.jpg',
                alt: 'Sportainment Music Room 360 #1',
            },
        ],
    },
    {
        id: 'vip-room',
        name: 'Sportainment - VIP Room',
        label: 'VIP Room',
        gallery: [
            {
                id: 'vip-room-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Ruang VIP-1.jpg',
                alt: 'Sportainment VIP Room 360 #1',
            },
        ],
    },
    {
        id: 'gym-toilet',
        name: 'Sportainment - Gym Toilet',
        label: 'Gym Toilet',
        gallery: [
            {
                id: 'gym-toilet-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Toilet GYM-1.jpg',
                alt: 'Sportainment Gym Toilet 360 #1',
            },
        ],
    },
    {
        id: 'vip-toilet',
        name: 'Sportainment - VIP Toilet',
        label: 'VIP Toilet',
        gallery: [
            {
                id: 'vip-toilet-1',
                type: 'panorama',
                src: '/sportainment/Sportaimen-Toilet VIP-1.jpg',
                alt: 'Sportainment VIP Toilet 360 #1',
            },
        ],
    },
];

const otherRoomsLinks = [
    { href: '/theater-of-windigital', label: 'Theater of WinDigital' },
    { href: '/theater-of-akhlak', label: 'Theater of AKHLAK' },
    { href: '/gedung-cacuk-sudarijanto', label: 'Gedung B - Cacuk Sudarijanto' },
    { href: '/gedung-f', label: 'Gedung F' },
    { href: '/harmonize', label: 'Harmonize' },
    { href: '/gedung-j', label: 'Gedung J' },
    { href: '/amoeba-lounge', label: 'Amoeba Lounge' },
    { href: '/', label: 'Kembali ke beranda' },
]

export default function SportainmentPage() {
    return (
        <Viewer
            rooms={sportainmentRooms}
            initialRoomId="lobby"
            otherRooms={otherRoomsLinks}
        />
    );
}
