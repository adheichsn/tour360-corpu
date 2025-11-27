import Viewer from '../viewer';

const theaterRooms = [
    {
        id: 'theater',
        name: 'Theater of WinDigital',
        gallery: [
            { id: 'theater-1', type: 'panorama', src: '/ToW/Gedung B - Theater of WINDIGITAL - Lobby - 1.jpg', alt: 'Theater 360 #1' },
            { id: 'theater-2', type: 'panorama', src: '/ToW/Gedung B - Theater of WINDIGITAL - Lobby - 2.jpg', alt: 'Theater 360 #2' },
            { id: 'theater-3', type: 'panorama', src: '/ToW/Gedung B - Theater of WINDIGITAL - Lobby - 3.jpg', alt: 'Theater 360 #3' },
            { id: 'theater-4', type: 'panorama', src: '/ToW/Gedung B - Theater of WINDIGITAL - 1.jpg', alt: 'Theater 360 #4' },
            { id: 'theater-5', type: 'panorama', src: '/ToW/Gedung B - Theater of WINDIGITAL - 2.jpg', alt: 'Theater 360 #5' },
            { id: 'theater-6', type: 'panorama', src: '/ToW/Gedung B - Theater of WINDIGITAL - 3.jpg', alt: 'Theater 360 #6' },
            { id: 'theater-7', type: 'panorama', src: '/ToW/Gedung B - Theater of WINDIGITAL - Operator - 1.jpg', alt: 'Theater 360 #7' },
        ],
    },
];

const otherRoomsLinks = [
    { href: '/theater-of-akhlak', label: 'Theater of AKHLAK' },
    { href: '/gedung-cacuk-sudarijanto', label: 'Gedung B - Cacuk Sudarijanto' },
    { href: '/gedung-f', label: 'Gedung F' },
    { href: '/sportainment', label: 'Sportainment' },
    { href: '/harmonize', label: 'Harmonize' },
    { href: '/gedung-j', label: 'Gedung J' },
    { href: '/amoeba-lounge', label: 'Amoeba Lounge' },
    { href: '/', label: 'Kembali ke beranda' },
];

export default function TheaterOfWindDigitalPage() {
    return (
        <Viewer
            rooms={theaterRooms}
            initialRoomId="theater"
            otherRooms={otherRoomsLinks}
        />
    );
}
