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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Kawasan%20Depan%20-%201.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Lobby%20Ada%20Orang%20-%201.jpg',
                alt: 'Lobby Gedung J (Ada Orang) 360 #1',
            },
            {
                id: 'lobby-ruangan-1',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Lobby%20Ruangan%20-%201.jpg',
                alt: 'Lobby Gedung J Ruangan 360 #1',
            },
            {
                id: 'lobby-tanpa-orang-1',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Lobby%20Tanpa%20Orang%20-%201.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20109%20-%201.jpg',
                alt: 'Room 109 Gedung J 360 #1',
            },
            {
                id: 'room109-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20109%20-%202.jpg',
                alt: 'Room 109 Gedung J 360 #2',
            },
            {
                id: 'room109-3',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20109%20-%203.jpg',
                alt: 'Room 109 Gedung J 360 #3',
            },
            {
                id: 'room109-4',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20109%20-%204.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20110%20-%201.jpg',
                alt: 'Room 110 Gedung J 360 #1',
            },
            {
                id: 'room110-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20110%20-%202.jpg',
                alt: 'Room 110 Gedung J 360 #2',
            },
            {
                id: 'room110-3',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20110%20-%203.jpg',
                alt: 'Room 110 Gedung J 360 #3',
            },
            {
                id: 'room110-4',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20110%20-%204.jpg',
                alt: 'Room 110 Gedung J 360 #4',
            },
            {
                id: 'room110-5',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20110%20-%205.jpg',
                alt: 'Room 110 Gedung J 360 #5',
            },
            {
                id: 'room110-6',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20110%20-%206.jpg',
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
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20111%20-%201.jpg',
                alt: 'Room 111 Gedung J 360 #1',
            },
            {
                id: 'room111-2',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20111%20-%202.jpg',
                alt: 'Room 111 Gedung J 360 #2',
            },
            {
                id: 'room111-3',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20111%20-%203.jpg',
                alt: 'Room 111 Gedung J 360 #3',
            },
            {
                id: 'room111-4',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20111%20-%204.jpg',
                alt: 'Room 111 Gedung J 360 #4',
            },
            {
                id: 'room111-5',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20111%20-%205.jpg',
                alt: 'Room 111 Gedung J 360 #5',
            },
            {
                id: 'room111-6',
                type: 'panorama',
                src: 'https://febaplfnqfvpnphdlntp.supabase.co/storage/v1/object/public/poto360/gedungj/Gedung%20J%20-%20Room%20111%20-%206.jpg',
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
