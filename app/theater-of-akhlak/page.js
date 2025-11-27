import Viewer from '../viewer';

const theaterRooms = [
    {
        id: 'theater',
        name: 'Theater of AKHLAK',
        gallery: [
            { id: 'theater-1', type: 'panorama', src: '/ToA/Gedung B - Theater of AKHLAK - Lobby - 1.jpg', alt: 'Theater 360 #1' },
            { id: 'theater-2', type: 'panorama', src: '/ToA/Gedung B.jpg', alt: 'Theater 360 #2' },
            { id: 'theater-3', type: 'panorama', src: '/ToA/Gedung B - Theater of AKHLAK - 2.jpg', alt: 'Theater 360 #3' },
            { id: 'theater-4', type: 'panorama', src: '/ToA/Gedung B - Theater of AKHLAK - 3.jpg', alt: 'Theater 360 #4' },
            { id: 'theater-5', type: 'panorama', src: '/ToA/Gedung B - Theater of AKHLAK - 4.jpg', alt: 'Theater 360 #5' },
            { id: 'theater-6', type: 'panorama', src: '/ToA/Gedung B - Theater of AKHLAK - 5.jpg', alt: 'Theater 360 #6' },
            { id: 'theater-7', type: 'panorama', src: '/ToA/Gedung B - Theater of AKHLAK - 6.jpg', alt: 'Theater 360 #7' },
            { id: 'theater-8', type: 'panorama', src: '/ToA/Gedung B - Theater of AKHLAK - Toilet Perempuan - 1.jpg', alt: 'Theater 360 #8' },
            { id: 'theater-9', type: 'panorama', src: '/ToA/Gedung B - Theater of AKHLAK - Toilet Pria - 1.jpg', alt: 'Theater 360 #9' },
        ],
    },
];

const otherRoomsLinks = [
    { href: '/theater-of-windigital', label: 'Theater of WinDigital' },
    { href: '/gedung-cacuk-sudarijanto', label: 'Gedung B - Cacuk Sudarijanto' },
    { href: '/gedung-f', label: 'Gedung F' },
    { href: '/sportainment', label: 'Sportainment' },
    { href: '/harmonize', label: 'Harmonize' },
    { href: '/gedung-j', label: 'Gedung J' },
    { href: '/amoeba-lounge', label: 'Amoeba Lounge' },
    { href: '/', label: 'Kembali ke beranda' },
]

export default function TheaterOfAkhlakPage() {
    return (
        <Viewer
            rooms={theaterRooms}
            initialRoomId="theater"
            otherRooms={otherRoomsLinks}
        />
    );
}
